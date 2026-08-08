import { useEffect } from "react";
import Lenis from "lenis";
import CustomCursor from "./_components/CustomCursor.tsx";
import Navbar from "./_components/Navbar.tsx";
import HeroSection from "./_components/HeroSection.tsx";
import ScrollStorySection from "./_components/ScrollStorySection.tsx";
import ServicesSection from "./_components/ServicesSection.tsx";
import ReunionSection from "./_components/ReunionSection.tsx";
import SynergySection from "./_components/SynergySection.tsx";
import ContactSection from "./_components/ContactSection.tsx";
import Footer from "./_components/Footer.tsx";

export default function Home() {
  // Smooth scroll via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let raf: number;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="noise-overlay bg-[oklch(0.08_0_0)] min-h-screen">
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <ScrollStorySection />
        <ServicesSection />
        <ReunionSection />
        <SynergySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
