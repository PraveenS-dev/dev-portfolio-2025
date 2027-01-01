import {
  FiCheckCircle,
  FiDatabase,
  FiLayers,
  FiLock,
  FiMessageSquare,
  FiServer,
  FiShield,
  FiSmartphone,
} from "react-icons/fi";
import { FaReact, FaLaravel, FaNodeJs, FaDocker } from "react-icons/fa";
import { SiMongodb, SiMysql, SiRazorpay, SiSocketdotio } from "react-icons/si";

const ACCENT_MAP = {
  cyan: {
    glow: "from-cyan-500/25 via-sky-500/12 to-transparent",
    border: "border-cyan-400/25",
    badge: "text-cyan-300 bg-cyan-400/10 border-cyan-400/30",
    dot: "bg-cyan-400",
  },
  violet: {
    glow: "from-violet-500/25 via-indigo-500/12 to-transparent",
    border: "border-violet-400/25",
    badge: "text-violet-300 bg-violet-400/10 border-violet-400/30",
    dot: "bg-violet-400",
  },
  blue: {
    glow: "from-blue-500/25 via-cyan-500/12 to-transparent",
    border: "border-blue-400/25",
    badge: "text-blue-300 bg-blue-400/10 border-blue-400/30",
    dot: "bg-blue-400",
  },
  emerald: {
    glow: "from-emerald-500/22 via-cyan-500/10 to-transparent",
    border: "border-emerald-400/25",
    badge: "text-emerald-300 bg-emerald-400/10 border-emerald-400/30",
    dot: "bg-emerald-400",
  },
};

