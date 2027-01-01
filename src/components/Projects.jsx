import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight, FiGithub, FiGlobe } from "react-icons/fi";
import { projects } from "../data/portfolioData";
import { EASE_CINEMATIC, VIEWPORT_ONCE, prefersReducedMotion } from "../lib/motion";
import SectionHeader from "./ui/SectionHeader";
import SpotlightCard from "./ui/SpotlightCard";
import MagneticButton from "./ui/MagneticButton";
import ProjectVisual from "./ui/ProjectVisual";

gsap.registerPlugin(ScrollTrigger);

function ProjectCard({ project }) {
  return (
    <SpotlightCard
      tilt
      tiltIntensity={2.2}
      cursorLabel="VIEW"
      className="h-full border-white/10"
      spotlightColor="rgba(56, 189, 248, 0.14)"
    >
      <div className="grid h-full grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:gap-8 lg:p-9">
        {/* Visual Stage */}
        <div className="lg:col-span-6 flex">
          <ProjectVisual type={project.visualType} accent={project.accent} />
        </div>

        {/* Content Column */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tech text-xs font-semibold tracking-[0.2em] text-cyan-300">
                PROJECT {project.index}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-300">
                {project.category}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.05rem] font-bold leading-tight tracking-[-0.025em] text-white transition-colors duration-300 group-hover:text-cyan-200">
              {project.title}
            </h3>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300/90">
              {project.description}
            </p>

            <p className="mt-4 font-mono-tech text-[11px] tracking-wide text-slate-400">
              {project.architecture}
            </p>

            {/* Tech Badges */}
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono-tech text-[11px] text-slate-200 transition-colors duration-300 group-hover:border-cyan-400/25"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
            {project.live_link && (
              <MagneticButton
                as="a"
                href={project.live_link}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                cursorLabel="LIVE"
              >
                <FiGlobe className="h-4 w-4" />
                <span>Live Demo</span>
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            )}

            <MagneticButton
              as="a"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              variant={project.live_link ? "outline" : "primary"}
              size="md"
              cursorLabel="CODE"
            >
              <FiGithub className="h-4 w-4" />
              <span>View Code</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function Projects() {
  const desktopSectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion() || !desktopSectionRef.current || !trackRef.current) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const section = desktopSectionRef.current;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(getDistance(), 900)}`,
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              projects.length - 1,
              Math.floor(self.progress * projects.length)
            );
            setActiveIndex(idx);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(
                0.04,
                self.progress
              )})`;
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="projects" className="relative overflow-hidden">
      {/* Desktop Pinned Horizontal Showcase (lg+) */}
      <div
        ref={desktopSectionRef}
        className="hidden lg:flex min-h-screen flex-col justify-center py-20"
      >
        <div className="mx-auto mb-8 flex w-full max-w-7xl items-end justify-between px-10">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/[0.06] px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-cyan-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
              04 / Featured Work
            </div>
            <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-[-0.03em] text-white">
              Selected <span className="text-gradient-electric">Projects.</span>
            </h2>
          </div>

          {/* Horizontal Progress Counter */}
          <div className="flex flex-col items-end gap-2.5">
            <p className="font-mono-tech text-xs tracking-[0.22em] text-slate-400">
              <span className="text-base font-semibold text-cyan-300 tabular-nums">
                0{activeIndex + 1}
              </span>{" "}
              / 0{projects.length}
            </p>
            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 will-change-transform"
                style={{ transform: "scaleX(0.25)" }}
              />
            </div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-500">
              Scroll to explore →
            </p>
          </div>
        </div>

        {/* Sliding Track */}
        <div className="w-full overflow-hidden">
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-8 pl-10 pr-24 will-change-transform"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="w-[84vw] max-w-[1040px] shrink-0"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Natural Vertical Showcase (< lg) */}
      <div className="block lg:hidden py-24">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <SectionHeader
            eyebrow="04 / Featured Work"
            title="Selected"
            highlight="Projects."
            subtitle="Production web applications, cross-platform mobile apps, and multi-role platforms."
          />

          <div className="space-y-7">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.72,
                  delay: idx * 0.06,
                  ease: EASE_CINEMATIC,
                }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
