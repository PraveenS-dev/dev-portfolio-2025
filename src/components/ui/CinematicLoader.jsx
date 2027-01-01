import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "../../data/portfolioData";
import { EASE_CINEMATIC, prefersReducedMotion } from "../../lib/motion";

export default function CinematicLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("loading"); // loading | reveal | done

  useEffect(() => {
    if (prefersReducedMotion()) {
      setPhase("done");
      onComplete?.();
      return undefined;
    }

    const alreadySeen = sessionStorage.getItem("pk_intro_seen");
    if (alreadySeen) {
      setPhase("done");
      onComplete?.();
      return undefined;
    }

    document.body.style.overflow = "hidden";

    let current = 0;
    let ready = document.readyState === "complete";
    let cancelled = false;

    const markReady = () => {
      ready = true;
    };

    window.addEventListener("load", markReady, { once: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ready = true;
      });
    }

    const startTime = performance.now();
    const minDuration = 820;

    const interval = window.setInterval(() => {
      if (cancelled) return;
      const elapsed = performance.now() - startTime;
      const target = ready && elapsed >= minDuration ? 100 : Math.min(88, Math.floor((elapsed / minDuration) * 86));

      current = current + Math.max(2, (target - current) * 0.24);
      if (current >= 99.2 && ready && elapsed >= minDuration) {
        current = 100;
        setProgress(100);
        window.clearInterval(interval);
        sessionStorage.setItem("pk_intro_seen", "1");

        window.setTimeout(() => {
          if (cancelled) return;
          setPhase("reveal");
          document.body.style.overflow = "";
          onComplete?.();
          window.setTimeout(() => {
            if (!cancelled) setPhase("done");
          }, 850);
        }, 160);
        return;
      }

      setProgress(Math.min(100, Math.round(current)));
    }, 28);

    // Safety cap so loader never delays access unnecessarily
    const safety = window.setTimeout(() => {
      ready = true;
    }, 1600);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      window.clearTimeout(safety);
      window.removeEventListener("load", markReady);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="cinematic-loader"
          aria-label="Loading portfolio"
          initial={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
          animate={
            phase === "reveal"
              ? { clipPath: "inset(0% 0% 100% 0%)", opacity: 1 }
              : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
          }
          transition={{ duration: 0.78, ease: EASE_CINEMATIC }}
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-[#03040a] text-white"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(34,211,238,0.14), rgba(59,130,246,0.06) 35%, transparent 65%)",
            }}
          />

          {/* Subtle orbiting particles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 rounded-full border border-white/[0.06] animate-slow-spin"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full border border-dashed border-cyan-400/[0.12] animate-slow-spin-reverse"
          />

          {/* Center monogram */}
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
              className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] shadow-[0_0_60px_-10px_rgba(34,211,238,0.45)] backdrop-blur-xl"
            >
              <svg viewBox="0 0 80 80" className="h-14 w-14" fill="none">
                <defs>
                  <linearGradient id="pkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="55%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
                {/* P */}
                <motion.path
                  d="M18 58V22H33C40 22 44 26 44 32C44 38 40 42 33 42H18"
                  stroke="url(#pkGrad)"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
                />
                {/* K */}
                <motion.path
                  d="M49 22V58M63 22L49 40L64 58"
                  stroke="#f8fafc"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.14, ease: EASE_CINEMATIC }}
                />
              </svg>
            </motion.div>

            {/* Name */}
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.15, ease: EASE_CINEMATIC }}
                className="font-display text-xl sm:text-2xl font-semibold tracking-[0.22em] uppercase text-white"
              >
                {personalInfo.name}
              </motion.p>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-cyan-300/80"
            >
              Initializing Experience
            </motion.p>

            {/* Minimal progress rail */}
            <div className="mt-8 w-56 sm:w-64">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_16px_rgba(34,211,238,0.85)]"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-slate-400">
                <span>PORTFOLIO</span>
                <span className="text-cyan-300 tabular-nums">{String(progress).padStart(3, "0")}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
