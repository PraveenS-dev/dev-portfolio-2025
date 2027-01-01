import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiBriefcase, FiCalendar, FiChevronDown, FiMapPin } from "react-icons/fi";
import { experiences } from "../data/portfolioData";
import { EASE_CINEMATIC, VIEWPORT_ONCE, prefersReducedMotion } from "../lib/motion";
import SectionHeader from "./ui/SectionHeader";
import SpotlightCard from "./ui/SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);
  const [expandedId, setExpandedId] = useState(experiences[0].id);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current || !progressLineRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current.querySelector(".timeline-track"),
            start: "top 72%",
            end: "bottom 65%",
            scrub: 0.65,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10">
        <SectionHeader
          eyebrow="03 / Career Timeline"
          title="Professional"
          highlight="Experience."
          subtitle="From foundational web internships to building enterprise ERP solutions and dual-backend production systems."
          align="center"
        />

        {/* Interactive Scroll-Driven Vertical Timeline */}
        <div className="timeline-track relative pl-9 sm:pl-14">
          {/* Static Base Rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[13px] sm:left-[21px] w-[2px] rounded-full bg-white/[0.08]"
          />

          {/* Scroll-Scrubbed Active Glow Rail */}
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[13px] sm:left-[21px] w-[2px] origin-top rounded-full bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_16px_rgba(34,211,238,0.8)] will-change-transform"
          />

          <div className="space-y-7 sm:space-y-8">
            {experiences.map((exp, index) => {
              const isOpen = expandedId === exp.id;
              const isCurrent = index === 0;

              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.72,
                    delay: index * 0.08,
                    ease: EASE_CINEMATIC,
                  }}
                  className="relative"
                >
                  {/* Luminous Node Marker */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-7 -left-9 sm:-left-14 flex h-7 w-7 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                      isCurrent
                        ? "border-cyan-400 bg-[#050914] text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.65)]"
                        : "border-white/20 bg-[#060a16] text-slate-300"
                    }`}
                  >
                    <FiBriefcase className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    {isCurrent && (
                      <span className="absolute inset-0 animate-ping rounded-full border border-cyan-400/50 opacity-45" />
                    )}
                  </div>

                  {/* Experience Card */}
                  <SpotlightCard
                    className={`transition-colors duration-300 ${
                      isCurrent ? "border-cyan-400/25" : ""
                    }`}
                    spotlightColor="rgba(56, 189, 248, 0.13)"
                  >
                    <div className="p-6 sm:p-8">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <div className="mb-2.5 flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] ${
                                isCurrent
                                  ? "border-cyan-400/35 bg-cyan-400/10 text-cyan-200"
                                  : "border-white/10 bg-white/[0.04] text-slate-300"
                              }`}
                            >
                              {isCurrent && (
                                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                              )}
                              {exp.status}
                            </span>

                            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-slate-400">
                              <FiCalendar className="h-3.5 w-3.5 text-cyan-400/80" />
                              {exp.duration}
                            </span>
                          </div>

                          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                            {exp.role}
                          </h3>
                          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm sm:text-base font-medium text-cyan-300/90">
                            <span>{exp.company}</span>
                            <span className="text-slate-600">•</span>
                            <span className="inline-flex items-center gap-1 font-normal text-slate-400">
                              <FiMapPin className="h-3.5 w-3.5" />
                              {exp.location}
                            </span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setExpandedId(isOpen ? null : exp.id)}
                          aria-expanded={isOpen}
                          aria-label={`Toggle details for ${exp.role} at ${exp.company}`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center self-start rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300 cursor-pointer"
                        >
                          <FiChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isOpen ? "rotate-180" : "rotate-0"
                            }`}
                          />
                        </button>
                      </div>

                      {/* Always-visible recruiter summary */}
                      <p className="mt-4 text-sm sm:text-[15.5px] leading-relaxed text-slate-300/90">
                        {exp.description}
                      </p>

                      {/* Expandable focus tags */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="tags"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.35, ease: EASE_CINEMATIC }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                              {exp.focusTags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-lg border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono-tech text-[11px] text-slate-200"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
