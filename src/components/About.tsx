import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  { year: "2019", title: "The Idea", desc: "Born from the frustration of managing an art supply store with generic POS systems." },
  { year: "2020", title: "First Prototype", desc: "Built and tested with 5 independent art stores across New York." },
  { year: "2021", title: "Public Launch", desc: "Launched to 100+ art supply retailers with full inventory management." },
  { year: "2023", title: "500+ Stores", desc: "Now powering creative businesses in 12 countries worldwide." },
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!itemsRef.current) return;
    gsap.fromTo(
      itemsRef.current.children,
      { opacity: 0, x: -40 },
      {
        opacity: 1, x: 0, duration: 0.6, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: itemsRef.current, start: "top 80%" },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 bg-muted/20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          <div>
            <span className="hero-badge mb-4 inline-block">🏢 Our Story</span>
            <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl mb-6">
              Built by Artists,<br />for Art Stores
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Clickmasters was born from a simple observation: art supply stores deserve POS
              systems that understand their unique needs — from tracking paint colors to managing
              brush inventory by size and material.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, we empower hundreds of creative businesses with tools designed specifically
              for the art supply industry.
            </p>
          </div>

          <div ref={itemsRef} className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
            {timeline.map((item, i) => (
              <div key={i} className="relative pl-20 pb-12 last:pb-0">
                <div className="absolute left-5 top-1 h-7 w-7 rounded-full border-2 border-primary bg-background flex items-center justify-center">
                  <div className="h-2.5 w-2.5 rounded-full bg-primary" />
                </div>
                <span className="text-sm font-bold text-primary">{item.year}</span>
                <h3 className="font-heading text-xl font-semibold text-foreground mt-1">{item.title}</h3>
                <p className="text-muted-foreground mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
