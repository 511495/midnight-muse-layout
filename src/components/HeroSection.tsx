import heroBg from "@/assets/hero-bg.jpg";
import logoWhite from "@/assets/logo-white.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Cinematic dark landscape"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-background/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />

      {/* Navbar */}
      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 md:px-16 py-6">
        <img src={logoWhite} alt="WorldContent" className="h-12 md:h-14 w-auto" />
        <div className="hidden md:flex items-center gap-10">
          {["Services", "Products", "About", "Contact"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-body text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>
        <button className="px-6 py-2.5 border border-primary/30 text-primary text-body text-xs uppercase tracking-[0.2em] hover:bg-primary/10 transition-colors duration-300">
          Get Started
        </button>
      </nav>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p className="text-body uppercase tracking-[0.4em] text-primary text-xs md:text-sm mb-10 opacity-80">
          Digital Systems for the Ambitious
        </p>
        <h1 className="text-display text-5xl md:text-7xl lg:text-[6.5rem] font-light leading-[0.9] mb-8 text-foreground">
          Build. Scale.<br />
          <span className="gold-gradient font-semibold">Dominate.</span>
        </h1>
        <p className="text-body text-base md:text-lg text-secondary-foreground font-light max-w-2xl mx-auto mb-14 leading-relaxed">
          WorldContent helps you build digital systems that generate growth, income, and control.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-10 py-4 bg-primary text-primary-foreground text-body text-sm uppercase tracking-[0.2em] font-medium hover:opacity-90 transition-opacity duration-300">
            Start Now
          </button>
          <button className="px-10 py-4 border border-border text-foreground text-body text-sm uppercase tracking-[0.2em] font-light hover:border-primary/40 transition-colors duration-300">
            Explore Services
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="text-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-muted-foreground/40 to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
