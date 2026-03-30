import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, Twitter, Linkedin } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const Footer = () => {
  const { settings } = useSiteSettings();

  const phone = settings?.business_phone || "+91 8667630701";
  const email = settings?.business_email;
  const address = settings?.business_address || "L&T Eden Park, Phase 1, Siruseri, Chennai – 603103";

  const socialLinks = [
    { url: settings?.instagram_url, icon: Instagram, label: "Instagram" },
    { url: settings?.facebook_url, icon: Facebook, label: "Facebook" },
    { url: settings?.youtube_url, icon: Youtube, label: "YouTube" },
    { url: settings?.twitter_url, icon: Twitter, label: "Twitter" },
    { url: settings?.linkedin_url, icon: Linkedin, label: "LinkedIn" },
  ].filter((s) => s.url);

  return (
    <footer className="bg-surface-dark text-foreground/80">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3 md:block">
              <div>
                <h3 className="font-display text-lg md:text-2xl text-brand-light mb-0 md:mb-2">{settings?.brand_name || "Dream Acquire"}</h3>
                <p className="text-foreground/40 text-[10px] md:text-xs font-body tracking-[0.15em] uppercase">{settings?.brand_tagline || "Builders & Promoters"}</p>
              </div>
              {socialLinks.length > 0 && (
                <div className="flex items-center gap-2 ml-auto md:ml-0 md:mt-4">
                  {socialLinks.map(({ url, icon: Icon, label }) => (
                    <a
                      key={label}
                      href={url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 md:w-9 md:h-9 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/60 hover:text-brand-light hover:border-brand-light transition-colors"
                      aria-label={label}
                    >
                      <Icon className="w-3 h-3 md:w-4 md:h-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm md:text-lg text-brand-light mb-2 md:mb-4">Quick Links</h4>
            <div className="space-y-1 md:space-y-2 font-body text-xs md:text-sm text-foreground/70">
              {["Properties", "Construction", "Projects", "About", "Contact"].map((item) => (
                <Link key={item} to={`/${item.toLowerCase()}`} className="block hover:text-brand-light transition-colors">
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm md:text-lg text-brand-light mb-2 md:mb-4">Locations</h4>
            <div className="space-y-1 md:space-y-2 font-body text-xs md:text-sm text-foreground/70">
              {["Porur", "Iyyapanthangal", "Mangadu", "Kattupakkam", "Poonamallee", "Chrompet", "Kundrathur"].map((loc) => (
                <Link key={loc} to={`/properties?location=${loc}`} className="block hover:text-brand-light transition-colors">
                  {loc}
                </Link>
              ))}
            </div>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="font-display text-sm md:text-lg text-brand-light mb-2 md:mb-4">Contact Us</h4>
            <div className="space-y-2 font-body text-xs md:text-sm text-foreground/70">
              <div className="flex items-start gap-2">
                <MapPin className="w-3 h-3 md:w-4 md:h-4 text-brand-light shrink-0 mt-0.5" />
                <span>{address}</span>
              </div>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-brand-light transition-colors">
                <Phone className="w-3 h-3 md:w-4 md:h-4 text-brand-light" />
                {phone}
              </a>
              {email && (
                <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-brand-light transition-colors">
                  <Mail className="w-3 h-3 md:w-4 md:h-4 text-brand-light" />
                  {email}
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-foreground/10 mt-6 md:mt-12 pt-4 md:pt-8 text-center font-body text-[10px] md:text-xs text-foreground/30">
          <p>© {new Date().getFullYear()} Dream Acquire Builders & Promoters. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
