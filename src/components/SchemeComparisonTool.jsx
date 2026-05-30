import React from 'react';

export default function SchemeComparisonTool({ lang, selectedSchemes, onClose }) {
  if (!selectedSchemes || selectedSchemes.length === 0) return null;

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modalContent}>
        <div style={styles.header}>
          <h3 style={styles.title}>{lang === 'hi' ? 'योजनाओं की तुलना' : 'Scheme Comparison'}</h3>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>
        
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}></th>
                {selectedSchemes.map(s => (
                  <th key={s.id} style={styles.thHead}>{lang === 'hi' ? s.name_hi : s.name_en}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr style={styles.trGray}>
                <td style={styles.tdLabel}>{lang === 'hi' ? 'फायदा' : 'Benefit'}</td>
                {selectedSchemes.map(s => (
                  <td key={s.id} style={styles.tdVal}>{lang === 'hi' ? s.benefit_hi : s.benefit_en}</td>
                ))}
              </tr>
              <tr style={styles.trWhite}>
                <td style={styles.tdLabel}>{lang === 'hi' ? 'दस्तावेज' : 'Documents'}</td>
                {selectedSchemes.map(s => (
                  <td key={s.id} style={styles.tdVal}>{s.documents.length}</td>
                ))}
              </tr>
              <tr style={styles.trGray}>
                <td style={styles.tdLabel}>{lang === 'hi' ? 'कहाँ जाएं' : 'Where to go'}</td>
                {selectedSchemes.map(s => (
                  <td key={s.id} style={styles.tdVal}>
                    {s.apply_en.toLowerCase().includes('csc') ? 'CSC' : (s.apply_en.toLowerCase().includes('bank') ? 'Bank' : 'Online / Office')}
                  </td>
                ))}
              </tr>
              <tr style={styles.trWhite}>
                <td style={styles.tdLabel}>{lang === 'hi' ? 'कठिनाई' : 'Difficulty'}</td>
                {selectedSchemes.map(s => (
                  <td key={s.id} style={styles.tdVal}>
                    {s.documents.length <= 3 ? (lang === 'hi' ? 'आसान' : 'Easy') : 
                     s.documents.length <= 5 ? (lang === 'hi' ? 'मध्यम' : 'Medium') : 
                     (lang === 'hi' ? 'कठिन' : 'Hard')}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles = {
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 },
  modalContent: { background: '#fff', borderRadius: 16, width: '100%', maxWidth: 600, overflow: 'hidden', display: 'flex', flexDirection: 'column', maxHeight: '90vh' },
  header: { background: '#FF6B35', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff' },
  title: { margin: 0, fontSize: 18, fontWeight: 'bold' },
  closeBtn: { background: 'transparent', border: 'none', color: '#fff', fontSize: 24, cursor: 'pointer', lineHeight: 1 },
  tableContainer: { overflowX: 'auto', padding: 16 },
  table: { width: '100%', borderCollapse: 'collapse', minWidth: 400 },
  th: { padding: 12, textAlign: 'left', borderBottom: '2px solid #ddd' },
  thHead: { padding: 12, textAlign: 'left', borderBottom: '2px solid #ddd', fontSize: 14, color: '#FF6B35' },
  trGray: { background: '#f9f9f9' },
  trWhite: { background: '#fff' },
  tdLabel: { padding: 12, fontWeight: 'bold', borderBottom: '1px solid #eee', fontSize: 14, color: '#555', whiteSpace: 'nowrap' },
  tdVal: { padding: 12, borderBottom: '1px solid #eee', fontSize: 14, color: '#333' }
};
