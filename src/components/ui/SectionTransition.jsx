import { motion } from "framer-motion";
import { EASE_CINEMATIC, VIEWPORT_ONCE } from "../../lib/motion";

export default function SectionTransition({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto w-full max-w-7xl px-6 md:px-10 ${className}`}
    >
      <div className="relative h-px w-full overflow-hidden">
        <motion.div
          initial={{ scaleX: 0, opacity: 0.2 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.05, ease: EASE_CINEMATIC }}
          className="h-full w-full origin-center bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent"
        />
      </div>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.6, delay: 0.25, ease: EASE_CINEMATIC }}
        className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.95)]"
      />
    </div>
  );
}
