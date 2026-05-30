import { useState } from 'react';
import earnOpportunities from '../data/earnOpportunities.js';

const FILTERS = ['सभी', 'Government', 'Digital', 'Farming', 'Business', 'Training', 'Village', 'City', 'WFH'];

function OpportunitiesList({ lang, onSelectOpportunity, onBack }) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('सभी');

  const handleFeedback = () => {
    const msg = `Hi Sarkari Saathi, I couldn't find an opportunity that suits me. Can you help?`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const filtered = earnOpportunities.filter(opp => {
    const s = search.toLowerCase();
    const titleMatch = (opp.title_hi && opp.title_hi.toLowerCase().includes(s)) || (opp.title_en && opp.title_en.toLowerCase().includes(s));
    
    let tagMatch = true;
    if (activeFilter !== 'सभी') {
      const b = opp.best_for || [];
      if (activeFilter === 'Government' && !opp.schemes?.length) tagMatch = false;
      else if (activeFilter === 'Digital' && !b.includes('smartphone')) tagMatch = false;
      else if (activeFilter === 'Farming' && !b.includes('land') && !b.includes('more_from_farming')) tagMatch = false;
      else if (activeFilter === 'Business' && !b.includes('start_own_work')) tagMatch = false;
      else if (activeFilter === 'Training' && opp.id !== 'pmkvy_training' && opp.id !== 'pm_internship') tagMatch = false;
      else if (activeFilter === 'Village' && !b.includes('village')) tagMatch = false;
      else if (activeFilter === 'City' && !b.includes('big_city') && !b.includes('small_town')) tagMatch = false;
      else if (activeFilter === 'WFH' && !b.includes('work_from_home')) tagMatch = false;
    }

    return titleMatch && tagMatch;
  });

  return (
    <div style={S.wrapper}>
      {/* HEADER */}
      <div style={S.header}>
        <button style={S.backBtn} onClick={onBack}>← {lang === 'hi' ? "वापस" : "Back"}</button>
        <div style={S.searchBox}>
          <span style={{marginRight: 8}}>🔍</span>
          <input 
            style={S.searchInput} 
            placeholder={lang === 'hi' ? "opportunity खोजें..." : "Search opportunity..."} 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* FILTERS */}
      <div style={S.filtersWrapper}>
        {FILTERS.map(f => (
          <button 
            key={f} 
            style={{...S.filterPill, background: activeFilter === f ? '#FF6B35' : '#E5E7EB', color: activeFilter === f ? '#FFF' : '#374151'}}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* LIST */}
      <div style={S.listContainer}>
        {filtered.length === 0 ? (
          <div style={S.emptyState}>{lang === 'hi' ? "कोई नतीजा नहीं मिला।" : "No results found."}</div>
        ) : (
          filtered.map(opp => (
            <div key={opp.id} style={S.card} onClick={() => onSelectOpportunity(opp)}>
              <div style={S.cardTitle}>{lang === 'hi' ? opp.title_hi : opp.title_en}</div>
              <div style={S.cardEarning}>💰 {lang === 'hi' ? opp.earning_hi : opp.earning_en}</div>
              
              <div style={S.tagsRow}>
                {opp.schemes?.length > 0 && <span style={S.tagGov}>🏛️ Govt</span>}
                {opp.best_for?.includes('smartphone') && <span style={S.tagNormal}>📱 Digital</span>}
                {opp.best_for?.includes('village') && <span style={S.tagNormal}>🏡 Village</span>}
              </div>

              <div style={S.metaRow}>
                <span style={S.metaBadge}>🎓 {lang === 'hi' ? opp.education_hi : opp.education_en}</span>
                <span style={S.metaBadge}>⏱️ {lang === 'hi' ? opp.time_to_start_hi : opp.time_to_start_en}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* BOTTOM FEEDBACK */}
      <div style={S.feedbackBox} onClick={handleFeedback}>
        <div style={{fontSize: 14, fontWeight: 600, color: '#374151'}}>
          {lang === 'hi' ? "कोई opportunity नहीं दिख रही?" : "Not seeing any opportunity?"}
        </div>
        <div style={{color: '#3B82F6', fontWeight: 800, marginTop: 4}}>
          {lang === 'hi' ? "हमें बताएं →" : "Tell us →"}
        </div>
      </div>
    </div>
  );
}

const S = {
  wrapper: { width: '100%', minHeight: '100vh', background: '#F3F4F6', display: 'flex', flexDirection: 'column' },
  header: { background: '#FFF', padding: '16px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' },
  backBtn: { background: 'transparent', color: '#374151', border: 'none', padding: '0 0 16px 0', fontSize: 15, fontWeight: 700, cursor: 'pointer' },
  searchBox: { background: '#F3F4F6', padding: '12px 16px', borderRadius: 12, display: 'flex', alignItems: 'center' },
  searchInput: { border: 'none', background: 'transparent', flex: 1, fontSize: 16, outline: 'none' },
  
  filtersWrapper: { display: 'flex', overflowX: 'auto', gap: 8, padding: '16px', background: '#FFF', borderBottom: '1px solid #E5E7EB', whiteSpace: 'nowrap' },
  filterPill: { border: 'none', padding: '8px 16px', borderRadius: 20, fontSize: 14, fontWeight: 600, cursor: 'pointer' },
  
  listContainer: { padding: '16px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 },
  emptyState: { textAlign: 'center', padding: '32px 16px', color: '#6B7280' },
  card: { background: '#FFF', padding: '16px', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.04)', cursor: 'pointer' },
  cardTitle: { fontSize: 17, fontWeight: 800, color: '#111827', marginBottom: 4 },
  cardEarning: { fontSize: 15, fontWeight: 800, color: '#059669', marginBottom: 12 },
  tagsRow: { display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' },
  tagGov: { background: '#DBEAFE', color: '#1E3A8A', padding: '4px 8px', borderRadius: 6, fontSize: 12, fontWeight: 700 },
  tagNormal: { background: '#F3F4F6', color: '#4B5563', padding: '4px 8px', borderRadius: 6, fontSize: 12, fontWeight: 600 },
  metaRow: { display: 'flex', gap: 12, borderTop: '1px solid #F3F4F6', paddingTop: 12 },
  metaBadge: { fontSize: 13, color: '#6B7280', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 },
  
  feedbackBox: { margin: '0 16px 16px', padding: '16px', background: '#EFF6FF', borderRadius: 12, textAlign: 'center', cursor: 'pointer', border: '1px dashed #BFDBFE' }
};

export default OpportunitiesList;
