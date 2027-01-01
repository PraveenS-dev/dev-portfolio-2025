import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FiArrowUp } from "react-icons/fi";
import { useSmoothScroll } from "../lib/smoothScroll";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 360);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.button
      type="button"
      onClick={() => scrollTo(0)}
      aria-label="Scroll back to top"
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.78,
        y: visible ? 0 : 14,
      }}
      transition={{ duration: 0.28 }}
      className={`fixed right-5 bottom-5 sm:right-7 sm:bottom-7 z-[55] flex h-12 w-12 items-center justify-center rounded-full bg-[#070c1b]/88 text-cyan-300 shadow-[0_12px_36px_-10px_rgba(34,211,238,0.5)] backdrop-blur-xl transition-colors hover:text-white cursor-pointer ${
        visible ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 48 48"
      >
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="2"
        />
        <motion.circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="url(#topProgressGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <defs>
          <linearGradient id="topProgressGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
      <FiArrowUp className="relative z-10 h-4.5 w-4.5" />
    </motion.button>
  );
}
