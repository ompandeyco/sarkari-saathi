import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';

export default function StoryGenerator({ lang, results, totalBenefit, schemes }) {
  const [showModal, setShowModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const storyRef = useRef(null);

  const top3 = results.slice(0, 3);
  const formattedBenefit = new Intl.NumberFormat('en-IN').format(Math.round(totalBenefit));

  const handleDownload = async () => {
    if (!storyRef.current || isGenerating) return;
    setIsGenerating(true);
    try {
      const canvas = await html2canvas(storyRef.current, {
        scale: 2,
        backgroundColor: '#FF6B35',
        useCORS: true,
        logging: false,
      });
      canvas.toBlob((blob) => {
        if (!blob) { setIsGenerating(false); return; }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'meri-yojana-story.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        setIsGenerating(false);
        setShowModal(false);
      }, 'image/png');
    } catch {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <button 
        style={styles.storyBtn}
        onClick={() => setShowModal(true)}
      >
        📸 {lang === 'hi' ? 'Story बनाएं' : 'Create Story'}
      </button>

      {/* Hidden Div for Capture */}
      <div style={{ position: 'absolute', top: -9999, left: -9999 }}>
        <div ref={storyRef} style={styles.storyCanvas}>
          <div style={styles.storyBorder}>
            <div style={styles.storyHeader}>🇮🇳 सरकारी साथी</div>
            <div style={styles.storyContent}>
              <div style={styles.storyBenefit}>₹{formattedBenefit}+</div>
              <div style={styles.storySubText}>
                {lang === 'hi' ? 'सरकार दे सकती है आपको' : 'Government can give you'}
              </div>
              <div style={styles.topSchemes}>
                {top3.map((s, i) => (
                  <div key={i} style={styles.schemeLine}>
                    ✅ {lang === 'hi' ? s.name_hi : s.name_en}
                  </div>
                ))}
              </div>
            </div>
            <div style={styles.storyFooter}>SarkariSaathi पर चेक करें →</div>
          </div>
        </div>
      </div>

      {showModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={{ margin: '0 0 16px 0' }}>{lang === 'hi' ? 'Preview' : 'Preview'}</h3>
            <div style={styles.previewContainer}>
              <div style={{ ...styles.storyCanvas, transform: 'scale(0.5)', transformOrigin: 'top left' }}>
                <div style={styles.storyBorder}>
                  <div style={styles.storyHeader}>🇮🇳 सरकारी साथी</div>
                  <div style={styles.storyContent}>
                    <div style={styles.storyBenefit}>₹{formattedBenefit}+</div>
                    <div style={styles.storySubText}>
                      {lang === 'hi' ? 'सरकार दे सकती है आपको' : 'Government can give you'}
                    </div>
                    <div style={styles.topSchemes}>
                      {top3.map((s, i) => (
                        <div key={i} style={styles.schemeLine}>
                          ✅ {lang === 'hi' ? s.name_hi : s.name_en}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={styles.storyFooter}>SarkariSaathi पर चेक करें →</div>
                </div>
              </div>
            </div>
            <div style={styles.modalActions}>
              <button style={styles.cancelBtn} onClick={() => setShowModal(false)}>Cancel</button>
              <button style={styles.downloadBtn} onClick={handleDownload} disabled={isGenerating}>
                {isGenerating ? 'Generating...' : 'Download करें'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const styles = {
  storyBtn: {
    width: '100%', background: '#FFF3EB', color: '#FF6B35', border: '2px dashed #FF6B35',
    borderRadius: 12, padding: '14px', fontSize: 16, fontWeight: 'bold', cursor: 'pointer',
    marginTop: 12,
  },
  storyCanvas: {
    width: 540, height: 540, background: 'linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)',
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    padding: 24, boxSizing: 'border-box', fontFamily: 'sans-serif'
  },
  storyBorder: {
    width: '100%', height: '100%', border: '4px dashed rgba(255,255,255,0.4)', borderRadius: 20,
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center',
    padding: 32, boxSizing: 'border-box'
  },
  storyHeader: { color: '#fff', fontSize: 24, fontWeight: 'bold', letterSpacing: 1 },
  storyContent: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 },
  storyBenefit: { fontSize: 64, fontWeight: 900, color: '#fff', lineHeight: 1 },
  storySubText: { fontSize: 24, color: 'rgba(255,255,255,0.9)', fontWeight: 600, textAlign: 'center' },
  topSchemes: { display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 },
  schemeLine: { fontSize: 20, color: '#fff', fontWeight: 500, background: 'rgba(0,0,0,0.1)', padding: '12px 20px', borderRadius: 12 },
  storyFooter: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 },
  modalContent: { background: '#fff', borderRadius: 16, padding: 20, width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', alignItems: 'center' },
  previewContainer: { width: 270, height: 270, overflow: 'hidden', borderRadius: 12, border: '1px solid #ddd', marginBottom: 20 },
  modalActions: { display: 'flex', gap: 12, width: '100%' },
  cancelBtn: { flex: 1, padding: '12px', borderRadius: 8, border: '1px solid #ddd', background: '#f5f5f5', fontWeight: 'bold', cursor: 'pointer' },
  downloadBtn: { flex: 1, padding: '12px', borderRadius: 8, border: 'none', background: '#FF6B35', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }
};
