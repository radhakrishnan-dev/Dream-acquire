import { motion } from "framer-motion";
import { Hammer, Shield, Droplets, Bug, Layers } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const specs = [
  { icon: Layers, title: "Basement Formation", desc: "PCC (1:4:8) with M-sand, rubble stone masonry with CM (1:6) for foundation, DPC with cement concrete (1:2:4)." },
  { icon: Hammer, title: "RCC Structure", desc: "Column, beam, and slab system using M20 grade concrete with Fe500 TMT steel reinforcement bars." },
  { icon: Bug, title: "Anti-Termite Treatment", desc: "Chemical treatment applied around the foundation and plinth area to protect from termite damage." },
  { icon: Droplets, title: "Waterproofing System", desc: "Dr. Fixit waterproofing for wet areas, terrace, and external walls with 10-year warranty." },
  { icon: Shield, title: "Quality Assurance", desc: "Multi-stage quality inspection at every phase of construction ensuring premium durability." },
];

const materials = [
  { category: "Cement", items: ["UltraTech Cement", "Coromandel Cement", "Dalmia Cement"] },
  { category: "Steel", items: ["ARS Steel", "Pulkit TMT"] },
  { category: "Tiles", items: ["KAG Tiles", "ANUJ Tiles"] },
  { category: "Windows", items: ["UPVC Windows"] },
  { category: "Locks", items: ["Godrej Locks"] },
  { category: "Electrical", items: ["Finolex Wiring"] },
  { category: "Sanitary", items: ["Parryware Fittings"] },
  { category: "Paints", items: ["Asian Paints"] },
];

const paymentStages = [
  { stage: "Booking Advance", percent: 10 },
  { stage: "Basement Completion", percent: 20 },
  { stage: "Ground Floor Completion", percent: 20 },
  { stage: "First Floor Completion", percent: 20 },
  { stage: "Plastering", percent: 15 },
  { stage: "Flooring & Plumbing", percent: 10 },
  { stage: "Final Completion", percent: 5 },
];

const Construction = () => {
  return (
    <div className="pt-20">
      <section className="py-20 bg-surface-dark text-center">
        <div className="container mx-auto px-4">
          <p className="text-brand-light font-body text-sm tracking-[0.3em] uppercase mb-4">Dream Acquire Construction</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Construction Services</h1>
          <div className="w-16 h-0.5 bg-brand mx-auto mb-6" />
          <div className="inline-block px-10 py-6 rounded-lg bg-surface-darker border border-primary-foreground/10">
            <p className="text-primary-foreground/50 font-body text-xs tracking-wider uppercase mb-1">Starting From</p>
            <p className="font-display text-4xl font-bold text-brand-light">₹2,299 <span className="text-lg text-brand-light/60">/ sq.ft</span></p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="container mx-auto px-4">
          <SectionHeading title="Construction Specifications" subtitle="Every detail engineered for excellence" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {specs.map((spec, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-lg bg-card border border-border shadow-elegant">
                <spec.icon className="w-10 h-10 text-brand mb-4" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{spec.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{spec.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface-dark">
        <div className="container mx-auto px-4">
          <SectionHeading title="Premium Materials Used" subtitle="Only trusted brands for lasting quality" light />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {materials.map((mat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="p-5 rounded-lg bg-surface-darker border border-primary-foreground/10 text-center">
                <p className="text-brand-light font-body text-xs tracking-wider uppercase mb-2">{mat.category}</p>
                {mat.items.map((item) => (
                  <p key={item} className="text-primary-foreground/80 font-body text-sm">{item}</p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionHeading title="Payment Plan" subtitle="Flexible payment stages aligned with construction progress" />
          <div className="max-w-2xl mx-auto space-y-4">
            {paymentStages.map((stage, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border">
                <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center shrink-0">
                  <span className="font-display text-lg font-bold text-brand">{stage.percent}%</span>
                </div>
                <div className="flex-1">
                  <p className="font-body text-sm font-semibold text-foreground">{stage.stage}</p>
                </div>
                <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-brand rounded-full" style={{ width: `${stage.percent * 5}%` }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Construction;
