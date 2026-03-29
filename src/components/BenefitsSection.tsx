import { Shield, TrendingUp, Zap, Maximize } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    number: "01",
    title: "Control",
    description: "Own your systems, your data, and your outcomes. No dependency on third parties or algorithms.",
  },
  {
    icon: TrendingUp,
    number: "02",
    title: "Growth",
    description: "Compound your efforts. Every system we build is designed to accelerate — not plateau.",
  },
  {
    icon: Zap,
    number: "03",
    title: "Automation",
    description: "Remove yourself from repetitive tasks. Build once, run forever. Scale without hiring.",
  },
  {
    icon: Maximize,
    number: "04",
    title: "Scalability",
    description: "From one customer to ten thousand. Architecture that grows with your ambition.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-32 md:py-44 border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20 md:mb-28">
          <p className="text-body uppercase tracking-[0.35em] text-primary text-xs mb-6">
            Why WorldContent
          </p>
          <h2 className="text-display text-4xl md:text-5xl lg:text-6xl font-light text-foreground">
            The Unfair <span className="italic font-medium">Advantage</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.number}
              className="border border-border/50 p-8 md:p-10 hover:border-primary/20 hover:bg-card transition-all duration-700 group text-center"
            >
              <benefit.icon className="w-5 h-5 text-primary mx-auto mb-6 stroke-[1.5]" />
              <span className="text-body text-[10px] text-primary tracking-[0.3em] mb-4 block">
                {benefit.number}
              </span>
              <h3 className="text-display text-xl md:text-2xl font-light text-foreground mb-4">
                {benefit.title}
              </h3>
              <p className="text-body text-sm text-muted-foreground font-light leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
