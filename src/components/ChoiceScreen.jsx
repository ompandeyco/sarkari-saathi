import React, { useState } from 'react';
import { T } from '../data/translations.js';

function ChoiceScreen({ lang, onChoose }) {
  const [hovered, setHovered] = useState(null);
  const [active, setActive] = useState(null);

  const handleChoose = (type) => {
    setActive(type);
    setTimeout(() => onChoose(type), 200);
  };

  return (
    <div style={S.wrapper}>
      <h2 style={S.topText}>{T.looking_for[lang]}</h2>

      <div style={S.cardsContainer}>
        {/* CARD 1 — EARN MONEY */}
        <div 
          style={{
            ...S.card, 
            borderColor: hovered === 'earn' ? '#FF6B35' : '#EEE',
            boxShadow: hovered === 'earn' ? '0 8px 24px rgba(255,107,53,0.15)' : '0 4px 12px rgba(0,0,0,0.05)',
            transform: active === 'earn' ? 'scale(0.97)' : (hovered === 'earn' ? 'scale(1.02)' : 'scale(1)')
          }}
          onMouseEnter={() => setHovered('earn')}
          onMouseLeave={() => setHovered(null)}
          onClick={() => handleChoose('earn')}
        >
          <div style={S.icon}>💰</div>
          <h3 style={S.titleHi}>{lang === 'hi' ? T.earn_title.hi : T.earn_title.en}</h3>
          <p style={S.desc}>{T.earn_sub[lang]}</p>
          <div style={S.quote}>"{T.earn_cta[lang]}"</div>
        </div>

        <div style={S.orBadge}>{T.or[lang]}</div>

        {/* CARD 2 — GOVERNMENT SCHEMES */}
        <div 
          style={{
            ...S.card, 
            borderColor: hovered === 'schemes' ? '#FF6B35' : '#EEE',
            boxShadow: hovered === 'schemes' ? '0 8px 24px rgba(255,107,53,0.15)' : '0 4px 12px rgba(0,0,0,0.05)',
            transform: active === 'schemes' ? 'scale(0.97)' : (hovered === 'schemes' ? 'scale(1.02)' : 'scale(1)')
          }}
          onMouseEnter={() => setHovered('schemes')}
          onMouseLeave={() => setHovered(null)}
          onClick={() => handleChoose('schemes')}
        >
          <div style={S.icon}>🏛️</div>
          <h3 style={S.titleHi}>{lang === 'hi' ? T.scheme_title.hi : T.scheme_title.en}</h3>
          <p style={S.desc}>{T.scheme_sub[lang]}</p>
          <div style={S.quote}>"{T.scheme_cta[lang]}"</div>
        </div>
      </div>

      <p style={S.bottomText}>{T.both_hint[lang]}</p>
    </div>
  );
}

const S = {
  wrapper: {
    minHeight: '100vh',
    width: '100%',
    maxWidth: 480,
    margin: '0 auto',
    backgroundColor: '#f8f8f8',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px 16px',
    boxSizing: 'border-box'
  },
  topText: {
    fontSize: 24,
    fontWeight: 800,
    color: '#1a1a1a',
    marginBottom: 32,
    textAlign: 'center'
  },
  cardsContainer: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
    gap: 16
  },
  card: {
    width: '100%',
    height: '42vh',
    minHeight: 250,
    border: '2px solid',
    borderRadius: 24,
    padding: 24,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    backgroundColor: '#fff',
    boxSizing: 'border-box',
    textAlign: 'center'
  },
  icon: {
    fontSize: 48,
    marginBottom: 16,
  },
  titleHi: {
    fontSize: 22,
    fontWeight: 800,
    color: '#1a1a1a',
    margin: '0 0 12px 0'
  },
  desc: {
    fontSize: 14,
    color: '#888',
    margin: '0 0 16px 0',
    lineHeight: 1.4
  },
  quote: {
    fontSize: 15,
    fontWeight: 700,
    color: '#FF6B35',
    backgroundColor: '#FFF3EB',
    padding: '8px 16px',
    borderRadius: 16
  },
  orBadge: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: '#f5f5f5',
    color: '#888',
    padding: '8px 16px',
    borderRadius: 24,
    fontSize: 13,
    fontWeight: 700,
    zIndex: 10,
    border: '2px solid #fff'
  },
  bottomText: {
    marginTop: 32,
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
    maxWidth: 250,
    lineHeight: 1.5,
    fontWeight: 500
  }
};

export default ChoiceScreen;
