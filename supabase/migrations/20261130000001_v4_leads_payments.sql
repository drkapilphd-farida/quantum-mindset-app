-- BRIEF v4 (30 Nov 2026): leads from the site's WhatsApp form, and every
-- Razorpay payment for the Intuition Lab / 21-day retreat, each with the
-- visitor's UTM and ref. Written only by the server (service role): RLS on,
-- no policies, so the browser can neither read nor write these tables.
-- Safe to run more than once.

create table if not exists public.v4_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  whatsapp text not null check (whatsapp ~ '^\+91[6-9][0-9]{9}$'),
  city text check (char_length(city) <= 60),
  consent boolean not null default false,
  page text not null,
  lang text not null default 'en' check (lang in ('en', 'hi')),
  utm_source text, utm_medium text, utm_campaign text, utm_content text, utm_term text,
  ref text,
  template_status text not null default 'placeholder',
  created_at timestamptz not null default now()
);
alter table public.v4_leads enable row level security;
create index if not exists v4_leads_created_at_idx on public.v4_leads (created_at desc);

create table if not exists public.v4_payments (
  razorpay_payment_id text primary key,
  product text,
  amount_inr integer,
  currency text,
  status text,
  utm_source text, utm_medium text, utm_campaign text, utm_content text, utm_term text,
  ref text,
  page text,
  captured_at timestamptz,
  capi_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.v4_payments enable row level security;
