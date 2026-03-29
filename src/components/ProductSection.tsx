import ebookMockup from "@/assets/ebook-mockup.png";

const ProductSection = () => {
  return (
    <section className="py-32 md:py-44">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-8 bg-primary/5 rounded-full blur-3xl" />
              <img
                src={ebookMockup}
                alt="Premium ebook"
                loading="lazy"
                width={800}
                height={1024}
                className="relative w-72 md:w-96 drop-shadow-2xl"
              />
            </div>
          </div>

          <div>
            <p className="text-body uppercase tracking-[0.3em] text-primary text-xs mb-6">
              The Blueprint
            </p>
            <h2 className="text-display text-4xl md:text-5xl font-light leading-tight mb-8 text-foreground">
              Reprogram Your<br />
              <span className="font-medium italic">Mindset</span>
            </h2>
            <p className="text-body text-secondary-foreground font-light leading-relaxed mb-8">
              A carefully curated guide designed for those who refuse to settle. 
              Packed with actionable strategies, mental frameworks, and real-world 
              principles that separate the exceptional from the ordinary.
            </p>
            <ul className="space-y-4 mb-10">
              {["150+ pages of refined content", "Actionable frameworks & templates", "Lifetime access & updates"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-body text-sm text-secondary-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="px-10 py-4 bg-primary text-primary-foreground text-body text-sm uppercase tracking-[0.2em] font-medium hover:opacity-90 transition-opacity">
              Get Instant Access
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
