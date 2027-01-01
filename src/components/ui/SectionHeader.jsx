import { motion } from "framer-motion";
import { EASE_CINEMATIC, VIEWPORT_ONCE } from "../../lib/motion";

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "left",
}) {
  const isCenter = align === "center";

  return (
    <div className={`mb-12 md:mb-16 ${isCenter ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
        className={`mb-4 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/[0.06] px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-cyan-300 ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
        {eyebrow}
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.75, delay: 0.08, ease: EASE_CINEMATIC }}
        className="font-display text-3xl sm:text-5xl md:text-[3.4rem] font-bold leading-[1.06] tracking-[-0.03em] text-white"
      >
        {title}{" "}
        {highlight && <span className="text-gradient-electric">{highlight}</span>}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, delay: 0.16, ease: EASE_CINEMATIC }}
          className="mt-4 text-base sm:text-lg leading-relaxed text-slate-400"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
