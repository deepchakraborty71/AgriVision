import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// ── Data ──
const MEMBERS = [
  { name: "Arghya Roy",            initials: "AR", gradient: ["#4ade80", "#22d3ee"], angle: "135deg" },
  { name: "Buddhadeb Bhalla",      initials: "BB", gradient: ["#f59e0b", "#ef4444"], angle: "135deg" },
  { name: "Deep Chakraborty",      initials: "DC", gradient: ["#8b5cf6", "#ec4899"], angle: "135deg" },
  { name: "Jit Mondal",            initials: "JM", gradient: ["#34d399", "#3b82f6"], angle: "135deg" },
  { name: "Priyanshu Kumar Ray",   initials: "PK", gradient: ["#f97316", "#eab308"], angle: "135deg" },
];

const STACK = [
  {
    category: "Frontend",
    icon: "⚛️",
    color: "#61dafb",
    colorDim: "rgba(97,218,251,0.08)",
    colorBorder: "rgba(97,218,251,0.18)",
    items: [
      { name: "React", desc: "UI framework for building the interactive interface" },
      { name: "Tailwind CSS", desc: "Utility-first CSS for rapid, consistent styling" },
      { name: "Framer Motion", desc: "Production-ready animations and transitions" },
      { name: "React Router", desc: "Client-side routing between pages" },
    ],
  },
  {
    category: "Backend",
    icon: "🐍",
    color: "#4ade80",
    colorDim: "rgba(74,222,128,0.08)",
    colorBorder: "rgba(74,222,128,0.18)",
    items: [
      { name: "Python", desc: "Core language powering the backend and ML pipeline" },
      { name: "FastAPI", desc: "High-performance REST API for model inference" },
      { name: "Uvicorn", desc: "Lightning-fast ASGI server for production deployment" },
    ],
  },
  {
    category: "AI / ML",
    icon: "🧠",
    color: "#f59e0b",
    colorDim: "rgba(245,158,11,0.08)",
    colorBorder: "rgba(245,158,11,0.18)",
    items: [
      { name: "TensorFlow", desc: "Deep learning framework for model training" },
      { name: "Keras", desc: "High-level API for building the CNN architecture" },
      { name: "NumPy / OpenCV", desc: "Image preprocessing and augmentation pipeline" },
    ],
  },
  {
    category: "Database",
    icon: "🗄️",
    color: "#a78bfa",
    colorDim: "rgba(167,139,250,0.08)",
    colorBorder: "rgba(167,139,250,0.18)",
    items: [
      { name: "MongoDB", desc: "NoSQL database for storing scan history and results" },
      { name: "Firebase", desc: "Real-time data sync and user authentication" },
    ],
  },
];

const STATS = [
  { val: "5",     label: "Team Members",    icon: "👥" },
  { val: "4",     label: "Diseases Detected", icon: "🔬" },
  { val: "99.1%", label: "Model Accuracy",  icon: "🎯" },
  { val: "< 2s",  label: "Inference Speed", icon: "⚡" },
];

// ── Avatar ──
const Avatar = ({ member, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ y: -6, scale: 1.03 }}
    className="flex flex-col items-center gap-4 group"
  >
    {/* Avatar circle */}
    <div className="relative">
      <div
        className="w-24 h-24 rounded-3xl flex items-center justify-center text-2xl font-cab font-900 text-white select-none"
        style={{
          background: `linear-gradient(${member.angle}, ${member.gradient[0]}, ${member.gradient[1]})`,
          boxShadow: `0 8px 32px ${member.gradient[0]}30`,
        }}
      >
        {member.initials}
      </div>
      {/* Glow ring on hover */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow: `0 0 0 2px ${member.gradient[0]}50, 0 0 24px ${member.gradient[0]}25`,
        }}
      />
      {/* Online dot */}
      <div
        className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 flex items-center justify-center"
        style={{ background: "#040C04", borderColor: "#040C04" }}
      >
        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
      </div>
    </div>

    {/* Name */}
    <div className="text-center">
      <p className="font-cab font-700 text-white text-sm leading-tight group-hover:text-green-400 transition-colors duration-200">
        {member.name}
      </p>
      <p className="font-inst text-gray-600 text-[10px] mt-1 uppercase tracking-widest">
        Team AgriVision
      </p>
    </div>
  </motion.div>
);

