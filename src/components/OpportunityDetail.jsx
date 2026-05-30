import React, { useState, useEffect } from 'react';
import { trackApplying } from '../utils/tracker';
import { T } from '../data/translations.js';

function OpportunityDetail({ lang, opportunity, allOpportunities, answers, onBack, onApply, onSelect }) {
  const [started, setStarted] = useState(false);
  const [hoveredSimilar, setHoveredSimilar] = useState(null);
  const [showStartModal, setShowStartModal] = useState(false);

  const oppId = opportunity.id || opportunity.title_en;

  useEffect(() => {
    const startedOps = JSON.parse(localStorage.getItem('started_opportunities') || '[]');
    setStarted(startedOps.includes(oppId));
  }, [oppId]);

  // Data mapping based on new earnOpportunities structure
  const title = lang === 'hi' ? opportunity.title_hi : opportunity.title_en;
  const earning = lang === 'hi' ? opportunity.earning_hi : opportunity.earning_en;
  const time = lang === 'hi' ? opportunity.time_to_start_hi : opportunity.time_to_start_en;
  const education = lang === 'hi' ? opportunity.education_hi : opportunity.education_en;
  const isGov = opportunity.government_backed;
  const steps = opportunity.steps || [];
  const link = (steps.length > 0 && steps[0].link) ? steps[0].link : '#';
  const breakdown = opportunity.earningBreakdown;

  const reqsHi = opportunity.requirements_hi || ["आधार कार्ड", "बैंक खाता", "मोबाइल नंबर", "पासपोर्ट फोटो"];
  const reqsEn = opportunity.requirements_en || ["Aadhaar Card", "Bank Account", "Mobile Number", "Passport Photo"];
  const requirements = lang === 'hi' ? reqsHi : reqsEn;

  const handleShare = () => {
    const text = `${T.share[lang]}: ${title} - ${earning}\n${link}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleStart = () => {
    setShowStartModal(true);
    trackApplying(title);
    onApply && onApply(opportunity);
  };

  const confirmStart = () => {
    const startedOps = JSON.parse(localStorage.getItem('started_opportunities') || '[]');
    if (!startedOps.includes(oppId)) {
      startedOps.push(oppId);
      localStorage.setItem('started_opportunities', JSON.stringify(startedOps));
    }
    setStarted(true);
    
    if (steps.length > 0 && steps[0].link) {
      window.open(steps[0].link, '_blank');
    }
    setShowStartModal(false);
  };

  const fallbackReasons = {
    csc_operator: {
      hi: "गाँव में CSC center की बहुत ज़रूरत है — सरकार खुद training और support देती है",
      en: "Villages need CSC centers badly — government provides full training and ongoing support"
    },
    pm_internship: {
      hi: "Top companies में experience मिलेगा और ₹5,000/month stipend भी — बिना किसी experience के apply कर सकते हैं",
      en: "Get experience at top companies with ₹5,000/month stipend — no prior experience needed"
    },
    pmkvy_training: {
      hi: "Free training + stipend + job placement — तीनों एक साथ। सरकार सब कुछ देती है",
      en: "Free training + stipend + job placement — all three together. Government covers everything"
    },
    mgnrega_mate: {
      hi: "100 दिन काम की guarantee — सरकार को देनी ही पड़ती है। गाँव में रहकर कर सकते हैं",
      en: "100 days work guaranteed by law — government must provide it. Can do while staying in village"
    },
    ncs_jobs: {
      hi: "1 crore+ jobs listed — graduate होने से बहुत अच्छे options मिलेंगे",
      en: "1 crore+ jobs listed — being a graduate gives you much better options here"
    },
    drone_pilot: {
      hi: "Drone pilot की demand अभी बहुत ज़्यादा है — agriculture sector में बूम आ रहा है",
      en: "Drone pilot demand is huge right now — agriculture sector is booming"
    },
    jan_aushadhi: {
      hi: "दुकान की जगह है तो यह business perfect है — सरकार medicines 90% सस्ती देती है",
      en: "If you have shop space this is perfect — government gives medicines at 90% discount"
    },
    naps_apprentice: {
      hi: "काम सीखो और पैसे भी पाओ — किसी company में practically train होने का मौका",
      en: "Learn while you earn — chance to practically train at a real company"
    },
    rozgar_mela: {
      hi: "Direct government job fairs — एक दिन में interview और offer letter दोनों मिल सकते हैं",
      en: "Direct government job fairs — interview and offer letter possible in one day"
    }
  };

  const getWhyPerfect = () => {
    let reason = lang === 'hi' ? opportunity.why_perfect_hi : opportunity.why_perfect_en;
    if (!reason || reason.trim() === '' || reason.includes('..')) {
      const fallbackId = opportunity.id === 'mgnrega' ? 'mgnrega_mate' : (opportunity.id === 'naps_apprenticeship' ? 'naps_apprentice' : opportunity.id);
      if (fallbackReasons[fallbackId]) {
        reason = fallbackReasons[fallbackId][lang];
      } else {
        reason = lang === 'hi' ? "आपकी प्रोफाइल के हिसाब से यह एक सुरक्षित और अच्छी कमाई का साधन है।" : "Based on your profile, this is a safe and solid earning path.";
      }
    }
    return reason;
  };

  return (
    <div style={S.wrapper}>
      {/* HEADER */}
      <div style={S.header}>
        <button style={S.iconBtn} onClick={onBack}>←</button>
        <div style={S.headerActions}>
          {isGov && <span style={S.govBadge}>{T.govt_backed[lang]}</span>}
          <button style={S.iconBtn} onClick={handleShare}>📤</button>
        </div>
      </div>

      <div style={S.content}>
        <h1 style={S.title}>{title}</h1>

        {/* QUICK STATS */}
        <div style={S.statsGrid}>
          <div style={S.statCard}>
            <div style={S.statLabel}>{T.stat_earning[lang]}</div>
            <div style={S.statValText}>{earning}</div>
          </div>
          <div style={S.statCard}>
            <div style={S.statLabel}>{T.stat_time_start[lang]}</div>
            <div style={S.statVal}>{time || '-'}</div>
          </div>
          <div style={S.statCard}>
            <div style={S.statLabel}>{T.stat_edu[lang]}</div>
            <div style={S.statVal}>{education || 'Any'}</div>
          </div>
          <div style={S.statCard}>
            <div style={S.statLabel}>{T.stat_age[lang]}</div>
            <div style={S.statVal}>18+</div>
          </div>
        </div>

        {/* WHY PERFECT FOR YOU */}
        <div style={S.perfectBox}>
          <h3 style={S.sectionTitle}>{T.why_perfect[lang]}</h3>
          <p style={S.perfectText}>{getWhyPerfect()}</p>
        </div>

        {/* EARNING BREAKDOWN */}
        {breakdown && breakdown.weeks && breakdown.weeks.length > 0 && (
          <div style={S.breakdownBox}>
            <h3 style={S.sectionTitle}>{T.earning_breakdown[lang]}</h3>
            
            <div style={S.timelineContainer}>
              <div style={S.timelineLine}></div>
              <div style={S.timelinePointsRow}>
                {breakdown.weeks.map((w, i) => (
                  <div key={i} style={S.timelinePoint}>
                    <div style={S.timelineDot}></div>
                    <div style={S.timelinePeriod}>{lang === 'hi' ? w.period_hi : w.period_en}</div>
                    <div style={S.timelineAmount}>{w.amount}</div>
                    <div style={S.timelineNote}>{lang === 'hi' ? w.note_hi : w.note_en}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP BY STEP */}
        <div style={S.stepsBox}>
          <h3 style={S.sectionTitle}>{T.step_by_step[lang]}</h3>
          <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
            {steps.map((step, idx) => (
              <div key={idx} style={S.cardStyle}>
                <div style={S.stepHeader}>
                  <div style={S.stepNum}>{idx + 1}</div>
                  <div style={S.stepTitle}>{lang === 'hi' ? step.title_hi : step.title_en}</div>
                </div>
                <div style={S.stepTime}>⏱️ {lang === 'hi' ? step.time_hi : step.time_en}</div>
                <button style={S.stepLinkBtn} onClick={() => window.open(step.link, '_blank')}>
                  🌐 {step.link_label_en || step.link_label_hi 
                        ? (lang === 'hi' ? step.link_label_hi : step.link_label_en)
                        : (lang === 'hi' ? 'खोलें →' : 'Open →')
                      }
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SIMILAR OPPORTUNITIES */}
        {allOpportunities && allOpportunities.length > 0 && (
          <div style={{marginBottom: 24}}>
            <h3 style={S.sectionTitle}>{T.similar[lang]}</h3>
            <div style={{display: 'flex', flexDirection: 'column'}}>
              {allOpportunities.filter(o => o.id !== opportunity.id).slice(0, 3).map((opp, idx) => {
                const isHovered = hoveredSimilar === idx;
                return (
                  <div 
                    key={idx} 
                    onClick={() => {
                      onSelect && onSelect(opp);
                      window.scrollTo(0, 0);
                    }}
                    onMouseEnter={() => setHoveredSimilar(idx)}
                    onMouseLeave={() => setHoveredSimilar(null)}
                    style={{
                      ...S.cardStyle,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderColor: isHovered ? '#FF6B35' : '#F0F0F0',
                      borderLeft: isHovered ? '4px solid #FF6B35' : '1px solid #F0F0F0',
                      boxShadow: isHovered ? '0 4px 16px rgba(255,107,53,0.15)' : '0 2px 8px rgba(0,0,0,0.06)',
                      transform: isHovered ? 'translateY(-2px)' : 'none'
                    }}
                  >
                    <div style={{flex: 1}}>
                      <div style={{fontSize: 15, fontWeight: 800, color: '#1a1a1a', marginBottom: 4}}>
                        {lang === 'hi' ? opp.title_hi : opp.title_en}
                      </div>
                      <div style={{fontSize: 13, fontWeight: 700, color: '#10B981'}}>
                        {lang === 'hi' ? opp.earning_hi : opp.earning_en}
                      </div>
                    </div>
                    <div style={{fontSize: 20, color: '#FF6B35', fontWeight: 800, marginLeft: 12}}>→</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* FIXED BOTTOM BAR */}
      <div style={S.bottomBar}>
        <button style={S.secondaryBtn} onClick={handleShare}>{T.share[lang]}</button>
        <button 
          style={{
            ...S.primaryBtn,
            backgroundColor: started ? '#10B981' : '#FF6B35'
          }} 
          onClick={handleStart}
        >
          {started ? (lang === 'hi' ? '✓ शुरू किया' : '✓ Started') : T.start_now[lang]}
        </button>
      </div>

      {/* MODAL */}
      {showStartModal && (
        <div style={S.modalOverlay} onClick={() => setShowStartModal(false)}>
          <div style={S.modalSheet} onClick={e => e.stopPropagation()}>
            <div style={S.modalHandle}></div>
            <h3 style={S.modalTitle}>{lang === 'hi' ? "शुरू करने से पहले" : "Before you start"}</h3>
            <p style={S.modalSubtitle}>{lang === 'hi' 
              ? "Step 1 पर click करके official site खुलेगी। यह documents तैयार रखें:" 
              : "Clicking Step 1 will open the official site. Keep these documents ready:"}</p>
            <ul style={S.modalList}>
              {(opportunity.requirements_hi || opportunity.requirements_en ? requirements : [
                "Aadhaar Card / आधार कार्ड",
                "Bank Account / बैंक खाता",
                "Mobile Number / मोबाइल नंबर",
                "Passport Photo / फोटो"
              ]).map((req, i) => (
                <li key={i} style={S.modalListItem}>
                  <span style={S.modalCheck}>✓</span> {req}
                </li>
              ))}
            </ul>
            <div style={S.modalBtnGroup}>
              <button style={S.primaryBtn} onClick={confirmStart}>
                {lang === 'hi' ? "Step 1 शुरू करें →" : "Start Step 1 →"}
              </button>
              <button style={{...S.secondaryBtn, flex: 'none'}} onClick={() => setShowStartModal(false)}>
                {lang === 'hi' ? "बाद में करूंगा" : "I'll do it later"}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

const S = {
  wrapper: { width: '100%', minHeight: '100vh', background: '#f8f8f8', paddingBottom: 100 },
  header: { display: 'flex', justifyContent: 'space-between', padding: '16px', alignItems: 'center' },
  headerActions: { display: 'flex', alignItems: 'center', gap: 12 },
  iconBtn: { background: '#fff', border: '1px solid #ddd', width: 40, height: 40, borderRadius: '50%', fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  govBadge: { background: '#FEF3C7', color: '#D97706', padding: '4px 10px', borderRadius: 12, fontSize: 12, fontWeight: 800, border: '1px solid #FDE68A' },
  
  content: { padding: '0 20px 80px 20px', maxWidth: 480, margin: '0 auto' },
  title: { fontSize: 26, fontWeight: 800, color: '#1a1a1a', marginBottom: 24, lineHeight: 1.3 },
  
  statsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 },
  statCard: { background: '#fff', padding: 16, borderRadius: 16, border: '1px solid #eee' },
  statLabel: { fontSize: 12, color: '#666', marginBottom: 4, fontWeight: 600, textTransform: 'uppercase' },
  statVal: { fontSize: 16, fontWeight: 800, color: '#1a1a1a' },
  statValText: { fontSize: 16, fontWeight: 800, color: '#10B981' },
  
  sectionTitle: { fontSize: 18, fontWeight: 800, color: '#1a1a1a', marginBottom: 12 },
  
  perfectBox: { background: '#FFF3EB', padding: 20, borderRadius: 16, marginBottom: 24, border: '1px solid #FFD8C4' },
  perfectText: { fontSize: 15, color: '#D9531E', lineHeight: 1.5, fontWeight: 600, fontStyle: 'italic', margin: 0 },
  
  breakdownBox: { background: '#fff', padding: 20, borderRadius: 16, marginBottom: 24, border: '1px solid #eee' },
  timelineContainer: { position: 'relative', marginTop: 16, padding: '0 10px' },
  timelineLine: { position: 'absolute', top: 8, left: 20, right: 20, height: 2, background: '#E5E7EB', zIndex: 0 },
  timelinePointsRow: { display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 1 },
  timelinePoint: { display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, textAlign: 'center' },
  timelineDot: { width: 16, height: 16, borderRadius: '50%', background: '#FF6B35', border: '3px solid #fff', marginBottom: 8, boxShadow: '0 0 0 1px #FFD8C4' },
  timelinePeriod: { fontSize: 11, color: '#666', fontWeight: 600, marginBottom: 4, whiteSpace: 'nowrap' },
  timelineAmount: { fontSize: 14, fontWeight: 800, color: '#10B981', marginBottom: 2 },
  timelineNote: { fontSize: 10, color: '#888', lineHeight: 1.2, padding: '0 4px' },
  
  stepsBox: { marginBottom: 24 },
  
  cardStyle: {
    background: '#FFFFFF',
    border: '1px solid #F0F0F0',
    borderRadius: '16px',
    padding: '16px',
    marginBottom: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  
  stepHeader: { display: 'flex', gap: 12, alignItems: 'flex-start' },
  stepNum: { width: 28, height: 28, borderRadius: '50%', background: '#FFF3EB', color: '#FF6B35', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, flexShrink: 0 },
  stepTitle: { fontSize: 16, fontWeight: 700, color: '#1a1a1a', lineHeight: 1.4, marginTop: 4 },
  stepTime: { fontSize: 13, color: '#666', fontWeight: 600, paddingLeft: 40, marginTop: 8 },
  
  stepLinkBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    color: '#FF6B35',
    border: '1.5px solid #FF6B35',
    borderRadius: '8px',
    padding: '8px 16px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    background: 'white',
    textDecoration: 'none',
    marginTop: '12px',
    marginLeft: 40
  },
  
  bottomBar: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    padding: '12px 16px',
    background: 'white',
    borderTop: '1px solid #F0F0F0',
    display: 'flex',
    gap: '12px',
    boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
    zIndex: 100
  },
  
  primaryBtn: {
    background: '#FF6B35',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    padding: '14px 24px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    width: '100%',
    flex: 2,
    transition: 'all 0.15s ease'
  },
  
  secondaryBtn: {
    background: 'white',
    color: '#FF6B35',
    border: '1.5px solid #FF6B35',
    borderRadius: '12px',
    padding: '14px 24px',
    fontSize: '15px',
    fontWeight: '500',
    cursor: 'pointer',
    width: '100%',
    flex: 1,
    transition: 'all 0.15s ease'
  },

  modalOverlay: {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999,
    display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
    animation: 'fadeIn 0.2s ease'
  },
  modalSheet: {
    backgroundColor: '#fff', borderRadius: '20px 20px 0 0',
    padding: '24px', width: '100%', maxWidth: 480, margin: '0 auto',
    boxSizing: 'border-box', animation: 'slideUp 0.3s ease',
    maxHeight: '80vh', overflowY: 'auto'
  },
  modalHandle: {
    width: 40, height: 4, backgroundColor: '#ddd', borderRadius: 2, margin: '0 auto 20px auto'
  },
  modalTitle: { fontSize: 20, fontWeight: 800, color: '#1a1a1a', marginBottom: 8 },
  modalSubtitle: { fontSize: 15, color: '#666', marginBottom: 16, fontWeight: 600 },
  modalList: { listStyle: 'none', padding: 0, margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: 12 },
  modalListItem: { fontSize: 16, color: '#1a1a1a', display: 'flex', alignItems: 'center', gap: 12, fontWeight: 600 },
  modalCheck: { color: '#10B981', fontWeight: 800, fontSize: 18 },
  modalBtnGroup: { display: 'flex', flexDirection: 'column', gap: 12 }
};

export default OpportunityDetail;
