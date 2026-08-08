import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import ScrollLogo3D from "./ScrollLogo3D.tsx";

const SERVICES = [
  {
    id: "gold",
    label: "Consulting",
    tagline: "Strategic Clarity.\nDecisive Action.",
    color: "#C9A84C",
    description:
      "Our consulting practice transforms complexity into competitive advantage. We partner with leadership teams worldwide to architect growth, navigate disruption, and build organizations built to last.",
    index: 0,
  },
  {
    id: "blue",
    label: "Logistics",
    tagline: "Global Movement.\nPerfected.",
    color: "#2A4A7F",
    description:
      "We orchestrate the seamless movement of goods across every continent. Precision infrastructure, real-time intelligence, and an uncompromising commitment to delivery on time \u2014 every time.",
    index: 1,
  },
  {
    id: "silver",
    label: "Accounting",
    tagline: "Financial Precision\nat Scale.",
    color: "#9CA3AF",
    description:
      "From meticulous bookkeeping to strategic financial reporting, our accounting division delivers the clarity that empowers confident, informed decision-making at every level of your organization.",
    index: 2,
  },
];

export default function ScrollStorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const mousePos = useRef({ x: 0, y: 0 });

  // Sticky scroll: 4 panels (1 assembly + 3 service reveals)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Spring-smooth the progress for the 3D logo
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  // Separation progress: 0\u21921 over the first 30% of scroll
  const separationProgress = useTransform(smoothProgress, [0, 0.3], [0, 1]);

  useEffect(() => {
    return separationProgress.on("change", (v) => {
      progress.current = v;
    });
  }, [separationProgress]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mousePos.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1),
      };
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Which service panel is active (0=none, 1=consulting, 2=logistics, 3=accounting)
  const [activeService, setActiveService] = useState(-1);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      if (v < 0.28) setActiveService(-1);
      else if (v < 0.52) setActiveService(0);
      else if (v < 0.76) setActiveService(1);
      else setActiveService(2);
    });
  }, [scrollYProgress]);

  // Background color shift
  const bgOpacity0 = useTransform(scrollYProgress, [0.25, 0.35, 0.55, 0.65], [0, 0.08, 0.08, 0]);
  const bgOpacity1 = useTransform(scrollYProgress, [0.5, 0.6, 0.78, 0.88], [0, 0.08, 0.08, 0]);
  const bgOpacity2 = useTransform(scrollYProgress, [0.75, 0.85, 1.0, 1.0], [0, 0.08, 0.08, 0.08]);

  return (
    // 500vh gives us plenty of scroll room for 4 scenes
    <section ref={containerRef} className="relative" style={{ height: "500vh" }}>
      {/* Sticky container */}
      <div className="sticky top-0 h-screen overflow-hidden bg-[oklch(0.08_0_0)]">
        {/* Ambient tints per service */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 60% at 50% 50%, #C9A84C 0%, transparent 70%)",
            opacity: bgOpacity0,
          }}
        />
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 60% at 50% 50%, #2A4A7F 0%, transparent 70%)",
            opacity: bgOpacity1,
          }}
        />
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 60% at 50% 50%, #9CA3AF 0%, transparent 70%)",
            opacity: bgOpacity2,
          }}
        />

        {/* Grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.96 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.96 0 0) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Scene 1: Logo assembles / separates \u2014 always visible */}
        <Scene1
          scrollYProgress={scrollYProgress}
          progress={progress}
          mousePos={mousePos}
          activeService={activeService}
        />

        {/* Service panels fade in over the 3D logo */}
        {SERVICES.map((svc, i) => (
          <ServiceOverlay
            key={svc.id}
            service={svc}
            active={activeService === i}
          />
        ))}

        {/* Progress dots */}
        <ScrollDots scrollYProgress={scrollYProgress} />
      </div>
    </section>
  );
}

// \u2500\u2500\u2500 Scene 1: centered logo + intro text \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

type Scene1Props = {
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  progress: React.MutableRefObject<number>;
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
  activeService: number;
};

