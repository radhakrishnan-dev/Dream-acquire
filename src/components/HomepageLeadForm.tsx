import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Send } from "lucide-react";

const budgetOptions = [
  "Under ₹30 Lakhs",
  "₹30 – ₹50 Lakhs",
  "₹50 – ₹80 Lakhs",
  "₹80 Lakhs – ₹1 Crore",
  "Above ₹1 Crore",
];

const HomepageLeadForm = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast({ title: "Please fill required fields", variant: "destructive" });
      return;
    }

    setLoading(true);
    const { error } = await supabase.from("leads").insert({
      name: name.trim(),
      mobile: phone.trim(),
      email: null,
      source: "homepage_form",
      property_title: [budget, location].filter(Boolean).join(" | ") || null,
    });

    setLoading(false);
    if (error) {
      toast({ title: "Something went wrong", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Thank you!", description: "We'll contact you shortly with the best options." });
      setName(""); setPhone(""); setBudget(""); setLocation("");
    }
  };

  return (
    <form id="lead-form" onSubmit={handleSubmit} className="p-6 md:p-8 rounded-lg bg-card border border-border shadow-elegant space-y-4">
      <div>
        <label className="font-body text-sm font-medium text-foreground mb-1 block">Name *</label>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" required />
      </div>
      <div>
        <label className="font-body text-sm font-medium text-foreground mb-1 block">Phone Number *</label>
        <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile number" type="tel" required />
      </div>
      <div>
        <label className="font-body text-sm font-medium text-foreground mb-1 block">Budget (Optional)</label>
        <Select value={budget} onValueChange={setBudget}>
          <SelectTrigger>
            <SelectValue placeholder="Select your budget range" />
          </SelectTrigger>
          <SelectContent>
            {budgetOptions.map((b) => (
              <SelectItem key={b} value={b}>{b}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div>
        <label className="font-body text-sm font-medium text-foreground mb-1 block">Preferred Location</label>
        <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Porur, OMR, Tambaram" />
      </div>
      <Button type="submit" disabled={loading} className="w-full gradient-brand text-primary-foreground font-body font-bold text-sm py-3">
        <Send className="w-4 h-4 mr-2" />
        {loading ? "Submitting..." : "Get Details Now"}
      </Button>
    </form>
  );
};

export default HomepageLeadForm;
