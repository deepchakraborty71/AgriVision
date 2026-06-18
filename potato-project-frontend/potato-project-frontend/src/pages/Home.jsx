import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// ── Scan Line Animation ── (KEEP AS IS)
const ScanVisual = () => {
  const [scan, setScan] = useState(0);
  const [detected, setDetected] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      setScan((p) => {
        if (p >= 100) { setDetected(true); return 0; }
        if (p === 0) setDetected(false);
        return p + 0.8;
      });
    }, 20);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      className="relative w-80 h-80 rounded-3xl overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #0a1a0a 0%, #0d1f10 100%)",
        border: "1px solid rgba(74,222,128,0.15)",
        boxShadow: "0 0 60px rgba(74,222,128,0.08), inset 0 0 40px rgba(0,0,0,0.5)",
      }}
    >
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <pattern id="smallgrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#4ade80" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#smallgrid)" />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ scale: detected ? [1, 1.05, 1] : 1 }}
          transition={{ duration: 0.4 }}
          className="relative w-40 h-40 flex items-center justify-center"
        >
          <div className="text-9xl select-none"
            style={{ filter: "drop-shadow(0 0 24px rgba(74,222,128,0.35))" }}>
            🍃
          </div>
          {detected && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 rounded-full border-2 border-red-400/60"
              style={{ boxShadow: "0 0 20px rgba(239,68,68,0.3)" }}
            />
          )}
        </motion.div>
      </div>

      {[
        "top-3 left-3 border-t-2 border-l-2",
        "top-3 right-3 border-t-2 border-r-2",
        "bottom-3 left-3 border-b-2 border-l-2",
        "bottom-3 right-3 border-b-2 border-r-2",
      ].map((cls, i) => (
        <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 0.3 + i * 0.1 }}
          className={`absolute w-8 h-8 border-green-400 ${cls}`} />
      ))}

      <div className="absolute left-0 right-0 pointer-events-none" style={{ top: `${scan}%` }}>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-green-400 to-transparent" />
        <div className="w-full h-8 -mt-4 bg-gradient-to-b from-transparent via-green-400/8 to-transparent" />
      </div>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-green-400/60 text-[10px] font-mono uppercase tracking-widest">
            {detected ? "Analysis Complete" : "Scanning..."}
          </span>
          <span className="text-green-400/60 text-[10px] font-mono">{Math.round(scan)}%</span>
        </div>
        <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-75"
            style={{ width: `${scan}%` }} />
        </div>
      </div>
    </div>
  );
};

const Blob = ({ style }) => (
  <div className="absolute rounded-full blur-[130px] pointer-events-none" style={style} />
);

