import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import featureInventory from "@/assets/feature-inventory.jpg";
import featureBarcode from "@/assets/feature-barcode.jpg";
import featureCategories from "@/assets/feature-categories.jpg";
import featureBilling from "@/assets/feature-billing.jpg";
import featureMultistore from "@/assets/feature-multistore.jpg";
import featureAnalytics from "@/assets/feature-analytics.jpg";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    image: featureInventory,
    title: "Art Supply Inventory",
    desc: "Track paints, brushes, canvases and every supply in real-time with smart categorization.",
    color: "hsla(350,80%,55%,0.1)",
  },
  {
    image: featureBarcode,
    title: "Barcode Scanning",
    desc: "Scan and identify any art product instantly. Speed up checkout and stock management.",
    color: "hsla(220,80%,55%,0.1)",
  },
  {
    image: featureCategories,
    title: "Category Management",
    desc: "Organize stock by medium — oils, acrylics, watercolors, pencils, paper and more.",
    color: "hsla(45,95%,55%,0.1)",
  },
  {
    image: featureBilling,
    title: "Fast Billing",
    desc: "Lightning-fast checkout with smart cart, discounts, and multiple payment methods.",
    color: "hsla(160,60%,45%,0.1)",
  },
  {
    image: featureMultistore,
    title: "Multi-Store Support",
    desc: "Manage multiple art store locations from a single unified dashboard.",
    color: "hsla(280,60%,55%,0.1)",
  },
  {
    image: featureAnalytics,
    title: "Sales Analytics",
    desc: "Visual reports and insights to understand your best-selling art supplies.",
    color: "hsla(330,60%,55%,0.1)",
  },
];

const Features = () => {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    gsap.fromTo(
      cardsRef.current.children,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.6, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: cardsRef.current, start: "top 80%" },
      }
    );
  }, []);

  return (
    <section id="features" className="relative py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <span className="hero-badge mb-4 inline-block">✨ Powerful Features</span>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Everything Your Art Store Needs
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Purpose-built tools to manage inventory, streamline sales, and grow your creative business.
          </p>
        </div>

        <div ref={cardsRef} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary/20"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={f.image}
                  alt={f.title}
                  loading="lazy"
                  width={640}
                  height={512}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-40" />
              </div>
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: f.color }}
              />
              <div className="relative z-10 p-6">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
