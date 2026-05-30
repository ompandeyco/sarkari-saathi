import React from 'react';

const LINKS = [
  { id: 'pmkisan', icon: '🌾', text: 'PM Kisan Status', url: 'https://pmkisan.gov.in/checkBeneficiaryStatus.aspx' },
  { id: 'ayushman', icon: '🏥', text: 'Ayushman Card', url: 'https://beneficiary.nha.gov.in' },
  { id: 'scholarship', icon: '🎓', text: 'Scholarship Status', url: 'https://scholarships.gov.in' },
  { id: 'pmawas', icon: '🏠', text: 'PM Awas Status', url: 'https://pmaymis.gov.in' },
  { id: 'ration', icon: '🍚', text: 'Ration Card', url: 'https://nfsa.gov.in/portal/ration-card-state-portals-aa' }
];

export default function QuickStatusCheck({ lang }) {
  return (
    <div style={styles.container}>
      <h3 style={styles.title}>🔍 {lang === 'hi' ? 'आवेदन की स्थिति जांचें' : 'Check Application Status'}</h3>
      <div style={styles.grid}>
        {LINKS.map(link => (
          <button 
            key={link.id} 
            style={styles.btn}
            onClick={() => window.open(link.url, '_blank')}
          >
            <span style={styles.icon}>{link.icon}</span>
            <span style={styles.text}>{link.text}</span>
            <span style={styles.badge}>✓ {lang === 'hi' ? 'सरकारी' : 'Govt'}</span>
          </button>
        ))}
      </div>
      <p style={styles.note}>
        {lang === 'hi' 
          ? 'इन links पर जाकर अपना Aadhaar नंबर डालें — status तुरंत दिखेगा'
          : 'Visit these links and enter your Aadhaar number to see status instantly'}
      </p>
    </div>
  );
}

const styles = {
  container: { width: '100%', background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #eee', marginTop: 16, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' },
  title: { fontSize: 18, color: '#333', margin: '0 0 16px 0', fontWeight: 'bold' },
  grid: { display: 'flex', flexDirection: 'column', gap: 10 },
  btn: { display: 'flex', alignItems: 'center', padding: '12px 16px', background: '#fff', border: '1px solid #FF6B35', borderRadius: 8, cursor: 'pointer', transition: 'background 0.2s' },
  icon: { fontSize: 20, marginRight: 12 },
  text: { flex: 1, textAlign: 'left', fontSize: 15, fontWeight: 'bold', color: '#333' },
  badge: { background: '#22C55E', color: '#fff', padding: '4px 8px', borderRadius: 4, fontSize: 11, fontWeight: 'bold', letterSpacing: 0.5 },
  note: { marginTop: 16, fontSize: 13, color: '#666', textAlign: 'center', fontStyle: 'italic', background: '#F9F9F9', padding: '8px', borderRadius: 6 }
};
