import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

// ── Disease Data ──
const DISEASES = [
  {
    id: "late-blight",
    name: "Late Blight",
    scientific: "Phytophthora infestans",
    category: "Oomycete",
    severity: "Critical",
    severityLevel: 5,
    color: "#ef4444",
    colorDim: "rgba(239,68,68,0.1)",
    colorBorder: "rgba(239,68,68,0.2)",
    emoji: "🔴",
    icon: "💀",
    spreadRate: "Very Fast",
    season: "Cool & Wet",
    yieldLoss: "Up to 100%",
    overview:
      "Late blight is the most historically devastating potato disease — responsible for the Irish Great Famine (1845–1849). Caused by the water mold Phytophthora infestans, it can destroy an entire field within days under favorable conditions.",
    symptoms: [
      "Water-soaked, pale green lesions on leaf margins",
      "Rapid browning and death of leaf tissue",
      "White fuzzy mold on undersides of leaves in humid weather",
      "Dark brown to black lesions on stems",
      "Infected tubers show reddish-brown rot under skin",
    ],
    causes: [
      "Cool temperatures (10–25°C) with high humidity",
      "Infected seed tubers or volunteer plants",
      "Windborne sporangia from nearby infected fields",
      "Prolonged leaf wetness (>10 hours)",
    ],
    treatment: [
      "Apply systemic fungicides (metalaxyl, cymoxanil) at first sign",
      "Use protectant fungicides (chlorothalonil, mancozeb) preventively",
      "Remove and destroy all infected plant material immediately",
      "Avoid overhead irrigation; water at base of plants",
      "Improve drainage and air circulation in the field",
    ],
    prevention: [
      "Plant certified disease-free seed potatoes",
      "Use resistant varieties (e.g., Sarpo Mira, Orla)",
      "Monitor fields daily during high-risk weather",
      "Rotate crops with non-solanaceous plants for 2–3 years",
      "Apply fungicides preventively during humid conditions",
    ],
    affectedParts: ["Leaves", "Stems", "Tubers"],
    funFact: "A single infected plant can produce 300,000 sporangia per day, each capable of infecting a new plant.",
  },
  {
    id: "early-blight",
    name: "Early Blight",
    scientific: "Alternaria solani",
    category: "Fungus",
    severity: "Moderate",
    severityLevel: 3,
    color: "#f59e0b",
    colorDim: "rgba(245,158,11,0.1)",
    colorBorder: "rgba(245,158,11,0.2)",
    emoji: "🟡",
    icon: "⚠️",
    spreadRate: "Moderate",
    season: "Warm & Dry",
    yieldLoss: "20–30%",
    overview:
      "Early blight is a common fungal disease that targets older, lower leaves first. Despite its name, it often appears mid-season during warm, dry periods. While less devastating than late blight, it can significantly reduce photosynthesis and yield if left untreated.",
    symptoms: [
      "Dark brown spots with concentric rings (target-board pattern)",
      "Yellow halo surrounding the lesion",
      "Lesions appear first on older, lower leaves",
      "Defoliation starting from the bottom of the plant",
      "Dark, sunken lesions at stem base (collar rot)",
    ],
    causes: [
      "Alternaria solani fungal spores in soil or crop debris",
      "Warm temperatures (24–29°C) with alternating wet/dry cycles",
      "Nutrient-stressed or aging plants are most susceptible",
      "Dense planting with poor air circulation",
    ],
    treatment: [
      "Apply chlorothalonil, mancozeb, or azoxystrobin fungicide",
      "Remove and compost infected leaves (do not leave in field)",
      "Ensure adequate nitrogen fertilization",
      "Increase spacing between plants to improve airflow",
      "Apply fungicide on 7–10 day intervals during outbreak",
    ],
    prevention: [
      "Use certified clean seed potatoes",
      "Maintain proper plant nutrition — especially nitrogen",
      "Practice 2-year crop rotation",
      "Select moderately resistant varieties",
      "Avoid irrigation late in the day to minimize leaf wetness",
    ],
    affectedParts: ["Leaves", "Stems", "Tubers (minor)"],
    funFact: "The concentric ring pattern of early blight lesions is caused by alternating periods of fungal growth and dormancy.",
  },
  {
    id: "black-scurf",
    name: "Black Scurf",
    scientific: "Rhizoctonia solani",
    category: "Fungus",
    severity: "Low",
    severityLevel: 2,
    color: "#8b5cf6",
    colorDim: "rgba(139,92,246,0.1)",
    colorBorder: "rgba(139,92,246,0.2)",
    emoji: "🟣",
    icon: "🔬",
    spreadRate: "Slow",
    season: "Cold & Wet Soil",
    yieldLoss: "10–20%",
    overview:
      "Black scurf is a soil-borne disease caused by the fungus Rhizoctonia solani. It manifests as dark, irregular sclerotia (fungal resting structures) on the tuber surface. While primarily cosmetic on tubers, it can cause serious stem canker that stunts plant growth.",
    symptoms: [
      "Dark brown to black irregular patches on tuber surface",
      "Patches are hard and cannot be washed off",
      "Brown sunken lesions (canker) at stem base",
      "Purplish-red discoloration of stems above soil",
      "Aerial tubers forming on stems in severe infections",
      "Stunted, chlorotic (yellow) plants",
    ],
    causes: [
      "Rhizoctonia solani sclerotia persisting in soil",
      "Cold, wet soil at planting time (below 10°C)",
      "Infected seed tubers carrying sclerotia",
      "Deep planting in heavy clay soils",
    ],
    treatment: [
      "Treat seed tubers with thiabendazole or fludioxonil",
      "Apply in-furrow fungicide at planting",
      "Avoid planting in cold soils — wait until >10°C",
      "Improve soil drainage before planting",
      "Harvest promptly to minimize exposure time",
    ],
    prevention: [
      "Use certified sclerotia-free seed potatoes",
      "Practice 3–4 year rotation avoiding potatoes and beets",
      "Plant only when soil temperature exceeds 10°C",
      "Choose well-drained fields with good soil structure",
      "Shallow planting in cooler conditions",
    ],
    affectedParts: ["Tubers", "Stems", "Roots"],
    funFact: "The black patches on tubers are actually sclerotia — compressed masses of fungal mycelium that can survive in soil for years without a host.",
  },
  {
    id: "healthy",
    name: "Healthy Plant",
    scientific: "Solanum tuberosum",
    category: "Reference",
    severity: "None",
    severityLevel: 0,
    color: "#10b981",
    colorDim: "rgba(16,185,129,0.1)",
    colorBorder: "rgba(16,185,129,0.2)",
    emoji: "🟢",
    icon: "✅",
    spreadRate: "N/A",
    season: "All Seasons",
    yieldLoss: "0%",
    overview:
      "A healthy potato plant shows vigorous growth with deep green leaves, strong stems, and no signs of lesions or discoloration. Understanding what healthy looks like is essential for early disease detection — any deviation from normal should be investigated promptly.",
    symptoms: [
      "Uniform deep green leaf color throughout the canopy",
      "Leaves are smooth with no spots, lesions, or wilting",
      "Stems are firm and upright, medium green",
      "New growth appears regularly and is bright green",
      "Tubers are clean with smooth, unblemished skin",
    ],
    causes: [
      "Adequate water supply (25–50mm/week)",
      "Balanced NPK nutrition with micronutrients",
      "Well-drained, loose soil with pH 5.0–6.5",
      "Proper planting depth and spacing",
    ],
    treatment: [
      "Continue regular monitoring every 3–5 days",
      "Maintain consistent irrigation schedule",
      "Apply balanced fertilizer at recommended rates",
      "Keep weeds controlled to reduce disease pressure",
      "Scout field edges first — diseases enter from borders",
    ],
    prevention: [
      "Use certified disease-free seed potatoes every season",
      "Rotate crops to break disease and pest cycles",
      "Maintain proper plant density for airflow",
      "Apply preventive fungicides during high-risk weather",
      "Keep detailed field records for pattern recognition",
    ],
    affectedParts: ["N/A — Reference only"],
    funFact: "A healthy potato plant can produce up to 10 tubers per plant. One acre of potatoes can yield enough food to feed a person for 5 months.",
  },
];

