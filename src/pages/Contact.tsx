import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const Contact = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hello Dream Acquire Builders!\n\nName: ${name}\nMobile: ${mobile}\nEmail: ${email}\nMessage: ${message}`
    );
    window.open(`https://wa.me/918667630701?text=${text}`, "_blank");
  };

  return (
    <div className="pt-20">
      <section className="py-16 bg-surface-dark">
        <div className="container mx-auto px-4">
          <SectionHeading title="Contact Us" subtitle="Get in touch with our team" light />
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">Get In Touch</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-brand shrink-0 mt-1" />
                  <div>
                    <p className="font-body text-sm font-semibold text-foreground">Office Address</p>
                    <p className="font-body text-sm text-muted-foreground">L&T Eden Park, Phase 1, Siruseri, Chennai – 603103</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-brand shrink-0 mt-1" />
                  <div>
                    <p className="font-body text-sm font-semibold text-foreground">Phone</p>
                    <a href="tel:+918667630701" className="font-body text-sm text-muted-foreground hover:text-brand block">+91 8667630701</a>
                    <a href="tel:+918148566357" className="font-body text-sm text-muted-foreground hover:text-brand block">+91 8148566357</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-brand shrink-0 mt-1" />
                  <div>
                    <p className="font-body text-sm font-semibold text-foreground">Working Hours</p>
                    <p className="font-body text-sm text-muted-foreground">Mon – Sat: 9:00 AM – 7:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-lg overflow-hidden border border-border h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.1!2d80.2!3d12.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDQ4JzAwLjAiTiA4MMKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  title="Dream Acquire Office Location"
                />
              </div>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-3 rounded-md bg-muted border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring" />
                <input type="tel" placeholder="Mobile Number" value={mobile} onChange={(e) => setMobile(e.target.value)} required className="w-full px-4 py-3 rounded-md bg-muted border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring" />
                <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3 rounded-md bg-muted border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring" />
                <textarea placeholder="Your Message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} required className="w-full px-4 py-3 rounded-md bg-muted border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
                <button type="submit" className="w-full py-4 gradient-brand text-primary-foreground font-body font-bold text-sm rounded-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
