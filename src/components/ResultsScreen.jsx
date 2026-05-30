import React, { useState } from 'react';
import OpportunityDetail from './OpportunityDetail';
import DirectApplyModal from './DirectApplyModal';
import { Toast } from '../utils/tracker';
import { T } from '../data/translations.js';

function ResultsScreen({ lang, results, answers, onRestart, onSwitchChoice }) {
  const [selectedOpp, setSelectedOpp] = useState(null);
  const [applyItem, setApplyItem] = useState(null);

  if (selectedOpp) {
    return (
      <OpportunityDetail 
        lang={lang} 
        opportunity={selectedOpp} 
        allOpportunities={results?.data?.opportunities || []}
        answers={answers} 
        onBack={() => setSelectedOpp(null)} 
        onApply={(item) => setApplyItem(item)} 
        onSelect={setSelectedOpp}
      />
    );
  }

  return (
    <div style={S.wrapper}>
      {results?.type === 'earn' && <EarnResults data={results.data} lang={lang} onSelect={setSelectedOpp} onApply={setApplyItem} />}
      {results?.type === 'schemes' && <SchemesResults data={results.data} lang={lang} onApply={setApplyItem} />}
      
      <div style={S.switchContainer}>
        <p style={S.switchText}>
          {T.check_other[lang]}
        </p>
        {results?.type === 'earn' ? (
          <button style={S.switchBtn} onClick={() => onSwitchChoice('schemes')}>
            {T.also_see_schemes[lang]}
          </button>
        ) : (
          <button style={S.switchBtn} onClick={() => onSwitchChoice('earn')}>
            {T.also_see_earn[lang]}
          </button>
        )}
      </div>

      {applyItem && <DirectApplyModal lang={lang} item={applyItem} onClose={() => setApplyItem(null)} />}
      <Toast />
    </div>
  );
}

