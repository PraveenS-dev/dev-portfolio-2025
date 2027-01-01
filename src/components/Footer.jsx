import { motion } from "framer-motion";
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { navLinks, personalInfo } from "../data/portfolioData";
import { EASE_CINEMATIC, VIEWPORT_ONCE } from "../lib/motion";
import { useSmoothScroll } from "../lib/smoothScroll";

export default function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#03040a]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
          className="flex flex-col items-center justify-between gap-8 md:flex-row"
        >
          {/* Identity */}
          <div className="flex flex-col items-center gap-2 md:items-start">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(0);
              }}
              className="flex items-center gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 font-display text-xs font-bold text-white">
                PK
              </span>
              <span className="font-display text-base font-semibold text-white">
                Praveen<span className="text-cyan-400">.dev</span>
              </span>
            </a>
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
            </p>
          </div>

          {/* Quick Section Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (item.id === "hero") scrollTo(0);
                  else scrollTo(`#${item.id}`);
                }}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email Praveen Kumar"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:border-cyan-400/45 hover:text-cyan-300"
            >
              <FiMail className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:border-cyan-400/45 hover:text-cyan-300"
            >
              <FiGithub className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:border-cyan-400/45 hover:text-cyan-300"
            >
              <FiLinkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              aria-label="Back to top"
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 transition-all hover:border-cyan-400 hover:bg-cyan-400/20 cursor-pointer"
            >
              <FiArrowUp className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
