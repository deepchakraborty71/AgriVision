import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Detect Diseases", to: "/detect" },
    { label: "Diseases Info", to: "/diseases" },
    { label: "About", to: "/about" },
  ];

  const teamMembers = [
    { name: "Arghya Roy",          initials: "AR", gradient: "linear-gradient(135deg, #4ade80, #22d3ee)" },
    { name: "Buddhadeb Bhalla",    initials: "BB", gradient: "linear-gradient(135deg, #f59e0b, #ef4444)" },
    { name: "Deep Chakraborty",    initials: "DC", gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)" },
    { name: "Jit Mondal",          initials: "JM", gradient: "linear-gradient(135deg, #34d399, #3b82f6)" },
    { name: "Priyanshu Kumar Ray", initials: "PK", gradient: "linear-gradient(135deg, #f97316, #eab308)" },
  ];

  const techStack = [
    { name: "React",       icon: "⚛️", color: "#61dafb", desc: "Frontend UI" },
    { name: "FastAPI",     icon: "🐍", color: "#4ade80", desc: "Backend API" },
    { name: "TensorFlow",  icon: "🧠", color: "#f59e0b", desc: "AI / ML Model" },
    { name: "MongoDB",     icon: "🗄️", color: "#a78bfa", desc: "Database" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800;900&family=Instrument+Sans:wght@400;500&display=swap');
        .font-cab { font-family: 'Cabinet Grotesk', sans-serif; }
        .font-inst { font-family: 'Instrument Sans', sans-serif; }
      `}</style>

      {/* ── WAVE SEPARATOR — visually separates hero from footer ── */}
      <div style={{ background: "#040C04", lineHeight: 0 }}>
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: "80px" }}>
          <path
            d="M0,40 C180,80 360,0 540,40 C720,80 900,0 1080,40 C1260,80 1380,20 1440,40 L1440,80 L0,80 Z"
            fill="#080f08"
          />
        </svg>
      </div>

      <footer style={{ background: "#080f08" }} className="relative overflow-hidden">

        {/* Subtle top glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px]"
          style={{ background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.4), transparent)" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] blur-[100px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(20,83,45,0.3) 0%, transparent 70%)" }} />

        {/* ── CTA BAND ── */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-12">
          

          {/* ── MAIN GRID ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>

            {/* Col 1 — Brand */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.2)" }}>
                  🥔
                </div>
                <div>
                  <div className="font-cab font-800 text-white text-lg leading-none">
                    Potato<span className="text-green-400">AI</span>
                  </div>
                  <div className="font-inst text-[9px] text-gray-600 uppercase tracking-[0.15em] mt-0.5">
                    Disease Detector
                  </div>
                </div>
              </div>
              <p className="font-inst text-gray-600 text-xs leading-relaxed mb-5">
                AI-powered detection for potato plant diseases. Fast, accurate, and free for every farmer.
              </p>

              {/* Live status */}
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl w-fit"
                style={{ background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.12)" }}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-inst text-emerald-400 text-[10px]">Model Online · 99.1% Accuracy</span>
              </div>
            </motion.div>

            {/* Col 2 — Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="font-cab font-800 text-white text-xs uppercase tracking-[0.15em] mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-green-500/50" />
                Navigation
              </h4>
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink to={link.to} end={link.to === "/"}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-xl font-inst text-sm transition-all duration-200 group ${
                          isActive
                            ? "text-green-400"
                            : "text-gray-500 hover:text-white"
                        }`
                      }
                      style={({ isActive }) => isActive ? {
                        background: "rgba(74,222,128,0.06)",
                        border: "1px solid rgba(74,222,128,0.1)",
                      } : {}}
                    >
                      {({ isActive }) => (
                        <>
                          <span className={`w-1 h-1 rounded-full flex-shrink-0 transition-all duration-200 ${
                            isActive ? "bg-green-400 scale-125" : "bg-gray-700 group-hover:bg-gray-500"
                          }`} />
                          {link.label}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Col 3 — Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              <h4 className="font-cab font-800 text-white text-xs uppercase tracking-[0.15em] mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-amber-500/50" />
                Built With
              </h4>
              <div className="space-y-2">
                {techStack.map((tech) => (
                  <div key={tech.name}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 hover:scale-[1.02] cursor-default"
                    style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.04)" }}>
                    <span className="text-base flex-shrink-0">{tech.icon}</span>
                    <div>
                      <div className="font-cab font-700 text-sm leading-none" style={{ color: tech.color }}>{tech.name}</div>
                      <div className="font-inst text-[10px] text-gray-600 mt-0.5">{tech.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Col 4 — Team */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="font-cab font-800 text-white text-xs uppercase tracking-[0.15em] mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-purple-500/50" />
                Team AgriVision
              </h4>
              <ul className="space-y-2">
                {teamMembers.map((member) => (
                  <li key={member.name}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 group hover:bg-white/[0.03] cursor-default"
                    style={{ border: "1px solid transparent" }}>
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center font-cab font-800 text-[9px] text-white flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                      style={{ background: member.gradient }}
                    >
                      {member.initials}
                    </div>
                    <span className="font-inst text-gray-500 text-xs group-hover:text-gray-300 transition-colors duration-200">
                      {member.name}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* ── BOTTOM BAR ── */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          >
            <p className="font-inst text-xs text-gray-700">
              © {currentYear}{" "}
              <span className="text-green-400/60 font-500">Team AgriVision</span>
              {" "}· All rights reserved
            </p>

            <div className="flex items-center gap-1.5 font-inst text-xs text-gray-700">
              <span>Made with</span>
              <span className="text-red-400/50">♥</span>
              <span>for farmers everywhere</span>
            </div>

            <div className="flex items-center gap-2 font-inst text-[10px] text-gray-700 px-3 py-1.5 rounded-lg"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
              <span>🎓</span>
              <span>College Project · {currentYear}</span>
            </div>
          </motion.div>
        </div>
      </footer>
    </>
  );
}