import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { locations, propertyTypes } from "@/data/properties";
import { useProperties } from "@/hooks/useProperties";
import PropertyCard from "@/components/PropertyCard";
import SectionHeading from "@/components/SectionHeading";

const Properties = () => {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get("location") || "");
  const [selectedType, setSelectedType] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const { properties, loading } = useProperties();

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.location.toLowerCase().includes(search.toLowerCase())) return false;
      if (selectedLocation && !p.location.toLowerCase().includes(selectedLocation.toLowerCase())) return false;
      if (selectedType && p.type !== selectedType) return false;
      if (selectedStatus && p.status !== selectedStatus) return false;
      return true;
    });
  }, [properties, search, selectedLocation, selectedType, selectedStatus]);

  return (
    <div className="pt-20">
      <section className="py-16 bg-surface-dark">
        <div className="container mx-auto px-4">
          <SectionHeading title="Our Properties" subtitle="Explore premium real estate across Chennai" light />
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-foreground/40" />
            <input
              type="text"
              placeholder="Search by property name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-12 py-4 rounded-lg bg-surface-darker border border-primary-foreground/10 text-primary-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-brand/50 placeholder:text-primary-foreground/30"
            />
            <button onClick={() => setShowFilters(!showFilters)} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-light">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
          {showFilters && (
            <div className="max-w-2xl mx-auto mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className="px-4 py-3 rounded-md bg-surface-darker border border-primary-foreground/10 text-primary-foreground/80 font-body text-sm focus:outline-none focus:ring-2 focus:ring-brand/50">
                <option value="">All Locations</option>
                {locations.map((loc) => (<option key={loc} value={loc}>{loc}</option>))}
              </select>
              <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)} className="px-4 py-3 rounded-md bg-surface-darker border border-primary-foreground/10 text-primary-foreground/80 font-body text-sm focus:outline-none focus:ring-2 focus:ring-brand/50">
                <option value="">All Types</option>
                {propertyTypes.map((t) => (<option key={t.value} value={t.value}>{t.label}</option>))}
              </select>
              <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className="px-4 py-3 rounded-md bg-surface-darker border border-primary-foreground/10 text-primary-foreground/80 font-body text-sm focus:outline-none focus:ring-2 focus:ring-brand/50">
                <option value="">All Status</option>
                <option value="available">Available</option>
                <option value="sold">Sold</option>
                <option value="upcoming">Upcoming</option>
              </select>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="container mx-auto px-4">
          {loading ? (
            <p className="text-center text-muted-foreground font-body">Loading properties...</p>
          ) : (
            <>
              <p className="font-body text-sm text-muted-foreground mb-6">{filtered.length} properties found</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((property) => (<PropertyCard key={property.id} property={property} />))}
              </div>
              {filtered.length === 0 && (
                <div className="text-center py-16">
                  <p className="font-display text-2xl text-muted-foreground">No properties found</p>
                  <p className="font-body text-sm text-muted-foreground mt-2">Try adjusting your filters</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Properties;
