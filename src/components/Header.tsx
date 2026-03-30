import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ShieldCheck } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import defaultLogo from "@/assets/logo.png";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Properties", path: "/properties" },
  { label: "Construction", path: "/construction" },
  { label: "Projects", path: "/projects" },
  { label: "Sold Properties", path: "/sold-properties" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { settings } = useSiteSettings();

  const logo = settings?.logo_url || defaultLogo;
  const phone = settings?.business_phone || "+91 8667630701";
  const phoneHref = `tel:${phone.replace(/\s/g, "")}`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Dream Acquire Builders" className="h-12 w-auto" />
            <div>
              <h1 className="text-brand font-display text-lg font-bold leading-tight">{settings?.brand_name || "Dream Acquire"}</h1>
              <p className="text-muted-foreground text-[10px] font-body tracking-[0.2em] uppercase">{settings?.brand_tagline || "Builders & Promoters"}</p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 text-sm font-body font-medium tracking-wide transition-colors rounded-md ${
                  location.pathname === item.path
                    ? "text-brand bg-brand/10"
                    : "text-foreground/70 hover:text-brand hover:bg-brand/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-3 py-2 text-muted-foreground hover:text-brand transition-colors rounded-md hover:bg-brand/5"
              title="Admin Panel"
            >
              <ShieldCheck className="w-5 h-5" />
              <span className="hidden md:inline text-sm font-body font-medium">Admin</span>
            </Link>
            <a
              href={phoneHref}
              className="hidden md:flex items-center gap-2 px-4 py-2 gradient-brand text-white font-body text-sm font-semibold rounded-md hover:opacity-90 transition-opacity"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-foreground p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <nav className="lg:hidden py-4 border-t border-border">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 text-sm font-body font-medium tracking-wide transition-colors ${
                  location.pathname === item.path
                    ? "text-brand bg-brand/10"
                    : "text-foreground/70 hover:text-brand"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 mx-4 mt-2 px-4 py-3 text-muted-foreground hover:text-brand font-body text-sm font-medium border border-border rounded-md justify-center"
            >
              <ShieldCheck className="w-4 h-4" />
              Admin Panel
            </Link>
            <a
              href={phoneHref}
              className="flex items-center gap-2 mx-4 mt-2 px-4 py-3 gradient-brand text-white font-body text-sm font-semibold rounded-md justify-center"
            >
              <Phone className="w-4 h-4" />
              {phone}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
