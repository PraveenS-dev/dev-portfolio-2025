import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { SPRING_MAGNETIC, isTouchDevice, prefersReducedMotion } from "../../lib/motion";

const VARIANTS = {
  primary:
    "relative overflow-hidden bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 text-slate-950 font-semibold shadow-[0_12px_32px_-12px_rgba(34,211,238,0.65)] hover:shadow-[0_18px_42px_-12px_rgba(56,189,248,0.85)]",
  secondary:
    "relative overflow-hidden bg-white/[0.06] text-white border border-white/15 hover:border-cyan-400/50 hover:bg-white/[0.1] backdrop-blur-md",
  outline:
    "relative overflow-hidden gradient-border-ring bg-[#070b18]/75 text-slate-100 hover:text-white backdrop-blur-md",
  ghost:
    "relative overflow-hidden text-slate-300 hover:text-cyan-300 hover:bg-white/[0.05]",
  icon:
    "relative overflow-hidden bg-white/[0.04] border border-white/10 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/45 hover:bg-cyan-400/[0.08] backdrop-blur-md",
};

const SIZES = {
  sm: "px-4 py-2 text-xs rounded-xl gap-1.5",
  md: "px-5 py-2.5 text-sm rounded-xl gap-2",
  lg: "px-6 py-3.5 text-sm sm:text-base rounded-2xl gap-2.5",
  icon: "h-11 w-11 rounded-xl justify-center",
};

export default function MagneticButton({
  as = "button",
  variant = "primary",
  size = "md",
  magneticStrength = 0.28,
  shine = true,
  className = "",
  children,
  onClick,
  cursorLabel,
  ...props
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING_MAGNETIC);
  const springY = useSpring(y, SPRING_MAGNETIC);

  const handleMove = (e) => {
    if (isTouchDevice() || prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * magneticStrength);
    y.set((e.clientY - centerY) * magneticStrength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const MotionTag = as === "a" ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      style={{ x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      data-cursor={cursorLabel}
      className={`group inline-flex items-center justify-center font-medium tracking-tight transition-colors duration-300 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {/* Sweep shine effect on hover */}
      {shine && (variant === "primary" || variant === "outline" || variant === "secondary") && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:translate-x-[130%] group-hover:opacity-100"
          style={{ transform: "skewX(-18deg)" }}
        />
      )}

      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </MotionTag>
  );
}
