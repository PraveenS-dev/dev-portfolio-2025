import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { isTouchDevice, prefersReducedMotion } from "../../lib/motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState("default");
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 26, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 26, mass: 0.45 });

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return undefined;
    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) return;

      const labelEl = target.closest("[data-cursor]");
      if (labelEl) {
        setCursorMode("label");
        setLabel(labelEl.getAttribute("data-cursor") || "");
        return;
      }

      const interactiveEl = target.closest("a, button, input, textarea, [role='button']");
      if (interactiveEl) {
        setCursorMode("interactive");
        setLabel("");
        return;
      }

      setCursorMode("default");
      setLabel("");
    };

    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const leave = () => setVisible(false);
    const enter = () => setVisible(true);
    const onScroll = () => setVisible(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const ringSize = cursorMode === "label" ? 84 : cursorMode === "interactive" ? 50 : 34;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9990] hidden lg:block">
      {/* Crisp outer ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.86 : 1,
          backgroundColor:
            cursorMode === "label"
              ? "rgba(8, 145, 178, 0.22)"
              : cursorMode === "interactive"
                ? "rgba(56, 189, 248, 0.1)"
                : "rgba(255, 255, 255, 0)",
          borderColor:
            cursorMode === "label"
              ? "rgba(34, 211, 238, 0.85)"
              : cursorMode === "interactive"
                ? "rgba(34, 211, 238, 0.65)"
                : "rgba(226, 232, 240, 0.35)",
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {cursorMode === "label" && label && (
          <span className="font-mono-tech text-[10px] font-medium uppercase tracking-[0.18em] text-cyan-200">
            {label}
          </span>
        )}
      </motion.div>

      {/* Precision center dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && cursorMode !== "label" ? 1 : 0,
          scale: pressed ? 0.6 : cursorMode === "interactive" ? 1.35 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
      />
    </div>
  );
}
