import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Features from "@/components/Features";
import Dashboard from "@/components/Dashboard";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="bg-background">
      <Navbar />
      <Hero />
      <TrustBar />
      <Features />
      <Dashboard />
      <About />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTASection />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
