import { useState } from "react";
import { X } from "lucide-react";
import { Property } from "@/data/properties";
import { supabase } from "@/integrations/supabase/client";

interface LeadCaptureModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

const LeadCaptureModal = ({ property, isOpen, onClose }: LeadCaptureModalProps) => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await supabase.from("leads").insert({
      name: name.trim(),
      mobile: mobile.trim(),
      email: email.trim() || null,
      property_title: property.title,
      source: "whatsapp",
    });

    const message = encodeURIComponent(
      `Hello Dream Acquire Builders!\nI'm interested in this property.\n\nProperty: ${property.title}\nLocation: ${property.location}\nPrice: ${property.price}\n\nMy Details:\nName: ${name}\nMobile: ${mobile}\nEmail: ${email}`
    );
    window.open(`https://wa.me/918667630701?text=${message}`, "_blank");
    onClose();
    setName("");
    setMobile("");
    setEmail("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 backdrop-blur-sm p-4">
      <div className="bg-card rounded-lg shadow-elegant max-w-md w-full p-6 relative border border-border">
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          <X className="w-5 h-5" />
        </button>
        <h3 className="font-display text-xl font-bold text-foreground mb-1">I'm Interested</h3>
        <p className="text-sm font-body text-muted-foreground mb-5">Share your details and we'll connect on WhatsApp</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-md bg-muted border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <input
            type="tel"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-md bg-muted border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-md bg-muted border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-primary-foreground font-body font-semibold text-sm rounded-md transition-colors flex items-center justify-center gap-2"
          >
            Continue to WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeadCaptureModal;
