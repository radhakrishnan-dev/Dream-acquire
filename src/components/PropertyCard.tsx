import { Link } from "react-router-dom";
import { MapPin, Maximize2, BedDouble, Share2 } from "lucide-react";
import { Property, badgeLabels, badgeColors } from "@/data/properties";
import { toast } from "sonner";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <Link
      to={`/property/${property.id}`}
      className="group block bg-card rounded-lg overflow-hidden shadow-elegant hover:shadow-brand transition-all duration-300 border border-border hover:border-brand/30"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={property.image}
          alt={property.title}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${property.status === "sold" ? "brightness-75" : ""}`}
          loading="lazy"
        />
        {property.status === "sold" && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="absolute top-[40%] -left-[30%] -right-[30%] rotate-[-35deg] bg-destructive/90 text-destructive-foreground py-2 text-center">
              <span className="font-display text-lg font-bold uppercase tracking-[0.2em]">
                Sold Out
              </span>
            </div>
          </div>
        )}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {property.badges.map((badge) => (
            <span
              key={badge}
              className={`px-2.5 py-1 text-[10px] font-body font-bold uppercase tracking-wider rounded ${badgeColors[badge]}`}
            >
              {badgeLabels[badge]}
            </span>
          ))}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            const url = `${window.location.origin}/property/${property.id}`;
            if (navigator.share) {
              navigator.share({ title: property.title, url });
            } else {
              navigator.clipboard.writeText(url);
              toast.success("Link copied to clipboard!");
            }
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface-dark/70 hover:bg-surface-dark text-white flex items-center justify-center transition-colors z-10"
          aria-label="Share property"
        >
          <Share2 className="w-4 h-4" />
        </button>
        <div className="absolute bottom-3 right-3">
          <span className="px-3 py-1.5 gradient-brand text-primary-foreground font-body font-bold text-sm rounded">
            {property.price}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-brand transition-colors mb-2">
          {property.title}
        </h3>
        <div className="flex items-center gap-1.5 text-muted-foreground text-sm font-body mb-3">
          <MapPin className="w-3.5 h-3.5 text-brand" />
          {property.location}
        </div>
        <div className="flex items-center gap-4 text-sm font-body text-muted-foreground border-t border-border pt-3">
          {property.bhk && (
            <div className="flex items-center gap-1.5">
              <BedDouble className="w-4 h-4 text-brand/70" />
              {property.bhk}
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-4 h-4 text-brand/70" />
            {property.sqft} sq.ft
          </div>
          <span className="ml-auto text-xs uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-muted">
            {property.type.replace("-", " ")}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
