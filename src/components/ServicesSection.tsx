import { TrendingUp, ShoppingBag, Zap, Package } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Marketing",
    description: "Performance-driven campaigns that cut through noise. Strategy, content, and execution — built for scale.",
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce",
    description: "End-to-end online stores designed to convert. From product to checkout, every pixel earns its place.",
  },
  {
    icon: Zap,
    title: "Automation",
    description: "Eliminate manual work. We build systems that run 24/7 — so you can focus on what moves the needle.",
  },
  {
    icon: Package,
    title: "Digital Products",
    description: "Ebooks, courses, tools, and templates. Premium digital assets that generate passive revenue streams.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 md:py-44">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20 md:mb-28">
          <p className="text-body uppercase tracking-[0.35em] text-primary text-xs mb-6">
            What We Do
          </p>
          <h2 className="text-display text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
            Services Built for <span className="italic font-medium">Dominance</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-border/30">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-background p-10 md:p-16 group hover:bg-card transition-colors duration-700"
            >
              <service.icon className="w-6 h-6 text-primary mb-8 stroke-[1.5]" />
              <h3 className="text-display text-2xl md:text-3xl font-light text-foreground mb-4">
                {service.title}
              </h3>
              <p className="text-body text-sm text-muted-foreground font-light leading-relaxed">
                {service.description}
              </p>
              <div className="mt-8 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-body text-xs uppercase tracking-[0.2em]">Learn more</span>
                <span className="text-sm">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
