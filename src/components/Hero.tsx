import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import heroPosImg from "@/assets/hero-pos-tablet.jpg";
import heroSketchImg from "@/assets/hero-sketch.jpg";
import heroCraftImg from "@/assets/hero-craft.jpg";

const slides = [
  {
    id: 0,
    badge: "🎨 Built for Creative Stores",
    headline: "Bring Color to Your\nArt Store with Smart POS",
    sub: "Manage inventory, track supplies, and streamline billing for your art store with ease.",
    gradient: "radial-gradient(ellipse at 20% 50%, hsla(350,80%,65%,0.35) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, hsla(220,80%,60%,0.25) 0%, transparent 50%), radial-gradient(ellipse at 60% 80%, hsla(45,95%,65%,0.2) 0%, transparent 50%)",
    accentColor: "hsl(350,80%,55%)",
    image: heroPosImg,
    imageAlt: "POS tablet in an art supply store",
    blobs: [
      { color: "hsla(350,80%,60%,0.15)", size: 320, x: "65%", y: "30%" },
      { color: "hsla(220,80%,60%,0.12)", size: 250, x: "30%", y: "60%" },
      { color: "hsla(45,95%,65%,0.1)", size: 200, x: "80%", y: "70%" },
    ],
  },
  {
    id: 1,
    badge: "✏️ Precision for Artists",
    headline: "Sketch, Track & Manage\nYour Art Inventory Easily",
    sub: "From pencils to canvases — keep every supply accounted for with our intuitive POS system.",
    gradient: "radial-gradient(ellipse at 30% 40%, hsla(40,15%,55%,0.25) 0%, transparent 50%), radial-gradient(ellipse at 70% 70%, hsla(30,20%,70%,0.2) 0%, transparent 50%), radial-gradient(ellipse at 50% 20%, hsla(0,0%,50%,0.1) 0%, transparent 50%)",
    accentColor: "hsl(40,10%,40%)",
    image: heroSketchImg,
    imageAlt: "Artist sketching at a creative studio",
    blobs: [
      { color: "hsla(40,20%,70%,0.15)", size: 300, x: "60%", y: "35%" },
      { color: "hsla(30,15%,60%,0.12)", size: 220, x: "25%", y: "55%" },
    ],
  },
  {
    id: 2,
    badge: "🧵 Craft Your Success",
    headline: "Power Your Creative\nBusiness with Clickmasters",
    sub: "The all-in-one POS built for craft shops, art studios, and creative retailers.",
    gradient: "radial-gradient(ellipse at 25% 30%, hsla(330,60%,75%,0.3) 0%, transparent 50%), radial-gradient(ellipse at 75% 60%, hsla(160,50%,70%,0.2) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, hsla(30,80%,70%,0.15) 0%, transparent 50%)",
    accentColor: "hsl(330,60%,60%)",
    image: heroCraftImg,
    imageAlt: "Colorful craft supplies flat lay",
    blobs: [
      { color: "hsla(330,60%,75%,0.15)", size: 280, x: "70%", y: "25%" },
      { color: "hsla(160,50%,70%,0.12)", size: 240, x: "20%", y: "50%" },
      { color: "hsla(30,80%,70%,0.1)", size: 180, x: "75%", y: "75%" },
    ],
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const blobsRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isAnimating = useRef(false);

  const animateSlide = useCallback((index: number) => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    const slide = slides[index];

    if (bgRef.current) {
      gsap.to(bgRef.current, {
        opacity: 0, duration: 0.4,
        onComplete: () => {
          if (bgRef.current) bgRef.current.style.backgroundImage = slide.gradient;
          gsap.to(bgRef.current, { opacity: 1, duration: 0.6 });
        },
      });
    }

    if (textRef.current) {
      gsap.to(textRef.current.children, {
        opacity: 0, y: -20, stagger: 0.05, duration: 0.3, ease: "power2.in",
        onComplete: () => {
          setCurrent(index);
          requestAnimationFrame(() => {
            if (textRef.current) {
              gsap.fromTo(textRef.current.children, { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.5, ease: "power3.out" });
            }
          });
        },
      });
    }

    if (imageRef.current) {
      gsap.to(imageRef.current, {
        opacity: 0, scale: 0.9, duration: 0.4,
        onComplete: () => {
          requestAnimationFrame(() => {
            if (imageRef.current) {
              gsap.fromTo(imageRef.current, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out", onComplete: () => { isAnimating.current = false; } });
            }
          });
        },
      });
    }

    if (blobsRef.current) {
      gsap.to(blobsRef.current.children, { opacity: 0, scale: 0.8, duration: 0.4, onComplete: () => {
        requestAnimationFrame(() => {
          if (blobsRef.current) gsap.fromTo(blobsRef.current.children, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" });
        });
      }});
    }
  }, []);

  const goToSlide = useCallback((index: number) => {
    if (index === current) return;
    animateSlide(index);
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => { const next = (prev + 1) % slides.length; animateSlide(next); return prev; });
    }, 5500);
  }, [current, animateSlide]);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => { const next = (prev + 1) % slides.length; animateSlide(next); return prev; });
    }, 5500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [animateSlide]);

  useEffect(() => {
    if (textRef.current) gsap.fromTo(textRef.current.children, { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.12, duration: 0.7, ease: "power3.out", delay: 0.3 });
    if (imageRef.current) gsap.fromTo(imageRef.current, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out", delay: 0.5 });
    if (blobsRef.current) gsap.fromTo(blobsRef.current.children, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, stagger: 0.15, duration: 1, ease: "power2.out", delay: 0.2 });
  }, []);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseRef.current = { x: (e.clientX / window.innerWidth - 0.5) * 2, y: (e.clientY / window.innerHeight - 0.5) * 2 };
      if (imageRef.current) {
        gsap.to(imageRef.current, { x: mouseRef.current.x * 12, y: mouseRef.current.y * 12, duration: 0.8, ease: "power2.out" });
      }
      if (blobsRef.current) {
        Array.from(blobsRef.current.children).forEach((child, i) => {
          gsap.to(child, { x: mouseRef.current.x * (5 + i * 3), y: mouseRef.current.y * (5 + i * 3), duration: 1.2, ease: "power2.out" });
        });
      }
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const slide = slides[current];

  return (
    <section ref={heroRef} className="relative min-h-screen w-full overflow-hidden bg-background">
      <div ref={bgRef} className="absolute inset-0 transition-opacity" style={{ backgroundImage: slide.gradient }} />
      <div ref={blobsRef} className="absolute inset-0 pointer-events-none">
        {slide.blobs.map((blob, i) => (
          <div key={`${current}-blob-${i}`} className="absolute animate-blob" style={{ width: blob.size, height: blob.size, left: blob.x, top: blob.y, background: blob.color, borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%", filter: "blur(40px)", transform: "translate(-50%, -50%)" }} />
        ))}
      </div>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 lg:flex-row lg:gap-16">
        <div ref={textRef} className="flex-1 space-y-6 text-center lg:text-left py-20 lg:py-0">
          <div><span className="hero-badge">{slide.badge}</span></div>
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl whitespace-pre-line">{slide.headline}</h1>
          <p className="max-w-lg text-lg text-muted-foreground mx-auto lg:mx-0">{slide.sub}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <button className="hero-btn-primary" style={{ backgroundColor: slide.accentColor }}>Get Started</button>
            <button className="hero-btn-secondary">Book Demo</button>
          </div>
          <div className="flex items-center justify-center gap-3 pt-4 lg:justify-start">
            {slides.map((_, i) => (
              <button key={i} onClick={() => goToSlide(i)} className="group relative h-2 rounded-full transition-all duration-500" style={{ width: i === current ? 40 : 12, backgroundColor: i === current ? slide.accentColor : "hsl(var(--border))" }}>
                <span className="sr-only">Slide {i + 1}</span>
              </button>
            ))}
          </div>
        </div>

        <div ref={imageRef} className="relative flex-1 flex items-center justify-center w-full py-8 lg:py-0">
          <div className="relative w-full max-w-lg">
            <img src={slide.image} alt={slide.imageAlt} width={1024} height={768} className="relative z-10 w-full rounded-2xl shadow-2xl object-cover" />
            <div className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl -z-0" style={{ background: `radial-gradient(circle, ${slide.accentColor}50 0%, transparent 70%)` }} />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="h-8 w-5 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-1">
          <div className="h-2 w-1 rounded-full bg-muted-foreground/50 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
