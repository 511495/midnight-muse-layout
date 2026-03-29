const stats = [
  { value: "10,000+", label: "Readers Worldwide" },
  { value: "4.9", label: "Average Rating" },
  { value: "30+", label: "Countries Reached" },
  { value: "100%", label: "Satisfaction Rate" },
];

const TrustSection = () => {
  return (
    <section className="py-24 md:py-32 border-t border-b border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-display text-3xl md:text-4xl font-light gold-gradient mb-2">
                {stat.value}
              </p>
              <p className="text-body text-xs uppercase tracking-[0.25em] text-muted-foreground">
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
