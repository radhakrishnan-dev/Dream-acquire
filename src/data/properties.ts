import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

export type PropertyType = "flat" | "land" | "villa" | "duplex" | "individual-house";
export type BadgeType = "own" | "collab" | "new-launch" | "sold-out" | "limited-units";
export type PropertyStatus = "available" | "sold" | "upcoming";

export interface Property {
  id: string;
  title: string;
  location: string;
  type: PropertyType;
  bhk?: string;
  sqft: number;
  price: string;
  priceValue: number;
  status: PropertyStatus;
  badges: BadgeType[];
  image: string;
  images: string[];
  description: string;
  amenities: string[];
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Dream Acquire Premium Villa",
    location: "Porur, Chennai",
    type: "villa",
    bhk: "4 BHK",
    sqft: 2800,
    price: "₹1.85 Cr",
    priceValue: 18500000,
    status: "available",
    badges: ["own", "new-launch"],
    image: hero1,
    images: [hero1, hero2, hero3],
    description: "Luxurious 4 BHK villa with modern architecture, premium fittings, and landscaped gardens. Located in the heart of Porur with excellent connectivity.",
    amenities: ["Swimming Pool", "Gym", "Clubhouse", "24/7 Security", "Power Backup", "Rainwater Harvesting", "Children's Play Area", "Landscaped Gardens"],
  },
  {
    id: "2",
    title: "Skyline Residency",
    location: "Iyyapanthangal, Chennai",
    type: "flat",
    bhk: "3 BHK",
    sqft: 1650,
    price: "₹92 Lakhs",
    priceValue: 9200000,
    status: "available",
    badges: ["own", "limited-units"],
    image: hero2,
    images: [hero2, hero1, hero3],
    description: "Premium 3 BHK flats with spacious layouts and modern amenities. CMDA approved with clear documentation.",
    amenities: ["Lift", "Car Parking", "Generator", "Security", "Gym", "Children's Play Area"],
  },
  {
    id: "3",
    title: "Green Valley Plots",
    location: "Mangadu, Chennai",
    type: "land",
    sqft: 1200,
    price: "₹35 Lakhs",
    priceValue: 3500000,
    status: "available",
    badges: ["own", "new-launch"],
    image: hero3,
    images: [hero3, hero1, hero2],
    description: "CMDA approved residential plots with all amenities. Perfect for building your dream home in a serene environment.",
    amenities: ["CMDA Approved", "Clear Title", "Road Access", "Water Supply", "Electricity", "Drainage"],
  },
  {
    id: "4",
    title: "Royal Duplex Homes",
    location: "Kattupakkam, Chennai",
    type: "duplex",
    bhk: "3 BHK",
    sqft: 2200,
    price: "₹1.2 Cr",
    priceValue: 12000000,
    status: "available",
    badges: ["collab", "new-launch"],
    image: hero1,
    images: [hero1, hero2, hero3],
    description: "Elegant duplex homes with independent living spaces, modern kitchen, and premium flooring. Collaboration project with premium specifications.",
    amenities: ["Car Parking", "Terrace Garden", "Modular Kitchen", "Security", "Power Backup"],
  },
  {
    id: "5",
    title: "Heritage Individual House",
    location: "Poonamallee, Chennai",
    type: "individual-house",
    bhk: "3 BHK",
    sqft: 1800,
    price: "₹95 Lakhs",
    priceValue: 9500000,
    status: "sold",
    badges: ["own", "sold-out"],
    image: hero2,
    images: [hero2, hero1, hero3],
    description: "Beautifully constructed individual house with premium fittings and spacious rooms.",
    amenities: ["Car Parking", "Garden", "Modular Kitchen", "CCTV", "Bore Well"],
  },
  {
    id: "6",
    title: "Sunrise Apartments",
    location: "Chrompet, Chennai",
    type: "flat",
    bhk: "2 BHK",
    sqft: 1100,
    price: "₹55 Lakhs",
    priceValue: 5500000,
    status: "available",
    badges: ["collab"],
    image: hero2,
    images: [hero2, hero3, hero1],
    description: "Affordable 2 BHK apartments with excellent ventilation and connectivity. Near railway station and bus stand.",
    amenities: ["Lift", "Car Parking", "Security", "Rainwater Harvesting"],
  },
  {
    id: "7",
    title: "Lakewood Villa Plots",
    location: "Kundrathur, Chennai",
    type: "land",
    sqft: 2400,
    price: "₹72 Lakhs",
    priceValue: 7200000,
    status: "available",
    badges: ["own", "limited-units"],
    image: hero3,
    images: [hero3, hero2, hero1],
    description: "Premium villa plots near Kundrathur lake with scenic views. Gated community with all amenities.",
    amenities: ["Gated Community", "DTCP Approved", "24/7 Security", "Club House", "Park"],
  },
  {
    id: "8",
    title: "Urban Nest Flats",
    location: "Porur, Chennai",
    type: "flat",
    bhk: "2 BHK",
    sqft: 980,
    price: "₹48 Lakhs",
    priceValue: 4800000,
    status: "upcoming",
    badges: ["own", "new-launch"],
    image: hero2,
    images: [hero2, hero1, hero3],
    description: "Upcoming affordable 2 BHK flats with modern design. Pre-launch offer available.",
    amenities: ["Lift", "Parking", "Generator", "Children's Play Area"],
  },
];

export const locations = [
  "Porur",
  "Iyyapanthangal",
  "Mangadu",
  "Kattupakkam",
  "Poonamallee",
  "Chrompet",
  "Kundrathur",
];

export const propertyTypes: { value: PropertyType; label: string }[] = [
  { value: "flat", label: "Flats" },
  { value: "land", label: "Lands" },
  { value: "villa", label: "Villas" },
  { value: "duplex", label: "Duplex Houses" },
  { value: "individual-house", label: "Individual Houses" },
];

export const badgeLabels: Record<BadgeType, string> = {
  own: "Dream Acquire",
  collab: "Collaboration",
  "new-launch": "New Launch",
  "sold-out": "Sold Out",
  "limited-units": "Limited Units",
};

export const badgeColors: Record<BadgeType, string> = {
  own: "bg-brand text-primary-foreground",
  collab: "bg-surface-dark text-primary-foreground",
  "new-launch": "bg-emerald-600 text-background",
  "sold-out": "bg-destructive text-background",
  "limited-units": "bg-orange-500 text-background",
};
