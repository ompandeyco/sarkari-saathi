import { useState, useEffect } from 'react';
import { T } from '../data/translations.js';

const STEPS = [
  { id: 1, icon: '🔍', key: 'loading_step1' },
  { id: 2, icon: '📋', key: 'loading_step2' },
  { id: 3, icon: '🤖', key: 'loading_step3' },
  { id: 4, icon: '✅', key: 'loading_step4' },
];

function LoadingScreen({ lang }) {
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    let current = 1;
    const interval = setInterval(() => {
      if (current < 4) {
        current += 1;
        setActiveStep(current);
      } else {
        clearInterval(interval);
      }
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.wrapper}>
      <div style={styles.content}>
        {/* Main Spinner */}
        <div style={styles.spinnerWrap}>
          <div style={styles.spinner} />
          <div style={styles.spinnerIcon}>🏛️</div>
        </div>

        {/* Steps List */}
        <div style={styles.stepsBox}>
          {STEPS.map((step) => {
            const isPast = activeStep > step.id;
            const isCurrent = activeStep === step.id;
            const isFuture = activeStep < step.id;

            return (
              <div key={step.id} style={styles.stepRow}>
                <div style={{
                  ...styles.stepIcon,
                  background: isPast ? '#22C55E' : isCurrent ? '#FF6B35' : '#E5E7EB',
                  color: isFuture ? 'transparent' : '#FFF',
                  transform: isCurrent ? 'scale(1.1)' : 'scale(1)'
                }}>
                  {isPast ? '✓' : step.icon}
                </div>
                <span style={{
                  ...styles.stepText,
                  color: isCurrent ? '#1A1A1A' : isPast ? '#666' : '#9CA3AF',
                  fontWeight: isCurrent ? 700 : 500
                }}>
                  {T[step.key][lang]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  wrapper: { width: '100%', maxWidth: 480, height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8F8F8', margin: '0 auto' },
  content: { display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', padding: '32px' },
  spinnerWrap: { position: 'relative', width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 32 },
  spinner: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: '4px solid #FFE4D6', borderTopColor: '#FF6B35', borderRadius: '50%', animation: 'spin 1s linear infinite' },
  spinnerIcon: { fontSize: 32 },
  stepsBox: { width: '100%', background: '#FFF', borderRadius: 16, padding: '24px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: 16 },
  stepRow: { display: 'flex', alignItems: 'center', gap: 16 },
  stepIcon: { width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 'bold', transition: 'all 0.3s ease' },
  stepText: { fontSize: 15, transition: 'all 0.3s ease' }
};

export default LoadingScreen;
