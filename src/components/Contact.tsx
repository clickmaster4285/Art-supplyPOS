import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const API_URL = "https://software.clickmasters.pk/api/contact";

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.fromTo(sectionRef.current, { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.8,
      scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
    });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) return;

    setStatus("loading");
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, services: "art-supply-store" }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-card px-4 py-3.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all disabled:opacity-50";

  const isDisabled = status === "loading";

  return (
    <section id="contact" ref={sectionRef} className="py-24 lg:py-32 bg-muted/20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <span className="hero-badge mb-4 inline-block">📬 Get in Touch</span>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Let's Talk About Your Store
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { name: "name", label: "Full Name", type: "text", placeholder: "John Smith" },
              { name: "email", label: "Email", type: "email", placeholder: "john@artstore.com" },
              { name: "phone", label: "Phone", type: "tel", placeholder: "0332-5394285" },
            ].map((field) => (
              <div key={field.name}>
                <label className="text-sm font-medium text-foreground mb-1.5 block">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name as keyof typeof formData]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  required
                  disabled={isDisabled}
                  className={inputClass}
                />
              </div>
            ))}
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us about your art store..."
                required
                disabled={isDisabled}
                className={`${inputClass} resize-none`}
              />
            </div>

            {status === "success" && (
              <div className="rounded-xl bg-green-50 border border-green-200 text-green-700 px-4 py-3 text-sm">
                ✓ Message sent successfully! We'll get back to you soon.
              </div>
            )}
            {status === "error" && (
              <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm">
                Something went wrong. Please try again.
              </div>
            )}

            <button
              type="submit"
              disabled={isDisabled}
              className="hero-btn-primary w-full relative overflow-hidden group disabled:opacity-70"
            >
              {status === "loading" ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending…
                </span>
              ) : (
                "Send Message"
              )}
            </button>
          </form>

          <div className="space-y-8">
            <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-8">
              <h3 className="font-heading text-xl font-semibold text-foreground mb-6">Contact Information</h3>
              {[
                { icon: "📍", label: "Address", value: "Main PWD Rd, PWD Housing Society\nSector A, PWD Society, Islamabad,\nPunjab 45700, Pakistan" },
                { icon: "📞", label: "Phone", value: "0332-5394285" },
                { icon: "✉️", label: "Email", value: "sales@clickmasters.pk" },
                { icon: "🕐", label: "Hours", value: "Mon–Sat: 9AM – 6PM PKT" },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 mb-5 last:mb-0">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">{item.label}</div>
                    <div className="text-foreground whitespace-pre-line">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-8">
              <h3 className="font-heading text-lg font-semibold text-foreground mb-3">Follow Us</h3>
              <div className="flex gap-3 flex-wrap">
                {["Twitter", "LinkedIn", "Instagram", "YouTube"].map((s) => (
                  <span key={s} className="rounded-xl border border-border bg-background px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground hover:border-primary/30 cursor-pointer">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
