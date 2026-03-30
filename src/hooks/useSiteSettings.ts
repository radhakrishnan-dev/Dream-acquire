import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export interface SiteSettings {
  id: string;
  logo_url: string | null;
  primary_color: string | null;
  secondary_color: string | null;
  accent_color: string | null;
  business_phone: string | null;
  business_email: string | null;
  business_address: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  whatsapp_number: string | null;
  youtube_url: string | null;
  twitter_url: string | null;
  linkedin_url: string | null;
  brand_name: string | null;
  brand_tagline: string | null;
  heading_font: string | null;
  body_font: string | null;
  font_weight_headings: string | null;
  font_style_headings: string | null;
  theme_preset: string | null;
  urgency_enabled: boolean;
  urgency_message: string | null;
}

let cached: SiteSettings | null = null;

export const clearSettingsCache = () => { cached = null; };

export const useSiteSettings = () => {
  const [settings, setSettings] = useState<SiteSettings | null>(cached);
  const [loading, setLoading] = useState(!cached);

  useEffect(() => {
    if (cached) return;
    supabase
      .from("site_settings")
      .select("*")
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          cached = data as SiteSettings;
          setSettings(cached);
        }
        setLoading(false);
      });
  }, []);

  return { settings, loading };
};
