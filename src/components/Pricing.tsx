import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    desc: "Perfect for single art supply stores getting started.",
    features: [
      "Up to 500 products",
      "Basic inventory tracking",
      "Single store",
      "Email support",
      "Basic reports",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$79",
    period: "/month",
    desc: "For growing art stores with advanced needs.",
    features: [
      "Unlimited products",
      "Advanced inventory & barcode",
      "Up to 5 stores",
      "Priority support",
      "Advanced analytics",
      "Category management",
      "Multi-payment methods",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/month",
    desc: "For art store chains and large creative retailers.",
    features: [
      "Everything in Professional",
      "Unlimited stores",
      "Dedicated account manager",
      "Custom integrations",
      "API access",
      "White-label option",
      "24/7 phone support",
    ],
    highlighted: false,
  },
];

const Pricing = () => {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    gsap.fromTo(
      cardsRef.current.children,
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.6, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: cardsRef.current, start: "top 80%" },
      }
    );
  }, []);

  return (
    <section id="pricing" className="relative py-24 lg:py-32 bg-muted/20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <span className="hero-badge mb-4 inline-block">💰 Pricing</span>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your creative business. No hidden fees.
          </p>
        </div>

        <div ref={cardsRef} className="grid gap-8 lg:grid-cols-3 items-stretch">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-3xl border p-8 lg:p-10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                plan.highlighted
                  ? "border-primary/30 bg-card shadow-2xl scale-[1.02] lg:scale-105"
                  : "border-border/50 bg-card/80 backdrop-blur-sm"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <h3 className="font-heading text-xl font-semibold text-foreground">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mt-1 mb-6">{plan.desc}</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-5xl font-heading font-bold text-foreground">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm text-foreground">
                    <span className="text-primary">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full rounded-full py-3.5 font-semibold text-sm transition-all duration-300 hover:scale-105 ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "border-2 border-border text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
