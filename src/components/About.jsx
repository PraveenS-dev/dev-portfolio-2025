import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiCode, FiLayers, FiServer } from "react-icons/fi";
import { aboutContent, personalInfo, portfolioStats } from "../data/portfolioData";
import { EASE_CINEMATIC, VIEWPORT_ONCE, prefersReducedMotion } from "../lib/motion";
import SectionHeader from "./ui/SectionHeader";
import SpotlightCard from "./ui/SpotlightCard";
import AnimatedCounter from "./ui/AnimatedCounter";

gsap.registerPlugin(ScrollTrigger);

const highlightIcons = [FiLayers, FiCode, FiServer];

export default function About() {
  const sectionRef = useRef(null);
  const statementRef = useRef(null);
  const imageParallaxRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      // Scroll-driven word-by-word illumination reveal
      if (statementRef.current) {
        const words = statementRef.current.querySelectorAll(".scrub-word");
        gsap.fromTo(
          words,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: statementRef.current,
              start: "top 82%",
              end: "bottom 52%",
              scrub: 0.65,
            },
          }
        );
      }

      // Subtle parallax on editorial visual
      if (imageParallaxRef.current) {
        gsap.fromTo(
          imageParallaxRef.current,
          { y: 26 },
          {
            y: -26,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const primaryWords = aboutContent.paragraphs[0].split(" ");

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader
          eyebrow="01 / About"
          title="Engineering digital products with"
          highlight="clarity & precision."
          subtitle="Full-stack systems combining clean backend architecture, real-time capabilities, and refined frontend experiences."
        />

        {/* Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Portrait Card with Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.75, ease: EASE_CINEMATIC }}
            className="lg:col-span-4"
          >
            <SpotlightCard className="h-full p-4" tilt tiltIntensity={3.5}>
              <div className="flex h-full flex-col">
                <div
                  ref={imageParallaxRef}
                  className="relative min-h-[340px] flex-1 overflow-hidden rounded-2xl bg-[#070b18]"
                >
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    loading="lazy"
                    className="h-full w-full scale-105 object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(3,4,10,0.08) 0%, transparent 48%, rgba(3,4,10,0.88) 100%)",
                    }}
                  />
                  <div className="absolute right-4 bottom-4 left-4">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                      Based In
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-white">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex shrink-0 items-center justify-between px-1 pb-1">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-slate-400">
                    {personalInfo.handle}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-cyan-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    Production Ready
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Narrative Column */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {/* Scroll-scrubbed editorial story card */}
            <SpotlightCard className="p-7 sm:p-10" spotlightColor="rgba(56, 189, 248, 0.13)">
              <p
                ref={statementRef}
                className="font-display text-xl sm:text-2xl md:text-[1.68rem] font-medium leading-[1.48] tracking-[-0.015em] text-slate-100"
              >
                {primaryWords.map((word, idx) => (
                  <span key={`${word}-${idx}`} className="scrub-word inline-block mr-[0.26em]">
                    {word}
                  </span>
                ))}
              </p>

              <div className="my-7 h-px w-full bg-gradient-to-r from-cyan-400/35 via-white/10 to-transparent" />

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-300/90">
                {aboutContent.paragraphs[1]}
              </p>

              <p className="mt-6 inline-flex items-center gap-3 font-display text-base sm:text-lg font-medium text-cyan-200">
                <span className="h-px w-8 bg-cyan-400" />
                {personalInfo.tagline}
              </p>
            </SpotlightCard>

            {/* Factual Stats Strip */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {portfolioStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: EASE_CINEMATIC,
                  }}
                >
                  <SpotlightCard className="h-full p-5 text-left" spotlightColor="rgba(139, 92, 246, 0.16)">
                    <p className="font-display whitespace-nowrap text-xl sm:text-[1.55rem] xl:text-[1.8rem] font-bold tracking-tight text-gradient-hero">
                      <AnimatedCounter
                        value={stat.value}
                        suffix={stat.suffix}
                        isYear={stat.isYear}
                      />
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-slate-100">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">{stat.sublabel}</p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3 Architectural Focus Highlights */}
          {aboutContent.highlights.map((item, idx) => {
            const Icon = highlightIcons[idx % highlightIcons.length];
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: EASE_CINEMATIC,
                }}
                className="lg:col-span-4"
              >
                <SpotlightCard className="h-full p-6" tilt tiltIntensity={3}>
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/[0.08] text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-slate-400">
                    {item.label}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                    {item.value}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
