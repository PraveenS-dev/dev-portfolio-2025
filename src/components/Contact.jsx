import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import Swal from "sweetalert2";
import {
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiSend,
  FiArrowUpRight,
} from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";
import { EASE_CINEMATIC, VIEWPORT_ONCE } from "../lib/motion";
import SectionHeader from "./ui/SectionHeader";
import SpotlightCard from "./ui/SpotlightCard";
import MagneticButton from "./ui/MagneticButton";

export default function Contact() {
  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for older browsers
      const el = document.createElement("textarea");
      el.value = personalInfo.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          Swal.fire({
            icon: "success",
            title: "Message Sent!",
            text: "Thank you for reaching out. I will get back to you soon.",
            timer: 3000,
            showConfirmButton: false,
            customClass: {
              popup: "obsidian-swal",
              title: "obsidian-swal-title",
              htmlContainer: "obsidian-swal-text",
            },
          });
          formRef.current?.reset();
        },
        () => {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong! Please try again later.",
            timer: 3000,
            showConfirmButton: false,
            customClass: {
              popup: "obsidian-swal",
              title: "obsidian-swal-title",
              htmlContainer: "obsidian-swal-text",
            },
          });
        }
      )
      .finally(() => {
        setSending(false);
      });
  };

  const inputBase =
    "w-full rounded-xl border border-white/[0.1] bg-[#060a16]/85 px-4 py-3.5 text-sm sm:text-[15px] text-white placeholder-slate-500 transition-all duration-300 focus:border-cyan-400/70 focus:bg-[#070d1d] focus:outline-none focus:ring-2 focus:ring-cyan-400/20";

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Subtle closing ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -z-0 h-[460px] w-[820px] -translate-x-1/2 rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.28) 0%, rgba(139,92,246,0.18) 45%, transparent 72%)",
          filter: "blur(70px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          eyebrow="05 / Contact"
          title="Let’s build something"
          highlight="extraordinary."
          subtitle="Have a project or just want to say hi? My inbox is open for all opportunities."
          align="center"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Info & Quick Connect */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.72, ease: EASE_CINEMATIC }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Interactive Copy Email Card */}
            <SpotlightCard className="p-6 sm:p-7" spotlightColor="rgba(56, 189, 248, 0.16)">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <FiMail className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Inbox Open
                </span>
              </div>

              <p className="mt-5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Direct Email
              </p>
              <a
                href={`mailto:${personalInfo.email}`}
                className="mt-1.5 block break-all font-display text-lg sm:text-xl font-semibold text-white transition-colors hover:text-cyan-300"
              >
                {personalInfo.email}
              </a>

              <div className="mt-5 flex flex-wrap gap-3">
                <MagneticButton
                  type="button"
                  onClick={handleCopyEmail}
                  variant={copied ? "primary" : "outline"}
                  size="sm"
                  cursorLabel={copied ? "COPIED" : "COPY"}
                >
                  {copied ? (
                    <>
                      <FiCheck className="h-4 w-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </MagneticButton>
                <MagneticButton
                  as="a"
                  href={`mailto:${personalInfo.email}`}
                  variant="secondary"
                  size="sm"
                >
                  <span>Mail App</span>
                  <FiArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </SpotlightCard>

            {/* Social Links Card */}
            <SpotlightCard className="p-6 sm:p-7" spotlightColor="rgba(139, 92, 246, 0.16)">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-slate-400">
                Connect Online
              </p>
              <div className="mt-4 space-y-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.06]"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-white">
                    <FiGithub className="h-5 w-5 text-cyan-300" />
                    GitHub (@PraveenS-dev)
                  </span>
                  <FiArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.06]"
                >
                  <span className="flex items-center gap-3 text-sm font-medium text-white">
                    <FiLinkedin className="h-5 w-5 text-sky-400" />
                    LinkedIn (Praveen Kumar)
                  </span>
                  <FiArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right EmailJS Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.72, delay: 0.1, ease: EASE_CINEMATIC }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="h-full p-6 sm:p-9" spotlightColor="rgba(56, 189, 248, 0.12)">
              <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-slate-400"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="user_name"
                      placeholder="Your Name"
                      required
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-slate-400"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="user_email"
                      placeholder="Your Email"
                      required
                      className={inputBase}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Your Message"
                    rows="6"
                    required
                    className={`${inputBase} resize-none`}
                  />
                </div>

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    disabled={sending}
                    variant="primary"
                    size="lg"
                    className="w-full disabled:cursor-not-allowed disabled:opacity-65"
                    cursorLabel="SEND"
                  >
                    <FiSend className="h-4 w-4" />
                    <span>{sending ? "Sending Message..." : "Send Message"}</span>
                  </MagneticButton>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
