import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Sarah Mitchell",
    role: "Owner, Canvas & Colors Studio",
    text: "Clickmasters transformed how we manage our paint inventory. We can now track 2,000+ products effortlessly.",
    rating: 5,
    avatar: "SM",
  },
  {
    name: "David Chen",
    role: "Manager, ArtVault Supplies",
    text: "The barcode scanning is incredibly fast. Checkout times dropped by 60% since we switched to Clickmasters.",
    rating: 5,
    avatar: "DC",
  },
  {
    name: "Emily Torres",
    role: "Founder, CraftHaven",
    text: "Finally a POS that understands craft supplies! Category management for yarn, beads, and paper is perfect.",
    rating: 5,
    avatar: "ET",
  },
  {
    name: "Michael Park",
    role: "Director, SketchPro Stores",
    text: "Multi-store management is seamless. I can see inventory across all 4 locations from one dashboard.",
    rating: 4,
    avatar: "MP",
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(sectionRef.current, { opacity: 0 }, {
      opacity: 1, duration: 0.8,
      scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
    });
  }, []);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(cardRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" });
    }
  }, [active]);

  useEffect(() => {
    const interval = setInterval(() => setActive((p) => (p + 1) % reviews.length), 5000);
    return () => clearInterval(interval);
  }, []);

  const review = reviews[active];

  return (
    <section id="reviews" ref={sectionRef} className="relative py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <span className="hero-badge mb-4 inline-block">💬 Testimonials</span>
        <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl mb-16">
          Loved by Creative Store Owners
        </h2>

        <div ref={cardRef} className="rounded-3xl border border-border/50 bg-card/80 backdrop-blur-sm p-10 lg:p-14 shadow-lg">
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={`text-2xl ${i < review.rating ? "" : "opacity-20"}`}>⭐</span>
            ))}
          </div>
          <p className="text-xl lg:text-2xl text-foreground leading-relaxed mb-8 font-medium italic">
            "{review.text}"
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center font-heading font-bold text-primary">
              {review.avatar}
            </div>
            <div className="text-left">
              <div className="font-heading font-semibold text-foreground">{review.name}</div>
              <div className="text-sm text-muted-foreground">{review.role}</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="h-2.5 rounded-full transition-all duration-500"
              style={{
                width: i === active ? 32 : 10,
                backgroundColor: i === active ? "hsl(var(--primary))" : "hsl(var(--border))",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
