import { useEffect } from "react";
import { useSiteSettings } from "./useSiteSettings";

function hexToHSL(hex: string): string | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return null;
  let r = parseInt(result[1], 16) / 255;
  let g = parseInt(result[2], 16) / 255;
  let b = parseInt(result[3], 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function lighten(hsl: string, amount: number): string {
  const parts = hsl.match(/([\d.]+)\s+([\d.]+)%\s+([\d.]+)%/);
  if (!parts) return hsl;
  const l = Math.min(100, parseFloat(parts[3]) + amount);
  return `${parts[1]} ${parts[2]}% ${l}%`;
}

function darken(hsl: string, amount: number): string {
  const parts = hsl.match(/([\d.]+)\s+([\d.]+)%\s+([\d.]+)%/);
  if (!parts) return hsl;
  const l = Math.max(0, parseFloat(parts[3]) - amount);
  return `${parts[1]} ${parts[2]}% ${l}%`;
}

// Full theme definitions keyed by preset name
const THEME_DEFS: Record<string, {
  bg: string; fg: string; card: string; cardFg: string;
  primary: string; primaryFg: string;
  secondary: string; secondaryFg: string;
  muted: string; mutedFg: string;
  border: string; input: string;
  sidebarBg: string; sidebarFg: string;
}> = {
  "black-gold": {
    bg: "0 0% 4%", fg: "43 30% 90%",
    card: "0 0% 7%", cardFg: "43 30% 90%",
    primary: "43 72% 45%", primaryFg: "0 0% 100%",
    secondary: "0 0% 12%", secondaryFg: "43 30% 90%",
    muted: "0 0% 14%", mutedFg: "43 10% 55%",
    border: "43 15% 18%", input: "43 15% 18%",
    sidebarBg: "0 0% 6%", sidebarFg: "43 30% 80%",
  },
  luxury: {
    bg: "0 0% 4%", fg: "43 30% 90%",
    card: "0 0% 7%", cardFg: "43 30% 90%",
    primary: "43 72% 45%", primaryFg: "0 0% 100%",
    secondary: "0 0% 12%", secondaryFg: "43 30% 90%",
    muted: "0 0% 14%", mutedFg: "43 10% 55%",
    border: "43 15% 18%", input: "43 15% 18%",
    sidebarBg: "0 0% 6%", sidebarFg: "43 30% 80%",
  },
  modern: {
    bg: "0 0% 100%", fg: "220 15% 15%",
    card: "0 0% 100%", cardFg: "220 15% 15%",
    primary: "215 80% 50%", primaryFg: "0 0% 100%",
    secondary: "220 14% 96%", secondaryFg: "220 15% 15%",
    muted: "220 14% 96%", mutedFg: "220 8% 46%",
    border: "220 13% 91%", input: "220 13% 91%",
    sidebarBg: "0 0% 98%", sidebarFg: "220 15% 26%",
  },
  elegant: {
    bg: "160 20% 3%", fg: "160 15% 90%",
    card: "160 15% 6%", cardFg: "160 15% 90%",
    primary: "160 84% 30%", primaryFg: "0 0% 100%",
    secondary: "160 15% 10%", secondaryFg: "160 15% 90%",
    muted: "160 10% 14%", mutedFg: "160 8% 50%",
    border: "160 12% 18%", input: "160 12% 18%",
    sidebarBg: "160 15% 5%", sidebarFg: "160 15% 80%",
  },
  royal: {
    bg: "260 25% 5%", fg: "260 15% 90%",
    card: "260 20% 8%", cardFg: "260 15% 90%",
    primary: "265 80% 55%", primaryFg: "0 0% 100%",
    secondary: "260 20% 12%", secondaryFg: "260 15% 90%",
    muted: "260 15% 14%", mutedFg: "260 8% 50%",
    border: "260 15% 18%", input: "260 15% 18%",
    sidebarBg: "260 20% 6%", sidebarFg: "260 15% 80%",
  },
  coral: {
    bg: "0 0% 100%", fg: "20 10% 15%",
    card: "0 0% 100%", cardFg: "20 10% 15%",
    primary: "0 72% 50%", primaryFg: "0 0% 100%",
    secondary: "20 14% 96%", secondaryFg: "20 10% 15%",
    muted: "20 14% 96%", mutedFg: "20 8% 46%",
    border: "20 13% 90%", input: "20 13% 90%",
    sidebarBg: "0 0% 98%", sidebarFg: "20 10% 26%",
  },
  midnight: {
    bg: "185 30% 3%", fg: "185 15% 90%",
    card: "185 25% 6%", cardFg: "185 15% 90%",
    primary: "175 70% 38%", primaryFg: "0 0% 100%",
    secondary: "185 20% 10%", secondaryFg: "185 15% 90%",
    muted: "185 15% 14%", mutedFg: "185 8% 50%",
    border: "185 12% 18%", input: "185 12% 18%",
    sidebarBg: "185 25% 5%", sidebarFg: "185 15% 80%",
  },
  "rose-gold": {
    bg: "0 0% 3%", fg: "15 20% 90%",
    card: "0 0% 6%", cardFg: "15 20% 90%",
    primary: "15 60% 50%", primaryFg: "0 0% 100%",
    secondary: "0 0% 10%", secondaryFg: "15 20% 90%",
    muted: "0 0% 14%", mutedFg: "15 10% 50%",
    border: "15 10% 18%", input: "15 10% 18%",
    sidebarBg: "0 0% 5%", sidebarFg: "15 20% 80%",
  },
};

export const useThemeInjector = () => {
  const { settings } = useSiteSettings();

  useEffect(() => {
    if (!settings) return;
    const root = document.documentElement;
    const preset = settings.theme_preset || "black-gold";

    // Apply full theme definition if available
    const themeDef = THEME_DEFS[preset];
    if (themeDef) {
      root.style.setProperty("--background", themeDef.bg);
      root.style.setProperty("--foreground", themeDef.fg);
      root.style.setProperty("--card", themeDef.card);
      root.style.setProperty("--card-foreground", themeDef.cardFg);
      root.style.setProperty("--popover", themeDef.card);
      root.style.setProperty("--popover-foreground", themeDef.cardFg);
      root.style.setProperty("--secondary", themeDef.secondary);
      root.style.setProperty("--secondary-foreground", themeDef.secondaryFg);
      root.style.setProperty("--muted", themeDef.muted);
      root.style.setProperty("--muted-foreground", themeDef.mutedFg);
      root.style.setProperty("--border", themeDef.border);
      root.style.setProperty("--input", themeDef.input);
      root.style.setProperty("--sidebar-background", themeDef.sidebarBg);
      root.style.setProperty("--sidebar-foreground", themeDef.sidebarFg);
    }

    // Colors from settings override theme def
    if (settings.primary_color) {
      const hsl = hexToHSL(settings.primary_color);
      if (hsl) {
        root.style.setProperty("--brand", hsl);
        root.style.setProperty("--brand-light", lighten(hsl, 10));
        root.style.setProperty("--brand-dark", darken(hsl, 10));
        root.style.setProperty("--primary", hsl);
        root.style.setProperty("--accent", hsl);
        root.style.setProperty("--ring", hsl);
        root.style.setProperty("--sidebar-primary", hsl);
        root.style.setProperty("--sidebar-ring", hsl);
        // Update gradient
        root.style.setProperty("--gradient-brand", `linear-gradient(135deg, hsl(${hsl}), hsl(${lighten(hsl, 10)}))`);
        root.style.setProperty("--shadow-brand", `0 4px 30px hsla(${hsl} / 0.15)`);
      }
    }
    if (settings.secondary_color) {
      const hsl = hexToHSL(settings.secondary_color);
      if (hsl) {
        root.style.setProperty("--surface-dark", hsl);
        root.style.setProperty("--surface-darker", darken(hsl, 5));
        root.style.setProperty("--gradient-dark", `linear-gradient(135deg, hsl(${hsl}), hsl(${lighten(hsl, 8)}))`);
      }
    }
    if (settings.accent_color) {
      const hsl = hexToHSL(settings.accent_color);
      if (hsl) {
        root.style.setProperty("--destructive", hsl);
      }
    }

    // Fonts
    const headingFont = settings.heading_font || "Playfair Display";
    const bodyFont = settings.body_font || "Montserrat";
    const families = [headingFont, bodyFont].filter(Boolean).map(f => f.replace(/ /g, "+")).join("&family=");
    const linkId = "dynamic-google-fonts";
    let link = document.getElementById(linkId) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      document.head.appendChild(link);
    }
    link.href = `https://fonts.googleapis.com/css2?family=${families}:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600;1,700&display=swap`;

    root.style.setProperty("--font-display", `'${headingFont}', Georgia, serif`);
    root.style.setProperty("--font-body", `'${bodyFont}', system-ui, sans-serif`);

    // Heading weight & style
    const styleId = "dynamic-theme-styles";
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    const weight = settings.font_weight_headings || "700";
    const fontStyle = settings.font_style_headings || "normal";
    styleEl.textContent = `h1,h2,h3,h4,h5,h6{font-weight:${weight}!important;font-style:${fontStyle}!important;}`;

    return () => {
      // Clean up inline styles on unmount
      const props = ["--background","--foreground","--card","--card-foreground","--popover","--popover-foreground","--primary","--primary-foreground","--secondary","--secondary-foreground","--muted","--muted-foreground","--border","--input","--ring","--brand","--brand-light","--brand-dark","--accent","--surface-dark","--surface-darker","--destructive","--gradient-brand","--gradient-dark","--shadow-brand","--sidebar-background","--sidebar-foreground","--sidebar-primary","--sidebar-ring"];
      props.forEach(p => root.style.removeProperty(p));
    };
  }, [settings]);
};
