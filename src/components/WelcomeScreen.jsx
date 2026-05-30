import { useState } from 'react';
import { T } from '../data/translations.js';

function WelcomeScreen({ lang, setLang, onStart }) {
  const [showAbout, setShowAbout] = useState(false);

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
          <h1 style={styles.appNameHi}>{T.app_name[lang]}</h1>
          <p style={styles.appNameEn}>{T.tagline[lang]}</p>
        </div>
      </div>

      {/* ── Headline ── */}
      <h2 style={styles.headline}>{T.welcome_headline[lang]}</h2>

      {/* ── Subtext ── */}
      <p style={styles.subtext}>{T.welcome_subtext[lang]}</p>

      {/* ── Stat Boxes ── */}
      <div style={styles.statsRow}>
        <div style={styles.statBox}>
          <span style={styles.statNumber}>{T.stat_1_val[lang]}</span>
          <span style={styles.statLabel}>{T.stat_schemes[lang]}</span>
        </div>
        <div style={styles.statBox}>
          <span style={styles.statNumber}>{T.stat_2_val[lang]}</span>
          <span style={styles.statLabel}>{T.stat_available[lang]}</span>
        </div>
        <div style={styles.statBox}>
          <span style={styles.statNumber}>{T.stat_3_val[lang]}</span>
          <span style={styles.statLabel}>{T.stat_time[lang]}</span>
        </div>
      </div>

      {/* ── CTA ── */}
      <button style={styles.ctaBtn} onClick={onStart}>
        {T.get_started[lang]}
      </button>

      {/* ── Recent Searches (Decorative) ── */}
      <div style={styles.recentWrap}>
        {[T.recent_1, T.recent_2, T.recent_3, T.recent_4].map((chip, i) => (
          <span key={i} style={styles.recentChip}>{chip[lang]}</span>
        ))}
      </div>

      {/* ── Disclaimer ── */}
      <p style={styles.disclaimer}>{T.disclaimer[lang]}</p>

      {/* ── About Overlay ── */}
      {showAbout && (
        <div style={styles.overlay} onClick={() => setShowAbout(false)}>
          <div style={styles.aboutCard} onClick={(e) => e.stopPropagation()}>
            <div style={styles.aboutIconWrap}>🏛️</div>
            <h3 style={styles.aboutTitle}>{T.about_title[lang]}</h3>
            <p style={styles.aboutContent}>{T.about_content[lang]}</p>
            <button
              style={styles.aboutCloseBtn}
              onClick={() => setShowAbout(false)}
            >
              {T.close[lang]}
            </button>
          </div>
        </div>
      )}
      
      <style>{`
        button { transition: transform 0.1s ease; cursor: pointer; }
        button:active { transform: scale(0.97); }
      `}</style>
    </div>
  );
}

const ACCENT = "#FF6B35";
const TEXT_DARK = "#1A1A1A";
const TEXT_MID = "#666666";
const BG_LIGHT = "#F8F8F8";
const BG_WHITE = "#FFFFFF";

const styles = {
  wrapper: { position: "relative", width: "100%", maxWidth: 480, minHeight: "100vh", background: BG_WHITE, display: "flex", flexDirection: "column", alignItems: "center", padding: "48px 16px 32px", boxSizing: "border-box", margin: "0 auto" },
  aboutBtn: { position: "absolute", top: 18, left: 16, background: "transparent", border: "1px solid #EEEEEE", borderRadius: "10px", width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, cursor: "pointer", padding: 0, lineHeight: 1, color: TEXT_MID },
  langBtn: { position: "absolute", top: 18, right: 16, background: "transparent", border: "1px solid #EEEEEE", color: TEXT_MID, borderRadius: "10px", padding: "0 14px", height: 36, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },
  logoBlock: { display: "flex", alignItems: "center", gap: 14, marginBottom: 28, marginTop: 16 },
  iconCircle: { width: 52, height: 52, borderRadius: "12px", background: BG_LIGHT, border: "1px solid #EEEEEE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 },
  titleBlock: { display: "flex", flexDirection: "column", gap: 2 },
  appNameHi: { margin: 0, fontSize: 24, fontWeight: 800, color: TEXT_DARK, lineHeight: 1.1 },
  appNameEn: { margin: 0, fontSize: 11, color: ACCENT, fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", maxWidth: 200, lineHeight: 1.2 },
  headline: { margin: "0 0 10px", fontSize: 24, fontWeight: 800, color: TEXT_DARK, textAlign: "center", lineHeight: 1.4 },
  subtext: { margin: "0 0 28px", fontSize: 15, color: TEXT_MID, textAlign: "center", lineHeight: 1.6, fontWeight: 500 },
  statsRow: { display: "flex", gap: 16, width: "100%", marginBottom: 32, justifyContent: "center" },
  statBox: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, padding: "16px", background: BG_LIGHT, borderRadius: "12px", border: "1px solid #EEEEEE" },
  statNumber: { fontSize: 24, fontWeight: 800, color: ACCENT, lineHeight: 1 },
  statLabel: { fontSize: 13, fontWeight: 600, color: TEXT_MID, textAlign: "center", lineHeight: 1.3 },
  ctaBtn: { width: "100%", padding: "14px 0", minHeight: 48, background: ACCENT, color: BG_WHITE, border: "none", borderRadius: 12, fontSize: 18, fontWeight: 600, cursor: "pointer", marginBottom: 20, boxShadow: "0 2px 8px rgba(255,107,53,0.25)" },
  recentWrap: { display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 32, width: "100%" },
  recentChip: { fontSize: 13, fontWeight: 500, color: TEXT_MID, padding: "6px 12px", border: "1px solid #EEEEEE", borderRadius: "10px", background: BG_WHITE },
  disclaimer: { fontSize: 13, color: TEXT_MID, textAlign: "center", lineHeight: 1.6, maxWidth: 320, margin: 0, fontWeight: 500 },
  overlay: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 16 },
  aboutCard: { background: BG_WHITE, borderRadius: 12, border: "1px solid #EEEEEE", padding: "24px", maxWidth: 380, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" },
  aboutIconWrap: { width: 52, height: 52, borderRadius: "12px", background: BG_LIGHT, border: "1px solid #EEEEEE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 },
  aboutTitle: { margin: 0, fontSize: 18, fontWeight: 700, color: TEXT_DARK, textAlign: "center" },
  aboutContent: { margin: 0, fontSize: 15, color: TEXT_MID, lineHeight: 1.6, textAlign: "center", whiteSpace: "pre-line", fontWeight: 500 },
  aboutCloseBtn: { marginTop: 8, padding: "12px 40px", minHeight: 48, background: BG_LIGHT, color: TEXT_DARK, border: "1px solid #EEEEEE", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer" },
};

export default WelcomeScreen;
