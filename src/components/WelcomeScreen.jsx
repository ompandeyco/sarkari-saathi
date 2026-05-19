// ============================================================
// WelcomeScreen.jsx — Professional, clean welcome
// Props: lang, setLang, onStart
// ============================================================
import { useState } from 'react';

const copy = {
  headline: {
    hi: "करोड़ों भारतीय सरकारी योजनाओं का फायदा नहीं उठा पाते — क्योंकि उन्हें पता ही नहीं होता।",
    en: "Millions of Indians miss out on government benefits — simply because they don't know they qualify.",
  },
  subtext: {
    hi: "2 मिनट में जानें — आपके लिए कौन सी योजना है।",
    en: "Find out in 2 minutes which schemes you're entitled to.",
  },
  stats: [
    { number: "1,000+", hi: "योजनाएं", en: "Schemes" },
    { number: "15", hi: "उपलब्ध", en: "Available" },
    { number: "2 min", hi: "AI मिलान", en: "AI Match" },
  ],
  cta: { hi: "शुरू करें →", en: "Get Started →" },
  disclaimer: {
    hi: "यह एक AI-आधारित टूल है। अंतिम पात्रता सरकारी कार्यालय से सत्यापित करें।",
    en: "This is an AI-assisted tool. Final eligibility must be verified at an official government office.",
  },
  aboutTitle: {
    hi: "सरकारी साथी के बारे में",
    en: "About Sarkari Saathi",
  },
  aboutContent: {
    hi: "सरकारी साथी एक AI-आधारित टूल है जो भारतीय नागरिकों को उनकी पात्रता के अनुसार सरकारी योजनाओं की जानकारी देता है।\n\nयह टूल सरकारी नहीं है — केवल सूचना के उद्देश्य से बनाया गया है।",
    en: "Sarkari Saathi is an AI-powered tool that helps Indian citizens discover government schemes they may be eligible for.\n\nThis is not a government tool — built for informational purposes only.",
  },
  aboutClose: { hi: "बंद करें", en: "Close" },
};