const SEVERITY_COLORS = {
  Critical: { text: "#ef4444", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.25)" },
  Moderate: { text: "#f59e0b", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.25)" },
  Low: { text: "#8b5cf6", bg: "rgba(139,92,246,0.1)", border: "rgba(139,92,246,0.25)" },
  None: { text: "#10b981", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.25)" },
};

// ── Severity Bar ──
const SeverityBar = ({ level, color }) => (
  <div className="flex items-center gap-2">
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="w-5 h-1.5 rounded-full transition-all duration-300"
          style={{ background: i <= level ? color : "rgba(255,255,255,0.08)" }} />
      ))}
    </div>
    <span className="font-inst text-[10px] text-gray-500">{level}/5</span>
  </div>
);

// ── Detail Panel ──
const DetailPanel = ({ disease, onClose }) => {
  const [tab, setTab] = useState("overview");
  const tabs = ["overview", "symptoms", "treatment", "prevention"];

  return (
    <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-3xl overflow-hidden sticky top-24"
      style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>

      {/* Header */}
      <div className="relative px-6 pt-6 pb-5"
        style={{ background: disease.colorDim, borderBottom: `1px solid ${disease.colorBorder}` }}>
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${disease.color}60, transparent)` }} />

        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
              style={{ background: `${disease.color}18`, border: `1px solid ${disease.colorBorder}` }}>
              {disease.emoji}
            </div>
            <div>
              <h2 className="font-cab font-800 text-white text-xl leading-tight">{disease.name}</h2>
              <p className="font-inst text-xs italic mt-0.5" style={{ color: `${disease.color}99` }}>{disease.scientific}</p>
            </div>
          </div>
          <button onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-500 hover:text-white transition-colors"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Yield Loss", val: disease.yieldLoss },
            { label: "Spread", val: disease.spreadRate },
            { label: "Season", val: disease.season },
          ].map(({ label, val }) => (
            <div key={label} className="rounded-xl px-3 py-2.5 text-center"
              style={{ background: "rgba(0,0,0,0.2)", border: "1px solid rgba(255,255,255,0.05)" }}>
              <div className="font-cab font-700 text-white text-sm">{val}</div>
              <div className="font-inst text-[10px] text-gray-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex px-5 pt-4 gap-1">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className="flex-1 py-2 rounded-xl font-inst text-xs font-500 capitalize transition-all duration-200"
            style={tab === t
              ? { background: disease.colorDim, color: disease.color, border: `1px solid ${disease.colorBorder}` }
              : { color: "#6b7280", border: "1px solid transparent" }}>
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="px-5 py-4 max-h-[420px] overflow-y-auto" style={{ scrollbarWidth: "thin", scrollbarColor: "#16a34a transparent" }}>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}>

            {tab === "overview" && (
              <div className="space-y-4">
                <p className="font-inst text-gray-300 text-sm leading-relaxed">{disease.overview}</p>

                <div>
                  <p className="font-cab font-700 text-white text-xs mb-2.5 uppercase tracking-wider">Severity Level</p>
                  <SeverityBar level={disease.severityLevel} color={disease.color} />
                </div>

                <div>
                  <p className="font-cab font-700 text-white text-xs mb-2.5 uppercase tracking-wider">Affected Parts</p>
                  <div className="flex flex-wrap gap-2">
                    {disease.affectedParts.map((p) => (
                      <span key={p} className="font-inst text-xs px-3 py-1.5 rounded-lg"
                        style={{ background: disease.colorDim, color: disease.color, border: `1px solid ${disease.colorBorder}` }}>
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl px-4 py-3.5 flex gap-3"
                  style={{ background: "rgba(251,191,36,0.05)", border: "1px solid rgba(251,191,36,0.12)" }}>
                  <span className="text-lg flex-shrink-0">💡</span>
                  <div>
                    <p className="font-cab font-700 text-amber-400 text-xs mb-1">Did You Know?</p>
                    <p className="font-inst text-gray-400 text-xs leading-relaxed">{disease.funFact}</p>
                  </div>
                </div>
              </div>
            )}

            {tab === "symptoms" && (
              <div className="space-y-2.5">
                <p className="font-inst text-gray-500 text-xs mb-3">Look for these signs on your plants:</p>
                {disease.symptoms.map((s, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-3 px-4 py-3 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <span className="font-cab font-800 text-xs flex-shrink-0 mt-0.5"
                      style={{ color: disease.color }}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-inst text-gray-300 text-sm leading-relaxed">{s}</span>
                  </motion.div>
                ))}
                <div className="mt-3 px-4 py-3 rounded-xl flex gap-3"
                  style={{ background: disease.colorDim, border: `1px solid ${disease.colorBorder}` }}>
                  <span className="text-sm flex-shrink-0">⚡</span>
                  <p className="font-inst text-xs leading-relaxed" style={{ color: `${disease.color}cc` }}>
                    <strong>Causes:</strong> {disease.causes[0]}
                  </p>
                </div>
              </div>
            )}

            {tab === "treatment" && (
              <div className="space-y-2.5">
                <p className="font-inst text-gray-500 text-xs mb-3">Recommended actions if disease is detected:</p>
                {disease.treatment.map((t, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-3 px-4 py-3 rounded-xl"
                    style={{ background: "rgba(74,222,128,0.03)", border: "1px solid rgba(74,222,128,0.08)" }}>
                    <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                      style={{ background: "rgba(74,222,128,0.15)", border: "1px solid rgba(74,222,128,0.3)" }}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2.5" className="w-3 h-3">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                    <span className="font-inst text-gray-300 text-sm leading-relaxed">{t}</span>
                  </motion.div>
                ))}
              </div>
            )}

            {tab === "prevention" && (
              <div className="space-y-2.5">
                <p className="font-inst text-gray-500 text-xs mb-3">Best practices to avoid infection:</p>
                {disease.prevention.map((p, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-3 px-4 py-3 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <span className="text-xs font-cab font-700 flex-shrink-0 mt-0.5" style={{ color: "#10b981" }}>✓</span>
                    <span className="font-inst text-gray-300 text-sm leading-relaxed">{p}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Footer CTA */}
      <div className="px-5 pb-5">
        <div className="h-px mb-4" style={{ background: "rgba(255,255,255,0.05)" }} />
        <button
          onClick={() => window.location.href = '/detect'}
          className="w-full font-cab font-700 text-white text-sm py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          style={{ background: "linear-gradient(135deg, #16a34a, #059669)", boxShadow: "0 4px 20px rgba(74,222,128,0.15)" }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" />
          </svg>
          Scan Your Plant Now
        </button>
      </div>
    </motion.div>
  );
};

// ── Disease Card ──
const DiseaseCard = ({ disease, isActive, onClick }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -3 }}
    onClick={onClick}
    className="rounded-3xl overflow-hidden cursor-pointer transition-all duration-300"
    style={{
      background: isActive ? disease.colorDim : "rgba(255,255,255,0.02)",
      border: `1px solid ${isActive ? disease.colorBorder : "rgba(255,255,255,0.07)"}`,
      boxShadow: isActive ? `0 0 30px ${disease.color}15` : "none",
    }}>

    {/* Card top */}
    <div className="p-5">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ background: disease.colorDim, border: `1px solid ${disease.colorBorder}` }}>
            {disease.emoji}
          </div>
          <div>
            <h3 className="font-cab font-800 text-white text-base leading-tight">{disease.name}</h3>
            <p className="font-inst text-[11px] italic mt-0.5" style={{ color: `${disease.color}80` }}>{disease.scientific}</p>
          </div>
        </div>
        <div className="flex-shrink-0">
          {(() => {
            const sc = SEVERITY_COLORS[disease.severity];
            return (
              <span className="font-inst text-[10px] font-500 px-2.5 py-1 rounded-lg"
                style={{ background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }}>
                {disease.severity}
              </span>
            );
          })()}
        </div>
      </div>

      <p className="font-inst text-gray-500 text-xs leading-relaxed line-clamp-2 mb-4">{disease.overview}</p>

      <SeverityBar level={disease.severityLevel} color={disease.color} />
    </div>

    {/* Card bottom stats */}
    <div className="px-5 pb-5 grid grid-cols-3 gap-2">
      {[
        { label: "Yield Loss", val: disease.yieldLoss },
        { label: "Spread", val: disease.spreadRate },
        { label: "Parts", val: disease.affectedParts.length === 1 ? disease.affectedParts[0] : `${disease.affectedParts.length} areas` },
      ].map(({ label, val }) => (
        <div key={label} className="rounded-xl px-2.5 py-2 text-center"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
          <div className="font-cab font-700 text-white text-xs truncate">{val}</div>
          <div className="font-inst text-[9px] text-gray-600 mt-0.5">{label}</div>
        </div>
      ))}
    </div>

    {/* Active indicator */}
    <div className="mx-5 mb-4 flex items-center justify-between">
      <div className="flex gap-1.5">
        {disease.affectedParts.slice(0, 3).map((p, i) => (
          <span key={i} className="font-inst text-[9px] px-2 py-1 rounded-md"
            style={{ background: disease.colorDim, color: disease.color, border: `1px solid ${disease.colorBorder}` }}>
            {p}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-1 font-inst text-xs"
        style={{ color: isActive ? disease.color : "#6b7280" }}>
        {isActive ? "Viewing" : "Details"}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          className="w-3 h-3 transition-transform duration-200" style={{ transform: isActive ? "rotate(90deg)" : "" }}>
          <path d="M9 18l6-6-6-6" />
        </svg>
      </div>
    </div>
  </motion.div>
);

// ── Main Page ──
export default function DiseasesInfo() {
  const [activeId, setActiveId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterSeverity, setFilterSeverity] = useState("All");
  const navigate = useNavigate();

  const severities = ["All", "Critical", "Moderate", "Low", "None"];

  const filtered = DISEASES.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.scientific.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filterSeverity === "All" || d.severity === filterSeverity;
    return matchSearch && matchFilter;
  });

  const activeDisease = DISEASES.find((d) => d.id === activeId);

  return (
    <div className="min-h-screen pt-[68px]"
      style={{ background: "linear-gradient(160deg, #040C04 0%, #060f06 50%, #040C04 100%)" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800;900&family=Instrument+Sans:wght@400;500&display=swap');
        .font-cab { font-family: 'Cabinet Grotesk', sans-serif; }
        .font-inst { font-family: 'Instrument Sans', sans-serif; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>

      {/* Bg blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-[-15%] w-[600px] h-[600px] rounded-full blur-[140px]"
          style={{ background: "radial-gradient(circle, rgba(20,83,45,0.25) 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full blur-[130px]"
          style={{ background: "radial-gradient(circle, rgba(6,78,59,0.2) 0%, transparent 70%)" }} />
        <svg className="absolute inset-0 w-full h-full opacity-[0.025]">
          <defs>
            <pattern id="dotsgrid" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#4ade80" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotsgrid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 py-14">

        {/* ── PAGE HEADER ── */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full font-inst text-[11px] font-500 uppercase tracking-[0.12em] text-green-400"
                style={{ background: "rgba(74,222,128,0.06)", border: "1px solid rgba(74,222,128,0.15)" }}>
                <span className="text-sm">🌿</span>
                Disease Knowledge Base
              </div>
              <h1 className="font-cab font-900 text-white leading-[1.05] tracking-[-0.03em] mb-3"
                style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>
                Potato Disease<br />
                <span style={{ background: "linear-gradient(90deg, #4ade80, #34d399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Encyclopedia
                </span>
              </h1>
              <p className="font-inst text-gray-400 text-base max-w-lg leading-relaxed">
                A comprehensive guide to identifying, treating, and preventing the most common potato plant diseases.
              </p>
            </div>

            {/* Summary chips */}
            <div className="flex flex-wrap gap-3">
              {[
                { val: "4", label: "Conditions", color: "#4ade80" },
                { val: "3", label: "Diseases", color: "#ef4444" },
                { val: "99.1%", label: "AI Accuracy", color: "#f59e0b" },
              ].map(({ val, label, color }) => (
                <div key={label} className="rounded-2xl px-5 py-3 text-center"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="font-cab font-800 text-xl" style={{ color }}>{val}</div>
                  <div className="font-inst text-[10px] text-gray-500 mt-0.5 uppercase tracking-wider">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── SEARCH + FILTER BAR ── */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-3 mb-8">

          {/* Search */}
          <div className="relative flex-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="1.8"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none">
              <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search diseases or pathogens..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl font-inst text-sm text-white placeholder-gray-600 outline-none transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
              onFocus={(e) => e.target.style.borderColor = "rgba(74,222,128,0.3)"}
              onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
            />
          </div>

          {/* Severity filter */}
          <div className="flex gap-2 flex-wrap">
            {severities.map((s) => {
              const sc = s === "All" ? null : SEVERITY_COLORS[s];
              const isActive = filterSeverity === s;
              return (
                <button key={s} onClick={() => setFilterSeverity(s)}
                  className="font-inst text-xs font-500 px-4 py-3 rounded-xl transition-all duration-200"
                  style={isActive && sc
                    ? { background: sc.bg, color: sc.text, border: `1px solid ${sc.border}` }
                    : isActive
                      ? { background: "rgba(74,222,128,0.1)", color: "#4ade80", border: "1px solid rgba(74,222,128,0.25)" }
                      : { background: "rgba(255,255,255,0.02)", color: "#6b7280", border: "1px solid rgba(255,255,255,0.06)" }}>
                  {s}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ── MAIN GRID ── */}
        <div className={`grid gap-6 ${activeDisease ? "lg:grid-cols-[1fr_420px]" : "lg:grid-cols-3 md:grid-cols-2"}`}>

          {/* Cards grid */}
          <div className={`grid gap-5 content-start ${activeDisease ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"}`}>
            <AnimatePresence>
              {filtered.length === 0 ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="col-span-full rounded-3xl p-16 text-center"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="text-5xl mb-4">🔍</div>
                  <p className="font-cab font-700 text-white mb-2">No results found</p>
                  <p className="font-inst text-gray-500 text-sm">Try a different search term or filter</p>
                </motion.div>
              ) : (
                filtered.map((disease, i) => (
                  <motion.div key={disease.id} layout
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}>
                    <DiseaseCard
                      disease={disease}
                      isActive={activeId === disease.id}
                      onClick={() => setActiveId(activeId === disease.id ? null : disease.id)}
                    />
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          {/* Detail Panel */}
          <AnimatePresence>
            {activeDisease && (
              <DetailPanel
                disease={activeDisease}
                onClose={() => setActiveId(null)}
              />
            )}
          </AnimatePresence>
        </div>

        {/* ── BOTTOM CTA BAND ── */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} className="mt-16 rounded-3xl p-8 relative overflow-hidden"
          style={{ background: "rgba(74,222,128,0.04)", border: "1px solid rgba(74,222,128,0.12)" }}>
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(74,222,128,0.4), transparent)" }} />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-cab font-800 text-white text-xl mb-1">Think your plant is infected?</h3>
              <p className="font-inst text-gray-400 text-sm">Upload a leaf image and get an AI diagnosis in under 2 seconds.</p>
            </div>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => navigate("/detect")}
              className="font-cab font-700 text-white text-sm px-8 py-4 rounded-2xl flex items-center gap-2.5 flex-shrink-0 transition-all duration-200"
              style={{ background: "linear-gradient(135deg, #16a34a, #059669)", boxShadow: "0 4px 24px rgba(74,222,128,0.2)" }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" />
              </svg>
              Scan a Leaf Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}