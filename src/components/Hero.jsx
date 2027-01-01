import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactTyped } from "react-typed";
import {
  FiArrowDownRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMapPin,
} from "react-icons/fi";
import { FaReact, FaLaravel, FaNodeJs, FaDocker } from "react-icons/fa";
import { personalInfo } from "../data/portfolioData";
import { EASE_CINEMATIC, isTouchDevice, prefersReducedMotion } from "../lib/motion";
import { useSmoothScroll } from "../lib/smoothScroll";
import MagneticButton from "./ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const floatingBadges = [
  {
    icon: FaReact,
    label: "React",
    color: "text-cyan-300",
    position: "-top-4 -left-4 sm:-left-8",
    delay: 0,
  },
  {
    icon: FaLaravel,
    label: "Laravel",
    color: "text-rose-400",
    position: "top-1/4 -right-4 sm:-right-10",
    delay: 0.8,
  },
  {
    icon: FaNodeJs,
    label: "Node.js",
    color: "text-emerald-400",
    position: "bottom-14 -left-5 sm:-left-10",
    delay: 1.5,
  },
  {
    icon: FaDocker,
    label: "Docker",
    color: "text-sky-400",
    position: "-bottom-3 right-6 sm:right-2",
    delay: 2.1,
  },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const visualRef = useRef(null);
  const ringsRef = useRef(null);
  const { scrollTo } = useSmoothScroll();

  // Subtle mouse-driven 3D parallax on portrait cluster (desktop only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const floatX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const floatY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handleHeroPointer = (e) => {
    if (isTouchDevice() || prefersReducedMotion() || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  // GSAP ScrollTrigger camera-like hero exit transition
  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.75,
        },
      });

      if (contentRef.current) {
        tl.to(
          contentRef.current,
          {
            y: 72,
            opacity: 0.18,
            scale: 0.96,
            ease: "none",
          },
          0
        );
      }

      if (visualRef.current) {
        tl.to(
          visualRef.current,
          {
            y: -48,
            scale: 1.06,
            opacity: 0.35,
            ease: "none",
          },
          0
        );
      }

      if (ringsRef.current) {
        tl.to(
          ringsRef.current,
          {
            rotation: 42,
            scale: 1.16,
            opacity: 0.12,
            ease: "none",
          },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nameParts = personalInfo.name.split(" ");

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handleHeroPointer}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-28"
    >
      {/* Subtle hero radial centerpiece light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-0 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(139,92,246,0.08) 40%, transparent 70%)",
        }}
      />

      {/* Orbital background geometry */}
      <div
        ref={ringsRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[-20%] md:right-[4%] lg:right-[6%] -translate-y-1/2 h-[420px] w-[420px] sm:h-[580px] sm:w-[580px] lg:h-[680px] lg:w-[680px] opacity-60 will-change-transform"
      >
        <div className="animate-slow-spin absolute inset-0 rounded-full border border-white/[0.06]">
          <span className="absolute -top-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.95)]" />
        </div>
        <div className="animate-slow-spin-reverse absolute inset-[12%] rounded-full border border-dashed border-cyan-400/[0.15]">
          <span className="absolute bottom-[8%] right-[14%] h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_16px_rgba(167,139,250,0.9)]" />
        </div>
        <div className="absolute inset-[24%] rounded-full border border-white/[0.05]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Left Column — Editorial Identity */}
          <div ref={contentRef} className="lg:col-span-7 will-change-transform">
            {/* Location / Role Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE_CINEMATIC }}
              className="mb-6 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/[0.08] px-4 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-cyan-200 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
                </span>
                Available for Opportunities
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-slate-400">
                <FiMapPin className="h-3.5 w-3.5 text-cyan-400/80" />
                {personalInfo.location}
              </span>
            </motion.div>

            {/* Monumental Animated Headline */}
            <div className="mb-5">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.25, ease: EASE_CINEMATIC }}
                className="mb-2 font-mono-tech text-xs sm:text-sm uppercase tracking-[0.28em] text-slate-400"
              >
                Hello, I’m
              </motion.p>

              <h1 className="font-display text-[3.1rem] sm:text-[4.8rem] md:text-[5.5rem] lg:text-[5.8rem] font-bold leading-[0.95] tracking-[-0.04em]">
                {nameParts.map((word, idx) => (
                  <span
                    key={word}
                    className="block overflow-hidden pb-[0.06em]"
                  >
                    <motion.span
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.32 + idx * 0.12,
                        ease: EASE_CINEMATIC,
                      }}
                      className={`inline-block will-change-transform ${
                        idx === 0 ? "text-gradient-metallic" : "text-gradient-hero"
                      }`}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>

            {/* Dynamic Role Typing Line */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.58, ease: EASE_CINEMATIC }}
              className="mb-6 flex h-9 sm:h-11 items-center gap-3 font-display text-xl sm:text-2xl md:text-[1.75rem] font-medium text-slate-200"
            >
              <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
              <span className="text-cyan-300">
                <ReactTyped
                  strings={personalInfo.typedRoles}
                  typeSpeed={58}
                  backSpeed={36}
                  backDelay={1700}
                  loop
                />
              </span>
            </motion.div>

            {/* Concise editorial subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.7, ease: EASE_CINEMATIC }}
              className="mb-9 max-w-xl text-base sm:text-lg leading-relaxed text-slate-400"
            >
              Building high-performance, real-time web and mobile applications with clean
              architecture across <span className="text-slate-200">Laravel</span>,{" "}
              <span className="text-slate-200">MERN stack</span>,{" "}
              <span className="text-slate-200">Docker</span>, and cloud-ready pipelines.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.82, ease: EASE_CINEMATIC }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                as="a"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#projects");
                }}
                variant="primary"
                size="lg"
                cursorLabel="EXPLORE"
              >
                <span>View Projects</span>
                <FiArrowDownRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeFilename}
                variant="outline"
                size="lg"
                cursorLabel="RESUME"
              >
                <FiDownload className="h-4 w-4 text-cyan-300 transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </MagneticButton>

              <div className="flex items-center gap-2.5 sm:ml-1">
                <MagneticButton
                  as="a"
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="icon"
                  size="icon"
                  aria-label="Visit Praveen Kumar on GitHub"
                  cursorLabel="OPEN"
                >
                  <FiGithub className="h-5 w-5" />
                </MagneticButton>
                <MagneticButton
                  as="a"
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="icon"
                  size="icon"
                  aria-label="Visit Praveen Kumar on LinkedIn"
                  cursorLabel="OPEN"
                >
                  <FiLinkedin className="h-5 w-5" />
                </MagneticButton>
              </div>
            </motion.div>
          </div>

          {/* Right Column — Sculpted Dimensional Portrait Stage */}
          <div
            ref={visualRef}
            className="relative flex justify-center lg:col-span-5 lg:justify-end will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.42, ease: EASE_CINEMATIC }}
              style={{ rotateX, rotateY, transformPerspective: 1200 }}
              className="relative w-full max-w-[330px] sm:max-w-[380px] will-change-transform"
            >
              {/* Soft behind-portrait ambient aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-[2.75rem] opacity-55"
                style={{
                  background:
                    "radial-gradient(circle at 30% 20%, rgba(34,211,238,0.42), transparent 55%), radial-gradient(circle at 80% 80%, rgba(139,92,246,0.38), transparent 55%)",
                  filter: "blur(36px)",
                }}
              />

              {/* Glass frame container */}
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-white/10 to-white/[0.02] p-2 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl">
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.55rem] bg-[#080d1a]">
                  <img
                    src={personalInfo.profileImage}
                    alt={`${personalInfo.name} — Full Stack Developer`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    loading="eager"
                    fetchPriority="high"
                  />
                  {/* Subtle editorial vignette to integrate portrait into obsidian atmosphere */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(3,4,10,0.06) 0%, transparent 45%, rgba(3,4,10,0.82) 100%)",
                    }}
                  />

                  {/* Bottom identity strip inside frame */}
                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-2xl border border-white/12 bg-[#050812]/72 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {personalInfo.name}
                      </p>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-cyan-300">
                        {personalInfo.primaryRole}
                      </p>
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 font-mono-tech text-xs font-semibold text-cyan-200">
                      PK
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Stack Micro-Badges */}
              {floatingBadges.map(({ icon: Icon, label, color, position, delay }) => (
                <motion.div
                  key={label}
                  style={{ x: floatX, y: floatY }}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.9 + delay * 0.12, ease: EASE_CINEMATIC }}
                  className={`absolute ${position} z-20 hidden sm:flex`}
                >
                  <div
                    className="animate-float-slow flex items-center gap-2 rounded-2xl border border-white/12 bg-[#070b18]/82 px-3.5 py-2 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85)] backdrop-blur-xl"
                    style={{ animationDelay: `${delay}s` }}
                  >
                    <Icon className={`h-4 w-4 ${color}`} />
                    <span className="font-mono-tech text-[11px] font-medium text-slate-200">
                      {label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollTo("#about")}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.05, ease: EASE_CINEMATIC }}
        aria-label="Scroll to About section"
        className="group absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2.5 text-slate-400 transition-colors hover:text-cyan-300 cursor-pointer"
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em]">
          Scroll
        </span>
        <span className="relative h-11 w-[2px] overflow-hidden rounded-full bg-white/12">
          <span className="animate-scroll-line absolute top-0 left-0 h-5 w-full rounded-full bg-gradient-to-b from-cyan-300 to-violet-400" />
        </span>
      </motion.button>
    </section>
  );
}
