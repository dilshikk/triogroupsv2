import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import ReunionLogo3D from "./ReunionLogo3D.tsx";

export default function ReunionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  // Drive reunion animation from 0 \u2192 1 as section scrolls into center
  const reunionProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    return reunionProgress.on("change", (v) => {
      progress.current = v;
    });
  }, [reunionProgress]);

  // Text reveals
  const textOpacity = useTransform(scrollYProgress, [0.4, 0.75], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.4, 0.75], [40, 0]);

  return (
    <section
      ref={containerRef}
      className="relative bg-[oklch(0.08_0_0)] py-24 md:py-36 overflow-hidden border-b border-white/5"
    >
      {/* Gold radial burst \u2014 peaks when logo is assembled */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 50%, oklch(0.82 0.12 85 / 12%) 0%, transparent 70%)",
          opacity: reunionProgress,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center gap-0">
        {/* 3D Logo reunion */}
        <ReunionLogo3D
          className="w-full max-w-[520px] h-[420px] md:h-[520px]"
          progress={progress}
        />

        {/* Text block \u2014 fades in as pieces assemble */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="flex flex-col items-center gap-6 text-center max-w-2xl -mt-8 md:-mt-12"
        >
          <div className="flex items-center gap-4">
            <span className="w-12 h-px bg-[var(--gold)]" />
            <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-[var(--gold)]">
              One Ecosystem
            </span>
            <span className="w-12 h-px bg-[var(--gold)]" />
          </div>

          <h2
            className="text-[clamp(3rem,7vw,6.5rem)] font-bold leading-none tracking-[-0.02em] text-white"
            style={{ fontFamily: "Bebas Neue, sans-serif" }}
          >
            Together,<br />We Are TRIO.
          </h2>

          <p className="text-sm text-white/40 leading-relaxed max-w-lg">
            Three divisions. Three specialisms. One unified intelligence working
            seamlessly on your behalf \u2014 across logistics, finance, and strategy \u2014 
            to move your business forward with precision and purpose.
          </p>

          {/* Trio labels */}
          <div className="flex items-center gap-8 pt-2">
            {[
              { color: "#C9A84C", label: "Consulting" },
              { color: "#2A4A7F", label: "Logistics" },
              { color: "#9CA3AF", label: "Accounting" },
            ].map(({ color, label }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div
                  className="w-1 h-1 rounded-full"
                  style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
                />
                <span
                  className="text-[10px] font-medium tracking-[0.2em] uppercase"
                  style={{ color }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
