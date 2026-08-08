import { useRef, useState, useCallback } from "react";
import { motion, useInView } from "motion/react";
import { toast } from "sonner";

// Magnetic button \u2014 cursor drags the button slightly toward the mouse
function MagneticButton({
  children,
  onClick,
  className,
  style,
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!ref.current || disabled) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      setPos({ x: (e.clientX - cx) * 0.26, y: (e.clientY - cy) * 0.26 });
    },
    [disabled],
  );

  const onLeave = useCallback(() => setPos({ x: 0, y: 0 }), []);

  return (
    <motion.button
      ref={ref}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={style}
    >
      {children}
    </motion.button>
  );
}

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    toast.success("Message sent. We will be in touch shortly.");
    setFormData({ name: "", email: "", company: "", service: "", message: "" });
  };

  const inputClass =
    "bg-transparent border-b border-white/10 focus:border-[var(--gold)] text-sm text-white placeholder:text-white/20 px-0 py-3 outline-none transition-colors duration-300 w-full";

  return (
    <section
      id="contact"
      ref={ref}
      className="bg-[oklch(0.08_0_0)] py-24 md:py-36 relative overflow-hidden"
    >
      {/* Top accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent origin-left"
      />

      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.82 0.12 85 / 6%) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="w-10 h-px bg-[var(--gold)]" />
            <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-[var(--gold)]">
              Contact
            </span>
            <span className="w-10 h-px bg-[var(--gold)]" />
          </div>
          <h2
            className="text-[clamp(3rem,8vw,7rem)] font-bold leading-none tracking-[-0.02em] text-white"
            style={{ fontFamily: "Bebas Neue, sans-serif" }}
          >
            {"Let's Build Something Exceptional."}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8"
          >
            <p className="text-sm text-white/40 leading-relaxed max-w-sm">
              Whether you need global logistics, financial expertise, or strategic
              consulting \u2014 TRIO GROUPS is your partner for the next level of
              business growth.
            </p>

            <div className="flex flex-col gap-6">
              {[
                { label: "Email", value: "contact@triogroups.com" },
                { label: "Global HQ", value: "Available worldwide" },
                { label: "Response time", value: "Within 24 hours" },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="text-[9px] font-medium tracking-[0.25em] uppercase text-[var(--gold)]">
                    {label}
                  </span>
                  <span className="text-sm text-white/60">{value}</span>
                </div>
              ))}
            </div>

            {/* Divisions */}
            <div className="flex flex-col gap-3 pt-2">
              {[
                { color: "#C9A84C", label: "Consulting", desc: "Strategy & Transformation" },
                { color: "#2A4A7F", label: "Logistics", desc: "Global Supply Chain" },
                { color: "#9CA3AF", label: "Accounting", desc: "Financial Intelligence" },
              ].map(({ color, label, desc }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 py-3 border-b border-white/5 group"
                >
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all duration-300 group-hover:scale-125"
                    style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}80` }}
                  />
                  <span
                    className="text-xs font-medium tracking-[0.15em] uppercase"
                    style={{ color }}
                  >
                    {label}
                  </span>
                  <span className="text-xs text-white/25 ml-auto">{desc}</span>
                </div>
              ))}
            </div>

            <div className="mt-2">
              <img
                src="https://hercules-cdn.com/file_FlmB0vIJejPrjv6BQQoTHCxt"
                alt="TRIO GROUPS"
                className="w-14 h-14 object-contain opacity-20"
              />
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-7">
              <div className="grid grid-cols-2 gap-7">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-medium tracking-[0.25em] uppercase text-white/30">
                    Name *
                  </label>
                  <input
                    type="text"
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-medium tracking-[0.25em] uppercase text-white/30">
                    Email *
                  </label>
                  <input
                    type="email"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-medium tracking-[0.25em] uppercase text-white/30">
                  Company
                </label>
                <input
                  type="text"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-medium tracking-[0.25em] uppercase text-white/30">
                  Service
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="bg-[oklch(0.08_0_0)] border-b border-white/10 focus:border-[var(--gold)] text-sm text-white/60 py-3 outline-none transition-colors duration-300 cursor-pointer"
                >
                  <option value="">Select a service</option>
                  <option value="logistics">Logistics</option>
                  <option value="accounting">Accounting</option>
                  <option value="consulting">Consulting</option>
                  <option value="all">All Services</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[9px] font-medium tracking-[0.25em] uppercase text-white/30">
                  Message *
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="pt-2">
                <MagneticButton
                  onClick={() => handleSubmit({ preventDefault: () => {} } as React.FormEvent)}
                  disabled={submitting}
                  className="w-full py-4 text-xs font-semibold tracking-[0.25em] uppercase bg-[var(--gold)] text-black hover:bg-[var(--gold-light)] disabled:opacity-50 transition-all duration-300 cursor-pointer relative overflow-hidden group"
                >
                  <span className="relative z-10">
                    {submitting ? "Sending..." : "Send Message"}
                  </span>
                  <span className="absolute inset-0 bg-white/20 translate-x-[-110%] skew-x-12 group-hover:translate-x-[200%] transition-transform duration-500" />
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
