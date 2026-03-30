import { useProperties } from "@/hooks/useProperties";
import PropertyCard from "@/components/PropertyCard";
import SectionHeading from "@/components/SectionHeading";

const Projects = () => {
  const { properties, loading } = useProperties();
  const available = properties.filter((p) => p.status === "available");
  const sold = properties.filter((p) => p.status === "sold");
  const upcoming = properties.filter((p) => p.status === "upcoming");

  return (
    <div className="pt-20">
      <section className="py-16 bg-surface-dark">
        <div className="container mx-auto px-4">
          <SectionHeading title="Our Projects" subtitle="Explore our ongoing, upcoming, and completed projects" light />
        </div>
      </section>

      {loading ? (
        <section className="py-16 bg-surface">
          <div className="container mx-auto px-4 text-center">
            <p className="text-muted-foreground font-body">Loading projects...</p>
          </div>
        </section>
      ) : (
        <>
          {upcoming.length > 0 && (
            <section className="py-16 bg-surface">
              <div className="container mx-auto px-4">
                <h3 className="font-display text-2xl font-bold text-foreground mb-8">Upcoming Projects</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcoming.map((p) => <PropertyCard key={p.id} property={p} />)}
                </div>
              </div>
            </section>
          )}

          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <h3 className="font-display text-2xl font-bold text-foreground mb-8">Ongoing Projects</h3>
              {available.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {available.map((p) => <PropertyCard key={p.id} property={p} />)}
                </div>
              ) : (
                <p className="text-muted-foreground font-body text-center py-8">No ongoing projects at the moment.</p>
              )}
            </div>
          </section>

          {sold.length > 0 && (
            <section className="py-16 bg-surface">
              <div className="container mx-auto px-4">
                <h3 className="font-display text-2xl font-bold text-foreground mb-8">Sold Projects</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sold.map((p) => <PropertyCard key={p.id} property={p} />)}
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default Projects;
