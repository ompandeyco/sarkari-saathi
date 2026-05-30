import React, { useState, useRef, useEffect } from 'react';
import { T } from '../data/translations.js';
import QUESTIONS from '../data/questions.js';

function ChatScreen({ lang, onComplete }) {
  const [step, setStep] = useState(0);
  const [history, setHistory] = useState([
    { type: 'bot', qIndex: 0 }
  ]);
  const [answers, setAnswers] = useState({});
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [history, isTyping]);

  const handleOptionClick = (option) => {
    const currentQ = QUESTIONS[step];
    
    setHistory(prev => [
      ...prev,
      { type: 'user', text_hi: option.hi, text_en: option.en }
    ]);

    const newAnswers = { ...answers, [currentQ.id]: option.value };
    setAnswers(newAnswers);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const nextStep = step + 1;
      if (nextStep < QUESTIONS.length) {
        setStep(nextStep);
        setHistory(prev => [
          ...prev,
          { type: 'bot', qIndex: nextStep }
        ]);
      } else {
        onComplete(newAnswers);
      }
    }, 600);
  };

  const currentQ = QUESTIONS[step];

  return (
    <div style={styles.wrapper}>
      {/* ── HEADER ── */}
      <div style={styles.header}>
        <div style={styles.headerIcon}>🏛️</div>
        <div style={styles.headerInfo}>
          <h2 style={styles.botName}>{T.app_name[lang]}</h2>
          <span style={styles.onlineTag}>
            <span style={styles.dot} /> {lang === 'hi' ? 'आपका सरकारी मार्गदर्शक' : 'Your Government Guide'}
          </span>
        </div>
      </div>

      {/* ── CHAT AREA ── */}
      <div style={styles.chatArea} ref={scrollRef}>
        {history.map((msg, i) => {
          if (msg.type === 'bot') {
            const q = QUESTIONS[msg.qIndex];
            const botPrefix = lang === 'hi' ? q.bot_prefix_hi : q.bot_prefix_en;
            const botText = lang === 'hi' ? q.text_hi : q.text_en;

            return (
              <React.Fragment key={i}>
                {botPrefix && (
                  <div style={styles.botRow}>
                    <div style={styles.botAvatar}>🏛️</div>
                    <div className="msg-pop" style={styles.botBubble}>
                      {botPrefix}
                    </div>
                  </div>
                )}
                <div style={styles.botRow}>
                  <div style={{...styles.botAvatar, visibility: botPrefix ? 'hidden' : 'visible'}}>🏛️</div>
                  <div className="msg-pop" style={{...styles.botBubble, marginTop: botPrefix ? -8 : 0}}>
                    {botText}
                  </div>
                </div>
              </React.Fragment>
            );
          } else {
            return (
              <div key={i} style={styles.userRow}>
                <div className="msg-pop" style={styles.userBubble}>
                  {lang === 'hi' ? msg.text_hi : msg.text_en}
                </div>
              </div>
            );
          }
        })}

        {isTyping && (
          <div style={styles.botRow}>
            <div style={styles.botAvatar}>🏛️</div>
            <div className="msg-pop" style={styles.typingBubble}>
              <span className="dot-anim">.</span>
              <span className="dot-anim" style={{animationDelay: '0.2s'}}>.</span>
              <span className="dot-anim" style={{animationDelay: '0.4s'}}>.</span>
            </div>
          </div>
        )}
      </div>

      {/* ── OPTIONS AREA ── */}
      <div style={styles.optionsArea}>
        {!isTyping && step < QUESTIONS.length && (
          <div style={styles.optionsContainer}>
            {currentQ.options.map((opt, i) => (
              <button
                key={i}
                style={styles.optionPill}
                onClick={() => handleOptionClick(opt)}
              >
                {lang === 'hi' ? opt.hi : opt.en}
              </button>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .msg-pop {
          animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          transform-origin: bottom left;
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.8) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .dot-anim {
          animation: blink 1.4s infinite both;
          font-size: 24px;
          line-height: 10px;
        }
        @keyframes blink {
          0% { opacity: 0.2; }
          20% { opacity: 1; }
          100% { opacity: 0.2; }
        }
        /* Mobile overflow fix */
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

const ACCENT = '#FF6B35';
const BG_CHAT = '#F0F2F5';
const BOT_BG = '#FFFFFF';
const USER_BG = '#FFEDD5';
const TEXT_DARK = '#1A1A1A';

const styles = {
  wrapper: { width: '100%', maxWidth: 480, height: '100vh', display: 'flex', flexDirection: 'column', background: BG_CHAT, position: 'relative', margin: '0 auto' },
  header: { display: 'flex', alignItems: 'center', gap: 12, background: '#FFFFFF', padding: '16px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', zIndex: 10 },
  headerIcon: { width: 40, height: 40, background: '#FFF3EB', borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 },
  headerInfo: { display: 'flex', flexDirection: 'column' },
  botName: { margin: 0, fontSize: 16, fontWeight: 700, color: TEXT_DARK },
  onlineTag: { fontSize: 13, color: '#666666', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 },
  dot: { width: 6, height: 6, background: '#22C55E', borderRadius: '50%' },
  chatArea: { flex: 1, overflowY: 'auto', padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 16 },
  botRow: { display: 'flex', gap: 8, alignItems: 'flex-end', alignSelf: 'flex-start', maxWidth: '85%' },
  botAvatar: { width: 28, height: 28, background: '#FFF3EB', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 },
  botBubble: { background: BOT_BG, color: TEXT_DARK, padding: '12px 16px', borderRadius: '16px 16px 16px 4px', fontSize: 15, lineHeight: 1.4, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' },
  userRow: { alignSelf: 'flex-end', maxWidth: '85%' },
  userBubble: { background: USER_BG, color: '#9A3412', padding: '12px 16px', borderRadius: '16px 16px 4px 16px', fontSize: 15, fontWeight: 600, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' },
  typingBubble: { background: BOT_BG, padding: '8px 16px', borderRadius: '16px 16px 16px 4px', display: 'flex', gap: 2, alignItems: 'center', height: 36, boxSizing: 'border-box' },
  optionsArea: { background: '#FFFFFF', padding: '16px', borderTop: '1px solid #EEEEEE', minHeight: 120, display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  optionsContainer: { display: 'flex', flexWrap: 'wrap', gap: 10 },
  optionPill: { background: '#FFFFFF', border: `2px solid ${ACCENT}`, color: ACCENT, padding: '10px 16px', borderRadius: 20, fontSize: 14, fontWeight: 600, cursor: 'pointer', outline: 'none', transition: 'all 0.15s ease', WebkitTapHighlightColor: 'transparent', flex: '1 1 auto', textAlign: 'center' },
};

export default ChatScreen;
