-- ─────────────────────────────────────────────────────────────────────────────
-- 20261228000001_site_leads_and_events
--
-- Home page "Book your seat" form, the /offline interest form, and the counts
-- of how many people came, tapped the button and filled the form.
--
-- 1. site_leads: one row per form. kind 'seat' = the 4-night class (name +
--    WhatsApp number only); kind 'lonavala' = the /retreats/lonavala page (name +
--    WhatsApp number only, no payment); kind 'offline' = /offline (name, WhatsApp
--    number, city, consent). Same insert-only shape as school_leads: a visitor fills it
--    in before any sign-in, so anon/authenticated may INSERT a new row (status
--    'new', no notes) and nobody may read, update or delete through the public
--    API. The admin page /admin/seat-leads reads and updates with the service role.
-- 2. site_events: the counts (visit, cta_click, form_open, form_submit), one row
--    per step with the page, which button and the UTM tags. No name or number,
--    ever. RLS on, no policies: only the server (service role) reads or writes.
--
-- Add-only: two new tables, nothing existing is changed. name / phone are
-- personal data — never logged.
--
-- Rollback: supabase/rollbacks/20261228000001_site_leads_and_events.down.sql
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE public.site_leads (
  id            uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  kind          text        NOT NULL CHECK (kind IN ('seat', 'offline', 'lonavala')),
  name          text        NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
  phone         text        NOT NULL CHECK (phone ~ '^\+91[6-9][0-9]{9}$'),
  city          text        CHECK (city IS NULL OR char_length(city) BETWEEN 2 AND 100),
  consent       boolean     NOT NULL DEFAULT false,
  source        text        CHECK (source IS NULL OR char_length(source) <= 40),
  page          text        CHECK (page IS NULL OR char_length(page) <= 80),
  batch         text        CHECK (batch IS NULL OR char_length(batch) <= 40),
  lang          text        NOT NULL DEFAULT 'en' CHECK (lang IN ('en', 'hi')),
  utm_source    text        CHECK (utm_source   IS NULL OR char_length(utm_source)   <= 200),
  utm_medium    text        CHECK (utm_medium   IS NULL OR char_length(utm_medium)   <= 200),
  utm_campaign  text        CHECK (utm_campaign IS NULL OR char_length(utm_campaign) <= 200),
  utm_term      text        CHECK (utm_term     IS NULL OR char_length(utm_term)     <= 200),
  utm_content   text        CHECK (utm_content  IS NULL OR char_length(utm_content)  <= 200),
  status        text        NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'booked', 'not_now')),
  notes         text        CHECK (notes IS NULL OR char_length(notes) <= 4000),
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  -- The offline form always carries a city and the visitor's consent.
  CONSTRAINT site_leads_offline_needs_city_and_consent CHECK (kind <> 'offline' OR (city IS NOT NULL AND consent))
);

CREATE INDEX site_leads_created_at_idx ON public.site_leads (created_at DESC);
CREATE INDEX site_leads_kind_idx ON public.site_leads (kind, created_at DESC);

CREATE TRIGGER set_site_leads_updated_at
  BEFORE UPDATE ON public.site_leads
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.site_leads ENABLE ROW LEVEL SECURITY;

-- Insert only, and only as a fresh lead (a visitor can't set a status or notes).
CREATE POLICY "site_leads_insert_form"
  ON public.site_leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'new' AND notes IS NULL);

CREATE TABLE public.site_events (
  id           bigint      GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  session_id   text        NOT NULL CHECK (char_length(session_id) BETWEEN 8 AND 64),
  event        text        NOT NULL CHECK (event IN ('visit', 'cta_click', 'form_open', 'form_submit')),
  page         text        NOT NULL CHECK (char_length(page) BETWEEN 1 AND 80),
  source       text        CHECK (source IS NULL OR char_length(source) <= 40),
  lang         text        CHECK (lang IS NULL OR lang IN ('en', 'hi')),
  utm_source   text        CHECK (utm_source   IS NULL OR char_length(utm_source)   <= 120),
  utm_medium   text        CHECK (utm_medium   IS NULL OR char_length(utm_medium)   <= 120),
  utm_campaign text        CHECK (utm_campaign IS NULL OR char_length(utm_campaign) <= 200),
  created_at   timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX site_events_created_idx ON public.site_events (created_at DESC);
CREATE INDEX site_events_page_event_idx ON public.site_events (page, event, created_at DESC);

ALTER TABLE public.site_events ENABLE ROW LEVEL SECURITY;
