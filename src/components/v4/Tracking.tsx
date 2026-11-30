"use client";

import { useEffect } from "react";
import { trackMetaPixelEvent } from "@/lib/analytics/metaPixel";
import { ATTRIBUTION_KEYS, ATTRIBUTION_STORAGE_KEY, type Attribution } from "@/features/v4/attribution";

// Every v4 page: remembers the visit's utm_* and ref (latest non-empty values)
// so forms and payments can carry them, and counts a WhatsApp click as a
// Lead (BRIEF v4 §8: ViewContent → Lead (form submit / wa_click) → Purchase).

export function readAttribution(): Attribution {
  try {
    const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    const parsed: unknown = raw === null ? {} : JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return {};
    const out: Attribution = {};
    for (const key of ATTRIBUTION_KEYS) {
      const value = (parsed as Record<string, unknown>)[key];
      if (typeof value === "string" && value !== "") out[key] = value.slice(0, 200);
    }
    return out;
  } catch {
    return {};
  }
}

export function Tracking({ page }: { page: string }): null {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fresh: Attribution = {};
    for (const key of ATTRIBUTION_KEYS) {
      const value = params.get(key);
      if (value !== null && value.trim() !== "") fresh[key] = value.trim().slice(0, 200);
    }
    if (Object.keys(fresh).length > 0) {
      try {
        window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify({ ...readAttribution(), ...fresh }));
      } catch {
        // storage blocked — attribution for this visit is lost, nothing breaks
      }
    }

    const onClick = (event: MouseEvent): void => {
      const link = (event.target as Element | null)?.closest?.("a[href^='https://wa.me/']");
      if (link) trackMetaPixelEvent("Lead", { method: "wa_click", page });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [page]);
  return null;
}
