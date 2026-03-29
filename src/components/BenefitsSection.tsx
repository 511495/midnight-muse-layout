const benefits = [
  {
    number: "01",
    title: "Mental Clarity",
    description: "Strip away the noise. Develop laser-sharp focus and make decisions with unwavering confidence.",
  },
  {
    number: "02",
    title: "Daily Discipline",
    description: "Build systems that compound. Replace motivation with habits that run on autopilot — the right kind.",
  },
  {
    number: "03",
    title: "Strategic Growth",
    description: "Stop grinding aimlessly. Learn to leverage your time, energy, and attention for maximum impact.",
  },
  {
    number: "04",
    title: "Inner Authority",
    description: "Become the person who doesn't need permission. Cultivate unshakeable self-trust and presence.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-32 md:py-44 border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-body uppercase tracking-[0.3em] text-primary text-xs mb-6">
            What You Gain
          </p>
          <h2 className="text-display text-4xl md:text-5xl font-light text-foreground">
            Built for the <span className="italic font-medium">Relentless</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-border">
          {benefits.map((benefit) => (
            <div
              key={benefit.number}
              className="bg-background p-10 md:p-14 group hover:bg-card transition-colors duration-500"
            >
              <span className="text-body text-xs text-primary tracking-[0.2em] mb-6 block">
                {benefit.number}
              </span>
              <h3 className="text-display text-2xl md:text-3xl font-light text-foreground mb-4">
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
