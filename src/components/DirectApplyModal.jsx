import React from 'react';
import { trackApplying } from '../utils/tracker';
import { T } from '../data/translations.js';

function DirectApplyModal({ lang, item, onClose }) {
  if (!item) return null;

  const docs = lang === 'hi' 
    ? ['आधार कार्ड (Aadhar Card)', 'बैंक पासबुक (Bank Passbook)', 'पासपोर्ट साइज़ फोटो (Passport Photo)', 'मोबाइल नंबर (Mobile Number)']
    : ['Aadhar Card', 'Bank Passbook', 'Passport Size Photo', 'Mobile Number'];

  const handleConfirm = () => {
    trackApplying(item.id || item.name_en || item.title_en);
    const link = item.url || item.official_link || item.apply_link || '#';
    window.open(link, '_blank');
    onClose();
  };

  return (
    <div style={S.overlay} onClick={onClose}>
      <div style={S.bottomSheet} onClick={e => e.stopPropagation()}>
        <div style={S.handle}></div>
        <h3 style={S.title}>{T.prepare_docs[lang]}</h3>
        <ul style={S.list}>
          {docs.map((doc, i) => (
            <li key={i} style={S.listItem}>
              <span style={S.check}>✓</span> {doc}
            </li>
          ))}
        </ul>
        <div style={S.btnGroup}>
          <button style={S.primaryBtn} onClick={handleConfirm}>{T.ready_apply[lang]}</button>
          <button style={S.secondaryBtn} onClick={onClose}>{T.apply_later[lang]}</button>
        </div>
      </div>
    </div>
  );
}

const S = {
  overlay: {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999,
    display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
    animation: 'fadeIn 0.2s ease'
  },
  bottomSheet: {
    backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24,
    padding: '24px 20px', width: '100%', maxWidth: 480, margin: '0 auto',
    boxSizing: 'border-box', animation: 'slideUp 0.3s ease'
  },
  handle: {
    width: 40, height: 4, backgroundColor: '#ddd', borderRadius: 2, margin: '0 auto 20px auto'
  },
  title: { fontSize: 18, fontWeight: 800, color: '#1a1a1a', marginBottom: 16 },
  list: { listStyle: 'none', padding: 0, margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: 12 },
  listItem: { fontSize: 15, color: '#444', display: 'flex', alignItems: 'center', gap: 12, fontWeight: 500 },
  check: { color: '#10B981', fontWeight: 800, fontSize: 16 },
  btnGroup: { display: 'flex', flexDirection: 'column', gap: 12 },
  primaryBtn: {
    backgroundColor: '#FF6B35', color: '#fff', border: 'none', padding: '16px', borderRadius: 12,
    fontSize: 16, fontWeight: 800, cursor: 'pointer'
  },
  secondaryBtn: {
    backgroundColor: 'transparent', color: '#666', border: 'none', padding: '16px', borderRadius: 12,
    fontSize: 15, fontWeight: 700, cursor: 'pointer'
  }
};

export default DirectApplyModal;
