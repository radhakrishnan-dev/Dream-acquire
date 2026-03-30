import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Maximize2, BedDouble, ArrowLeft, Check, Share2 } from "lucide-react";
import { toast } from "sonner";
import { badgeLabels, badgeColors } from "@/data/properties";
import { useProperty } from "@/hooks/useProperties";
import LeadCaptureModal from "@/components/LeadCaptureModal";

const PropertyDetail = () => {
  const { id } = useParams();
  const { property, loading } = useProperty(id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showLead, setShowLead] = useState(false);

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground font-body">Loading...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-3xl mb-4">Property Not Found</h2>
          <Link to="/properties" className="text-brand font-body text-sm hover:underline">Back to Properties</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4 py-8">
        <Link to="/properties" className="inline-flex items-center gap-2 text-muted-foreground font-body text-sm hover:text-brand mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Properties
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="rounded-lg overflow-hidden aspect-[4/3] mb-3">
              <img src={property.images[selectedImage]} alt={property.title} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {property.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`rounded-md overflow-hidden aspect-[4/3] border-2 transition-colors ${i === selectedImage ? "border-brand" : "border-transparent"}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {property.badges.map((badge) => (
                <span key={badge} className={`px-3 py-1 text-xs font-body font-bold uppercase tracking-wider rounded ${badgeColors[badge]}`}>
                  {badgeLabels[badge]}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between mb-3">
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">{property.title}</h1>
              <button
                onClick={() => {
                  const url = `${window.location.origin}/property/${property.id}`;
                  if (navigator.share) {
                    navigator.share({ title: property.title, url });
                  } else {
                    navigator.clipboard.writeText(url);
                    toast.success("Link copied to clipboard!");
                  }
                }}
                className="shrink-0 w-10 h-10 rounded-full bg-muted hover:bg-accent text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
                aria-label="Share property"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground font-body text-sm mb-4">
              <MapPin className="w-4 h-4 text-brand" />
              {property.location}
            </div>

            <p className="font-display text-3xl font-bold text-brand mb-6">{property.price}</p>

            <div className="flex gap-6 mb-6 pb-6 border-b border-border">
              {property.bhk && (
                <div className="flex items-center gap-2 font-body text-sm">
                  <BedDouble className="w-5 h-5 text-brand" />
                  <span>{property.bhk}</span>
                </div>
              )}
              <div className="flex items-center gap-2 font-body text-sm">
                <Maximize2 className="w-5 h-5 text-brand" />
                <span>{property.sqft} sq.ft</span>
              </div>
              <span className="px-3 py-1 text-xs font-body font-semibold uppercase tracking-wider bg-muted rounded">
                {property.type.replace("-", " ")}
              </span>
            </div>

            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">{property.description}</p>

            <h3 className="font-display text-lg font-semibold text-foreground mb-3">Amenities</h3>
            <div className="grid grid-cols-2 gap-2 mb-8">
              {property.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-2 font-body text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-brand" />
                  {amenity}
                </div>
              ))}
            </div>

            {/* Google Maps Embed */}
            {(property as any).map_embed_url && (
              <div className="mb-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-3">Location on Map</h3>
                <div className="rounded-lg overflow-hidden border border-border">
                  <iframe
                    src={(property as any).map_embed_url}
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Property location"
                  />
                </div>
              </div>
            )}

            <button
              onClick={() => setShowLead(true)}
              className="w-full py-4 gradient-brand text-primary-foreground font-body font-bold text-sm rounded-md hover:opacity-90 transition-opacity"
            >
              I'm Interested
            </button>
          </div>
        </div>
      </div>

      <LeadCaptureModal property={property} isOpen={showLead} onClose={() => setShowLead(false)} />
    </div>
  );
};

export default PropertyDetail;
