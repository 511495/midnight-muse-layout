const stats = [
  { value: "10,000+", label: "Active Users" },
  { value: "€2.4M+", label: "Revenue Generated" },
  { value: "350+", label: "Projects Built" },
  { value: "40+", label: "Countries" },
];

const TrustSection = () => {
  return (
    <section className="py-20 md:py-28 border-t border-b border-border/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-display text-3xl md:text-4xl lg:text-5xl font-light gold-gradient mb-3">
                {stat.value}
              </p>
              <p className="text-body text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
