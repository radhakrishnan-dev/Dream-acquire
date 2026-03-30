import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Property, BadgeType, PropertyType, PropertyStatus } from "@/data/properties";

interface DbProperty {
  id: string;
  title: string;
  location: string;
  type: string;
  bhk: string | null;
  sqft: number;
  price: string;
  price_value: number;
  status: string;
  badges: string[];
  image_url: string | null;
  images: string[];
  description: string | null;
  amenities: string[];
  is_approved: boolean;
}

const mapDbToProperty = (p: DbProperty): Property => ({
  id: p.id,
  title: p.title,
  location: p.location,
  type: p.type as PropertyType,
  bhk: p.bhk || undefined,
  sqft: p.sqft,
  price: p.price,
  priceValue: p.price_value,
  status: p.status as PropertyStatus,
  badges: p.badges as BadgeType[],
  image: p.image_url || p.images?.[0] || "/placeholder.svg",
  images: p.images?.length ? p.images : [p.image_url || "/placeholder.svg"],
  description: p.description || "",
  amenities: p.amenities || [],
});

let cache: Property[] | null = null;

export function useProperties() {
  const [properties, setProperties] = useState<Property[]>(cache || []);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    if (cache) return;
    const fetch = async () => {
      const { data } = await supabase
        .from("properties")
        .select("*")
        .eq("is_approved", true)
        .order("created_at", { ascending: false });
      if (data) {
        const mapped = (data as DbProperty[]).map(mapDbToProperty);
        cache = mapped;
        setProperties(mapped);
      }
      setLoading(false);
    };
    fetch();
  }, []);

  return { properties, loading };
}

export function useProperty(id: string | undefined) {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) { setLoading(false); return; }
    
    // Check cache first
    if (cache) {
      const found = cache.find(p => p.id === id);
      if (found) { setProperty(found); setLoading(false); return; }
    }

    const fetch = async () => {
      const { data } = await supabase
        .from("properties")
        .select("*")
        .eq("id", id)
        .single();
      if (data) setProperty(mapDbToProperty(data as DbProperty));
      setLoading(false);
    };
    fetch();
  }, [id]);

  return { property, loading };
}
