import ebookMockup from "@/assets/ebook-mockup.png";

const products = [
  {
    title: "The Growth Blueprint",
    type: "Ebook",
    description: "150+ pages of actionable strategies to scale your digital presence and revenue.",
  },
  {
    title: "Revenue Automation System",
    type: "System",
    description: "A plug-and-play automation framework that turns leads into revenue on autopilot.",
  },
  {
    title: "Content Domination Kit",
    type: "Toolkit",
    description: "Templates, scripts, and frameworks for creating high-converting content at scale.",
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="py-32 md:py-44 border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center mb-28">
          <div>
            <p className="text-body uppercase tracking-[0.35em] text-primary text-xs mb-6">
              Digital Products
            </p>
            <h2 className="text-display text-4xl md:text-5xl font-light leading-tight text-foreground mb-8">
              Systems That<br />
              <span className="italic font-medium">Work for You</span>
            </h2>
            <p className="text-body text-secondary-foreground font-light leading-relaxed">
              Premium digital products designed for entrepreneurs who want leverage. 
              Every product is battle-tested and built to deliver measurable results.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-12 bg-primary/5 rounded-full blur-3xl" />
              <img
                src={ebookMockup}
                alt="Digital product showcase"
                loading="lazy"
                width={800}
                height={1024}
                className="relative w-64 md:w-80 drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <div
              key={product.title}
              className="border border-border/50 p-8 md:p-10 hover:border-primary/20 transition-colors duration-500 group"
            >
              <span className="text-body text-[10px] uppercase tracking-[0.3em] text-primary mb-4 block">
                {product.type}
              </span>
              <h3 className="text-display text-xl md:text-2xl font-light text-foreground mb-4">
                {product.title}
              </h3>
              <p className="text-body text-sm text-muted-foreground font-light leading-relaxed mb-6">
                {product.description}
              </p>
              <span className="text-body text-xs uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary transition-colors duration-300">
                View Details →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
