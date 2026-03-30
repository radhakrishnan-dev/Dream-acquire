import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const VisitorCapturePopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [purpose, setPurpose] = useState("");

  useEffect(() => {
    const dismissed = sessionStorage.getItem("visitor_popup_dismissed");
    if (dismissed) return;
    const timer = setTimeout(() => setIsOpen(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem("visitor_popup_dismissed", "true");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim()) return;

    const { error } = await supabase.from("leads").insert({
      name: name.trim(),
      mobile: mobile.trim(),
      source: "website_popup",
      property_title: purpose.trim() || null,
    });

    if (error) {
      toast.error("Something went wrong. Please try again.");
      return;
    }

    setSubmitted(true);
    sessionStorage.setItem("visitor_popup_dismissed", "true");
    setTimeout(() => setIsOpen(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/30 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="bg-card rounded-xl shadow-elegant max-w-sm w-full p-5 relative border border-border animate-in zoom-in-95 duration-300">
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-4">
            <div className="text-3xl mb-2">🎉</div>
            <h3 className="font-display text-lg font-bold text-foreground">Thank You!</h3>
            <p className="text-sm text-muted-foreground mt-1">We'll get back to you shortly.</p>
          </div>
        ) : (
          <>
            <h3 className="font-display text-lg font-bold text-foreground mb-1">
              👋 How can we help?
            </h3>
            <p className="text-xs font-body text-muted-foreground mb-4">
              Share your details and we'll reach out to you
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-2.5 rounded-md bg-muted border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                type="tel"
                placeholder="Contact Number *"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
                className="w-full px-3 py-2.5 rounded-md bg-muted border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full px-3 py-2.5 rounded-md bg-muted border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring text-foreground appearance-none"
              >
                <option value="">What are you looking for?</option>
                <option value="Buy">Buy Property</option>
                <option value="Sell">Sell Property</option>
                <option value="Rent">Rent Property</option>
                <option value="Construction">Construction</option>
                <option value="Investment">Investment</option>
                <option value="Other">Other</option>
              </select>
              <button
                type="submit"
                className="w-full py-2.5 gradient-brand text-primary-foreground font-body font-semibold text-sm rounded-md hover:opacity-90 transition-opacity"
              >
                Submit
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default VisitorCapturePopup;
