import { motion } from "framer-motion";
import { EASE_CINEMATIC, VIEWPORT_ONCE } from "../../lib/motion";

export default function RevealText({
  text,
  as = "p",
  className = "",
  delay = 0,
  stagger = 0.04,
  immediate = false,
}) {
  const words = text.split(" ");
  const Tag = as;

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariant = {
    hidden: { y: "108%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.72,
        ease: EASE_CINEMATIC,
      },
    },
  };

  return (
    <Tag className={className}>
      <motion.span
        variants={container}
        initial="hidden"
        {...(immediate
          ? { animate: "visible" }
          : { whileInView: "visible", viewport: VIEWPORT_ONCE })}
        className="inline-flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]"
      >
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-[0.08em]">
            <motion.span variants={wordVariant} className="inline-block will-change-transform">
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
