const CTASection = () => {
  return (
    <section className="py-32 md:py-44">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="w-16 h-px bg-primary mx-auto mb-16" />
        <h2 className="text-display text-3xl md:text-5xl lg:text-6xl font-light leading-tight text-foreground mb-8">
          This is where you stop consuming<br />
          <span className="gold-gradient font-medium italic">and start building.</span>
        </h2>
        <p className="text-body text-secondary-foreground font-light text-base md:text-lg leading-relaxed mb-14 max-w-lg mx-auto">
          The world rewards builders. Join thousands who chose to take control of their digital future.
        </p>
        <button className="px-14 py-5 bg-primary text-primary-foreground text-body text-sm uppercase tracking-[0.25em] font-medium hover:opacity-90 transition-opacity duration-300 gold-glow">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default CTASection;
