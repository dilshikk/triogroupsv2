import { motion, useInView } from "motion/react";
import { useRef } from "react";

const NAV_LINKS = [
  { label: "Logistics", href: "#logistics" },
  { label: "Accounting", href: "#accounting" },
  { label: "Consulting", href: "#consulting" },
  { label: "Contact", href: "#contact" },
];

const DIVISIONS = [
  { color: "#C9A84C", label: "Consulting", desc: "Gold Element" },
  { color: "#2A4A7F", label: "Logistics", desc: "Blue Element" },
  { color: "#9CA3AF", label: "Accounting", desc: "Silver Element" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer ref={ref} className="bg-[oklch(0.06_0_0)] relative overflow-hidden">
      {/* Top border accent */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)/30] to-transparent origin-left"
      />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-8 flex flex-col gap-12">
        {/* Top row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row gap-10 md:gap-0 justify-between"
        >
          {/* Brand block */}
          <div className="flex flex-col gap-4 md:max-w-xs">
            <div className="flex items-center gap-3">
              <img
                src="https://hercules-cdn.com/file_FlmB0vIJejPrjv6BQQoTHCxt"
                alt="TRIO GROUPS"
                className="w-9 h-9 object-contain"
              />
              <span
                className="text-sm font-bold tracking-[0.2em] uppercase text-white/80"
                style={{ fontFamily: "Montserrat, sans-serif" }}
              >
                TRIO GROUPS
              </span>
            </div>
            <p className="text-xs text-white/30 leading-relaxed">
              A premium global business ecosystem built on three powerful pillars
              working in perfect harmony.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-3">
            <span className="text-[9px] font-medium tracking-[0.25em] uppercase text-white/25 mb-1">
              Navigation
            </span>
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="text-xs text-white/40 hover:text-white transition-colors duration-300 text-left cursor-pointer tracking-wide"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Divisions */}
          <div className="flex flex-col gap-3">
            <span className="text-[9px] font-medium tracking-[0.25em] uppercase text-white/25 mb-1">
              Divisions
            </span>
            {DIVISIONS.map(({ color, label, desc }) => (
              <div key={label} className="flex items-center gap-2.5">
                <div
                  className="w-1 h-1 rounded-full flex-shrink-0"
                  style={{ backgroundColor: color }}
                />
                <span className="text-xs tracking-wide" style={{ color: `${color}90` }}>
                  {label}
                </span>
                <span className="text-[10px] text-white/20">{desc}</span>
              </div>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <span className="text-[9px] font-medium tracking-[0.25em] uppercase text-white/25 mb-1">
              Contact
            </span>
            <span className="text-xs text-white/40">contact@triogroups.com</span>
            <span className="text-xs text-white/25">Available worldwide</span>
            <button
              onClick={() => handleNav("#contact")}
              className="mt-2 text-xs font-medium tracking-[0.15em] uppercase text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors duration-300 text-left cursor-pointer flex items-center gap-1.5 group"
            >
              Get in touch
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-white/5" />

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-[10px] text-white/20 tracking-wide">
            &copy; {year} TRIO GROUPS. All rights reserved.
          </p>
          <p className="text-[10px] text-white/15 tracking-wide">
            Premium Global Business Ecosystem
          </p>
        </motion.div>
      </div>

      {/* Large watermark text */}
      <div
        className="absolute bottom-0 left-0 right-0 flex items-end justify-center overflow-hidden pointer-events-none select-none"
        style={{ height: "80px" }}
      >
        <span
          className="text-[6rem] md:text-[9rem] font-bold leading-none text-white/[0.018] tracking-[-0.03em]"
          style={{ fontFamily: "Bebas Neue, sans-serif" }}
        >
          TRIO GROUPS
        </span>
      </div>
    </footer>
  );
}
