import { motion } from "framer-motion";
import { Award, Users, Home, Calendar, Target, Heart } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import hero1 from "@/assets/hero-1.jpg";

const About = () => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-28 bg-surface-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={hero1} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <p className="text-brand-light font-body text-sm tracking-[0.3em] uppercase mb-4">About Us</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Dream Acquire Builders & Promoters</h1>
          <div className="w-16 h-0.5 bg-brand mx-auto mb-6" />
          <p className="text-brand-light/80 font-display italic text-xl">"Building Dreams, Brick by Brick"</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <SectionHeading title="Our Story" />
          <p className="font-body text-muted-foreground leading-relaxed mb-6">
            Dream Acquire Builders & Promoters is a trusted name in Chennai's real estate landscape. We specialize in delivering premium residential properties including lands, flats, villas, duplex houses, and individual houses across key locations in Chennai.
          </p>
          <p className="font-body text-muted-foreground leading-relaxed">
            Our commitment to quality construction, transparent dealings, and customer satisfaction has made us a preferred choice for homebuyers and investors. With construction starting at just ₹2,299 per sq.ft using premium materials like UltraTech cement, ARS steel, and Asian Paints, we deliver homes that stand the test of time.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <SectionHeading title="Our Values" subtitle="What drives us every day" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Target, title: "Transparency", desc: "Clear documentation, honest pricing, and no hidden charges" },
              { icon: Award, title: "Quality", desc: "Premium materials and rigorous quality checks at every stage" },
              { icon: Heart, title: "Customer First", desc: "Your dream home is our mission — we go the extra mile" },
            ].map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-lg bg-card border border-border shadow-elegant text-center"
              >
                <v.icon className="w-10 h-10 text-brand mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-surface-dark">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Home, num: "50+", label: "Properties Delivered" },
              { icon: Users, num: "200+", label: "Happy Families" },
              { icon: Calendar, num: "10+", label: "Years Experience" },
              { icon: Award, num: "7+", label: "Locations" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <s.icon className="w-8 h-8 text-brand-light mx-auto mb-3" />
                <p className="font-display text-3xl font-bold text-primary-foreground mb-1">{s.num}</p>
                <p className="font-body text-xs text-primary-foreground/60 uppercase tracking-wider">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
