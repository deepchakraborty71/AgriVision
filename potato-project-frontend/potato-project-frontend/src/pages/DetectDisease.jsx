import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { predictDisease } from "../services/potatoApi";

// ── Result data per disease ──
const DISEASE_RESULTS = {
  "Late Blight": {
    severity: "Severe",
    severityColor: "#ef4444",
    severityBg: "rgba(239,68,68,0.08)",
    severityBorder: "rgba(239,68,68,0.2)",
    pathogen: "Phytophthora infestans",
    confidence: 98.1,
    description:
      "Late blight is the most destructive potato disease. Water-soaked lesions rapidly expand and turn dark brown with white mold on leaf undersides under humid conditions.",
    treatment: [
      "Apply copper-based fungicides immediately",
      "Remove and destroy all infected plant parts",
      "Improve field drainage to reduce humidity",
      "Use certified disease-free seed potatoes next season",
    ],
    prevention: "Plant resistant varieties. Avoid overhead irrigation.",
    emoji: "🔴",
  },
  "Early Blight": {
    severity: "Moderate",
    severityColor: "#f59e0b",
    severityBg: "rgba(245,158,11,0.08)",
    severityBorder: "rgba(245,158,11,0.2)",
    pathogen: "Alternaria solani",
    confidence: 97.4,
    description:
      "Dark brown spots with concentric rings (target-board pattern) appear on lower/older leaves first. Causes defoliation and yield loss if unmanaged.",
    treatment: [
      "Apply chlorothalonil or mancozeb fungicide",
      "Remove heavily infected lower leaves",
      "Ensure adequate plant nutrition (especially nitrogen)",
      "Maintain proper plant spacing for air circulation",
    ],
    prevention: "Rotate crops every 2–3 years. Avoid working in wet fields.",
    emoji: "🟡",
  },
  Healthy: {
    severity: "None",
    severityColor: "#10b981",
    severityBg: "rgba(16,185,129,0.08)",
    severityBorder: "rgba(16,185,129,0.2)",
    pathogen: "No pathogen detected",
    confidence: 99.2,
    description:
      "Your plant appears healthy! Leaves show normal green coloration with no signs of lesions, spots, or abnormal discoloration.",
    treatment: [
      "Continue regular monitoring every 3–5 days",
      "Maintain consistent watering schedule",
      "Apply balanced NPK fertilizer as scheduled",
      "Keep weeds controlled around plants",
    ],
    prevention: "Keep up the good work! Monitor for early signs of stress.",
    emoji: "🟢",
  },
  "Black Scurf": {
    severity: "Low",
    severityColor: "#8b5cf6",
    severityBg: "rgba(139,92,246,0.08)",
    severityBorder: "rgba(139,92,246,0.2)",
    pathogen: "Rhizoctonia solani",
    confidence: 96.8,
    description:
      "Dark, irregular sclerotia (fungal bodies) appear on tuber surfaces. Can cause stem canker and poor plant emergence in severe cases.",
    treatment: [
      "Use certified disease-free seed tubers",
      "Treat seed with fungicide before planting",
      "Avoid planting in cold, wet soils",
      "Practice 3–4 year crop rotation",
    ],
    prevention: "Ensure proper soil temperature before planting (>10°C).",
    emoji: "🟣",
  },
};

// ── Scanning animation ──
const ScanningOverlay = ({ progress }) => (
  <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
    <div
      className="absolute left-0 right-0 h-0.5 transition-none"
      style={{
        top: `${progress}%`,
        background: "linear-gradient(90deg, transparent, #4ade80, #34d399, #4ade80, transparent)",
        boxShadow: "0 0 12px rgba(74,222,128,0.8)",
      }}
    />
    <div
      className="absolute left-0 right-0 h-16"
      style={{
        top: `${progress - 8}%`,
        background: "linear-gradient(180deg, transparent, rgba(74,222,128,0.04), transparent)",
      }}
    />
  </div>
);

