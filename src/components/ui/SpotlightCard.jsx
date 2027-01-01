import { useRef } from "react";
import { isTouchDevice, prefersReducedMotion } from "../../lib/motion";

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(56, 189, 248, 0.16)",
  borderGlowColor = "rgba(56, 189, 248, 0.45)",
  tilt = false,
  tiltIntensity = 5,
  cursorLabel,
  ...props
}) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el || isTouchDevice() || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty("--sx", `${x}px`);
    el.style.setProperty("--sy", `${y}px`);
    el.style.setProperty("--spot-opacity", "1");

    if (tilt) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      el.style.transform = `perspective(1100px) rotateX(${(-py * tiltIntensity).toFixed(2)}deg) rotateY(${(px * tiltIntensity).toFixed(2)}deg) translate3d(0, -2px, 0)`;
    }
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--spot-opacity", "0");
    if (tilt) {
      el.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-cursor={cursorLabel}
      className={`group relative overflow-hidden rounded-3xl glass-panel transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform ${className}`}
      style={{
        "--spot-opacity": 0,
        "--sx": "50%",
        "--sy": "50%",
      }}
      {...props}
    >
      {/* Dynamic spotlight surface fill */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: "var(--spot-opacity)",
          background: `radial-gradient(420px circle at var(--sx) var(--sy), ${spotlightColor}, transparent 68%)`,
        }}
      />

      {/* Dynamic border glow mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] transition-opacity duration-300"
        style={{
          opacity: "var(--spot-opacity)",
          background: `radial-gradient(300px circle at var(--sx) var(--sy), ${borderGlowColor}, transparent 72%)`,
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
