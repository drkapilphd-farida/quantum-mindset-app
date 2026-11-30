"use client";

import { useEffect } from "react";
import { track, type FbqParams } from "@/lib/fbq";
import { trackGaEvent } from "@/lib/analytics/ga4";
import { newEventId } from "@/lib/analytics/metaPixel";
import { recordV4PaymentAttribution } from "@/app/actions/v4";
import { readAttribution } from "./Tracking";

// Meta Pixel events for the v4 pages (BRIEF v4 §8). The pixel script loads
// after the page is interactive, so each event waits (up to 15 s) for fbq.

function whenPixelReady(run: () => void): () => void {
  let tries = 0;
  const timer = window.setInterval(() => {
    tries += 1;
    if (typeof window.fbq === "function") {
      window.clearInterval(timer);
      run();
    } else if (tries > 50) {
      window.clearInterval(timer);
    }
  }, 300);
  return () => window.clearInterval(timer);
}

/** ViewContent once per page view (e.g. /intuition-lab). */
export function ViewContentEvent({ params }: { params: FbqParams }): null {
  const key = JSON.stringify(params);
  useEffect(() => {
    const eventId = newEventId();
    return whenPixelReady(() => track("ViewContent", JSON.parse(key) as FbqParams, eventId));
  }, [key]);
  return null;
}

const RAZORPAY_REFERRERS = ["razorpay.com", "rzp.io", "razorpay.me"];
const PURCHASE_KEY = "mum_lab_purchase";

/**
 * Purchase on /thank-you (value 999, INR). Counted only for a visitor who
 * really came from a payment (Razorpay's payment id in the address, or a
 * Razorpay page as referrer), and once per payment — a refresh does not
 * count it again. event_id = the Razorpay payment id, so the server-side
 * Purchase from the webhook (Phase 3) is de-duplicated against it.
 */
export function LabPurchaseEvent({ value }: { value: number }): null {
  return PurchaseEvent({ value, contentName: "Intuition Lab" });
}

/** v7: Purchase for any program on /thank-you?program= (same rules: only after Razorpay, once per payment). */
export function PurchaseEvent({ value, contentName }: { value: number; contentName: string }): null {
  useEffect(() => {
    const paymentId = new URLSearchParams(window.location.search).get("razorpay_payment_id");
    let fromRazorpay = false;
    try {
      const host = document.referrer === "" ? "" : new URL(document.referrer).hostname;
      fromRazorpay = RAZORPAY_REFERRERS.some((h) => host === h || host.endsWith(`.${h}`));
    } catch {
      fromRazorpay = false;
    }
    if (paymentId === null && !fromRazorpay) return;
    const marker = paymentId ?? "counted";
    try {
      if (window.sessionStorage.getItem(PURCHASE_KEY) === marker) return;
      window.sessionStorage.setItem(PURCHASE_KEY, marker);
    } catch {
      // storage blocked — count it anyway
    }
    if (paymentId !== null) void recordV4PaymentAttribution({ paymentId, page: "thank-you", attribution: readAttribution() }).catch(() => undefined);
    const eventId = paymentId ?? newEventId();
    const params = { value, currency: "INR", content_name: contentName };
    trackGaEvent("purchase", { transaction_id: eventId, ...params });
    return whenPixelReady(() => track("Purchase", params, eventId));
  }, [value, contentName]);
  return null;
}