export default function ProjectVisual({ type, accent = "cyan" }) {
  const theme = ACCENT_MAP[accent] || ACCENT_MAP.cyan;

  return (
    <div className="relative flex h-full min-h-[250px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#050812] p-5 sm:p-7">
      {/* Ambient backdrop glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glow}`}
      />
      <div
        aria-hidden="true"
        className="bg-tech-dots pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_25%,transparent_100%)]"
      />

      {type === "marketplace" && (
        <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-[#080d1b]/90 p-4 shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:scale-[1.02]">
          <div className="mb-3 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <span className="font-mono-tech text-[10px] tracking-widest text-slate-400">
              LANCEO // ESCROW FLOW
            </span>
          </div>

          <div className="space-y-2.5">
            {[
              { label: "Project Brief & Proposal", icon: FiLayers, state: "Matched" },
              { label: "Milestone Escrow Locked", icon: SiRazorpay, state: "Razorpay" },
              { label: "Live Client Workspace", icon: SiSocketdotio, state: "Real-Time" },
            ].map(({ label, icon: Icon, state }) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-medium text-slate-200">{label}</span>
                </div>
                <span className={`rounded-full border px-2 py-0.5 font-mono-tech text-[10px] ${theme.badge}`}>
                  {state}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] px-3 py-2">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-cyan-200">
              <FiCheckCircle className="h-3.5 w-3.5" /> Secure Release Ready
            </span>
            <span className="font-mono-tech text-[10px] text-slate-400">AWS EC2</span>
          </div>
        </div>
      )}

      {type === "mobile" && (
        <div className="relative z-10 flex items-center justify-center gap-4">
          {/* Primary Phone Frame */}
          <div className="w-[180px] sm:w-[196px] rounded-[1.85rem] border border-white/15 bg-[#090d1e]/95 p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:-translate-y-1">
            <div className="mx-auto mb-2.5 h-1.5 w-12 rounded-full bg-white/15" />
            <div className="space-y-2 rounded-[1.25rem] border border-white/[0.06] bg-[#050812] p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] text-violet-300">JobSeekr</span>
                <FiSmartphone className="h-3.5 w-3.5 text-slate-400" />
              </div>
              <div className="rounded-xl border border-violet-400/25 bg-violet-500/10 p-2.5">
                <p className="text-[11px] font-semibold text-white">Application Hub</p>
                <p className="mt-0.5 text-[10px] text-slate-400">Explore • Apply • Track</p>
              </div>
              <div className="space-y-1.5">
                <div className="h-2 w-4/5 rounded-full bg-white/15" />
                <div className="h-2 w-3/5 rounded-full bg-white/10" />
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-2">
                <FiMessageSquare className="h-3.5 w-3.5 text-cyan-300" />
                <span className="text-[10px] text-slate-300">Live Employer Chat</span>
              </div>
            </div>
          </div>

          {/* Floating Companion Card */}
          <div className="hidden sm:flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-[#080d1b]/90 p-3.5 shadow-xl backdrop-blur-md transition-transform duration-500 group-hover:translate-x-1">
            <div className="flex items-center gap-2 text-xs text-slate-200">
              <FaReact className="h-4 w-4 text-sky-400" />
              <span className="font-medium">React Native + Expo</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <SiSocketdotio className="h-3.5 w-3.5 text-violet-300" />
              <span>Socket.IO Messaging</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <SiMongodb className="h-3.5 w-3.5 text-emerald-400" />
              <span>MongoDB + REST</span>
            </div>
          </div>
        </div>
      )}

      {type === "platform" && (
        <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-[#080d1b]/90 p-5 shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:scale-[1.02]">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-blue-300">
              Dual-Backend Architecture
            </span>
            <FaDocker className="h-4 w-4 text-sky-400" />
          </div>

          {/* Top Client Node */}
          <div className="mx-auto mb-3 flex w-fit items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-xs font-medium text-white">
            <FaReact className="h-4 w-4 text-sky-300" />
            <span>React Client • 3 User Roles</span>
          </div>

          {/* Connector */}
          <div className="mx-auto h-4 w-px bg-gradient-to-b from-sky-400/60 to-white/15" />

          {/* Dual Backends */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-center">
              <FaLaravel className="mx-auto mb-1.5 h-5 w-5 text-rose-400" />
              <p className="text-xs font-semibold text-white">Laravel API</p>
              <div className="mt-2 inline-flex items-center gap-1 font-mono-tech text-[10px] text-sky-300">
                <SiMysql className="h-3.5 w-3.5" /> MySQL
              </div>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3 text-center">
              <FaNodeJs className="mx-auto mb-1.5 h-5 w-5 text-emerald-400" />
              <p className="text-xs font-semibold text-white">Node.js API</p>
              <div className="mt-2 inline-flex items-center gap-1 font-mono-tech text-[10px] text-emerald-300">
                <SiMongodb className="h-3.5 w-3.5" /> MongoDB
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] py-2 font-mono-tech text-[10px] text-slate-300">
            <FiServer className="h-3.5 w-3.5 text-blue-300" />
            <span>Job Seekers • Employers • Admins</span>
          </div>
        </div>
      )}

      {type === "dashboard" && (
        <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/10 bg-[#080d1b]/90 p-4 shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:scale-[1.02]">
          <div className="mb-3 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-emerald-300">
              <FiShield className="h-3.5 w-3.5" /> AUTHENTICATED WORKSPACE
            </span>
            <FiLock className="h-3.5 w-3.5 text-slate-400" />
          </div>

          <div className="grid grid-cols-3 gap-2.5 mb-3">
            {["Create", "Read", "Update"].map((op) => (
              <div
                key={op}
                className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-2 text-center"
              >
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-emerald-300">
                  {op}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.025] px-3 py-2"
              >
                <div className="flex items-center gap-2.5">
                  <FiDatabase className="h-3.5 w-3.5 text-cyan-300" />
                  <div className={`h-2 rounded-full bg-white/20 ${row === 1 ? "w-28" : row === 2 ? "w-20" : "w-24"}`} />
                </div>
                <span className="h-2 w-8 rounded-full bg-emerald-400/40" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
