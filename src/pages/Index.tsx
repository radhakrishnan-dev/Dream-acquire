import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight, Phone, ArrowRight, MapPin, Users, Hammer, Car, Scale,
  GraduationCap, Hospital, Train, TreePine, AlertTriangle, CalendarCheck, MessageCircle
} from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import { useProperties } from "@/hooks/useProperties";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import PropertyCard from "@/components/PropertyCard";
import SectionHeading from "@/components/SectionHeading";
import HomepageLeadForm from "@/components/HomepageLeadForm";

const heroSlides = [
  { image: hero1, title: "Luxury Villas", subtitle: "Experience premium living in Chennai's finest locations" },
  { image: hero2, title: "Premium Apartments", subtitle: "Modern flats with world-class amenities" },
  { image: hero3, title: "CMDA Approved Plots", subtitle: "Invest in your future with clear-title lands" },
];

const trustPoints = [
  { icon: Users, title: "100+ Happy Families", desc: "Trusted by over a hundred families across Chennai" },
  { icon: Hammer, title: "Quality Construction", desc: "Premium materials — UltraTech, ARS Steel, Asian Paints" },
  { icon: MapPin, title: "Prime Locations", desc: "Near main roads with excellent connectivity" },
  { icon: Car, title: "Car Parking & Lift", desc: "Modern amenities with dedicated parking and lift access" },
  { icon: Scale, title: "Clear Legal Support", desc: "CMDA/DTCP approved with full bank loan assistance" },
];

