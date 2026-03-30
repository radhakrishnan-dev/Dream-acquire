import { useProperties } from "@/hooks/useProperties";
import PropertyCard from "@/components/PropertyCard";
import SectionHeading from "@/components/SectionHeading";

const SoldProperties = () => {
  const { properties, loading } = useProperties();
  const sold = properties.filter((p) => p.status === "sold");

  return (
    <div className="pt-20">
      <section className="py-16 bg-surface-dark">
        <div className="container mx-auto px-4">
          <SectionHeading title="Sold Properties" subtitle="Successfully completed and handed over projects" light />
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div className="container mx-auto px-4">
          {loading ? (
            <p className="text-center text-muted-foreground font-body">Loading...</p>
          ) : sold.length > 0 ? (
            <>
              <p className="font-body text-sm text-muted-foreground mb-6">{sold.length} sold {sold.length === 1 ? "property" : "properties"}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sold.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <p className="font-display text-2xl text-muted-foreground">No sold properties yet</p>
              <p className="font-body text-sm text-muted-foreground mt-2">Check back later for completed projects</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default SoldProperties;
