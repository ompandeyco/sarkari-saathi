import { useEffect, useRef, useState } from 'react';

function formatINR(n) {
  return new Intl.NumberFormat('en-IN').format(Math.round(n));
}

export default function BenefitCounter({ total, lang }) {
  const [display, setDisplay] = useState(0);
  const [done, setDone] = useState(false);
  const raf = useRef(null);

  useEffect(() => {
    if (!total) return;
    const duration = 2000;
    const start = performance.now();
    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(eased * total);
      if (progress < 1) {
        raf.current = requestAnimationFrame(animate);
      } else {
        setDisplay(total);
        setDone(true);
      }
    };
    raf.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf.current);
  }, [total]);

  if (!total) return null;

  return (
    <div style={styles.box}>
      <div style={styles.numRow}>
        <span style={styles.trophy}>🏆</span>
        <span className={done ? 'counter-pulse' : ''} style={styles.num}>
          ₹{formatINR(display)}
        </span>
      </div>
      <p style={styles.label}>
        {lang === 'hi'
          ? 'अनुमानित फायदा — सरकारी योजनाओं से मिल सकती है यह राशि, अगर आप आवेदन करें'
          : 'This is what the government could give you — if you apply'}
      </p>
      <style>{`
        @keyframes counterPulse {
          0%   { transform: scale(1); }
          40%  { transform: scale(1.08); }
          100% { transform: scale(1); }
        }
        .counter-pulse { animation: counterPulse 0.5s ease-out; }
      `}</style>
    </div>
  );
}

const styles = {
  box: {
    width: '100%', background: '#FFF3EB', border: '2px solid #FF6B35',
    borderRadius: 16, padding: '20px 16px', boxSizing: 'border-box',
    textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 8,
  },
  numRow: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 },
  trophy: { fontSize: 32 },
  num: { fontSize: 36, fontWeight: 900, color: '#FF6B35', lineHeight: 1 },
  label: { margin: 0, fontSize: 13, color: '#8B4513', fontWeight: 600, lineHeight: 1.6 },
};
