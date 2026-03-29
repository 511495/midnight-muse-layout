import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Dark mountain landscape"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-background/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-body uppercase tracking-[0.35em] text-muted-foreground text-xs md:text-sm mb-8">
          Elevate Your Mind
        </p>
        <h1 className="text-display text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] mb-8 text-foreground">
          Break Your<br />
          <span className="gold-gradient font-medium">Default Mode.</span>
        </h1>
        <p className="text-body text-base md:text-lg text-secondary-foreground font-light max-w-xl mx-auto mb-12 leading-relaxed">
          Stop living on autopilot. Take control of your life.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-10 py-4 bg-primary text-primary-foreground text-body text-sm uppercase tracking-[0.2em] font-medium hover:opacity-90 transition-opacity">
            Explore Now
          </button>
          <button className="px-10 py-4 border border-border text-foreground text-body text-sm uppercase tracking-[0.2em] font-light hover:border-primary/50 transition-colors">
            Learn More
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-muted-foreground/40" />
      </div>
    </section>
  );
};

export default HeroSection;
