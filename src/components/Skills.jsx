import { motion } from "framer-motion";
import {
  FaReact,
  FaLaravel,
  FaNodeJs,
  FaPhp,
  FaDocker,
  FaGitAlt,
  FaBootstrap,
  FaHtml5,
  FaCss3Alt,
  FaLinux,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiTypescript,
  SiJavascript,
  SiAmazon,
  SiNginx,
  SiPostman,
  SiSocketdotio,
  SiRazorpay,
  SiGithub,
} from "react-icons/si";
import { FiKey, FiZap, FiGlobe } from "react-icons/fi";
import { skillCategories, totalSkillsCount } from "../data/portfolioData";
import { EASE_CINEMATIC, VIEWPORT_ONCE } from "../lib/motion";
import SectionHeader from "./ui/SectionHeader";
import SpotlightCard from "./ui/SpotlightCard";

const ICON_MAP = {
  react: { icon: FaReact, color: "text-sky-400" },
  tailwind: { icon: SiTailwindcss, color: "text-cyan-400" },
  bootstrap: { icon: FaBootstrap, color: "text-violet-400" },
  typescript: { icon: SiTypescript, color: "text-blue-400" },
  javascript: { icon: SiJavascript, color: "text-amber-300" },
  "react-native": { icon: FaReact, color: "text-cyan-300" },
  html5: { icon: FaHtml5, color: "text-orange-400" },
  css3: { icon: FaCss3Alt, color: "text-sky-400" },
  laravel: { icon: FaLaravel, color: "text-rose-500" },
  nodejs: { icon: FaNodeJs, color: "text-emerald-400" },
  express: { icon: SiExpress, color: "text-slate-200" },
  php: { icon: FaPhp, color: "text-indigo-400" },
  rest: { icon: FiGlobe, color: "text-emerald-300" },
  jwt: { icon: FiKey, color: "text-amber-300" },
  socketio: { icon: SiSocketdotio, color: "text-white" },
  mysql: { icon: SiMysql, color: "text-sky-400" },
  mongodb: { icon: SiMongodb, color: "text-emerald-500" },
  docker: { icon: FaDocker, color: "text-sky-500" },
  git: { icon: FaGitAlt, color: "text-orange-400" },
  github: { icon: SiGithub, color: "text-white" },
  postman: { icon: SiPostman, color: "text-orange-400" },
  cicd: { icon: FiZap, color: "text-violet-400" },
  "aws-ec2": { icon: SiAmazon, color: "text-amber-400" },
  "aws-s3": { icon: SiAmazon, color: "text-amber-300" },
  linux: { icon: FaLinux, color: "text-amber-200" },
  nginx: { icon: SiNginx, color: "text-emerald-400" },
  razorpay: { icon: SiRazorpay, color: "text-blue-400" },
};

const marqueeItems = skillCategories.flatMap((g) => g.items);

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeader
          eyebrow={`02 / Stack • ${totalSkillsCount} Technologies`}
          title="Skills &"
          highlight="Tech Architecture."
          subtitle="Full-stack capabilities spanning frontend engineering, dual backends, databases, containerization, and cloud deployment."
        />

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {skillCategories.map((group, groupIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.7,
                delay: groupIdx * 0.06,
                ease: EASE_CINEMATIC,
              }}
              className={group.span}
            >
              <SpotlightCard
                tilt
                tiltIntensity={2.8}
                className="h-full p-6 sm:p-7"
                spotlightColor="rgba(56, 189, 248, 0.14)"
              >
                {/* Category top glow band */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-12 right-0 left-0 h-32 bg-gradient-to-b ${group.accent} opacity-75 blur-2xl`}
                />

                <div className="relative z-10 flex h-full flex-col">
                  {/* Card Header */}
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-cyan-300/80">
                        0{groupIdx + 1} / {group.items.length} Tools
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                        {group.category}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-400">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Tech Pills Grid */}
                  <div
                    className={`grid gap-3 ${
                      group.items.length === 1
                        ? "grid-cols-1"
                        : group.span === "md:col-span-5"
                          ? "grid-cols-1 sm:grid-cols-2"
                          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                    }`}
                  >
                    {group.items.map((skill, i) => {
                      const entry = ICON_MAP[skill.key] || {
                        icon: FiZap,
                        color: "text-cyan-300",
                      };
                      const Icon = entry.icon;
                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.94 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={VIEWPORT_ONCE}
                          transition={{
                            duration: 0.45,
                            delay: Math.min(i * 0.035, 0.28),
                            ease: EASE_CINEMATIC,
                          }}
                          whileHover={{ y: -3 }}
                          className="group/chip relative flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3 transition-all duration-300 hover:border-cyan-400/35 hover:bg-white/[0.06] hover:shadow-[0_10px_28px_-14px_rgba(34,211,238,0.5)]"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-[#060913]/85 text-lg transition-transform duration-300 group-hover/chip:scale-110">
                            <Icon className={entry.color} />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-slate-100">
                              {skill.name}
                            </p>
                            <p className="truncate font-mono-tech text-[10px] text-slate-400 transition-colors group-hover/chip:text-cyan-300/90">
                              {skill.note}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle Full-Bleed Animated Technology Marquee */}
      <div className="relative mt-16 overflow-hidden border-y border-white/[0.07] bg-white/[0.015] py-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#03040a] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#03040a] to-transparent"
        />

        <div className="animate-marquee flex items-center gap-4">
          {[...marqueeItems, ...marqueeItems].map((skill, idx) => {
            const entry = ICON_MAP[skill.key] || {
              icon: FiZap,
              color: "text-cyan-300",
            };
            const Icon = entry.icon;
            return (
              <div
                key={`${skill.name}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/[0.08] bg-[#070b18]/75 px-4 py-2 text-sm text-slate-200 backdrop-blur-md"
              >
                <Icon className={`h-4 w-4 ${entry.color}`} />
                <span className="font-mono-tech text-xs tracking-wide">{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