// ── Stack Card ──
const StackCard = ({ stack, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="rounded-3xl overflow-hidden"
    style={{
      background: "rgba(255,255,255,0.02)",
      border: "1px solid rgba(255,255,255,0.07)",
    }}
  >
    {/* Card header */}
    <div
      className="px-6 py-5 flex items-center gap-3"
      style={{
        background: stack.colorDim,
        borderBottom: `1px solid ${stack.colorBorder}`,
      }}
    >
      <div
        className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl"
        style={{ background: stack.colorDim, border: `1px solid ${stack.colorBorder}` }}
      >
        {stack.icon}
      </div>
      <div>
        <h3 className="font-cab font-800 text-white text-base">{stack.category}</h3>
        <p className="font-inst text-[10px] uppercase tracking-widest mt-0.5" style={{ color: stack.color }}>
          {stack.items.length} technologies
        </p>
      </div>
    </div>

    {/* Items */}
    <div className="p-4 space-y-2.5">
      {stack.items.map((item, i) => (
        <motion.div
          key={item.name}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + i * 0.05 }}
          className="flex items-start gap-3 px-4 py-3 rounded-2xl"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.04)",
          }}
        >
          <div
            className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
            style={{ background: stack.color }}
          />
          <div>
            <span className="font-cab font-700 text-white text-sm">{item.name}</span>
            <p className="font-inst text-gray-500 text-xs mt-0.5 leading-relaxed">{item.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

// ── Main Page ──
export default function About() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen pt-[68px]"
      style={{ background: "linear-gradient(160deg, #040C04 0%, #060f06 50%, #040C04 100%)" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800;900&family=Instrument+Sans:wght@400;500&display=swap');
        .font-cab { font-family: 'Cabinet Grotesk', sans-serif; }
        .font-inst { font-family: 'Instrument Sans', sans-serif; }
      `}</style>

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-5%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[140px]"
          style={{ background: "radial-gradient(circle, rgba(20,83,45,0.22) 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full blur-[130px]"
          style={{ background: "radial-gradient(circle, rgba(6,78,59,0.18) 0%, transparent 70%)" }} />
        <svg className="absolute inset-0 w-full h-full opacity-[0.025]">
          <defs>
            <pattern id="aboutdots" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#4ade80" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#aboutdots)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 py-14">

        {/* ── HERO HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full font-inst text-[11px] font-500 uppercase tracking-[0.12em] text-green-400"
            style={{ background: "rgba(74,222,128,0.06)", border: "1px solid rgba(74,222,128,0.15)" }}
          >
            <span className="text-sm">🌱</span>
            Built with purpose
          </div>

          {/* Team name */}
          <h1
            className="font-cab font-900 text-white leading-[1.0] tracking-[-0.03em] mb-4"
            style={{ fontSize: "clamp(3rem, 8vw, 5.5rem)" }}
          >
            Team{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #4ade80 0%, #34d399 50%, #6ee7b7 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              AgriVision
            </span>
          </h1>

          <p className="font-inst text-gray-400 text-lg max-w-xl mx-auto leading-relaxed mb-10">
            Five developers united by a shared mission — harness the power of AI
            to protect farmers' crops and livelihoods through early disease detection.
          </p>

          {/* Divider with logo */}
          <div className="flex items-center justify-center gap-4">
            <div className="h-px flex-1 max-w-[120px]"
              style={{ background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.3))" }} />
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
              style={{
                background: "rgba(74,222,128,0.08)",
                border: "1px solid rgba(74,222,128,0.2)",
                boxShadow: "0 0 24px rgba(74,222,128,0.1)",
              }}
            >
              🥔
            </div>
            <div className="h-px flex-1 max-w-[120px]"
              style={{ background: "linear-gradient(90deg, rgba(74,222,128,0.3), transparent)" }} />
          </div>
        </motion.div>

        {/* ── STATS ROW ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-20"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl px-5 py-5 text-center"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div
                className="font-cab font-900 text-2xl mb-1"
                style={{
                  background: "linear-gradient(135deg, #4ade80, #34d399)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {stat.val}
              </div>
              <div className="font-inst text-gray-500 text-xs uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── TEAM SECTION ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          {/* Section label */}
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
            <div
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-inst text-xs uppercase tracking-widest text-green-400"
              style={{ background: "rgba(74,222,128,0.06)", border: "1px solid rgba(74,222,128,0.15)" }}
            >
              <span>👥</span> The Team
            </div>
            <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>

          {/* Members — 3 + 2 layout */}
          <div className="flex flex-col items-center gap-10">
            {/* Row 1 — 3 members */}
            <div className="grid grid-cols-3 gap-8 sm:gap-16 w-full max-w-2xl mx-auto">
              {MEMBERS.slice(0, 3).map((m, i) => (
                <Avatar key={m.name} member={m} index={i} />
              ))}
            </div>
            {/* Row 2 — 2 members centered */}
            <div className="grid grid-cols-2 gap-8 sm:gap-16 w-full max-w-sm mx-auto">
              {MEMBERS.slice(3).map((m, i) => (
                <Avatar key={m.name} member={m} index={i + 3} />
              ))}
            </div>
          </div>

          {/* Team card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-14 rounded-3xl p-7 relative overflow-hidden"
            style={{
              background: "rgba(74,222,128,0.03)",
              border: "1px solid rgba(74,222,128,0.1)",
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.35), transparent)" }}
            />
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.18)" }}
              >
                🎓
              </div>
              <div>
                <h3 className="font-cab font-800 text-white text-lg mb-1">Our Mission</h3>
                <p className="font-inst text-gray-400 text-sm leading-relaxed max-w-2xl">
                  AgriVision was built as a college project with a real-world purpose — to give farmers an
                  accessible, AI-powered tool to detect potato leaf diseases early, reduce crop losses,
                  and make precision agriculture available to everyone, not just large-scale operations.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── TECH STACK SECTION ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          {/* Section label */}
          <div className="flex items-center gap-4 mb-12">
            <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
            <div
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-inst text-xs uppercase tracking-widest text-amber-400"
              style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)" }}
            >
              <span>⚙️</span> Tech Stack
            </div>
            <div className="h-px flex-1" style={{ background: "rgba(255,255,255,0.06)" }} />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {STACK.map((stack, i) => (
              <StackCard key={stack.category} stack={stack} index={i} />
            ))}
          </div>

          {/* Architecture flow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-6 rounded-3xl px-8 py-6"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}
          >
            <p className="font-inst text-gray-500 text-xs uppercase tracking-widest mb-5 text-center">System Architecture</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { label: "React UI", color: "#61dafb" },
                { label: "→", color: "#374151", isArrow: true },
                { label: "FastAPI", color: "#4ade80" },
                { label: "→", color: "#374151", isArrow: true },
                { label: "TensorFlow CNN", color: "#f59e0b" },
                { label: "→", color: "#374151", isArrow: true },
                { label: "MongoDB", color: "#a78bfa" },
              ].map((node, i) =>
                node.isArrow ? (
                  <span key={i} className="font-cab font-700 text-gray-600 text-lg">{node.label}</span>
                ) : (
                  <div
                    key={i}
                    className="font-cab font-700 text-sm px-4 py-2.5 rounded-xl"
                    style={{
                      color: node.color,
                      background: `${node.color}12`,
                      border: `1px solid ${node.color}25`,
                    }}
                  >
                    {node.label}
                  </div>
                )
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* ── BOTTOM CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl p-10 text-center relative overflow-hidden"
          style={{ background: "rgba(74,222,128,0.04)", border: "1px solid rgba(74,222,128,0.12)" }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.4), transparent)" }}
          />
          <div className="text-4xl mb-4">🚀</div>
          <h3 className="font-cab font-900 text-white text-2xl mb-3 tracking-tight">
            Try PotatoAI Today
          </h3>
          <p className="font-inst text-gray-400 text-sm max-w-sm mx-auto mb-8 leading-relaxed">
            See what Team AgriVision built — upload a potato leaf and get an AI diagnosis in seconds.
          </p>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate("/detect")}
            className="font-cab font-700 text-white text-sm px-10 py-4 rounded-2xl inline-flex items-center gap-2.5 transition-all duration-200"
            style={{
              background: "linear-gradient(135deg, #16a34a, #059669)",
              boxShadow: "0 4px 28px rgba(74,222,128,0.22)",
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" />
            </svg>
            Scan a Leaf Now
          </motion.button>
        </motion.div>

      </div>
    </div>
  );
}