import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import TrioLogo3D from "./TrioLogo3D.tsx";

const STAGGER = 0.12;

export default function HeroSection() {
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (scrollIndicatorRef.current) {
        scrollIndicatorRef.current.style.opacity = window.scrollY > 80 ? "0" : "1";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[oklch(0.08_0_0)]">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.82 0.12 85 / 6%) 0%, transparent 70%)",
        }}
      />
      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.96 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.96 0 0) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col md:flex-row items-center gap-8 md:gap-0 pt-16">
        {/* Left: Text */}
        <div className="flex-1 flex flex-col gap-6 md:gap-8">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3"
          >
            <span className="w-8 h-px bg-[var(--gold)]" />
            <span
              className="text-xs font-medium tracking-[0.25em] uppercase text-[var(--gold)]"
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Premium Global Business
            </span>
          </motion.div>

          {/* Headline */}
          <div className="overflow-hidden">
            {"TRIO\nGROUPS".split("\n").map((line, i) => (
              <div key={line} className="overflow-hidden">
                <motion.h1
                  initial={{ y: 120 }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.5 + i * STAGGER,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="text-[clamp(4rem,10vw,9rem)] font-bold leading-[0.9] tracking-[-0.02em] text-white"
                  style={{ fontFamily: "Bebas Neue, sans-serif" }}
                >
                  {line}
                </motion.h1>
              </div>
            ))}
          </div>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm md:text-base text-white/45 font-light tracking-wide max-w-xs leading-relaxed"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Three pillars. One ecosystem. Built for the world stage.
          </motion.p>

          {/* Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3"
          >
            {[
              { color: "#C9A84C", label: "Consulting", desc: "Strategic clarity" },
              { color: "#2A4A7F", label: "Logistics", desc: "Global movement" },
              { color: "#9CA3AF", label: "Accounting", desc: "Financial precision" },
            ].map(({ color, label, desc }) => (
              <div key={label} className="flex items-center gap-3 group">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0 transition-all duration-300 group-hover:scale-150"
                  style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}80` }}
                />
                <span
                  className="text-xs font-medium tracking-[0.15em] uppercase"
                  style={{ color }}
                >
                  {label}
                </span>
                <span className="text-xs text-white/30">— {desc}</span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <PrimaryButton
              onClick={() => {
                document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore Services
            </PrimaryButton>
            <button
              onClick={() => {
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-xs font-medium tracking-[0.15em] uppercase text-white/50 hover:text-white transition-colors duration-300 cursor-pointer flex items-center gap-2 group"
            >
              Contact Us
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </motion.div>
        </div>

        {/* Right: 3D Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex items-center justify-center"
        >
          <TrioLogo3D className="w-full max-w-[480px] h-[400px] md:h-[560px]" />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-opacity duration-500"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-white/30">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[var(--gold)] to-transparent animate-pulse" />
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[oklch(0.08_0_0)] to-transparent pointer-events-none" />
    </section>
  );
}

function PrimaryButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="relative px-7 py-3 text-xs font-semibold tracking-[0.2em] uppercase bg-[var(--gold)] text-black hover:bg-[var(--gold-light)] transition-all duration-300 cursor-pointer overflow-hidden group"
    >
      {children}
      <span className="absolute inset-0 bg-white/20 translate-x-[-100%] skew-x-12 group-hover:translate-x-[200%] transition-transform duration-500" />
    </button>
  );
}
