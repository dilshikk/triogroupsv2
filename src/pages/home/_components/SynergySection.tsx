import { useRef } from "react";
import { motion, useInView } from "motion/react";

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "40+", label: "Countries Served" },
  { value: "500+", label: "Enterprise Clients" },
  { value: "3", label: "United Divisions" },
];

export default function SynergySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      className="relative bg-[oklch(0.08_0_0)] py-24 md:py-36 border-b border-white/5 overflow-hidden"
    >
      {/* Background architectural image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1770650882353-8dbf9b85a4cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1920"
          alt=""
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.08_0_0)] via-transparent to-[oklch(0.08_0_0)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-[var(--gold)]" />
                <span className="text-xs font-medium tracking-[0.25em] uppercase text-[var(--gold)]">
                  The TRIO Difference
                </span>
              </div>
              <h2
                className="text-[clamp(2.5rem,5vw,5rem)] font-bold leading-none tracking-[-0.02em] text-white mb-6"
                style={{ fontFamily: "Bebas Neue, sans-serif" }}
              >
                One Ecosystem.<br />Infinite Synergy.
              </h2>
              <p className="text-sm text-white/45 leading-relaxed max-w-md mb-8">
                What sets TRIO apart is not each division in isolation \u2014 it is
                the seamless integration between them. When logistics, accounting,
                and consulting operate as a unified intelligence, the result is
                exponential business advantage.
              </p>
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="px-7 py-3 text-xs font-semibold tracking-[0.2em] uppercase bg-[var(--gold)] text-black hover:bg-[var(--gold-light)] transition-all duration-300 cursor-pointer"
              >
                Partner With Us
              </button>
            </motion.div>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-px bg-white/5">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.15 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[oklch(0.08_0_0)] p-8 md:p-10 flex flex-col gap-2 group hover:bg-[oklch(0.10_0_0)] transition-colors duration-300"
              >
                <span
                  className="text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-none text-[var(--gold)]"
                  style={{ fontFamily: "Bebas Neue, sans-serif" }}
                >
                  {stat.value}
                </span>
                <span className="text-xs text-white/40 tracking-wide">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
