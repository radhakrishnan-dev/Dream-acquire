
-- Site settings table (single-row config)
CREATE TABLE public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  logo_url text,
  primary_color text DEFAULT '#1a1a2e',
  secondary_color text DEFAULT '#16213e',
  accent_color text DEFAULT '#e94560',
  business_phone text,
  business_email text,
  business_address text,
  instagram_url text,
  facebook_url text,
  whatsapp_number text,
  youtube_url text,
  twitter_url text,
  linkedin_url text,
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage site settings" ON public.site_settings
  FOR ALL TO authenticated
  USING (is_admin(auth.uid()));

CREATE POLICY "Anyone can view site settings" ON public.site_settings
  FOR SELECT TO anon, authenticated
  USING (true);

-- Insert default row
INSERT INTO public.site_settings (id) VALUES (gen_random_uuid());

-- Login activity log table
CREATE TABLE public.login_activity (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  email text NOT NULL,
  login_status text NOT NULL DEFAULT 'success',
  ip_address text,
  user_agent text,
  device_info text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.login_activity ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view login activity" ON public.login_activity
  FOR SELECT TO authenticated
  USING (is_admin(auth.uid()));

CREATE POLICY "Authenticated users can insert login activity" ON public.login_activity
  FOR INSERT TO authenticated
  WITH CHECK (true);

CREATE POLICY "Anon can insert login activity" ON public.login_activity
  FOR INSERT TO anon
  WITH CHECK (true);
