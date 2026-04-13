import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const logos = [
  "ArtVault", "CreativeHub", "PaintPro", "SketchLine", "CraftWorld",
  "ColorBox", "StudioMax", "BrushCo", "DrawSpace", "ArtNest",
];

const TrustBar = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden border-y border-border/50 bg-muted/30 py-12">
      <p className="mb-8 text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
        Trusted by 500+ Creative Stores Worldwide
      </p>
      <div className="relative">
        <div className="absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-background to-transparent" />
        <div ref={marqueeRef} className="flex animate-marquee gap-16 whitespace-nowrap">
          {[...logos, ...logos].map((name, i) => (
            <div key={i} className="flex items-center gap-2 text-muted-foreground/60">
              <span className="text-xl">🎨</span>
              <span className="text-lg font-heading font-semibold">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
