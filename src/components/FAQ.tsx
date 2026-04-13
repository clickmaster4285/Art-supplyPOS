import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "Does Clickmasters support art supply categories?",
    a: "Yes! Our system is built specifically for art stores. You can organize products by medium (oils, acrylics, watercolors), by type (brushes, canvases, papers), and create custom categories unique to your store.",
  },
  {
    q: "Can I manage multiple store locations?",
    a: "Absolutely. Our Professional and Enterprise plans support multi-store management. You can track inventory, view sales, and manage staff across all locations from a single dashboard.",
  },
  {
    q: "Does barcode scanning work with existing products?",
    a: "Yes, Clickmasters supports standard UPC and EAN barcodes. You can also generate custom barcodes for products that don't have them, like handmade craft supplies.",
  },
  {
    q: "Can I track stock by category and supplier?",
    a: "Definitely. You can filter and track inventory by category, supplier, brand, color, size, and any custom attribute you define. Low-stock alerts keep you informed automatically.",
  },
  {
    q: "Is there a free trial available?",
    a: "Yes! We offer a 14-day free trial on all plans with full access to every feature. No credit card required to get started.",
  },
  {
    q: "What payment methods are supported?",
    a: "Clickmasters supports credit/debit cards, cash, mobile payments (Apple Pay, Google Pay), and custom payment methods. You can also set up store credit and loyalty programs.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(sectionRef.current, { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.8,
      scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
    });
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-16">
          <span className="hero-badge mb-4 inline-block">❓ FAQ</span>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-heading font-semibold text-foreground pr-4">{faq.q}</span>
                <span
                  className="shrink-0 text-xl text-muted-foreground transition-transform duration-300"
                  style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              <div
                className="overflow-hidden transition-all duration-400"
                style={{ maxHeight: open === i ? 300 : 0 }}
              >
                <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
