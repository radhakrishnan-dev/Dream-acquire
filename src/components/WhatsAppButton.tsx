import { MessageCircle } from "lucide-react";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const WhatsAppButton = () => {
  const { settings } = useSiteSettings();

  const handleClick = () => {
    const number = settings?.whatsapp_number?.replace(/\s/g, "").replace("+", "") || "918667630701";
    const message = encodeURIComponent("Hi, I'm interested in your property. Please share details.");
    window.open(`https://wa.me/${number}?text=${message}`, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 group-hover:scale-110 transition-transform" />
    </button>
  );
};

export default WhatsAppButton;
