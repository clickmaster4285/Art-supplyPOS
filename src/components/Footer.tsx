const footerLinks = {
  Product: ["Features", "Pricing", "Dashboard", "Integrations"],
  Company: ["About", "Blog", "Careers", "Press"],
  Support: ["Help Center", "Contact", "Status", "API Docs"],
  Legal: ["Privacy", "Terms", "Security", "GDPR"],
};

const Footer = () => (
  <footer className="border-t border-border/50 bg-background py-16">
    <div className="mx-auto max-w-7xl px-6">
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🎨</span>
            <span className="font-heading text-xl font-bold text-foreground">Clickmasters</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Smart POS system built for art supply stores and creative retailers.
          </p>
        </div>
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <h4 className="font-heading font-semibold text-foreground mb-4">{title}</h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link}>
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-16 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Clickmasters. All rights reserved.
        </p>
        <div className="flex gap-6">
          {["Twitter", "LinkedIn", "Instagram"].map((s) => (
            <span key={s} className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
