-- Rollback for 20261228000001_site_leads_and_events. Deletes every seat / offline
-- lead and every count: export /admin/seat-leads (CSV) first.
DROP TABLE IF EXISTS public.site_leads;
DROP TABLE IF EXISTS public.site_events;
DELETE FROM supabase_migrations.schema_migrations WHERE version = '20261228000001';