function Scene1({ scrollYProgress, progress, mousePos, activeService }: Scene1Props) {
  // Fade out the "SCROLL TO DISCOVER" text after first 15%
  const introOpacity = useTransform(scrollYProgress, [0, 0.12, 0.22], [1, 1, 0]);
  // Service label fades in when a service is active
  const labelOpacity = useTransform(scrollYProgress, [0.25, 0.35], [0, 1]);

  const activeSvc = activeService >= 0 ? SERVICES[activeService] : null;

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* 3D Logo \u2014 always centered */}
      <ScrollLogo3D
        className="w-full max-w-[600px] h-[600px] mx-auto"
        progress={progress}
        mousePos={mousePos}
      />

      {/* Intro text */}
      <motion.div
        style={{ opacity: introOpacity }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/30">
          Scroll to discover
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-[#C9A84C] to-transparent" />
      </motion.div>

      {/* Active service label \u2014 appears when a service is active */}
      <motion.div
        style={{ opacity: labelOpacity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 pointer-events-none"
      >
        {activeSvc && (
          <motion.div
            key={activeSvc.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <div
              className="text-[10px] tracking-[0.3em] uppercase font-medium"
              style={{ color: activeSvc.color }}
            >
              {activeSvc.label}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

// \u2500\u2500\u2500 Service overlay \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

type ServiceOverlayProps = {
  service: (typeof SERVICES)[0];
  active: boolean;
};

function ServiceOverlay({ service, active }: ServiceOverlayProps) {
  // Left panel \u2014 text
  // Right panel \u2014 image shifts in
  const images = [
    "https://images.unsplash.com/photo-1780257562952-f8c86371b65b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
    "https://images.unsplash.com/photo-1613690399151-65ea69478674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
    "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  ];
  const img = images[service.index];

  return (
    <motion.div
      initial={false}
      animate={{ opacity: active ? 1 : 0, pointerEvents: active ? "auto" : "none" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 flex"
    >
      {/* Left: text (takes ~45% width, sits over the left of the canvas) */}
      <div className="w-full md:w-[45%] flex flex-col justify-center px-8 md:px-16 lg:px-20 gap-6 z-10">
        <motion.div
          animate={active ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="text-[10px] font-medium tracking-[0.3em] uppercase mb-3 flex items-center gap-2"
            style={{ color: service.color }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: service.color, boxShadow: `0 0 8px ${service.color}` }}
            />
            {service.label}
          </div>
          <h2
            className="text-[clamp(2.5rem,5vw,5rem)] font-bold leading-[0.95] tracking-[-0.02em] text-white"
            style={{ fontFamily: "Bebas Neue, sans-serif" }}
          >
            {service.tagline.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                {i < service.tagline.split("\n").length - 1 && <br />}
              </span>
            ))}
          </h2>
        </motion.div>

        <motion.p
          animate={active ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm text-white/45 leading-relaxed max-w-sm"
        >
          {service.description}
        </motion.p>

        <motion.div
          animate={active ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            style={{ borderColor: `${service.color}60`, color: service.color }}
            className="px-6 py-2.5 text-xs font-medium tracking-[0.15em] uppercase border transition-all duration-300 cursor-pointer hover:bg-white/5 group flex items-center gap-2"
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Enquire
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </motion.div>
      </div>

      {/* Right: image */}
      <div className="hidden md:block w-[55%] relative overflow-hidden">
        <motion.div
          animate={active ? { scale: 1, opacity: 1 } : { scale: 1.06, opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img src={img} alt={service.label} className="w-full h-full object-cover" />
          {/* Gradient mask on left edge */}
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.08_0_0)] via-[oklch(0.08_0_0/30%)] to-transparent" />
          {/* Color overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${service.color}15 0%, transparent 60%)`,
            }}
          />
        </motion.div>

        {/* Large number watermark */}
        <div
          className="absolute bottom-8 right-8 text-[8rem] font-bold leading-none opacity-[0.07] pointer-events-none"
          style={{ color: service.color, fontFamily: "Bebas Neue, sans-serif" }}
        >
          0{service.index + 1}
        </div>
      </div>
    </motion.div>
  );
}

// \u2500\u2500\u2500 Progress dots \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500

function ScrollDots({ scrollYProgress }: { scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      if (v < 0.28) setActive(0);
      else if (v < 0.52) setActive(1);
      else if (v < 0.76) setActive(2);
      else setActive(3);
    });
  }, [scrollYProgress]);

  const labels = ["Intro", "Consulting", "Logistics", "Accounting"];
  const colors = ["#ffffff", "#C9A84C", "#2A4A7F", "#9CA3AF"];

  return (
    <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 z-20">
      {labels.map((label, i) => (
        <div key={label} className="flex items-center gap-2 group cursor-default">
          <span
            className={`text-[9px] tracking-[0.2em] uppercase transition-all duration-300 ${
              active === i ? "opacity-70" : "opacity-0"
            }`}
            style={{ color: colors[i] }}
          >
            {label}
          </span>
          <div
            className="w-1.5 h-1.5 rounded-full transition-all duration-500"
            style={{
              backgroundColor: active === i ? colors[i] : "oklch(0.4 0 0)",
              boxShadow: active === i ? `0 0 8px ${colors[i]}` : "none",
              transform: active === i ? "scale(1.4)" : "scale(1)",
            }}
          />
        </div>
      ))}
    </div>
  );
}
