import React from 'react';

const STORIES = [
  {
    id: 1,
    avatar: 'R',
    color: '#FF6B35',
    name: 'रमेश कुमार, किसान',
    state: 'Bihar 📍',
    quote: 'PM Kisan से ₹6,000 और KCC से ₹50,000 लोन मिला। पहले पता ही नहीं था।',
    badge: 'PM Kisan + KCC'
  },
  {
    id: 2,
    avatar: 'P',
    color: '#22C55E',
    name: 'प्रिया शर्मा, छात्रा',
    state: 'UP 📍',
    quote: 'NSP scholarship से ₹25,000 मिले। College fees भर पाई।',
    badge: 'NSP Scholarship'
  },
  {
    id: 3,
    avatar: 'S',
    color: '#3B82F6',
    name: 'सुरेश पटेल, दुकानदार',
    state: 'Punjab 📍',
    quote: 'Mudra loan से ₹2 लाख मिले। अब दुकान बड़ी हो गई।',
    badge: 'PM Mudra'
  },
  {
    id: 4,
    avatar: 'A',
    color: '#A855F7',
    name: 'आशा देवी, गृहिणी',
    state: 'MP 📍',
    quote: 'Ujjwala से free gas connection और Ayushman card भी बना।',
    badge: 'Ujjwala + Ayushman'
  }
];

export default function SuccessStories({ lang }) {
  return (
    <div style={styles.container}>
      <h3 style={styles.title}>✨ {lang === 'hi' ? 'लोगों ने क्या पाया' : 'Success Stories'}</h3>
      <div className="hide-scrollbar" style={styles.scrollWrapper}>
        {STORIES.map(s => (
          <div key={s.id} style={styles.card}>
            <div style={{ ...styles.topBorder, background: s.color }} />
            <div style={styles.header}>
              <div style={{ ...styles.avatar, background: s.color }}>{s.avatar}</div>
              <div style={styles.info}>
                <div style={styles.name}>{s.name}</div>
                <div style={styles.state}>{s.state}</div>
              </div>
            </div>
            <div style={styles.stars}>⭐⭐⭐⭐⭐</div>
            <p style={styles.quote}>"{s.quote}"</p>
            <div style={styles.badge}>{s.badge}</div>
          </div>
        ))}
      </div>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

const styles = {
  container: { width: '100%', marginTop: 24, marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 12 },
  title: { fontSize: 22, color: '#FF6B35', margin: '0 0 4px 0', fontWeight: 'bold' },
  scrollWrapper: { display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 16, padding: '4px' },
  card: { flex: '0 0 260px', width: 260, background: '#fff', borderRadius: 12, padding: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.08)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: 12 },
  topBorder: { position: 'absolute', top: 0, left: 0, right: 0, height: 4 },
  header: { display: 'flex', gap: 12, alignItems: 'center', marginTop: 4 },
  avatar: { width: 40, height: 40, borderRadius: '50%', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: 18 },
  info: { display: 'flex', flexDirection: 'column' },
  name: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  state: { fontSize: 12, color: '#666' },
  stars: { fontSize: 14, letterSpacing: 2 },
  quote: { fontSize: 14, color: '#555', fontStyle: 'italic', margin: 0, lineHeight: 1.5, flex: 1 },
  badge: { background: '#FFF3EB', color: '#FF6B35', padding: '6px 12px', borderRadius: 20, fontSize: 12, fontWeight: 'bold', alignSelf: 'flex-start', border: '1px solid #FF6B35' }
};
