// ============================================================
// ResultsScreen.jsx — Professional results with animations
// Props: lang, results, answers, onRestart
// ============================================================
import { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';

// ── Document categorization ─────────────────────────────────
const COMMON_DOCS = [
  'आधार कार्ड', 'राशन कार्ड', 'बैंक पासबुक', 'मोबाइल नंबर',
  'फोटो', 'पासपोर्ट साइज़ फोटो', 'निवास प्रमाण पत्र',
  'राशन कार्ड (BPL)',
];
const SOMETIMES_DOCS = [
  'पैन कार्ड', 'जमीन के कागज़ (खतौनी)', 'जमीन की रसीद',
  'जमीन के कागज़ (खतौनी/पट्टा)', 'जाति प्रमाण पत्र',
  'बालिका का जन्म प्रमाण पत्र', 'जॉब कार्ड (मनरेगा)',
  'माता/पिता का आधार कार्ड', 'माता/पिता का पैन कार्ड',
  'मोबाइल नंबर (आधार लिंक्ड)',
];

function categorizeDoc(doc) {
  if (COMMON_DOCS.includes(doc)) return 'have';
  if (SOMETIMES_DOCS.includes(doc)) return 'maybe';
  return 'need';
}

function getDocReadiness(documents) {
  const all = [...new Set(documents)];
  const have = all.filter(d => categorizeDoc(d) === 'have');
  const maybe = all.filter(d => categorizeDoc(d) === 'maybe');
  const need = all.filter(d => categorizeDoc(d) === 'need');
  const score = all.length > 0
    ? Math.round(((have.length + maybe.length * 0.5) / all.length) * 100)
    : 0;
  return { have, maybe, need, score, total: all.length };
}

const COPY = {
  personalLine: {
    hi: (count, occ) => `${occ} के लिए ${count} योजनाएं — जिनके लिए आप योग्य हो सकते हैं।`,
    en: (count, occ) => `${count} schemes matched for your profile as a ${occ}.`,
  },
  found:     { hi: (n) => `${n} योजनाएं मिलीं`, en: (n) => `${n} Schemes Found` },
  noFound:   { hi: 'कोई योजना नहीं मिली', en: 'No Schemes Found' },
  noFoundSub:{ hi: 'कोई योजना नहीं मिली। कृपया दोबारा कोशिश करें।', en: 'No schemes found. Please try again.' },
  disclaimer:{ hi: 'अंतिम पात्रता सरकारी जांच पर निर्भर है', en: 'Final eligibility subject to official government verification' },
  qualify:   { hi: 'आप योग्य हैं क्योंकि', en: 'You qualify because' },
  docs:      { hi: 'ज़रूरी दस्तावेज़', en: 'Documents Needed' },
  apply:     { hi: 'कहाँ आवेदन करें', en: 'Where to Apply' },
  priority: {
    high:   { hi: '🔥 प्राथमिकता', en: '🔥 Priority' },
    medium: { hi: '✅ योग्य', en: '✅ Eligible' },
    low:    { hi: '📋 वैकल्पिक', en: '📋 Optional' },
  },
  restart: { hi: 'दूसरे के लिए खोजें', en: 'Search for Someone Else' },
  footer: {
    hi: 'यह एक AI-आधारित टूल है। अंतिम पात्रता सरकारी कार्यालय से सत्यापित करें।',
    en: 'This is an AI-assisted tool. Final eligibility must be verified at an official government office.',
  },
  docReadiness: {
    title: { hi: '📋 दस्तावेज़ तैयारी स्कोर', en: '📋 Document Readiness Score' },
    have:  { hi: '✅ शायद आपके पास है', en: '✅ You likely have' },
    maybe: { hi: '🤔 शायद हो सकता है', en: '🤔 You might have' },
    need:  { hi: '📝 बनवाने होंगे', en: '📝 You\'ll need to get' },
  },
  saveImage: { hi: '📸 CSC के लिए सेव करें', en: '📸 Save for CSC Visit' },
  saving:    { hi: '⏳ इमेज बन रही है...', en: '⏳ Creating image...' },
  saved:     { hi: '✅ इमेज सेव हो गई!', en: '✅ Image saved!' },
};

const PRIORITY_COLORS = {
  high:   { bg: '#fff0f0', badge: '#e53935' },
  medium: { bg: '#fff8f0', badge: '#FF6B35' },
  low:    { bg: '#f5f5f5', badge: '#777' },
};

const DOC_COLORS = {
  have:  { bg: '#e8f5e9', border: '#a5d6a7', color: '#2e7d32' },
  maybe: { bg: '#fff8e1', border: '#ffe082', color: '#f57f17' },
  need:  { bg: '#fce4ec', border: '#f48fb1', color: '#c62828' },
};

// ── Document Readiness Component ───────────────────────────
function DocReadinessCard({ results, lang, delay }) {
  const allDocs = results.flatMap(s => s.documents);
  const readiness = getDocReadiness(allDocs);
  const scoreColor = readiness.score >= 70 ? '#2e7d32'
    : readiness.score >= 40 ? '#f57f17' : '#c62828';

  return (
    <div className="result-fade-in scheme-card" style={{ ...RS.card, animationDelay: `${delay}ms` }}>
      <div style={RS.header}>
        <span style={RS.title}>{lang === 'hi' ? COPY.docReadiness.title.hi : COPY.docReadiness.title.en}</span>
        <div style={RS.scoreBadge}>
          <span style={{ ...RS.scoreNum, color: scoreColor }}>{readiness.score}%</span>
          <span style={RS.scoreLabel}>{lang === 'hi' ? 'तैयार' : 'Ready'}</span>
        </div>
      </div>
      <div style={RS.progressTrack}>
        <div style={{ ...RS.progressFill, width: `${readiness.score}%`, background: scoreColor }} />
      </div>
      {readiness.have.length > 0 && (
        <div style={RS.section}>
          <p style={{ ...RS.sectionLabel, color: DOC_COLORS.have.color }}>
            {lang === 'hi' ? COPY.docReadiness.have.hi : COPY.docReadiness.have.en}
          </p>
          <div style={RS.chipRow}>
            {readiness.have.map((d, i) => (
              <span key={i} style={{ ...RS.chip, background: DOC_COLORS.have.bg, borderColor: DOC_COLORS.have.border, color: DOC_COLORS.have.color }}>✅ {d}</span>
            ))}
          </div>
        </div>
      )}
      {readiness.maybe.length > 0 && (
        <div style={RS.section}>
          <p style={{ ...RS.sectionLabel, color: DOC_COLORS.maybe.color }}>
            {lang === 'hi' ? COPY.docReadiness.maybe.hi : COPY.docReadiness.maybe.en}
          </p>
          <div style={RS.chipRow}>
            {readiness.maybe.map((d, i) => (
              <span key={i} style={{ ...RS.chip, background: DOC_COLORS.maybe.bg, borderColor: DOC_COLORS.maybe.border, color: DOC_COLORS.maybe.color }}>🤔 {d}</span>
            ))}
          </div>
        </div>
      )}
      {readiness.need.length > 0 && (
        <div style={RS.section}>
          <p style={{ ...RS.sectionLabel, color: DOC_COLORS.need.color }}>
            {lang === 'hi' ? COPY.docReadiness.need.hi : COPY.docReadiness.need.en}
          </p>
          <div style={RS.chipRow}>
            {readiness.need.map((d, i) => (
              <span key={i} style={{ ...RS.chip, background: DOC_COLORS.need.bg, borderColor: DOC_COLORS.need.border, color: DOC_COLORS.need.color }}>📝 {d}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Scheme Card with hover & stagger ──────────────────────
function SchemeCard({ scheme, lang, isExpanded, onToggle, delay }) {
  const pc = PRIORITY_COLORS[scheme.priority] || PRIORITY_COLORS.medium;
  const priorityText = COPY.priority[scheme.priority] || COPY.priority.medium;

  return (
    <div
      className="result-fade-in scheme-card"
      style={{ ...S.card, background: isExpanded ? pc.bg : '#fff', animationDelay: `${delay}ms` }}
    >
      <div style={S.cardHeader} onClick={onToggle}>
        <div style={S.cardTitles}>
          <span style={S.cardNameHi}>{scheme.name_hi}</span>
          <span style={S.cardNameEn}>{scheme.name_en}</span>
        </div>
        <div style={S.cardRight}>
          <span style={{ ...S.priorityBadge, background: pc.badge }}>
            {lang === 'hi' ? priorityText.hi : priorityText.en}
          </span>
          <span style={{ ...S.chevron, transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }}>▼</span>
        </div>
      </div>
      <div style={S.benefitBadge}>
        💰 {lang === 'hi' ? scheme.benefit_hi : scheme.benefit_en}
      </div>
      <div style={{ ...S.expandedWrap, maxHeight: isExpanded ? '600px' : '0', opacity: isExpanded ? 1 : 0 }}>
        <div style={S.expandedBody}>
          <div style={S.section}>
            <p style={S.sectionLabel}>✅ {lang === 'hi' ? COPY.qualify.hi : COPY.qualify.en}:</p>
            <p style={S.reasonText}>{lang === 'hi' ? scheme.reason_hi : scheme.reason_en}</p>
          </div>
          <div style={S.section}>
            <p style={S.sectionLabel}>📄 {lang === 'hi' ? COPY.docs.hi : COPY.docs.en}</p>
            <div style={S.pillRow}>
              {scheme.documents.map((doc, i) => {
                const cat = categorizeDoc(doc);
                const dc = DOC_COLORS[cat];
                return (
                  <span key={i} style={{ ...S.docPill, background: dc.bg, borderColor: dc.border, color: dc.color }}>
                    {cat === 'have' ? '✅' : cat === 'maybe' ? '🤔' : '📝'} {doc}
                  </span>
                );
              })}
            </div>
          </div>
          <div style={S.section}>
            <p style={S.sectionLabel}>📍 {lang === 'hi' ? COPY.apply.hi : COPY.apply.en}</p>
            <p style={S.applyText}>{lang === 'hi' ? scheme.apply_hi : scheme.apply_en}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Results Screen ────────────────────────────────────
function ResultsScreen({ lang, results = [], answers = {}, onRestart }) {
  const [expandedId, setExpandedId] = useState(null);
  const [saveState, setSaveState] = useState('idle');
  const [mounted, setMounted] = useState(false);
  const captureRef = useRef(null);
  const found = results.length;
  const occupation = answers.occupation || '';

  // Trigger animations on mount
  useEffect(() => { setMounted(true); }, []);

  const toggleCard = (id) => setExpandedId((prev) => (prev === id ? null : id));

  const handleShare = () => {
    const schemeNames = results.slice(0, 3).map(s => lang === 'hi' ? s.name_hi : s.name_en).join('\n');
    const text = lang === 'hi'
      ? `सरकारी साथी से मुझे ${results.length} योजनाएं मिलीं 🎉\n${schemeNames}\nआप भी चेक करें: https://sarkari-saathi-five.vercel.app`
      : `I found ${results.length} schemes on Sarkari Saathi 🎉\n${schemeNames}\nCheck yours too: https://sarkari-saathi-five.vercel.app`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleSaveImage = async () => {
    if (!captureRef.current || saveState === 'saving') return;
    setSaveState('saving');
    try {
      const prevExpanded = expandedId;
      setExpandedId(null);
      await new Promise(r => setTimeout(r, 200));
      const canvas = await html2canvas(captureRef.current, {
        scale: 2, backgroundColor: '#f7f7f7', useCORS: true, logging: false,
      });
      canvas.toBlob((blob) => {
        if (!blob) { setSaveState('idle'); return; }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `sarkari-saathi-results-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setSaveState('saved');
        setTimeout(() => setSaveState('idle'), 3000);
      }, 'image/png');
      setExpandedId(prevExpanded);
    } catch { setSaveState('idle'); }
  };

  const saveBtnText = saveState === 'saving'
    ? (lang === 'hi' ? COPY.saving.hi : COPY.saving.en)
    : saveState === 'saved'
      ? (lang === 'hi' ? COPY.saved.hi : COPY.saved.en)
      : (lang === 'hi' ? COPY.saveImage.hi : COPY.saveImage.en);

  // Base stagger delay (ms)
  const stagger = (i) => mounted ? 100 + i * 100 : 0;

  return (
    <div style={S.wrapper}>
      <div ref={captureRef} style={S.captureArea}>
        {/* Watermark for screenshot */}
        <div style={S.watermark}>🏛️ सरकारी साथी | Sarkari Saathi</div>

        {/* Summary */}
        <div className="result-fade-in" style={{ ...S.summaryBox, animationDelay: '0ms' }}>
          <div style={S.checkIcon}>{found > 0 ? '✅' : '😔'}</div>
          <h2 style={S.foundTitle}>
            {found > 0
              ? (lang === 'hi' ? COPY.found.hi(found) : COPY.found.en(found))
              : (lang === 'hi' ? COPY.noFound.hi : COPY.noFound.en)}
          </h2>
        </div>

        {/* Personalized line */}
        {found > 0 && occupation && (
          <p className="result-fade-in" style={{ ...S.personalLine, animationDelay: '80ms' }}>
            {lang === 'hi' ? COPY.personalLine.hi(found, occupation) : COPY.personalLine.en(found, occupation)}
          </p>
        )}

        {/* Disclaimer */}
        <div className="result-fade-in" style={{ ...S.disclaimer, animationDelay: '120ms' }}>
          ℹ️ {lang === 'hi' ? COPY.disclaimer.hi : COPY.disclaimer.en}
        </div>

        {/* Document Readiness */}
        {found > 0 && <DocReadinessCard results={results} lang={lang} delay={stagger(0)} />}

        {/* Empty state */}
        {found === 0 && (
          <p style={S.noFoundSub}>{lang === 'hi' ? COPY.noFoundSub.hi : COPY.noFoundSub.en}</p>
        )}

        {/* Scheme cards with stagger */}
        <div style={S.cardList}>
          {results.map((scheme, i) => (
            <SchemeCard key={scheme.id} scheme={scheme} lang={lang}
              isExpanded={expandedId === scheme.id}
              onToggle={() => toggleCard(scheme.id)}
              delay={stagger(i + 1)} />
          ))}
        </div>

        {/* Footer in capture */}
        <div style={S.captureFooter}>
          {lang === 'hi' ? COPY.footer.hi : COPY.footer.en}
        </div>
      </div>

      {/* Action buttons */}
      <div className="result-fade-in" style={{ ...S.btnGroup, animationDelay: `${stagger(found + 2)}ms` }}>
        {found > 0 && (
          <button
            style={{
              ...S.saveBtn,
              ...(saveState === 'saved' ? { background: '#2e7d32' } : {}),
              ...(saveState === 'saving' ? { opacity: 0.7 } : {}),
            }}
            onClick={handleSaveImage}
            disabled={saveState === 'saving'}
          >
            {saveBtnText}
          </button>
        )}
        {found > 0 && (
          <button style={S.shareBtn} onClick={handleShare}>
            📤 {lang === 'hi' ? 'WhatsApp पर शेयर करें' : 'Share on WhatsApp'}
          </button>
        )}
        <button style={S.restartBtn} onClick={onRestart}>
          🔄 {lang === 'hi' ? COPY.restart.hi : COPY.restart.en}
        </button>
      </div>

      {/* Footer */}
      <div style={S.footer}>
        {lang === 'hi' ? COPY.footer.hi : COPY.footer.en}
      </div>
    </div>
  );
}

// ── Styles ───────────────────────────────────────────────────
const ACCENT = '#FF6B35';

const S = {
  wrapper: { width: '100%', maxWidth: 480, minHeight: '100vh', background: '#f7f7f7', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 16px 40px', boxSizing: 'border-box', gap: 14 },
  captureArea: { width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, background: '#f7f7f7' },
  watermark: { fontSize: 13, fontWeight: 700, color: ACCENT, textAlign: 'center', padding: '6px 0', letterSpacing: '0.5px' },
  captureFooter: { fontSize: 11, color: '#bbb', textAlign: 'center', lineHeight: 1.5, padding: '8px 4px', width: '100%' },
  summaryBox: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, paddingBottom: 4 },
  checkIcon: { fontSize: 40 },
  foundTitle: { fontSize: 22, fontWeight: 800, color: '#1a1a1a', textAlign: 'center', margin: 0 },
  personalLine: { fontSize: 14.5, color: '#444', textAlign: 'center', lineHeight: 1.55, margin: 0, padding: '10px 14px', background: '#fff', border: '1px solid #e8e8e8', borderRadius: 10, width: '100%' },
  disclaimer: { background: '#e8f4fd', border: '1px solid #b3d9f7', borderRadius: 10, padding: '10px 14px', fontSize: 14, color: '#1565c0', width: '100%', lineHeight: 1.4 },
  noFoundSub: { fontSize: 15, color: '#777', textAlign: 'center' },
  cardList: { width: '100%', display: 'flex', flexDirection: 'column', gap: 12 },
  card: { width: '100%', background: '#fff', borderRadius: 14, border: '1px solid #e8e8e8', padding: '16px', boxSizing: 'border-box', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, cursor: 'pointer' },
  cardTitles: { display: 'flex', flexDirection: 'column', gap: 4, flex: 1 },
  cardNameHi: { fontSize: 16, fontWeight: 700, color: '#1a1a1a', lineHeight: 1.3 },
  cardNameEn: { fontSize: 14, color: '#888', fontWeight: 500 },
  cardRight: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flexShrink: 0 },
  priorityBadge: { color: '#fff', fontSize: 11, fontWeight: 700, borderRadius: 99, padding: '3px 9px', whiteSpace: 'nowrap' },
  chevron: { fontSize: 12, color: '#aaa', display: 'inline-block' },
  benefitBadge: { marginTop: 10, background: '#f0faf0', border: '1px solid #b2dfdb', borderRadius: 8, padding: '10px 12px', fontSize: 14, color: '#2e7d32', lineHeight: 1.45 },
  expandedWrap: { overflow: 'hidden', transition: 'max-height 0.35s ease, opacity 0.25s ease' },
  expandedBody: { marginTop: 14, display: 'flex', flexDirection: 'column', gap: 14, borderTop: '1px solid #f0f0f0', paddingTop: 14 },
  section: { display: 'flex', flexDirection: 'column', gap: 6 },
  sectionLabel: { fontSize: 14, fontWeight: 700, color: '#444', margin: 0 },
  reasonText: { fontSize: 14, color: '#555', lineHeight: 1.5, margin: 0 },
  pillRow: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  docPill: { border: '1px solid', borderRadius: 99, padding: '6px 12px', fontSize: 13, fontWeight: 600 },
  applyText: { fontSize: 14, color: '#555', lineHeight: 1.5, margin: 0 },
  btnGroup: { width: '100%', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 },
  saveBtn: {
    width: '100%', padding: '15px 0',
    background: ACCENT, color: '#fff', border: 'none',
    borderRadius: 14, fontSize: 16, fontWeight: 700,
    cursor: 'pointer', fontFamily: 'inherit',
    transition: 'all 0.2s, transform 0.1s',
    boxShadow: `0 4px 14px ${ACCENT}44`,
  },
  shareBtn: { width: '100%', padding: '15px 0', background: '#25D366', color: '#fff', border: 'none', borderRadius: 14, fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'transform 0.1s' },
  restartBtn: { width: '100%', padding: '15px 0', background: '#1a1a1a', color: '#fff', border: 'none', borderRadius: 14, fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', transition: 'transform 0.1s' },
  footer: { marginTop: 16, fontSize: 12, color: '#aaa', textAlign: 'center', lineHeight: 1.6, padding: '12px 8px', borderTop: '1px solid #eee', width: '100%' },
};

const RS = {
  card: { width: '100%', background: '#fff', borderRadius: 14, border: '1px solid #e8e8e8', padding: '16px', boxSizing: 'border-box', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', gap: 12 },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 15, fontWeight: 700, color: '#1a1a1a' },
  scoreBadge: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 },
  scoreNum: { fontSize: 22, fontWeight: 900, lineHeight: 1 },
  scoreLabel: { fontSize: 10, fontWeight: 600, color: '#999', textTransform: 'uppercase', letterSpacing: '0.5px' },
  progressTrack: { height: 6, background: '#f0f0f0', borderRadius: 99, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 99, transition: 'width 0.6s ease' },
  section: { display: 'flex', flexDirection: 'column', gap: 6 },
  sectionLabel: { fontSize: 13, fontWeight: 700, margin: 0 },
  chipRow: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  chip: { fontSize: 12, fontWeight: 600, padding: '5px 10px', borderRadius: 99, border: '1px solid', lineHeight: 1.3 },
};

export default ResultsScreen;
