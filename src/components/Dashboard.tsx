import { useEffect, useRef } from "react";
import dashboardMockup from "@/assets/dashboard-mockup.jpg";

const dashboardSteps = [
  {
    title: "Paint Supply Inventory",
    desc: "See all your paints, brushes, and canvases organized by brand, type, and color.",
    stats: [
      { label: "Acrylic Paints", value: "342", change: "+12%" },
      { label: "Oil Paints", value: "218", change: "+8%" },
      { label: "Watercolors", value: "156", change: "+15%" },
      { label: "Brushes", value: "485", change: "+5%" },
    ],
    accent: "hsl(350,80%,55%)",
  },
  {
    title: "Sketch Tools Categories",
    desc: "Manage pencils, charcoal, erasers, and sketchbooks with detailed categorization.",
    stats: [
      { label: "Graphite Pencils", value: "890", change: "+6%" },
      { label: "Charcoal Sets", value: "124", change: "+20%" },
      { label: "Sketchbooks", value: "267", change: "+11%" },
      { label: "Erasers", value: "445", change: "+3%" },
    ],
    accent: "hsl(40,10%,40%)",
  },
  {
    title: "Craft Materials Tracking",
    desc: "Track yarn, fabric, beads, and all craft supplies across your stores.",
    stats: [
      { label: "Yarn & Thread", value: "678", change: "+18%" },
      { label: "Fabric Sheets", value: "342", change: "+9%" },
      { label: "Beads & Gems", value: "1,204", change: "+22%" },
      { label: "Paper & Card", value: "556", change: "+7%" },
    ],
    accent: "hsl(330,60%,60%)",
  },
  {
    title: "Sales Analytics",
    desc: "Real-time insights into your best-selling art supplies and revenue trends.",
    stats: [
      { label: "Today's Sales", value: "$2,840", change: "+14%" },
      { label: "Weekly Revenue", value: "$18,420", change: "+11%" },
      { label: "Items Sold", value: "1,256", change: "+8%" },
      { label: "Avg. Order", value: "$42.50", change: "+5%" },
    ],
    accent: "hsl(220,80%,55%)",
  },
];

const Dashboard = () => {
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.15 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="dashboard" className="relative bg-background overflow-hidden py-24">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: "radial-gradient(hsl(var(--foreground)) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <span className="hero-badge mb-4 inline-block">🖥️ Product Demo</span>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">See Clickmasters in Action</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Explore how our POS transforms art store management.</p>
        </div>

        <div className="mb-16 flex justify-center">
          <img src={dashboardMockup} alt="Clickmasters POS dashboard" loading="lazy" width={1200} height={800} className="w-full max-w-4xl rounded-2xl shadow-2xl border border-border/30" />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {dashboardSteps.map((step, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="opacity-0 translate-y-8 transition-all duration-700 ease-out rounded-3xl border border-border/50 bg-card/80 p-8 backdrop-blur-sm shadow-xl"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <h3 className="font-heading text-xl font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm mb-5">{step.desc}</p>
              <div className="grid grid-cols-2 gap-3">
                {step.stats.map((stat, j) => (
                  <div key={j} className="rounded-xl border border-border/50 bg-background/50 p-3">
                    <div className="text-xs text-muted-foreground mb-1">{stat.label}</div>
                    <div className="text-xl font-heading font-bold text-foreground">{stat.value}</div>
                    <div className="text-xs font-medium mt-0.5" style={{ color: step.accent }}>{stat.change}</div>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                {step.stats.map((stat, j) => (
                  <div key={j} className="mb-2 last:mb-0">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>{stat.label}</span><span>{stat.value}</span></div>
                    <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${40 + j * 15}%`, backgroundColor: step.accent, opacity: 0.7 + j * 0.1 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
