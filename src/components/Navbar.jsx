import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import { navLinks, personalInfo } from "../data/portfolioData";
import { EASE_CINEMATIC, SPRING_UI } from "../lib/motion";
import { useSmoothScroll } from "../lib/smoothScroll";
import MagneticButton from "./ui/MagneticButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo, lenis } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -50% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      lenis?.start();
      return undefined;
    }

    document.body.style.overflow = "hidden";
    lenis?.stop();

    const handleKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [mobileOpen, lenis]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveId(id);
    if (id === "hero") {
      scrollTo(0);
    } else {
      scrollTo(`#${id}`);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[60] px-4 pt-4 sm:px-6 sm:pt-5 pointer-events-none">
        <motion.div
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE_CINEMATIC }}
          className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-3.5 py-2.5 sm:px-5 transition-all duration-500 ${
            scrolled
              ? "border border-white/10 bg-[#060913]/80 backdrop-blur-xl shadow-[0_18px_50px_-20px_rgba(0,0,0,0.85)]"
              : "border border-transparent bg-transparent"
          }`}
        >
          {/* Logo Monogram */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "hero")}
            className="group flex items-center gap-2.5 rounded-xl px-1 py-0.5 focus-visible:outline-2 focus-visible:outline-cyan-400"
            aria-label="Praveen Kumar Home"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-violet-500/20 transition-transform duration-300 group-hover:scale-105 group-hover:border-cyan-400/50">
              <span className="font-display text-sm font-bold tracking-tight text-white">
                PK
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.95)]" />
            </div>
            <span className="font-display text-sm sm:text-[15px] font-semibold tracking-wide text-white">
              Praveen<span className="text-cyan-400">.dev</span>
            </span>
          </a>

          {/* Desktop Navigation Pills */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 backdrop-blur-md"
          >
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-300 ${
                    isActive ? "text-white" : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_UI}
                      className="absolute inset-0 rounded-full border border-cyan-400/35 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-violet-500/20 shadow-[0_0_20px_-6px_rgba(34,211,238,0.65)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-300"
            >
              <FiGithub className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-300"
            >
              <FiLinkedin className="h-4 w-4" />
            </a>

            <div className="hidden md:block ml-1">
              <MagneticButton
                as="a"
                href="#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                variant="outline"
                size="sm"
                magneticStrength={0.22}
              >
                <span>Let’s Talk</span>
                <FiArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-white backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              {mobileOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-[58] flex flex-col justify-between bg-[#03040a]/96 px-6 pt-28 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 80% 15%, rgba(34,211,238,0.14), transparent 50%), radial-gradient(circle at 20% 85%, rgba(139,92,246,0.14), transparent 50%)",
              }}
            />

            <nav aria-label="Mobile Navigation Links" className="relative z-10 flex flex-col gap-2">
              {navLinks.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{
                      duration: 0.36,
                      delay: idx * 0.045,
                      ease: EASE_CINEMATIC,
                    }}
                    className={`flex items-center justify-between rounded-2xl border px-5 py-4 font-display text-2xl font-semibold transition-all ${
                      isActive
                        ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
                        : "border-white/[0.06] bg-white/[0.02] text-slate-200 active:bg-white/[0.06]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25, ease: EASE_CINEMATIC }}
              className="relative z-10 flex flex-col gap-4 border-t border-white/10 pt-6"
            >
              <a
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeFilename}
                className="flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-slate-950"
              >
                Download Resume
              </a>
              <div className="flex items-center justify-center gap-4">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-slate-200"
                >
                  <FiGithub /> GitHub
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-slate-200"
                >
                  <FiLinkedin /> LinkedIn
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
