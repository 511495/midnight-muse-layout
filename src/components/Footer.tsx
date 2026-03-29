import logoWhite from "@/assets/logo-white.png";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <img src={logoWhite} alt="WorldContent" className="h-10 w-auto opacity-70" />
          <div className="flex flex-wrap justify-center gap-8">
            {["Services", "Products", "About", "Contact", "Privacy", "Terms"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-body text-[11px] uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>
          <p className="text-body text-[11px] text-muted-foreground tracking-wide">
            © 2026 WorldContent
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
