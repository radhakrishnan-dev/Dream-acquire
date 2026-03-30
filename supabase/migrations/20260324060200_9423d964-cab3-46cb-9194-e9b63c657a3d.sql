
ALTER TABLE public.properties ADD COLUMN IF NOT EXISTS map_embed_url text DEFAULT NULL;

ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS urgency_enabled boolean DEFAULT false;
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS urgency_message text DEFAULT 'Only 1 Unit Left – Premium Flat in a Fast-Developing Area';