function EarnResults({ data, lang, onSelect }) {
  const [hoveredCard, setHoveredCard] = useState(null);
  
  const best = data?.best_match;
  const others = data?.opportunities || [];
  const quick = data?.quick_wins || [];

  return (
    <div style={S.content}>
      {best && (
        <div style={S.section}>
          <div style={S.bestHeader}>{T.best_match_title[lang]}</div>
          <div 
            style={hoveredCard === 'best' ? {...S.cardStyle, ...S.cardHoverStyle} : S.cardStyle} 
            onMouseEnter={() => setHoveredCard('best')}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => onSelect(best)}
          >
            <h2 style={S.bestTitle}>{lang === 'hi' ? best.title_hi : best.title_en}</h2>
            <div style={S.bestEarning}>💰 {lang === 'hi' ? best.earning_hi : best.earning_en}</div>
            <p style={S.bestReason}>"{lang === 'hi' ? best.why_perfect_hi : best.why_perfect_en}"</p>
            <button style={S.primaryBtn}>{T.view_details[lang]}</button>
          </div>
        </div>
      )}

      {others.length > 0 && (
        <div style={S.section}>
          <h3 style={S.sectionTitle}>{T.more_options[lang]}</h3>
          <div style={S.list}>
            {others.map((opp, i) => {
              const isHovered = hoveredCard === `other_${i}`;
              return (
                <div 
                  key={i} 
                  style={{
                    ...(isHovered ? {...S.cardStyle, ...S.cardHoverStyle} : S.cardStyle),
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                  }} 
                  onMouseEnter={() => setHoveredCard(`other_${i}`)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => onSelect(opp)}
                >
                  <div>
                    <div style={S.oppTitle}>{lang === 'hi' ? opp.title_hi : opp.title_en}</div>
                    <div style={S.oppEarning}>{lang === 'hi' ? opp.earning_hi : opp.earning_en}</div>
                  </div>
                  <div style={{ color: '#FF6B35', fontSize: '18px', fontWeight: 'bold' }}>→</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {quick.length > 0 && (
        <div style={S.section}>
          <h3 style={S.sectionTitle}>{T.quick_wins[lang]}</h3>
          <div style={S.list}>
            {quick.map((q, i) => {
              const isHovered = hoveredCard === `quick_${i}`;
              return (
                <div 
                  key={i} 
                  style={isHovered ? {...S.cardStyle, ...S.cardHoverStyle} : S.cardStyle} 
                  onMouseEnter={() => setHoveredCard(`quick_${i}`)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => onSelect(q)}
                >
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <div>
                      <div style={S.oppTitle}>{lang === 'hi' ? q.title_hi : q.title_en}</div>
                      <div style={S.oppEarning}>{lang === 'hi' ? q.earning_hi : q.earning_en}</div>
                    </div>
                    <div style={{ color: '#FF6B35', fontSize: '18px', fontWeight: 'bold' }}>→</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function SchemesResults({ data, lang, onApply }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [hoveredCard, setHoveredCard] = useState(null);

  const chips = [
    { id: 'all', label: T.filter_all[lang] },
    { id: 'scholarship', label: T.filter_scholarship[lang] },
    { id: 'health', label: T.filter_health[lang] },
    { id: 'housing', label: T.filter_housing[lang] },
    { id: 'agriculture', label: T.filter_agriculture[lang] },
    { id: 'women', label: T.filter_women[lang] },
    { id: 'pension', label: T.filter_pension[lang] },
    { id: 'employment', label: T.filter_employment[lang] }
  ];

  const handleShare = (s, e) => {
    e.stopPropagation();
    const txt = `${lang === 'hi' ? s.name_hi : s.name_en}\n${s.url || ''}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, '_blank');
  };

  const filtered = (data || []).filter(s => {
    const name = lang === 'hi' ? s.name_hi : s.name_en;
    if (search && !name.toLowerCase().includes(search.toLowerCase())) return false;
    
    if (filter !== 'all') {
      const tags = (s.tags || []).join(" ").toLowerCase();
      const n = name.toLowerCase();
      const f = filter.toLowerCase();
      if (!tags.includes(f) && !n.includes(f)) {
        if (f === 'health' && (tags.includes('ayushman') || tags.includes('swasthya'))) return true;
        if (f === 'agriculture' && (tags.includes('kisan') || tags.includes('krishi'))) return true;
        return false;
      }
    }
    return true;
  });

  return (
    <div style={S.content}>
      <input 
        type="text" 
        placeholder={T.search_schemes[lang]}
        style={S.searchBar}
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <div style={S.chipsRow}>
        {chips.map(c => (
          <button 
            key={c.id} 
            style={{...S.chip, backgroundColor: filter === c.id ? '#FF6B35' : '#E8E8E8', color: filter === c.id ? '#FFF' : '#333'}}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <p style={S.countText}>{filtered.length} {T.schemes_found[lang]}</p>

      <div style={S.list}>
        {filtered.map((s, i) => {
          const isHovered = hoveredCard === i;
          return (
            <div 
              key={s.id} 
              style={isHovered ? {...S.cardStyle, ...S.cardHoverStyle} : S.cardStyle}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start'}}>
                <h3 style={S.schemeTitle}>{lang === 'hi' ? s.name_hi : s.name_en}</h3>
                <button style={S.iconBtn} onClick={(e) => handleShare(s, e)}>📤</button>
              </div>
              <div style={S.ministry}>{lang === 'hi' ? s.ministry_hi : s.ministry_en}</div>
              <div style={S.schemeBenefit}>{lang === 'hi' ? s.benefit_hi : s.benefit_en}</div>
              <div style={S.tagsRow}>
                {(s.tags || []).slice(0,3).map((t,idx) => <span key={idx} style={S.tag}>{t}</span>)}
              </div>
              <button style={S.primaryBtn} onClick={() => window.open(s.apply_link, '_blank')}>
                {T.apply_now[lang]}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const BG = '#f8f8f8';
const S = {
  wrapper: { width: '100%', minHeight: '100vh', background: BG, paddingBottom: 40 },
  content: { width: '100%', maxWidth: 480, margin: '0 auto', padding: '16px' },
  section: { marginBottom: 24 },
  bestHeader: { fontSize: 16, fontWeight: 800, color: '#FF6B35', marginBottom: 8, textTransform: 'uppercase' },
  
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
  cardHoverStyle: {
    borderColor: '#FF6B35',
    boxShadow: '0 4px 16px rgba(255,107,53,0.15)',
    transform: 'translateY(-2px)'
  },
  
  bestTitle: { fontSize: 22, fontWeight: 800, margin: '0 0 8px 0', color: '#1a1a1a' },
  bestEarning: { fontSize: 18, fontWeight: 800, color: '#10B981', marginBottom: 12 },
  bestReason: { fontSize: 15, fontStyle: 'italic', color: '#666', background: '#FFF3EB', padding: 12, borderRadius: 8, marginBottom: 16 },
  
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
    transition: 'all 0.15s ease'
  },
  
  sectionTitle: { fontSize: 18, fontWeight: 800, color: '#1a1a1a', marginBottom: 12 },
  list: { display: 'flex', flexDirection: 'column' },
  
  oppTitle: { fontSize: 16, fontWeight: 800, color: '#1a1a1a', marginBottom: 4 },
  oppEarning: { fontSize: 14, fontWeight: 700, color: '#10B981' },
  
  searchBar: { width: '100%', padding: '14px 16px', borderRadius: 12, border: '1px solid #ddd', fontSize: 16, marginBottom: 16, boxSizing: 'border-box' },
  chipsRow: { display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 12, msOverflowStyle: 'none', scrollbarWidth: 'none' },
  chip: { padding: '8px 16px', borderRadius: 20, border: 'none', fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', cursor: 'pointer' },
  countText: { fontSize: 14, color: '#666', fontWeight: 600, marginBottom: 16 },
  
  schemeTitle: { fontSize: 18, fontWeight: 800, color: '#1a1a1a', margin: '0 0 4px 0', flex: 1 },
  iconBtn: { background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', padding: '0 0 0 12px' },
  ministry: { fontSize: 12, color: '#888', marginBottom: 12, fontWeight: 600 },
  schemeBenefit: { fontSize: 14, color: '#444', lineHeight: 1.5, marginBottom: 12 },
  tagsRow: { display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 },
  tag: { background: '#F3F4F6', color: '#4B5563', padding: '4px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700 },
  
  switchContainer: { width: '100%', maxWidth: 480, margin: '20px auto 0', padding: 20, textAlign: 'center' },
  switchText: { fontSize: 14, color: '#666', marginBottom: 12, fontWeight: 600 },
  switchBtn: { width: '100%', padding: 16, borderRadius: 12, backgroundColor: '#1a1a1a', color: '#fff', border: 'none', fontSize: 16, fontWeight: 800, cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }
};

export default ResultsScreen;
