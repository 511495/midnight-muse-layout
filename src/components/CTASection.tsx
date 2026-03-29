const CTASection = () => {
  return (
    <section className="py-32 md:py-44">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="w-16 h-px bg-primary mx-auto mb-16" />
        <h2 className="text-display text-4xl md:text-6xl font-light leading-tight text-foreground mb-8">
          Your Future Self<br />
          <span className="gold-gradient font-medium italic">Is Waiting.</span>
        </h2>
        <p className="text-body text-secondary-foreground font-light text-base md:text-lg leading-relaxed mb-12 max-w-lg mx-auto">
          The gap between where you are and where you want to be is one decision. Make it now.
        </p>
        <button className="px-12 py-5 bg-primary text-primary-foreground text-body text-sm uppercase tracking-[0.25em] font-medium hover:opacity-90 transition-opacity gold-glow">
          Start Your Transformation
        </button>
      </div>
    </section>
  );
};

export default CTASection;