function WelcomeScreen({ lang, setLang, onStart }) {
  const [showAbout, setShowAbout] = useState(false);
  const t = (obj) => obj[lang];

  return (
    <div style={styles.wrapper}>
      {/* ── About Button (top left) ── */}
      <button
        style={styles.aboutBtn}
        onClick={() => setShowAbout(true)}
        aria-label="About"
      >
        ℹ️
      </button>

      {/* ── Lang Toggle (top right) ── */}
      <button
        style={styles.langBtn}
        onClick={() => setLang(lang === "hi" ? "en" : "hi")}
        aria-label="Toggle language"
      >
        {lang === "hi" ? "EN" : "हिं"}
      </button>

      {/* ── Logo / Title ── */}
      <div style={styles.logoBlock}>
        <div style={styles.iconCircle}>🏛️</div>
        <div style={styles.titleBlock}>
          <h1 style={styles.appNameHi}>सरकारी साथी</h1>
          <p style={styles.appNameEn}>Sarkari Saathi</p>
        </div>
      </div>

      {/* ── Headline ── */}
      <h2 style={styles.headline}>{t(copy.headline)}</h2>

      {/* ── Subtext ── */}
      <p style={styles.subtext}>{t(copy.subtext)}</p>

      {/* ── Stat Boxes ── */}
      <div style={styles.statsRow}>
        {copy.stats.map((stat, i) => (
          <div key={i} style={styles.statBox}>
            <span style={styles.statNumber}>{stat.number}</span>
            <span style={styles.statLabel}>{t(stat)}</span>
          </div>
        ))}
      </div>

      {/* ── CTA ── */}
      <button style={styles.ctaBtn} onClick={onStart}>
        {t(copy.cta)}
      </button>

      {/* ── Disclaimer ── */}
      <p style={styles.disclaimer}>{t(copy.disclaimer)}</p>

      {/* ── About Overlay ── */}
      {showAbout && (
        <div style={styles.overlay} onClick={() => setShowAbout(false)}>
          <div style={styles.aboutCard} onClick={(e) => e.stopPropagation()}>
            <div style={styles.aboutIconWrap}>🏛️</div>
            <h3 style={styles.aboutTitle}>{t(copy.aboutTitle)}</h3>
            <p style={styles.aboutContent}>{t(copy.aboutContent)}</p>
            <button
              style={styles.aboutCloseBtn}
              onClick={() => setShowAbout(false)}
            >
              {t(copy.aboutClose)}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────
   Styles
────────────────────────────────────────── */
const ACCENT = "#FF6B35";
const TEXT_DARK = "#1a1a1a";
const TEXT_MID = "#555";
const TEXT_LIGHT = "#999";
const BG = "#ffffff";

const styles = {
  wrapper: {
    position: "relative",
    width: "100%",
    maxWidth: 480,
    minHeight: "100vh",
    background: BG,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "48px 28px 32px",
    boxSizing: "border-box",
    gap: 0,
  },

  /* About Button (top left) */
  aboutBtn: {
    position: "absolute",
    top: 18,
    left: 20,
    background: "transparent",
    border: `1.5px solid #ddd`,
    borderRadius: "50%",
    width: 36,
    height: 36,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 16,
    cursor: "pointer",
    padding: 0,
    lineHeight: 1,
    transition: "border-color 0.15s",
  },

  /* Lang Toggle */
  langBtn: {
    position: "absolute",
    top: 20,
    right: 20,
    background: "transparent",
    border: `1.5px solid #ddd`,
    color: TEXT_MID,
    borderRadius: 20,
    padding: "4px 14px",
    fontSize: 13,
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.5px",
    transition: "border-color 0.15s, color 0.15s",
  },

  /* Logo block */
  logoBlock: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    marginBottom: 28,
    marginTop: 8,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: "50%",
    background: `linear-gradient(135deg, #fff7f4 0%, #ffe4d6 100%)`,
    border: `2px solid ${ACCENT}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 24,
    flexShrink: 0,
  },
  titleBlock: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  appNameHi: {
    margin: 0,
    fontSize: 24,
    fontWeight: 800,
    color: TEXT_DARK,
    lineHeight: 1.1,
    letterSpacing: "-0.3px",
  },
  appNameEn: {
    margin: 0,
    fontSize: 13,
    color: ACCENT,
    fontWeight: 600,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
  },

  /* Headline */
  headline: {
    margin: "0 0 10px",
    fontSize: 19,
    fontWeight: 700,
    color: TEXT_DARK,
    textAlign: "center",
    lineHeight: 1.5,
    letterSpacing: "-0.2px",
  },

  /* Subtext */
  subtext: {
    margin: "0 0 28px",
    fontSize: 15,
    color: TEXT_MID,
    textAlign: "center",
    lineHeight: 1.5,
    fontWeight: 500,
  },

  /* Stat Boxes */
  statsRow: {
    display: "flex",
    gap: 16,
    width: "100%",
    marginBottom: 32,
    justifyContent: "center",
  },
  statBox: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 3,
    padding: "12px 4px",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 900,
    color: ACCENT,
    lineHeight: 1,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: 600,
    color: TEXT_LIGHT,
    textAlign: "center",
    lineHeight: 1.3,
  },

  /* CTA */
  ctaBtn: {
    width: "100%",
    padding: "16px 0",
    background: ACCENT,
    color: "#fff",
    border: "none",
    borderRadius: 14,
    fontSize: 18,
    fontWeight: 800,
    cursor: "pointer",
    letterSpacing: "0.3px",
    marginBottom: 20,
    transition: "background 0.15s, transform 0.1s",
    boxShadow: `0 4px 18px ${ACCENT}44`,
  },

  /* Disclaimer */
  disclaimer: {
    fontSize: 12,
    color: TEXT_LIGHT,
    textAlign: "center",
    lineHeight: 1.6,
    maxWidth: 320,
    margin: 0,
  },

  /* ── About Overlay ── */
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: 20,
    backdropFilter: "blur(4px)",
  },
  aboutCard: {
    background: BG,
    borderRadius: 20,
    padding: "32px 24px 24px",
    maxWidth: 380,
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 14,
    boxShadow: "0 8px 40px rgba(0,0,0,0.15)",
  },
  aboutIconWrap: {
    width: 52,
    height: 52,
    borderRadius: "50%",
    background: `linear-gradient(135deg, #fff7f4 0%, #ffe4d6 100%)`,
    border: `2px solid ${ACCENT}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 24,
  },
  aboutTitle: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    color: TEXT_DARK,
    textAlign: "center",
  },
  aboutContent: {
    margin: 0,
    fontSize: 14,
    color: TEXT_MID,
    lineHeight: 1.65,
    textAlign: "center",
    whiteSpace: "pre-line",
  },
  aboutCloseBtn: {
    marginTop: 4,
    padding: "12px 40px",
    background: ACCENT,
    color: "#fff",
    border: "none",
    borderRadius: 12,
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    transition: "background 0.15s, transform 0.1s",
  },
};

export default WelcomeScreen;
