import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(sectionRef.current.children[0], { opacity: 0, scale: 0.95 }, {
      opacity: 1, scale: 1, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-background px-6">
      <div className="mx-auto max-w-5xl relative overflow-hidden rounded-3xl p-12 lg:p-20 text-center">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, hsla(350,80%,60%,0.3) 0%, transparent 50%), radial-gradient(ellipse at 80% 30%, hsla(220,80%,60%,0.2) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, hsla(45,95%,60%,0.15) 0%, transparent 50%), hsl(var(--card))",
          }}
        />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative z-10">
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl mb-6">
            Turn Your Art Store into a<br />Smart Creative Business
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Join 500+ art supply stores already using Clickmasters to manage inventory,
            speed up checkout, and grow their creative business.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="hero-btn-primary">Start Free Trial</button>
            <button className="hero-btn-secondary">Contact Sales</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
