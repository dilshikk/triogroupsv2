import { useRef } from "react";
import { motion, useInView } from "motion/react";

type Service = {
  id: string;
  color: string;
  accentHex: string;
  label: string;
  tagline: string;
  description: string;
  points: string[];
  image: string;
  pieceLabel: string;
};

const services: Service[] = [
  {
    id: "logistics",
    color: "navy",
    accentHex: "#2A4A7F",
    label: "Logistics",
    tagline: "Global Movement, Perfected.",
    pieceLabel: "Blue Element",
    description:
      "We orchestrate the movement of goods across continents with precision logistics infrastructure. From first-mile to last-mile, every link in your supply chain is optimized for speed, security, and reliability.",
    points: [
      "International freight forwarding",
      "Supply chain optimization",
      "Real-time tracking & visibility",
      "Customs clearance & compliance",
    ],
    image:
      "https://images.unsplash.com/photo-1613690399151-65ea69478674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  },
  {
    id: "accounting",
    color: "silver",
    accentHex: "#9CA3AF",
    label: "Accounting",
    tagline: "Financial Precision at Scale.",
    pieceLabel: "Silver Element",
    description:
      "From meticulous bookkeeping to strategic financial reporting, our accounting division delivers clarity that empowers confident decision-making at every level of your organization.",
    points: [
      "Full-cycle bookkeeping",
      "Tax planning & compliance",
      "Financial reporting & analysis",
      "Audit preparation & support",
    ],
    image:
      "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  },
  {
    id: "consulting",
    color: "gold",
    accentHex: "#C9A84C",
    label: "Consulting",
    tagline: "Strategic Clarity. Decisive Action.",
    pieceLabel: "Gold Element",
    description:
      "Our consulting practice translates complex market dynamics into actionable strategy. We work alongside leadership teams to unlock growth, navigate change, and build competitive advantage.",
    points: [
      "Business strategy & transformation",
      "Market entry & expansion",
      "Operational efficiency",
      "Leadership & organizational design",
    ],
    image:
      "https://images.unsplash.com/photo-1780257562952-f8c86371b65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-[oklch(0.08_0_0)]">
      {/* Section header */}
      <SectionHeader />
      {/* Service blocks */}
      {services.map((service, i) => (
        <ServiceBlock key={service.id} service={service} index={i} />
      ))}
    </section>
  );
}

function SectionHeader() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <div
      ref={ref}
      className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 border-b border-white/5"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
      >
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[var(--gold)]" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-[var(--gold)]">
              Our Services
            </span>
          </div>
          <h2
            className="text-[clamp(3rem,7vw,6rem)] font-bold leading-none tracking-[-0.02em] text-white"
            style={{ fontFamily: "Bebas Neue, sans-serif" }}
          >
            Three Pillars.<br />One Vision.
          </h2>
        </div>
        <p className="text-sm text-white/40 max-w-xs leading-relaxed">
          Each division is purpose-built for excellence \u2014 together they form an
          integrated business ecosystem unlike any other.
        </p>
      </motion.div>
    </div>
  );
}

function ServiceBlock({ service, index }: { service: Service; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const isEven = index % 2 === 0;

  return (
    <div
      id={service.id}
      ref={ref}
      className="border-b border-white/5 relative overflow-hidden"
      style={{
        background: `radial-gradient(ellipse 80% 60% at ${isEven ? "70%" : "30%"} 50%, ${service.accentHex}08 0%, transparent 60%)`,
      }}
    >
      <div
        className={`max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 flex flex-col ${
          isEven ? "md:flex-row" : "md:flex-row-reverse"
        } gap-12 md:gap-20 items-center`}
      >
        {/* Text */}
        <div className="flex-1 flex flex-col gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  backgroundColor: service.accentHex,
                  boxShadow: `0 0 10px ${service.accentHex}`,
                }}
              />
              <span
                className="text-[10px] font-medium tracking-[0.3em] uppercase"
                style={{ color: service.accentHex }}
              >
                {service.pieceLabel}
              </span>
            </div>
            <h3
              className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-none tracking-[-0.02em] text-white"
              style={{ fontFamily: "Bebas Neue, sans-serif" }}
            >
              {service.label}
            </h3>
            <p
              className="text-base mt-2"
              style={{ color: service.accentHex }}
            >
              {service.tagline}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm text-white/50 leading-relaxed max-w-md"
          >
            {service.description}
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3"
          >
            {service.points.map((point, i) => (
              <li key={i} className="flex items-center gap-3 text-xs text-white/60">
                <span
                  className="w-4 h-px flex-shrink-0"
                  style={{ backgroundColor: service.accentHex }}
                />
                {point}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              style={{ borderColor: `${service.accentHex}60`, color: service.accentHex }}
              className="mt-2 px-6 py-2.5 text-xs font-medium tracking-[0.15em] uppercase border transition-all duration-300 cursor-pointer hover:bg-white/5 relative overflow-hidden group"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Learn More
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </motion.div>
        </div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: isEven ? 40 : -40 }}
          animate={inView ? { opacity: 1, scale: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 relative aspect-[4/3] w-full overflow-hidden group"
        >
          <img
            src={service.image}
            alt={service.label}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {/* Color overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${service.accentHex}20 0%, transparent 60%)`,
            }}
          />
          {/* Border accent */}
          <div
            className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-700"
            style={{ backgroundColor: service.accentHex }}
          />
          {/* Number */}
          <div
            className="absolute top-4 right-4 text-[3rem] font-bold leading-none opacity-10"
            style={{
              color: service.accentHex,
              fontFamily: "Bebas Neue, sans-serif",
            }}
          >
            0{index + 1}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