export default function DetectDisease() {
  const [dragOver, setDragOver] = useState(false);
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [stage, setStage] = useState("idle"); // idle | scanning | result
  const [scanProgress, setScanProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const fileRef = useRef();
  const scanTimerRef = useRef(null);

  const finishScan = (disease, confidence) => {
    const diseaseResult = DISEASE_RESULTS[disease] || DISEASE_RESULTS.Healthy;
    const confidencePercent = Number((confidence * 100).toFixed(1));

    setResult({
      disease,
      ...diseaseResult,
      confidence: Number.isFinite(confidencePercent) ? confidencePercent : diseaseResult.confidence,
    });
    setStage("result");
    setScanProgress(100);
  };

  const processFile = async (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setImage(file);
    setImageUrl(URL.createObjectURL(file));
    setStage("scanning");
    setScanProgress(0);
    setResult(null);
    setError("");

    if (scanTimerRef.current) {
      clearInterval(scanTimerRef.current);
    }

    scanTimerRef.current = setInterval(() => {
      setScanProgress((current) => Math.min(current + 2, 90));
    }, 80);

    try {
      const payload = await predictDisease(file);
      if (scanTimerRef.current) {
        clearInterval(scanTimerRef.current);
      }
      finishScan(payload.disease, payload.confidence);
    } catch (requestError) {
      if (scanTimerRef.current) {
        clearInterval(scanTimerRef.current);
      }
      setStage("error");
      setError(requestError.message || "Unable to reach the backend model.");
    }
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    processFile(e.dataTransfer.files[0]);
  }, []);

  const reset = () => {
    if (scanTimerRef.current) {
      clearInterval(scanTimerRef.current);
    }
    setStage("idle");
    setImage(null);
    setImageUrl(null);
    setResult(null);
    setScanProgress(0);
    setError("");
  };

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

      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-[-10%] w-[500px] h-[500px] rounded-full blur-[130px]"
          style={{ background: "radial-gradient(circle, rgba(20,83,45,0.3) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 right-[-5%] w-[400px] h-[400px] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(6,78,59,0.2) 0%, transparent 70%)" }} />
        {/* Dot grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
          <defs>
            <pattern id="dots2" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#4ade80" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots2)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-5 py-14">

        {/* ── PAGE HEADER ── */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}
          className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full font-inst text-[11px] font-500 uppercase tracking-[0.12em] text-green-400"
            style={{ background: "rgba(74,222,128,0.06)", border: "1px solid rgba(74,222,128,0.15)" }}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            AI Model Ready
          </div>
          <h1 className="font-cab font-900 text-white leading-[1.05] tracking-[-0.03em] mb-4"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}>
            Detect Potato<br />
            <span style={{ background: "linear-gradient(90deg, #4ade80, #34d399, #6ee7b7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Leaf Disease
            </span>
          </h1>
          <p className="font-inst text-gray-400 text-base max-w-md mx-auto leading-relaxed">
            Upload a clear photo of a potato leaf. Our CNN model analyzes it in seconds and returns a diagnosis with treatment plan.
          </p>
        </motion.div>

        {/* ── MAIN CARD ── */}
        <div className="grid lg:grid-cols-2 gap-6 items-start">

          {/* LEFT — Upload / Preview */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.1 }}>
            <div className="rounded-3xl overflow-hidden"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>

              {/* Header */}
              <div className="px-6 py-4 flex items-center justify-between"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.2)" }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="1.8" className="w-4 h-4">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                    </svg>
                  </div>
                  <span className="font-cab font-700 text-white text-sm">Upload Image</span>
                </div>
                {stage !== "idle" && (
                  <button onClick={reset} className="font-inst text-xs text-gray-500 hover:text-white transition-colors flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                      <path d="M3 12a9 9 0 109-9M3 3v6h6" />
                    </svg>
                    Reset
                  </button>
                )}
              </div>

              {/* Upload / Preview area */}
              <div className="p-5">
                <AnimatePresence mode="wait">
                  {stage === "idle" ? (
                    <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      onClick={() => fileRef.current.click()}
                      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={onDrop}
                      className="relative rounded-2xl cursor-pointer transition-all duration-300 flex flex-col items-center justify-center py-16 px-6 text-center"
                      style={{
                        border: `2px dashed ${dragOver ? "rgba(74,222,128,0.5)" : "rgba(74,222,128,0.15)"}`,
                        background: dragOver ? "rgba(74,222,128,0.04)" : "rgba(74,222,128,0.01)",
                        minHeight: "280px",
                      }}>
                      <input ref={fileRef} type="file" accept="image/*" className="hidden"
                        onChange={(e) => processFile(e.target.files[0])} />

                      <motion.div animate={{ y: dragOver ? -6 : 0 }} transition={{ duration: 0.2 }}
                        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                        style={{ background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.15)" }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="1.5" className="w-8 h-8">
                          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                        </svg>
                      </motion.div>

                      <p className="font-cab font-700 text-white mb-1.5">
                        {dragOver ? "Drop it here!" : "Drag & drop your image"}
                      </p>
                      <p className="font-inst text-gray-500 text-sm mb-5">or click to browse files</p>

                      <div className="flex items-center gap-3 flex-wrap justify-center">
                        {["JPG", "PNG", "WEBP"].map((f) => (
                          <span key={f} className="font-inst text-[10px] text-gray-600 px-2.5 py-1 rounded-lg"
                            style={{ border: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}>
                            {f}
                          </span>
                        ))}
                        <span className="font-inst text-[10px] text-gray-600">Max 10MB</span>
                      </div>
                    </motion.div>

                  ) : (
                    <motion.div key="preview" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                      className="relative rounded-2xl overflow-hidden" style={{ minHeight: "280px" }}>
                      <img src={imageUrl} alt="Uploaded leaf" className="w-full object-cover rounded-2xl"
                        style={{ minHeight: "280px", maxHeight: "360px" }} />

                      {/* Scanning overlay */}
                      {stage === "scanning" && (
                        <>
                          <div className="absolute inset-0 rounded-2xl" style={{ background: "rgba(4,12,4,0.35)" }} />
                          <ScanningOverlay progress={scanProgress} />
                          {/* Corner brackets */}
                          {["top-3 left-3 border-t-2 border-l-2", "top-3 right-3 border-t-2 border-r-2",
                            "bottom-3 left-3 border-b-2 border-l-2", "bottom-3 right-3 border-b-2 border-r-2"].map((cls, i) => (
                            <div key={i} className={`absolute w-7 h-7 border-green-400 ${cls}`} />
                          ))}
                          {/* Status */}
                          <div className="absolute bottom-4 left-4 right-4">
                            <div className="flex justify-between mb-1.5">
                              <span className="font-inst text-green-400 text-xs">Analyzing leaf tissue...</span>
                              <span className="font-cab font-700 text-green-400 text-xs">{Math.round(scanProgress)}%</span>
                            </div>
                            <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                              <motion.div className="h-full rounded-full"
                                style={{ width: `${scanProgress}%`, background: "linear-gradient(90deg, #16a34a, #4ade80)" }} />
                            </div>
                          </div>
                        </>
                      )}

                      {/* Done badge */}
                      {stage === "result" && (
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300 }}
                          className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-inst text-xs font-500"
                          style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", color: "#10b981" }}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Analysis Complete
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Tips */}
              <div className="px-6 pb-5 grid grid-cols-3 gap-3">
                {[
                  { icon: "☀️", tip: "Good lighting" },
                  { icon: "🎯", tip: "Clear focus" },
                  { icon: "🍃", tip: "Single leaf" },
                ].map(({ icon, tip }) => (
                  <div key={tip} className="flex flex-col items-center gap-1.5 py-3 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <span className="text-lg">{icon}</span>
                    <span className="font-inst text-[10px] text-gray-500">{tip}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Result / Idle state */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55, delay: 0.15 }}>
            <AnimatePresence mode="wait">

              {/* IDLE state */}
              {stage === "idle" && (
                <motion.div key="idle-right" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="rounded-3xl p-8 flex flex-col items-center justify-center text-center"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", minHeight: "440px" }}>
                  <div className="text-6xl mb-5" style={{ filter: "drop-shadow(0 0 20px rgba(74,222,128,0.2))" }}>🔬</div>
                  <h3 className="font-cab font-800 text-white text-xl mb-2">Awaiting Sample</h3>
                  <p className="font-inst text-gray-500 text-sm leading-relaxed max-w-xs">
                    Upload a potato leaf image on the left to begin AI-powered disease detection.
                  </p>
                  <div className="mt-8 w-full space-y-2.5">
                    {["Detects Early & Late Blight", "Identifies Black Scurf", "99.1% average accuracy", "Results in under 2 seconds"].map((f) => (
                      <div key={f} className="flex items-center gap-3 px-4 py-3 rounded-xl font-inst text-sm text-gray-400"
                        style={{ background: "rgba(74,222,128,0.03)", border: "1px solid rgba(74,222,128,0.08)" }}>
                        <span className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center"
                          style={{ background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)" }}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5" className="w-2.5 h-2.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                        </span>
                        {f}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* SCANNING state */}
              {stage === "scanning" && (
                <motion.div key="scanning-right" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="rounded-3xl p-8 flex flex-col items-center justify-center text-center"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", minHeight: "440px" }}>
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 rounded-full border-2 border-transparent mb-6 flex items-center justify-center"
                    style={{ borderTopColor: "#4ade80", borderRightColor: "rgba(74,222,128,0.3)" }}>
                    <span className="text-2xl">🧬</span>
                  </motion.div>
                  <h3 className="font-cab font-800 text-white text-xl mb-2">Analyzing...</h3>
                  <p className="font-inst text-gray-500 text-sm mb-8">Running image through CNN model</p>

                  <div className="w-full space-y-3">
                    {["Preprocessing image", "Feature extraction", "Disease classification", "Generating report"].map((step, i) => {
                      const stepPct = i * 25;
                      const done = scanProgress > stepPct + 20;
                      const active = scanProgress > stepPct && !done;
                      return (
                        <div key={step} className="flex items-center gap-3 px-4 py-3 rounded-xl"
                          style={{ background: done ? "rgba(74,222,128,0.05)" : "rgba(255,255,255,0.02)", border: `1px solid ${done ? "rgba(74,222,128,0.15)" : "rgba(255,255,255,0.05)"}` }}>
                          <div className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300`}
                            style={{ background: done ? "rgba(74,222,128,0.2)" : active ? "rgba(74,222,128,0.1)" : "rgba(255,255,255,0.04)", border: `1px solid ${done ? "rgba(74,222,128,0.4)" : "rgba(255,255,255,0.08)"}` }}>
                            {done
                              ? <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5" className="w-3 h-3"><path d="M20 6L9 17l-5-5" /></svg>
                              : active
                                ? <motion.span animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full bg-green-400" />
                                : <span className="w-1.5 h-1.5 rounded-full bg-gray-700" />}
                          </div>
                          <span className={`font-inst text-sm ${done ? "text-green-400" : active ? "text-white" : "text-gray-600"}`}>{step}</span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* RESULT state */}
              {stage === "result" && result && (
                <motion.div key="result-right" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-3xl overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>

                  {/* Result header */}
                  <div className="px-6 py-5" style={{ background: result.severityBg, borderBottom: `1px solid ${result.severityBorder}` }}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xl">{result.emoji}</span>
                          <span className="font-inst text-xs uppercase tracking-widest" style={{ color: result.severityColor }}>
                            {result.severity === "None" ? "Healthy Plant" : "Disease Detected"}
                          </span>
                        </div>
                        <h2 className="font-cab font-800 text-white text-2xl tracking-tight">
                          {result.disease || "Detection Result"}
                        </h2>
                        <p className="font-inst text-gray-400 text-xs mt-1 italic">{result.pathogen}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-cab font-800 text-white text-3xl">{result.confidence}%</div>
                        <div className="font-inst text-xs text-gray-500">Confidence</div>
                      </div>
                    </div>

                    {/* Confidence bar */}
                    <div className="mt-4 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <motion.div initial={{ width: 0 }} animate={{ width: `${result.confidence}%` }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${result.severityColor}99, ${result.severityColor})` }} />
                    </div>

                    {/* Severity badge */}
                    <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-inst text-xs"
                      style={{ background: `${result.severityColor}18`, border: `1px solid ${result.severityColor}40`, color: result.severityColor }}>
                      Severity: {result.severity}
                    </div>
                  </div>

                  <div className="px-6 py-5 space-y-5">
                    {/* Description */}
                    <div>
                      <h4 className="font-cab font-700 text-white text-sm mb-2 flex items-center gap-2">
                        <span>📋</span> Description
                      </h4>
                      <p className="font-inst text-gray-400 text-sm leading-relaxed">{result.description}</p>
                    </div>

                    {/* Treatment */}
                    <div>
                      <h4 className="font-cab font-700 text-white text-sm mb-2.5 flex items-center gap-2">
                        <span>💊</span> Recommended Treatment
                      </h4>
                      <div className="space-y-2">
                        {result.treatment.map((t, i) => (
                          <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.07 }}
                            className="flex items-start gap-2.5 px-3 py-2.5 rounded-xl"
                            style={{ background: "rgba(74,222,128,0.03)", border: "1px solid rgba(74,222,128,0.08)" }}>
                            <span className="font-cab font-700 text-green-400 text-xs mt-0.5 flex-shrink-0">0{i + 1}</span>
                            <span className="font-inst text-gray-300 text-xs leading-relaxed">{t}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Prevention */}
                    <div className="px-4 py-3 rounded-xl flex items-start gap-3"
                      style={{ background: "rgba(251,191,36,0.05)", border: "1px solid rgba(251,191,36,0.12)" }}>
                      <span className="text-base flex-shrink-0">⚡</span>
                      <div>
                        <span className="font-cab font-700 text-amber-400 text-xs block mb-0.5">Prevention Tip</span>
                        <span className="font-inst text-gray-400 text-xs leading-relaxed">{result.prevention}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-1">
                      <button onClick={reset}
                        className="flex-1 font-cab font-700 text-white text-sm py-3 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                        style={{ background: "linear-gradient(135deg, #16a34a, #059669)", boxShadow: "0 4px 20px rgba(74,222,128,0.15)" }}>
                        Scan Another
                      </button>
                      <button className="px-4 py-3 rounded-xl transition-all duration-200 hover:bg-white/5"
                        style={{ border: "1px solid rgba(255,255,255,0.08)" }}
                        title="Download Report">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.8" className="w-5 h-5">
                          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {stage === "error" && (
                <motion.div key="error-right" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  className="rounded-3xl p-8 flex flex-col items-center justify-center text-center"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", minHeight: "440px" }}>
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                    style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
                    <span className="text-2xl">⚠️</span>
                  </div>
                  <h3 className="font-cab font-800 text-white text-xl mb-2">Backend Unavailable</h3>
                  <p className="font-inst text-gray-400 text-sm leading-relaxed max-w-xs">{error}</p>
                  <button onClick={reset}
                    className="mt-6 font-cab font-700 text-white text-sm px-5 py-3 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    style={{ background: "linear-gradient(135deg, #16a34a, #059669)", boxShadow: "0 4px 20px rgba(74,222,128,0.15)" }}>
                    Try Again
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}