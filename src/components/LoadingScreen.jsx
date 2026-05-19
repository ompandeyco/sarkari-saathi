import { useState, useEffect } from 'react';

const MESSAGES = {
  hi: ['आपकी जानकारी जांच रहा हूं...','योजनाओं से मिला रहा हूं...','दस्तावेज़ सूची बना रहा हूं...','AI से बेहतर मिलान हो रहा है...','लगभग तैयार है...'],
  en: ['Analyzing your profile...','Matching with schemes...','Preparing document list...','Getting smarter AI matches...','Almost ready...'],
};

function LoadingScreen({ lang }) {
  const [msgIndex, setMsgIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setMsgIndex((p) => (p + 1) % MESSAGES[lang].length), 1500);
    return () => clearInterval(interval);
  }, [lang]);

  return (
    <div style={S.wrapper}>
      <div style={S.ringOuter}>
        <div style={S.ringInner}>
          <span style={S.icon}>🏛️</span>
        </div>
      </div>
      <p style={S.message} key={msgIndex}>{MESSAGES[lang][msgIndex]}</p>
      <div style={S.dotsRow}>
        <span style={S.dot} className="ld1" />
        <span style={S.dot} className="ld2" />
        <span style={S.dot} className="ld3" />
      </div>
      <style>{`
        @keyframes pulse { 0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.1);opacity:.7} }
        @keyframes spin  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes fadeMsg { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        @keyframes bounce { 0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-8px);opacity:1} }
        .ld1{animation:bounce 1.2s infinite 0.0s}
        .ld2{animation:bounce 1.2s infinite 0.2s}
        .ld3{animation:bounce 1.2s infinite 0.4s}
      `}</style>
    </div>
  );
}

const ACCENT = '#FF6B35';
const S = {
  wrapper:  { width:'100%',maxWidth:480,minHeight:'100vh',background:'#fff',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:28,padding:'40px 28px',boxSizing:'border-box' },
  ringOuter:{ width:110,height:110,borderRadius:'50%',border:`3px solid ${ACCENT}30`,display:'flex',alignItems:'center',justifyContent:'center',animation:'pulse 2s ease-in-out infinite' },
  ringInner:{ width:80,height:80,borderRadius:'50%',border:'3px solid transparent',borderTopColor:ACCENT,borderRightColor:ACCENT,display:'flex',alignItems:'center',justifyContent:'center',animation:'spin 1.4s linear infinite' },
  icon:     { fontSize:30,animation:'spin 1.4s linear infinite reverse' },
  message:  { fontSize:16,color:'#333',fontWeight:600,textAlign:'center',animation:'fadeMsg 0.4s ease',lineHeight:1.5,minHeight:48,display:'flex',alignItems:'center' },
  dotsRow:  { display:'flex',gap:8 },
  dot:      { display:'inline-block',width:10,height:10,borderRadius:'50%',background:ACCENT },
};

export default LoadingScreen;
