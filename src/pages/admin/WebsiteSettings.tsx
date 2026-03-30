import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Upload, Palette, Phone, Share2, Loader2, Type, Crown, Bold, Italic, Eye, Monitor, Smartphone } from "lucide-react";
import { clearSettingsCache } from "@/hooks/useSiteSettings";
import defaultLogo from "@/assets/logo.png";

interface Settings {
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

const THEME_PRESETS = [
  { name: "⚫ Black & Gold", preset: "black-gold", primary: "#b8860b", secondary: "#0a0a0a", accent: "#d4af37" },
  { name: "🏆 Luxury Gold", preset: "luxury", primary: "#b8860b", secondary: "#1a1a2e", accent: "#d4af37" },
  { name: "🌹 Rose Gold", preset: "rose-gold", primary: "#c47a5a", secondary: "#1a0a0a", accent: "#e8a87c" },
  { name: "💎 Modern Blue", preset: "modern", primary: "#2563eb", secondary: "#0f172a", accent: "#3b82f6" },
  { name: "🌿 Elegant Emerald", preset: "elegant", primary: "#047857", secondary: "#064e3b", accent: "#10b981" },
  { name: "👑 Royal Purple", preset: "royal", primary: "#7c3aed", secondary: "#1e1b4b", accent: "#8b5cf6" },
  { name: "🌅 Coral Sunset", preset: "coral", primary: "#dc2626", secondary: "#1c1917", accent: "#f97316" },
  { name: "🌊 Midnight Teal", preset: "midnight", primary: "#0d9488", secondary: "#0c0a09", accent: "#14b8a6" },
];

const FONTS = [
  "Playfair Display", "Montserrat", "Poppins", "Raleway", "Lora", "Merriweather",
  "Oswald", "Roboto Slab", "Libre Baskerville", "Dancing Script", "Cormorant Garamond",
  "Cinzel", "Great Vibes", "Abril Fatface", "Josefin Sans", "Nunito",
];

/* ─── Live Preview Component ─── */
const LivePreview = ({ settings, previewMode }: { settings: Settings; previewMode: "desktop" | "mobile" }) => {
  const primary = settings.primary_color || "#b8860b";
  const secondary = settings.secondary_color || "#1a1a2e";
  const accent = settings.accent_color || "#d4af37";
  const headingFont = settings.heading_font || "Playfair Display";
  const bodyFont = settings.body_font || "Montserrat";
  const weight = settings.font_weight_headings || "700";
  const style = settings.font_style_headings || "normal";
  const logo = settings.logo_url || defaultLogo;
  const brandName = settings.brand_name || "Dream Acquire";
  const tagline = settings.brand_tagline || "Builders & Promoters";

  return (
    <div
      className={`border-2 border-border rounded-xl overflow-hidden shadow-lg transition-all mx-auto ${
        previewMode === "mobile" ? "max-w-[320px]" : "w-full"
      }`}
      style={{ fontFamily: `'${bodyFont}', sans-serif` }}
    >
      {/* Header Preview */}
      <div className="flex items-center justify-between px-3 py-2 border-b" style={{ backgroundColor: "#fff" }}>
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-7 w-auto rounded" />
          <div>
            <p className="text-xs font-bold leading-tight" style={{ color: primary, fontFamily: `'${headingFont}', serif`, fontWeight: weight, fontStyle: style }}>
              {brandName}
            </p>
            <p className="text-[8px] tracking-widest uppercase opacity-50">{tagline}</p>
          </div>
        </div>
        <div className="flex gap-1">
          {["Home", "Properties", "About"].map(n => (
            <span key={n} className="text-[9px] px-1.5 py-0.5 rounded" style={{ color: primary }}>{n}</span>
          ))}
        </div>
      </div>

      {/* Hero Preview */}
      <div className="relative h-28 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${secondary}, ${primary})` }}>
        <div className="text-center px-4">
          <p className="text-[9px] tracking-[0.2em] uppercase mb-1" style={{ color: accent }}>
            {brandName} {tagline}
          </p>
          <h2
            className="text-lg leading-tight mb-1"
            style={{ fontFamily: `'${headingFont}', serif`, fontWeight: weight, fontStyle: style, color: "#fff" }}
          >
            Luxury Villas
          </h2>
          <p className="text-[10px] opacity-70" style={{ color: "#fff" }}>Experience premium living</p>
        </div>
      </div>

      {/* Cards Preview */}
      <div className="p-3 grid grid-cols-2 gap-2" style={{ backgroundColor: "#f8f9fa" }}>
        {["Property 1", "Property 2"].map(name => (
          <div key={name} className="rounded-lg border overflow-hidden bg-white">
            <div className="h-12" style={{ background: `linear-gradient(135deg, ${accent}33, ${primary}33)` }} />
            <div className="p-2">
              <p className="text-[10px] font-semibold" style={{ fontFamily: `'${headingFont}', serif`, fontWeight: weight, fontStyle: style }}>{name}</p>
              <p className="text-[8px] opacity-50">Chennai, India</p>
              <p className="text-[9px] font-bold mt-0.5" style={{ color: primary }}>₹45 Lakhs</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Preview */}
      <div className="px-3 py-2 text-center" style={{ backgroundColor: secondary }}>
        <p className="text-[9px] font-bold" style={{ color: accent, fontFamily: `'${headingFont}', serif` }}>{brandName}</p>
        <p className="text-[7px] opacity-40" style={{ color: "#fff" }}>© 2026 All rights reserved</p>
      </div>
    </div>
  );
};

const WebsiteSettings = () => {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => { fetchSettings(); }, []);

  const fetchSettings = async () => {
    const { data, error } = await supabase.from("site_settings").select("*").limit(1).maybeSingle();
    if (error) toast.error("Failed to load settings");
    else setSettings(data as Settings);
    setLoading(false);
  };

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    const { id, ...updates } = settings;
    const { error } = await supabase.from("site_settings").update({ ...updates, updated_at: new Date().toISOString() }).eq("id", id);
    setSaving(false);
    if (error) toast.error("Failed to save settings");
    else {
      clearSettingsCache();
      toast.success("Settings saved! Refresh to see changes.");
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !settings) return;
    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `logos/site-logo-${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage.from("property-images").upload(path, file, { upsert: true });
    if (uploadError) { toast.error("Upload failed"); setUploading(false); return; }
    const { data: urlData } = supabase.storage.from("property-images").getPublicUrl(path);
    setSettings({ ...settings, logo_url: urlData.publicUrl });
    setUploading(false);
    toast.success("Logo uploaded!");
  };

  const update = (field: keyof Settings, value: string | boolean | null) => {
    if (settings) setSettings({ ...settings, [field]: value });
  };

  const applyPreset = (preset: typeof THEME_PRESETS[0]) => {
    if (!settings) return;
    setSettings({
      ...settings,
      theme_preset: preset.preset,
      primary_color: preset.primary,
      secondary_color: preset.secondary,
      accent_color: preset.accent,
    });
    toast.info(`"${preset.name}" applied. Click Save to confirm.`);
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;
  if (!settings) return <p className="text-destructive">No settings found.</p>;

  return (
    <div className="space-y-3 md:space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg md:text-2xl font-display font-bold text-foreground">Website Settings</h1>
          <p className="text-xs md:text-sm text-muted-foreground">Full control over branding, theme, fonts and content.</p>
        </div>
        <Button
          variant={showPreview ? "default" : "outline"}
          size="sm"
          onClick={() => setShowPreview(!showPreview)}
          className="text-xs gap-1.5"
        >
          <Eye className="h-3.5 w-3.5" />
          {showPreview ? "Hide Preview" : "Live Preview"}
        </Button>
      </div>

      {/* ─── LIVE PREVIEW PANEL ─── */}
      {showPreview && (
        <Card className="border-2 border-primary/20 bg-muted/30">
          <CardHeader className="p-3 md:p-4 pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm flex items-center gap-2 text-foreground">
                <Eye className="h-4 w-4 text-primary" /> Live Theme Preview
              </CardTitle>
              <div className="flex gap-1 bg-muted rounded-md p-0.5">
                <button
                  onClick={() => setPreviewMode("desktop")}
                  className={`p-1.5 rounded transition-colors ${previewMode === "desktop" ? "bg-background shadow-sm" : "text-muted-foreground"}`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setPreviewMode("mobile")}
                  className={`p-1.5 rounded transition-colors ${previewMode === "mobile" ? "bg-background shadow-sm" : "text-muted-foreground"}`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-3 md:p-4 pt-0">
            <LivePreview settings={settings} previewMode={previewMode} />
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="branding" className="space-y-3 md:space-y-4">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7 h-auto">
          <TabsTrigger value="branding" className="text-xs py-1.5"><Upload className="mr-1 h-3 w-3" />Branding</TabsTrigger>
          <TabsTrigger value="theme" className="text-xs py-1.5"><Crown className="mr-1 h-3 w-3" />Theme</TabsTrigger>
          <TabsTrigger value="typography" className="text-xs py-1.5"><Type className="mr-1 h-3 w-3" />Fonts</TabsTrigger>
          <TabsTrigger value="colors" className="text-xs py-1.5"><Palette className="mr-1 h-3 w-3" />Colors</TabsTrigger>
          <TabsTrigger value="urgency" className="text-xs py-1.5">🔥 Banner</TabsTrigger>
          <TabsTrigger value="contact" className="text-xs py-1.5"><Phone className="mr-1 h-3 w-3" />Contact</TabsTrigger>
          <TabsTrigger value="social" className="text-xs py-1.5"><Share2 className="mr-1 h-3 w-3" />Social</TabsTrigger>
        </TabsList>

        {/* BRANDING TAB */}
        <TabsContent value="branding">
          <Card>
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-base md:text-lg text-foreground">Logo & Brand Identity</CardTitle>
              <CardDescription className="text-xs">Upload logo, set brand name and tagline</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-4 md:px-6">
              {settings.logo_url && (
                <div className="border rounded-lg p-4 bg-muted/30 w-fit">
                  <img src={settings.logo_url} alt="Logo" className="max-h-20 object-contain" />
                </div>
              )}
              <div>
                <Label className="text-foreground">Upload Logo</Label>
                <Input type="file" accept="image/*" onChange={handleLogoUpload} disabled={uploading} />
                {uploading && <p className="text-xs text-muted-foreground mt-1">Uploading…</p>}
              </div>
              <div>
                <Label className="text-foreground">Brand Name</Label>
                <Input value={settings.brand_name || ""} onChange={(e) => update("brand_name", e.target.value)} placeholder="Your Brand Name" />
              </div>
              <div>
                <Label className="text-foreground">Brand Tagline</Label>
                <Input value={settings.brand_tagline || ""} onChange={(e) => update("brand_tagline", e.target.value)} placeholder="Builders & Promoters" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* THEME PRESETS TAB */}
        <TabsContent value="theme">
          <Card>
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-base md:text-lg flex items-center gap-2 text-foreground">
                <Crown className="h-5 w-5" style={{ color: "#d4af37" }} />Premium Theme Presets
              </CardTitle>
              <CardDescription className="text-xs">One-click premium themes for your entire website</CardDescription>
            </CardHeader>
            <CardContent className="px-4 md:px-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {THEME_PRESETS.map((preset) => (
                  <button
                    key={preset.preset}
                    onClick={() => applyPreset(preset)}
                    className={`relative p-4 rounded-xl border-2 transition-all text-left hover:scale-[1.02] ${
                      settings.theme_preset === preset.preset ? "border-primary ring-2 ring-primary/30 bg-primary/5" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex gap-1.5 mb-3">
                      <span className="w-6 h-6 rounded-full border shadow-sm" style={{ backgroundColor: preset.primary }} />
                      <span className="w-6 h-6 rounded-full border shadow-sm" style={{ backgroundColor: preset.secondary }} />
                      <span className="w-6 h-6 rounded-full border shadow-sm" style={{ backgroundColor: preset.accent }} />
                    </div>
                    <p className="text-sm font-semibold text-foreground">{preset.name}</p>
                    {settings.theme_preset === preset.preset && (
                      <span className="absolute top-2 right-2 text-[10px] bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full font-medium">Active</span>
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* TYPOGRAPHY TAB */}
        <TabsContent value="typography">
          <Card>
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-base md:text-lg text-foreground">Typography & Font Design</CardTitle>
              <CardDescription className="text-xs">Choose fonts and heading styles (Bold, Italic)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-4 md:px-6">
              <div>
                <Label className="text-foreground">Heading Font (Display)</Label>
                <select
                  value={settings.heading_font || "Playfair Display"}
                  onChange={(e) => update("heading_font", e.target.value)}
                  className="w-full mt-1 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground"
                >
                  {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <Label className="text-foreground">Body Font</Label>
                <select
                  value={settings.body_font || "Montserrat"}
                  onChange={(e) => update("body_font", e.target.value)}
                  className="w-full mt-1 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground"
                >
                  {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <Label className="flex items-center gap-1.5 text-foreground"><Bold className="h-3.5 w-3.5" />Heading Weight</Label>
                  <select
                    value={settings.font_weight_headings || "700"}
                    onChange={(e) => update("font_weight_headings", e.target.value)}
                    className="w-full mt-1 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground"
                  >
                    <option value="400">Regular (400)</option>
                    <option value="500">Medium (500)</option>
                    <option value="600">Semi-Bold (600)</option>
                    <option value="700">Bold (700)</option>
                    <option value="800">Extra Bold (800)</option>
                  </select>
                </div>
                <div className="flex-1">
                  <Label className="flex items-center gap-1.5 text-foreground"><Italic className="h-3.5 w-3.5" />Heading Style</Label>
                  <select
                    value={settings.font_style_headings || "normal"}
                    onChange={(e) => update("font_style_headings", e.target.value)}
                    className="w-full mt-1 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground"
                  >
                    <option value="normal">Normal</option>
                    <option value="italic">Italic</option>
                  </select>
                </div>
              </div>
              {/* Live Font Preview */}
              <div className="border rounded-lg p-4 bg-muted/20">
                <p className="text-xs text-muted-foreground mb-2">Font Preview</p>
                <h2
                  className="text-2xl mb-1 text-foreground"
                  style={{
                    fontFamily: `'${settings.heading_font || "Playfair Display"}', serif`,
                    fontWeight: settings.font_weight_headings || "700",
                    fontStyle: settings.font_style_headings || "normal",
                  }}
                >
                  {settings.brand_name || "Your Brand"}
                </h2>
                <p style={{ fontFamily: `'${settings.body_font || "Montserrat"}', sans-serif` }} className="text-sm text-muted-foreground">
                  This is how your body text will appear across the website.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* COLORS TAB */}
        <TabsContent value="colors">
          <Card>
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-base md:text-lg text-foreground">Custom Colors</CardTitle>
              <CardDescription className="text-xs">Fine-tune your brand colors</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 px-4 md:px-6">
              {([
                { field: "primary_color" as const, label: "Primary Color" },
                { field: "secondary_color" as const, label: "Secondary Color" },
                { field: "accent_color" as const, label: "Accent Color" },
              ]).map(({ field, label }) => (
                <div key={field} className="flex items-center gap-3">
                  <input type="color" value={settings[field] || "#000000"} onChange={(e) => update(field, e.target.value)} className="w-10 h-10 rounded border cursor-pointer" />
                  <div className="flex-1">
                    <Label className="text-foreground">{label}</Label>
                    <Input value={settings[field] || ""} onChange={(e) => update(field, e.target.value)} placeholder="#hex" />
                  </div>
                </div>
              ))}
              {/* Color Preview Swatches */}
              <div className="border rounded-lg p-3 bg-muted/20 mt-2">
                <p className="text-xs text-muted-foreground mb-2">Color Preview</p>
                <div className="flex gap-2">
                  <div className="flex-1 h-16 rounded-lg flex items-end p-2" style={{ backgroundColor: settings.primary_color || "#b8860b" }}>
                    <span className="text-[9px] font-medium text-white/90">Primary</span>
                  </div>
                  <div className="flex-1 h-16 rounded-lg flex items-end p-2" style={{ backgroundColor: settings.secondary_color || "#1a1a2e" }}>
                    <span className="text-[9px] font-medium text-white/90">Secondary</span>
                  </div>
                  <div className="flex-1 h-16 rounded-lg flex items-end p-2" style={{ backgroundColor: settings.accent_color || "#d4af37" }}>
                    <span className="text-[9px] font-medium text-white/90">Accent</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* URGENCY BANNER TAB */}
        <TabsContent value="urgency">
          <Card>
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-base md:text-lg text-foreground">🔥 Urgency Banner</CardTitle>
              <CardDescription className="text-xs">Display a dynamic urgency message on the homepage</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-4 md:px-6">
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.urgency_enabled || false}
                    onChange={(e) => update("urgency_enabled" as any, e.target.checked as any)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-muted rounded-full peer peer-checked:bg-brand after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-primary-foreground after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
                </label>
                <span className="text-sm font-body text-foreground">{settings.urgency_enabled ? "Banner is visible" : "Banner is hidden"}</span>
              </div>
              <div>
                <Label className="text-foreground">Banner Message</Label>
                <Input
                  value={settings.urgency_message || ""}
                  onChange={(e) => update("urgency_message" as any, e.target.value)}
                  placeholder="Only 1 Unit Left – Premium Flat in a Fast-Developing Area"
                />
                <p className="text-[10px] text-muted-foreground mt-1">This message appears as a banner below the hero section on the homepage.</p>
              </div>
              {settings.urgency_enabled && (
                <div className="border rounded-lg p-3 gradient-brand">
                  <p className="font-display text-sm font-bold text-primary-foreground text-center">{settings.urgency_message || "Your urgency message here"}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* CONTACT TAB */}
        <TabsContent value="contact">
          <Card>
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-base md:text-lg text-foreground">Contact Information</CardTitle>
              <CardDescription className="text-xs">Business contact details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 px-4 md:px-6">
              <div><Label className="text-foreground">Phone Number</Label><Input value={settings.business_phone || ""} onChange={(e) => update("business_phone", e.target.value)} placeholder="+91 98765 43210" /></div>
              <div><Label className="text-foreground">Email Address</Label><Input type="email" value={settings.business_email || ""} onChange={(e) => update("business_email", e.target.value)} placeholder="info@example.com" /></div>
              <div><Label className="text-foreground">Business Address</Label><Textarea value={settings.business_address || ""} onChange={(e) => update("business_address", e.target.value)} placeholder="123 Main Street, City" /></div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* SOCIAL TAB */}
        <TabsContent value="social">
          <Card>
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-base md:text-lg text-foreground">Social Media Links</CardTitle>
              <CardDescription className="text-xs">Links displayed in footer and contact</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 px-4 md:px-6">
              {([
                { field: "instagram_url" as const, label: "Instagram", placeholder: "https://instagram.com/yourpage" },
                { field: "facebook_url" as const, label: "Facebook", placeholder: "https://facebook.com/yourpage" },
                { field: "whatsapp_number" as const, label: "WhatsApp Number", placeholder: "+91 98765 43210" },
                { field: "youtube_url" as const, label: "YouTube", placeholder: "https://youtube.com/@yourchannel" },
                { field: "twitter_url" as const, label: "Twitter / X", placeholder: "https://x.com/yourhandle" },
                { field: "linkedin_url" as const, label: "LinkedIn", placeholder: "https://linkedin.com/company/yourcompany" },
              ]).map(({ field, label, placeholder }) => (
                <div key={field}><Label className="text-foreground">{label}</Label><Input value={settings[field] || ""} onChange={(e) => update(field, e.target.value)} placeholder={placeholder} /></div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={saving} className="text-xs md:text-sm h-9 md:h-10 px-4 md:px-8">
          {saving ? <><Loader2 className="mr-1.5 h-3 w-3 animate-spin" />Saving…</> : "Save Settings"}
        </Button>
      </div>
    </div>
  );
};

export default WebsiteSettings;
