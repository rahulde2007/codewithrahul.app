-- Supabase Schema for Site Visitor Counter (site_views)
-- Run this in your Supabase Dashboard -> SQL Editor

CREATE TABLE IF NOT EXISTS public.site_views (
  id TEXT PRIMARY KEY,
  view_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed the default row for the main portfolio site
INSERT INTO public.site_views (id, view_count, updated_at)
VALUES ('main-site', 0, NOW())
ON CONFLICT (id) DO NOTHING;

-- Enable Row Level Security (RLS)
ALTER TABLE public.site_views ENABLE ROW LEVEL SECURITY;

-- Policies for frontend anon/authenticated access via Supabase client
DROP POLICY IF EXISTS "Allow public read of site_views" ON public.site_views;
CREATE POLICY "Allow public read of site_views"
  ON public.site_views
  FOR SELECT
  TO anon, authenticated
  USING (id = 'main-site');

DROP POLICY IF EXISTS "Allow public insert of main-site row" ON public.site_views;
CREATE POLICY "Allow public insert of main-site row"
  ON public.site_views
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (id = 'main-site');

DROP POLICY IF EXISTS "Allow public update of main-site row" ON public.site_views;
CREATE POLICY "Allow public update of main-site row"
  ON public.site_views
  FOR UPDATE
  TO anon, authenticated
  USING (id = 'main-site')
  WITH CHECK (id = 'main-site');

-- Grant table privileges to anon and authenticated roles
GRANT SELECT, INSERT, UPDATE ON TABLE public.site_views TO anon, authenticated;

-- Enable Supabase Realtime for public.site_views (safe if already enabled)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime'
      AND schemaname = 'public'
      AND tablename = 'site_views'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.site_views;
  END IF;
END $$;
