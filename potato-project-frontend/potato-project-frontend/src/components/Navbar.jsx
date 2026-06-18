import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  {
    label: "Home",
    to: "/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
        <path d="M9 21V12h6v9" />
      </svg>
    ),
  },
  {
    label: "Detect Diseases",
    to: "/detect",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
      </svg>
    ),
    badge: "AI",
  },
  {
    label: "Diseases Info",
    to: "/diseases",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
        <path d="M12 2C6 2 2 7 2 11c0 5 4 9 10 11 6-2 10-6 10-11C22 7 18 2 12 2z" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    ),
  },
  {
    label: "About",
    to: "/about",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
        <circle cx="12" cy="8" r="3" />
        <path d="M6 20v-1a6 6 0 0112 0v1" />
      </svg>
    ),
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@500;700;800&family=Instrument+Sans:wght@400;500&display=swap');
        .nav-font { font-family: 'Cabinet Grotesk', sans-serif; }
        .nav-body { font-family: 'Instrument Sans', sans-serif; }
        .nav-blur {
          background: rgba(4, 12, 4, 0.6);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }
        .nav-blur-solid {
          background: rgba(4, 12, 4, 0.92);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
        }
        .nav-link-active .nav-pill {
          background: rgba(74, 222, 128, 0.1);
          border-color: rgba(74, 222, 128, 0.25);
          color: #4ade80;
        }
        .nav-link-inactive .nav-pill {
          color: #9ca3af;
        }
        .nav-link-inactive .nav-pill:hover {
          color: #e5e7eb;
          background: rgba(255,255,255,0.04);
          border-color: rgba(255,255,255,0.08);
        }
      `}</style>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "nav-blur-solid border-b border-white/[0.06]" : "nav-blur"
        }`}
      >
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/40 to-transparent" />

        <div className="max-w-6xl mx-auto px-5 h-[68px] flex items-center justify-between">

          {/* ── LOGO ── */}
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105"
              style={{ background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.2)", boxShadow: "0 0 16px rgba(74,222,128,0.08)" }}>
              <span className="text-lg" style={{ filter: "drop-shadow(0 0 6px rgba(74,222,128,0.5))" }}>🥔</span>
              {/* Pulse ring */}
              <span className="absolute inset-0 rounded-xl border border-green-400/20 animate-ping opacity-30" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="nav-font font-800 text-white text-lg tracking-tight">
                Potato<span className="text-green-400">AI</span>
              </span>
              <span className="nav-body text-[10px] text-gray-600 tracking-widest uppercase">Disease Detector</span>
            </div>
          </NavLink>

          {/* ── DESKTOP NAV ── */}
          <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)" }}>
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  isActive ? "nav-link-active" : "nav-link-inactive"
                }
              >
                {({ isActive }) => (
                  <div className="nav-pill relative flex items-center gap-2 px-4 py-2 rounded-xl border border-transparent transition-all duration-200 nav-body text-sm font-500 cursor-pointer">
                    {/* Active indicator dot */}
                    {isActive && (
                      <motion.span
                        layoutId="activeTab"
                        className="absolute inset-0 rounded-xl"
                        style={{ background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.2)" }}
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <span className={isActive ? "text-green-400" : ""}>{link.icon}</span>
                      {link.label}
                      {link.badge && (
                        <span className="text-[9px] font-700 nav-font px-1.5 py-0.5 rounded-md"
                          style={{ background: "rgba(74,222,128,0.15)", color: "#4ade80", border: "1px solid rgba(74,222,128,0.2)" }}>
                          {link.badge}
                        </span>
                      )}
                    </span>
                  </div>
                )}
              </NavLink>
            ))}
          </nav>

          {/* ── CTA + MOBILE TOGGLE ── */}
          <div className="flex items-center gap-3">
            {/* CTA button — hidden on small */}
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="hidden sm:block">
              <NavLink to="/detect"
                className="nav-font font-700 text-white text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all duration-200"
                style={{ background: "linear-gradient(135deg, #16a34a 0%, #059669 100%)", boxShadow: "0 0 0 1px rgba(74,222,128,0.15), 0 4px 20px rgba(74,222,128,0.15)" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" />
                </svg>
                Scan Now
              </NavLink>
            </motion.div>

            {/* Mobile hamburger */}
            <button onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-10 h-10 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all duration-200"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              {[0, 1, 2].map((i) => (
                <motion.span key={i} className="block h-px w-5 bg-gray-300 rounded-full origin-center"
                  animate={
                    menuOpen
                      ? i === 0 ? { rotate: 45, y: 6 }
                      : i === 1 ? { opacity: 0, scaleX: 0 }
                      : { rotate: -45, y: -6 }
                      : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
                  }
                  transition={{ duration: 0.25 }}
                />
              ))}
            </button>
          </div>
        </div>

        {/* ── MOBILE MENU ── */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden overflow-hidden border-t"
              style={{ borderColor: "rgba(255,255,255,0.06)" }}
            >
              <div className="px-4 py-4 space-y-1"
                style={{ background: "rgba(4,12,4,0.97)" }}>
                {navLinks.map((link, i) => (
                  <motion.div key={link.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}>
                    <NavLink to={link.to} end={link.to === "/"}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3.5 rounded-xl nav-body text-sm font-500 transition-all duration-200 ${
                          isActive
                            ? "text-green-400"
                            : "text-gray-400 hover:text-white"
                        }`
                      }
                      style={({ isActive }) => isActive ? {
                        background: "rgba(74,222,128,0.08)",
                        border: "1px solid rgba(74,222,128,0.15)"
                      } : {
                        border: "1px solid transparent"
                      }}
                    >
                      {({ isActive }) => (
                        <>
                          <span className={isActive ? "text-green-400" : "text-gray-600"}>{link.icon}</span>
                          {link.label}
                          {link.badge && (
                            <span className="ml-auto text-[9px] font-700 nav-font px-1.5 py-0.5 rounded-md"
                              style={{ background: "rgba(74,222,128,0.15)", color: "#4ade80", border: "1px solid rgba(74,222,128,0.2)" }}>
                              {link.badge}
                            </span>
                          )}
                          {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-green-400" />}
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}

                {/* Mobile CTA */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.28 }}
                  className="pt-2">
                  <NavLink to="/detect"
                    className="nav-font font-700 text-white text-sm px-4 py-3.5 rounded-xl flex items-center justify-center gap-2 w-full"
                    style={{ background: "linear-gradient(135deg, #16a34a 0%, #059669 100%)", boxShadow: "0 4px 20px rgba(74,222,128,0.15)" }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" />
                    </svg>
                    Scan a Leaf Now
                  </NavLink>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}