// ── Main Hero ──
export default function HeroSection() {
  const [count, setCount] = useState({ acc: 0, speed: 0, scans: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const duration = 1800;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;
    const t = setInterval(() => {
      step++;
      const progress = step / steps;
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount({
        acc: Math.round(ease * 99.1 * 10) / 10,
        speed: Math.round(ease * 2 * 10) / 10,
        scans: Math.round(ease * 10000),
      });
      if (step >= steps) clearInterval(t);
    }, interval);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 md:px-12"
      style={{ background: "#040C04" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800;900&family=Instrument+Sans:wght@400;500&display=swap');
        .font-cab { font-family: 'Cabinet Grotesk', sans-serif; }
        .font-inst { font-family: 'Instrument Sans', sans-serif; }
      `}</style>

      {/* ── BACKGROUND ── */}
      <Blob style={{ width: 750, height: 750, top: "-20%", left: "-15%",
        background: "radial-gradient(circle, rgba(20,83,45,0.4) 0%, transparent 70%)" }} />
      <Blob style={{ width: 600, height: 600, bottom: "-15%", right: "-10%",
        background: "radial-gradient(circle, rgba(6,78,59,0.3) 0%, transparent 70%)" }} />
      <Blob style={{ width: 350, height: 350, top: "35%", right: "25%",
        background: "radial-gradient(circle, rgba(5,46,22,0.45) 0%, transparent 70%)" }} />

      {/* Dot grid */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none">
        <defs>
          <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#4ade80" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>

      {/* Horizontal center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(20,83,45,0.12) 0%, transparent 65%)" }} />

      {/* ── HERO GRID ── */}
      <div className="relative z-10 max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-16 xl:gap-28 items-center pt-24 pb-16">

        {/* ── LEFT — Text ── */}
        <div className="flex flex-col">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 mb-10 px-4 py-2.5 rounded-full w-fit"
            style={{ background: "rgba(74,222,128,0.06)", border: "1px solid rgba(74,222,128,0.18)" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            <span className="font-inst text-[11px] font-500 text-green-400 uppercase tracking-[0.14em]">
              AI-Powered Plant Diagnostics
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-cab font-900 text-white leading-[1.02] tracking-[-0.035em] mb-8"
            style={{ fontSize: "clamp(3rem, 5.5vw, 5.5rem)" }}
          >
            Protect Your<br />
            Potato Crop<br />
            <span style={{
              background: "linear-gradient(90deg, #4ade80 0%, #34d399 50%, #6ee7b7 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              Before It's Gone.
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="font-inst text-gray-400 leading-relaxed mb-12"
            style={{ fontSize: "clamp(1rem, 1.5vw, 1.15rem)", maxWidth: "480px", fontWeight: 400 }}
          >
            Snap a photo of any potato leaf. Our deep learning model identifies{" "}
            <span className="text-white" style={{ fontWeight: 500 }}>Early Blight, Late Blight</span>
            , and more — with a full treatment plan — in under 2 seconds.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.38 }}
            className="flex flex-wrap gap-4 mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 0 0 1px rgba(74,222,128,0.3), 0 12px 40px rgba(74,222,128,0.3)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/detect")}
              className="font-cab font-700 text-white px-9 py-4 rounded-2xl flex items-center gap-3 transition-all duration-200"
              style={{
                fontSize: "clamp(0.9rem, 1.2vw, 1rem)",
                background: "linear-gradient(135deg, #16a34a 0%, #059669 100%)",
                boxShadow: "0 0 0 1px rgba(74,222,128,0.2), 0 8px 32px rgba(74,222,128,0.2)",
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 flex-shrink-0">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
              </svg>
              Scan a Leaf Now
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03, borderColor: "rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.05)" }}
              whileTap={{ scale: 0.97 }}
              className="font-cab font-700 text-gray-300 px-9 py-4 rounded-2xl flex items-center gap-2.5 transition-all duration-200 hover:text-white"
              style={{
                fontSize: "clamp(0.9rem, 1.2vw, 1rem)",
                border: "1px solid rgba(255,255,255,0.09)",
                background: "rgba(255,255,255,0.03)",
              }}
            >
              Watch Demo
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-green-400 flex-shrink-0">
                <path d="M8 5v14l11-7z" />
              </svg>
            </motion.button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-10 pt-8"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            {[
              { val: `${count.acc}%`,                          label: "Accuracy"   },
              { val: `< ${count.speed}s`,                      label: "Per Scan"   },
              { val: `${(count.scans / 1000).toFixed(0)}K+`,   label: "Scans Done" },
            ].map(({ val, label }, i) => (
              <motion.div key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65 + i * 0.08 }}>
                <div className="font-cab font-900 text-white tracking-tight"
                  style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}>
                  {val}
                </div>
                <div className="font-inst text-gray-600 uppercase tracking-widest mt-1"
                  style={{ fontSize: "0.65rem" }}>
                  {label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT — Visual (KEPT EXACTLY) ── */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.92 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center lg:justify-end relative"
        >
          <div className="relative">
            <ScanVisual />

            {/* Result chip — top left */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1 }}
              className="absolute -left-12 top-10 rounded-2xl px-4 py-3.5 min-w-[168px]"
              style={{
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.22)",
                backdropFilter: "blur(16px)",
              }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse flex-shrink-0" />
                <span className="font-inst text-red-400 text-[10px] uppercase tracking-widest">Detected</span>
              </div>
              <div className="font-cab font-700 text-white text-sm mb-0.5">Late Blight</div>
              <div className="font-inst text-gray-500 text-[11px]">Phytophthora infestans</div>
            </motion.div>

            {/* Confidence chip — bottom right */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.3 }}
              className="absolute -right-10 -bottom-5 rounded-2xl px-4 py-3.5 min-w-[155px]"
              style={{
                background: "rgba(74,222,128,0.07)",
                border: "1px solid rgba(74,222,128,0.2)",
                backdropFilter: "blur(16px)",
              }}
            >
              <div className="font-inst text-gray-500 text-[10px] uppercase tracking-widest mb-2">Confidence</div>
              <div className="flex items-end gap-1.5 mb-2.5">
                <span className="font-cab font-900 text-white text-2xl">98.1</span>
                <span className="font-cab text-green-400 text-sm mb-0.5">%</span>
              </div>
              <div className="h-1.5 w-full rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "98.1%" }}
                  transition={{ delay: 1.5, duration: 0.9, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #16a34a, #4ade80)" }}
                />
              </div>
            </motion.div>

            {/* Ring glow */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{ boxShadow: "0 0 100px rgba(74,222,128,0.07)" }} />
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="rgba(74,222,128,0.3)" strokeWidth="1.5" className="w-5 h-5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}