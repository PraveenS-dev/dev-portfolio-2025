import { useEffect, useRef } from "react";
import { prefersReducedMotion, isTouchDevice } from "../../lib/motion";

export default function AmbientBackground() {
  const canvasRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reduced = prefersReducedMotion();
    const touch = isTouchDevice();
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    let animationFrameId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const mouse = { x: width * 0.5, y: height * 0.35, active: false };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = touch ? 22 : Math.min(54, Math.floor((width * height) / 28000));
    const maxLinkDist = touch ? 95 : 135;

    const palette = [
      "rgba(56, 189, 248, ",
      "rgba(96, 165, 250, ",
      "rgba(167, 139, 250, ",
      "rgba(226, 232, 240, ",
    ];

    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.45 + 0.55,
      alpha: Math.random() * 0.38 + 0.16,
      color: palette[i % palette.length],
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
        }

        // Faint dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();

        // Subtle constellation links near cursor or neighbors
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxLinkDist) {
            const lineAlpha = (1 - dist / maxLinkDist) * 0.085;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }

        if (!touch && mouse.active) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 170) {
            const alpha = (1 - mdist / 170) * 0.2;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      drawFrame();
      animationFrameId = window.requestAnimationFrame(loop);
    };

    const handleVisibility = () => {
      if (document.hidden && animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      } else if (!document.hidden && !reduced && !animationFrameId) {
        loop();
      }
    };

    const handlePointerMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      if (spotlightRef.current && !touch) {
        spotlightRef.current.style.setProperty("--mx", `${e.clientX}px`);
        spotlightRef.current.style.setProperty("--my", `${e.clientY}px`);
      }
    };

    const handlePointerLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    if (!touch && !reduced) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    }

    if (reduced) {
      drawFrame();
    } else {
      loop();
    }

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#03040a]"
    >
      {/* Subtle deep radial vignette base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(30, 58, 138, 0.24), transparent 65%), radial-gradient(ellipse 60% 45% at 85% 90%, rgba(88, 28, 135, 0.16), transparent 65%)",
        }}
      />

      {/* Slow drifting aurora ambient light orbs (GPU transforms only) */}
      <div
        className="animate-aurora-a absolute -top-[18%] -left-[10%] h-[55vw] w-[55vw] max-h-[760px] max-w-[760px] rounded-full opacity-[0.17]"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.65) 0%, rgba(59,130,246,0.28) 42%, transparent 72%)",
          filter: "blur(90px)",
          willChange: "transform",
        }}
      />
      <div
        className="animate-aurora-b absolute top-[35%] -right-[14%] h-[52vw] w-[52vw] max-h-[720px] max-w-[720px] rounded-full opacity-[0.15]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.62) 0%, rgba(59,130,246,0.22) 45%, transparent 72%)",
          filter: "blur(95px)",
          willChange: "transform",
        }}
      />

      {/* Subtle architectural technical grid */}
      <div className="bg-tech-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_25%,transparent_100%)]" />

      {/* Interactive cursor spotlight (desktop only) */}
      <div
        ref={spotlightRef}
        className="hidden md:block absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx, 50%) var(--my, 30%), rgba(56, 189, 248, 0.085), rgba(139, 92, 246, 0.03) 40%, transparent 70%)",
        }}
      />

      {/* Interactive particle constellation canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-85" />

      {/* Ultra-subtle film grain texture */}
      <div className="film-grain absolute inset-0 opacity-[0.026]" />
    </div>
  );
}