const locationAdvantages = [
  { icon: GraduationCap, title: "Near Schools", desc: "Top CBSE & State board schools within 2 km" },
  { icon: Hospital, title: "Near Hospitals", desc: "Multi-specialty hospitals minutes away" },
  { icon: Train, title: "Easy IT Hub Access", desc: "Smooth connectivity to OMR / IT Corridor" },
  { icon: TreePine, title: "Peaceful Living", desc: "Quiet residential area away from city noise" },
];

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { properties } = useProperties();
  const { settings } = useSiteSettings();

  const urgencyEnabled = (settings as any)?.urgency_enabled ?? false;
  const urgencyMessage = (settings as any)?.urgency_message || "Only 1 Unit Left – Premium Flat in a Fast-Developing Area";

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const featured = properties.filter((p) => p.status === "available").slice(0, 4);

  const whatsappMsg = encodeURIComponent("Hi, I'm interested in your property. Please share details.");

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] md:h-screen overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img src={heroSlides[currentSlide].image} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-surface-dark/60" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-4">
            <motion.div
              key={`text-${currentSlide}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="max-w-2xl"
            >
              <p className="text-brand-light font-body text-xs md:text-sm tracking-[0.3em] uppercase mb-2 md:mb-4">Dream Acquire Builders & Promoters</p>
              <h1 className="font-display text-2xl md:text-6xl font-bold text-white mb-2 md:mb-4">
                Your Dream Home in Chennai Starts Here
              </h1>
              <p className="text-white/70 font-body text-sm md:text-lg mb-2 md:mb-3">{heroSlides[currentSlide].subtitle}</p>
              <p className="text-brand-light/80 font-display italic text-base md:text-xl mb-4 md:mb-8">"Building Dreams, Brick by Brick"</p>
              <div className="flex flex-wrap gap-3 md:gap-4">
                <Link
                  to="/properties"
                  className="inline-flex items-center gap-2 px-5 md:px-8 py-3 md:py-4 gradient-brand text-white font-body font-bold text-xs md:text-sm tracking-wide rounded-md hover:opacity-90 transition-opacity"
                >
                  Explore Properties <ChevronRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+918667630701"
                  className="inline-flex items-center gap-2 px-5 md:px-8 py-3 md:py-4 border-2 border-white/50 text-white font-body font-bold text-xs md:text-sm tracking-wide rounded-md hover:bg-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4" /> Contact Us
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${i === currentSlide ? "bg-brand w-8" : "bg-white/40"}`}
            />
          ))}
        </div>
      </section>

      {/* Urgency Banner */}
      {urgencyEnabled && (
        <section className="py-4 md:py-6 gradient-brand">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 text-center">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-white animate-pulse" />
                <p className="font-display text-sm md:text-xl font-bold text-white">
                  {urgencyMessage}
                </p>
              </div>
              <a
                href={`https://wa.me/918667630701?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 bg-white text-brand font-body font-bold text-xs md:text-sm rounded-md hover:bg-white/90 transition-colors shrink-0"
              >
                Grab It Now <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Featured Properties */}
      <section className="py-14 md:py-20 bg-surface">
        <div className="container mx-auto px-4">
          <SectionHeading title="Available Projects & Listings" subtitle="Handpicked premium properties across Chennai" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 text-brand font-body font-semibold text-sm hover:underline"
            >
              View All Properties <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us (Trust Section) */}
      <section className="py-14 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading title="Why Choose Dream Acquire" subtitle="Trusted by hundreds of families across Chennai" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-6">
            {trustPoints.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-3 md:p-6 rounded-lg bg-card border border-border shadow-elegant text-center hover:border-brand/30 hover:shadow-brand transition-all"
              >
                <item.icon className="w-7 h-7 md:w-10 md:h-10 text-brand mx-auto mb-2 md:mb-4" />
                <h3 className="font-display text-xs md:text-base text-foreground mb-1 md:mb-2">{item.title}</h3>
                <p className="font-body text-[10px] md:text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Advantages */}
      <section className="py-14 md:py-20 bg-surface">
        <div className="container mx-auto px-4">
          <SectionHeading title="Location Advantages" subtitle="Everything you need, just minutes away" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 max-w-4xl mx-auto">
            {locationAdvantages.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-4 md:p-6 rounded-lg bg-card border border-border shadow-elegant text-center"
              >
                <item.icon className="w-8 h-8 md:w-10 md:h-10 text-brand mx-auto mb-2 md:mb-3" />
                <h3 className="font-display text-xs md:text-base font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="font-body text-[10px] md:text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          {/* Google Maps Embeds from properties */}
          {featured.filter((p: any) => p.map_embed_url).length > 0 ? (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {featured.filter((p: any) => p.map_embed_url).map((p: any) => (
                <div key={p.id} className="rounded-lg overflow-hidden border border-border shadow-elegant">
                  <iframe
                    src={p.map_embed_url}
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map - ${p.title}`}
                  />
                  <div className="p-3 bg-card">
                    <p className="font-body text-sm font-semibold text-foreground">{p.title}</p>
                    <p className="font-body text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{p.location}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 max-w-4xl mx-auto rounded-lg overflow-hidden border border-border shadow-elegant">
              <div className="bg-muted flex items-center justify-center h-48 md:h-72">
                <div className="text-center">
                  <MapPin className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
                  <p className="font-body text-sm text-muted-foreground">Google Maps – Property Locations</p>
                  <p className="font-body text-xs text-muted-foreground/60">Add map URLs in admin to display here</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lead Capture Form */}
      <section className="py-14 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading title="Get Property Details" subtitle="Fill in your details and we'll reach out with the best options" />
          <div className="max-w-lg mx-auto">
            <HomepageLeadForm />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 md:py-20 bg-surface-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={hero1} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-display text-2xl md:text-5xl font-bold text-white mb-4">Ready to Find Your Dream Property?</h2>
          <p className="font-body text-white/60 mb-8 max-w-xl mx-auto text-sm">
            Take the next step — book a visit, call us, or chat instantly on WhatsApp.
          </p>
          <div className="flex flex-wrap gap-3 md:gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 gradient-brand text-white font-body font-bold text-xs md:text-sm rounded-md hover:opacity-90 transition-opacity"
            >
              <CalendarCheck className="w-4 h-4" /> Book Your Site Visit
            </Link>
            <a
              href="tel:+918667630701"
              className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-white/10 border border-white/30 text-white font-body font-bold text-xs md:text-sm rounded-md hover:bg-white/20 transition-colors"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <a
              href={`https://wa.me/918667630701?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-emerald-500 text-white font-body font-bold text-xs md:text-sm rounded-md hover:bg-emerald-600 transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </a>
            <a
              href="#lead-form"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#lead-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 border border-white/30 text-white font-body font-bold text-xs md:text-sm rounded-md hover:bg-white/10 transition-colors"
            >
              Quick Contact Form
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
