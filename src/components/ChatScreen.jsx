// ============================================================
// ChatScreen.jsx — WhatsApp-style conversational question flow
// with Voice Input (Web Speech API, Hindi support)
// Props: lang, onComplete(answers)
// ============================================================

import { useState, useEffect, useRef, useCallback } from 'react';
import questions from '../data/questions.js';

const GREETING = {
  hi: 'नमस्ते 🙏 कोई फॉर्म नहीं, कोई झंझट नहीं। बस कुछ सवाल — और मैं बताऊंगा कि सरकार आपको क्या दे सकती है।',
  en: "Hello 🙏 No forms, no confusion. Just a few questions — and I'll tell you exactly what the government owes you.",
};

const ENCOURAGEMENTS = {
  state: {
    hi: (a) => `${a} — ठीक है।`,
    en: (a) => `${a} — noted.`,
  },
  occupation: {
    hi: () => 'समझ गया।',
    en: () => 'Understood.',
  },
  income: {
    hi: () => 'ठीक है।',
    en: () => 'Got it.',
  },
};

// ── Hindi aliases for fuzzy matching voice → option ──────────
const HINDI_ALIASES = {
  // States
  'आंध्र प्रदेश': 'Andhra Pradesh', 'आंध्र': 'Andhra Pradesh',
  'असम': 'Assam', 'अस्सम': 'Assam',
  'बिहार': 'Bihar',
  'छत्तीसगढ़': 'Chhattisgarh',
  'गुजरात': 'Gujarat',
  'हरियाणा': 'Haryana',
  'हिमाचल प्रदेश': 'Himachal Pradesh', 'हिमाचल': 'Himachal Pradesh',
  'झारखंड': 'Jharkhand', 'झारखण्ड': 'Jharkhand',
  'कर्नाटक': 'Karnataka', 'कर्णाटक': 'Karnataka',
  'केरल': 'Kerala', 'केरला': 'Kerala',
  'मध्य प्रदेश': 'Madhya Pradesh', 'मध्यप्रदेश': 'Madhya Pradesh',
  'महाराष्ट्र': 'Maharashtra',
  'ओडिशा': 'Odisha', 'उड़ीसा': 'Odisha',
  'पंजाब': 'Punjab',
  'राजस्थान': 'Rajasthan',
  'तमिलनाडु': 'Tamil Nadu', 'तमिल नाडु': 'Tamil Nadu',
  'तेलंगाना': 'Telangana',
  'उत्तर प्रदेश': 'Uttar Pradesh', 'यूपी': 'Uttar Pradesh',
  'उत्तराखंड': 'Uttarakhand', 'उत्तराखण्ड': 'Uttarakhand',
  'पश्चिम बंगाल': 'West Bengal', 'बंगाल': 'West Bengal',
  'दिल्ली': 'Delhi',
  // Age
  '18 से कम': 'Under 18', 'अठारह से कम': 'Under 18',
  // Gender
  'पुरुष': 'Male', 'आदमी': 'Male', 'लड़का': 'Male',
  'महिला': 'Female', 'औरत': 'Female', 'लड़की': 'Female', 'स्त्री': 'Female',
  // Occupation
  'किसान': 'Farmer', 'खेती': 'Farmer',
  'मजदूर': 'Daily Wage Worker', 'दिहाड़ी मजदूर': 'Daily Wage Worker',
  'खेत मजदूर': 'Agricultural Labourer', 'खेतिहर मजदूर': 'Agricultural Labourer',
  'कारीगर': 'Artisan / Craftsperson', 'शिल्पकार': 'Artisan / Craftsperson',
  'रेहड़ी वाला': 'Street Vendor', 'पथ विक्रेता': 'Street Vendor', 'ठेला': 'Street Vendor',
  'छोटा व्यापार': 'Small Business Owner', 'दुकानदार': 'Small Business Owner',
  'छात्र': 'Student', 'विद्यार्थी': 'Student', 'स्टूडेंट': 'Student',
  'गृहिणी': 'Homemaker', 'घरेलू': 'Homemaker',
  'सरकारी नौकरी': 'Government Employee', 'सरकारी': 'Government Employee',
  'प्राइवेट नौकरी': 'Private Job', 'प्राइवेट जॉब': 'Private Job', 'प्राइवेट': 'Private Job',
  'बेरोजगार': 'Unemployed',
  // Income
  'एक लाख से कम': 'Below ₹1 lakh',
  // Disability
  'नहीं': 'No disability', 'कोई नहीं': 'No disability',
  // Yes/No
  'हां': 'Yes', 'हाँ': 'Yes', 'जी हां': 'Yes', 'जी हाँ': 'Yes',
  'ना': 'No', 'जी नहीं': 'No',
};

// ── Voice matching: find best option from spoken text ────────
function matchVoiceToOption(transcript, options) {
  const t = transcript.trim().toLowerCase();

  // 1. Exact match (English)
  const exactEn = options.find(o => o.toLowerCase() === t);
  if (exactEn) return exactEn;

  // 2. Hindi alias lookup
  for (const [alias, mapped] of Object.entries(HINDI_ALIASES)) {
    if (t.includes(alias.toLowerCase()) && options.includes(mapped)) {
      return mapped;
    }
  }

  // 3. Fuzzy: check if transcript contains any option name (English)
  const containsMatch = options.find(o => t.includes(o.toLowerCase()));
  if (containsMatch) return containsMatch;

  // 4. Check if any option contains the transcript
  const reverseMatch = options.find(o => o.toLowerCase().includes(t));
  if (reverseMatch) return reverseMatch;

  return null;
}

// ── SpeechRecognition singleton ─────────────────────────────
const SpeechRecognition = typeof window !== 'undefined'
  ? (window.SpeechRecognition || window.webkitSpeechRecognition)
  : null;

let _msgId = 0;
const mkMsg = (type, text) => ({ id: ++_msgId, type, text });

function ChatScreen({ lang, onComplete }) {
  const [messages, setMessages]   = useState([]);
  const [currentQ, setCurrentQ]   = useState(0);
  const [answers, setAnswers]     = useState({});
  const [isTyping, setIsTyping]   = useState(true);
  
  // Voice feature states
  const [micState, setMicState]   = useState('idle'); // idle, recording, processing, success
  const [voiceError, setVoiceError] = useState('');
  const [voiceSupported] = useState(!!SpeechRecognition);
  
  const bottomRef = useRef(null);
  const recognitionRef = useRef(null);
  const micStateRef = useRef(micState);

  // Sync ref with state to access in event handlers safely
  useEffect(() => {
    micStateRef.current = micState;
  }, [micState]);

  useEffect(() => {
    setMessages([mkMsg('bot', GREETING[lang])]);
    const t = setTimeout(() => {
      setMessages(prev => [...prev, mkMsg('bot', questions[0][`text_${lang}`])]);
      setIsTyping(false);
    }, 900);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // ── Cleanup recognition on unmount ───────────────────────
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const handleAnswer = useCallback((option) => {
    const q = questions[currentQ];
    const next = currentQ + 1;
    const newAnswers = { ...answers, [q.id]: option };

    setMessages(prev => [...prev, mkMsg('user', option)]);
    setAnswers(newAnswers);
    setIsTyping(true);
    setVoiceError('');

    const enc = ENCOURAGEMENTS[q.id];

    if (next < questions.length) {
      if (enc) {
        setTimeout(() => {
          setMessages(prev => [...prev, mkMsg('bot', enc[lang](option))]);
          setTimeout(() => {
            setMessages(prev => [...prev, mkMsg('bot', questions[next][`text_${lang}`])]);
            setCurrentQ(next);
            setIsTyping(false);
          }, 600);
        }, 600);
      } else {
        setTimeout(() => {
          setMessages(prev => [...prev, mkMsg('bot', questions[next][`text_${lang}`])]);
          setCurrentQ(next);
          setIsTyping(false);
        }, 750);
      }
    } else {
      if (enc) {
        setTimeout(() => {
          setMessages(prev => [...prev, mkMsg('bot', enc[lang](option))]);
          setTimeout(() => onComplete(newAnswers), 500);
        }, 600);
      } else {
        setTimeout(() => onComplete(newAnswers), 600);
      }
    }
  }, [currentQ, answers, lang, onComplete]);

  // ── Show toast helper ────────────────────────────────────
  const showToast = (msg) => {
    setVoiceError(msg);
    setTimeout(() => {
      setVoiceError('');
    }, 3500);
  };

  // ── Voice Input ──────────────────────────────────────────
  const startListening = useCallback(() => {
    if (!SpeechRecognition || isTyping || currentQ >= questions.length) return;

    setVoiceError('');
    setMicState('recording');

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;

    recognition.onresult = (event) => {
      setMicState('processing');
      const options = questions[currentQ].options;

      let matched = null;
      // Try all alternatives
      for (let i = 0; i < event.results[0].length; i++) {
        const transcript = event.results[0][i].transcript;
        matched = matchVoiceToOption(transcript, options);
        if (matched) break;
      }

      if (matched) {
        setMicState('success');
        setTimeout(() => {
          setMicState('idle');
          handleAnswer(matched);
        }, 800);
      } else {
        setMicState('idle');
        showToast(
          lang === 'hi'
            ? 'समझ नहीं आया, दोबारा बोलें'
            : "Couldn't understand, please try again"
        );
      }
    };

    recognition.onerror = (event) => {
      setMicState('idle');
      if (event.error === 'no-speech') {
        showToast(lang === 'hi' ? 'कुछ सुनाई नहीं दिया — फिर से बोलें' : "Didn't hear anything — try again");
      } else if (event.error === 'not-allowed') {
        showToast(lang === 'hi' ? 'माइक्रोफोन की अनुमति दें' : 'Please allow microphone access');
      } else {
        showToast(lang === 'hi' ? 'Voice input में समस्या — नीचे से चुनें' : 'Voice issue — please tap an option below');
      }
    };

    recognition.onend = () => {
      if (micStateRef.current === 'recording') {
        setMicState('idle');
      }
    };

    recognition.start();
  }, [lang, isTyping, currentQ, handleAnswer]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setMicState('idle');
  }, []);

  const handleBack = () => {
    if (currentQ === 0 || isTyping) return;
    const prevQ = questions[currentQ - 1];
    const removeCount = ENCOURAGEMENTS[prevQ.id] ? 3 : 2;
    setMessages((prev) => prev.slice(0, -removeCount));
    setAnswers((prev) => { const n = { ...prev }; delete n[prevQ.id]; return n; });
    setCurrentQ(currentQ - 1);
    setIsTyping(false);
    setVoiceError('');
  };

  const progress = Math.round((currentQ / questions.length) * 100);
  const progressLabel = lang === 'hi'
    ? `सवाल ${currentQ + 1} / ${questions.length}`
    : `Question ${currentQ + 1} of ${questions.length}`;

  const currentOptions = !isTyping && currentQ < questions.length
    ? questions[currentQ].options : [];

  const showVoice = voiceSupported && currentOptions.length > 0;

  return (
    <div style={S.wrapper}>
      <div style={S.progressBar}>
        <div style={S.progressTopRow}>
          {currentQ > 0 ? (
            <button style={{ ...S.backBtn, opacity: isTyping ? 0.4 : 1 }}
              onClick={handleBack} disabled={isTyping} aria-label="Go back">
              ← {lang === 'hi' ? 'वापस' : 'Back'}
            </button>
          ) : <span />}
          <span style={S.progressLabel}>{progressLabel}</span>
        </div>
        <div style={S.progressTrack}>
          <div style={{ ...S.progressFill, width: `${progress}%` }} />
        </div>
      </div>

      <div style={S.chatArea}>
        {messages.map((msg) =>
          msg.type === 'bot' ? (
            <div key={msg.id} style={S.botRow}>
              <div style={S.avatar}>🏛️</div>
              <div style={S.botBubble}>{msg.text}</div>
            </div>
          ) : (
            <div key={msg.id} style={S.userRow}>
              <div style={S.userBubble}>{msg.text}</div>
            </div>
          )
        )}
        {isTyping && (
          <div style={S.botRow}>
            <div style={S.avatar}>🏛️</div>
            <div style={{ ...S.botBubble, ...S.typingBubble }}>
              <span style={S.dot} className="dot1" />
              <span style={S.dot} className="dot2" />
              <span style={S.dot} className="dot3" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* ── Voice + Pills area ── */}
      <div style={S.bottomArea}>
        
        {/* Toast Error Popup */}
        {voiceError && (
          <div style={S.toastPopup}>
            {voiceError}
          </div>
        )}

        <div style={S.inputRow}>
          {/* Answer pills */}
          <div style={S.pillsArea}>
            {currentOptions.map((opt) => (
              <button key={opt} style={S.pill} onClick={() => handleAnswer(opt)}
                onMouseOver={e => { e.currentTarget.style.background = ACCENT; e.currentTarget.style.color = '#fff'; }}
                onMouseOut={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = ACCENT; }}>
                {opt}
              </button>
            ))}
          </div>

          {/* Voice Button Next to Pills */}
          {showVoice && (
            <div style={S.micContainer}>
              <button
                className={micState === 'recording' ? 'mic-recording' : ''}
                style={{
                  ...S.micCircularBtn,
                  ...(micState === 'recording' ? S.micRecordingState : {}),
                  ...(micState === 'processing' ? S.micProcessingState : {}),
                  ...(micState === 'success' ? S.micSuccessState : {}),
                }}
                onClick={micState === 'idle' ? startListening : stopListening}
                disabled={micState === 'processing' || micState === 'success'}
              >
                <span style={S.micIconInner}>
                  {micState === 'idle' ? '🎤' :
                   micState === 'recording' ? '🔴' :
                   micState === 'processing' ? '⏳' : '✅'}
                </span>
              </button>
              <div style={S.micLabelUnder}>
                {lang === 'hi' ? 'बोलकर जवाब दें' : 'Speak your answer'}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30%            { transform: translateY(-5px); opacity: 1; }
        }
        .dot1 { animation: typingBounce 1.2s infinite 0.0s; }
        .dot2 { animation: typingBounce 1.2s infinite 0.2s; }
        .dot3 { animation: typingBounce 1.2s infinite 0.4s; }
        
        @keyframes micPulseRed {
          0% { box-shadow: 0 0 0 0 rgba(255, 68, 68, 0.5); }
          70% { box-shadow: 0 0 0 12px rgba(255, 68, 68, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 68, 68, 0); }
        }
        .mic-recording {
          animation: micPulseRed 1.5s infinite;
        }

        @keyframes toastFade {
          from { opacity: 0; transform: translate(-50%, 10px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </div>
  );
}

const ACCENT = '#FF6B35';
const S = {
  wrapper: { position: 'relative', width: '100%', maxWidth: 480, minHeight: '100vh', background: '#fff', display: 'flex', flexDirection: 'column', boxSizing: 'border-box', overflow: 'hidden' },
  progressBar: { padding: '10px 16px 10px', borderBottom: '1px solid #f0f0f0', background: '#fff', flexShrink: 0 },
  progressTopRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  backBtn: { background: 'transparent', border: 'none', color: ACCENT, fontSize: 14, fontWeight: 700, cursor: 'pointer', padding: '2px 0', fontFamily: 'inherit', transition: 'opacity 0.15s' },
  progressTrack: { height: 5, background: '#f0f0f0', borderRadius: 99, overflow: 'hidden' },
  progressFill: { height: '100%', background: ACCENT, borderRadius: 99, transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)' },
  progressLabel: { fontSize: 14, color: '#555', fontWeight: 600 },
  chatArea: { flex: 1, overflowY: 'auto', padding: '16px 16px 8px', display: 'flex', flexDirection: 'column', gap: 10 },
  botRow: { display: 'flex', alignItems: 'flex-end', gap: 8, alignSelf: 'flex-start', maxWidth: '85%' },
  avatar: { width: 30, height: 30, borderRadius: '50%', background: '#fff3ee', border: `1.5px solid ${ACCENT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 },
  botBubble: { background: '#F1F1F1', color: '#1a1a1a', padding: '10px 14px', borderRadius: '18px 18px 18px 4px', fontSize: 14.5, lineHeight: 1.55, fontWeight: 400, whiteSpace: 'pre-line' },
  typingBubble: { display: 'flex', gap: 5, alignItems: 'center', padding: '13px 16px' },
  dot: { display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: '#aaa' },
  userRow: { display: 'flex', justifyContent: 'flex-end', alignSelf: 'flex-end', maxWidth: '80%' },
  userBubble: { background: ACCENT, color: '#fff', padding: '10px 14px', borderRadius: '18px 18px 4px 18px', fontSize: 14.5, lineHeight: 1.55, fontWeight: 500 },

  /* Bottom area */
  bottomArea: { position: 'relative', borderTop: '1px solid #f0f0f0', background: '#fff', flexShrink: 0 },

  toastPopup: {
    position: 'absolute',
    top: -50,
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#323232',
    color: '#fff',
    padding: '10px 16px',
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 500,
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    zIndex: 10,
    whiteSpace: 'nowrap',
    animation: 'toastFade 0.3s ease forwards',
  },

  inputRow: { display: 'flex', alignItems: 'flex-start', gap: 12, padding: '16px 16px 20px' },
  
  pillsArea: { flex: 1, display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'flex-start' },
  pill: { padding: '10px 16px', borderRadius: 99, border: `1.5px solid ${ACCENT}`, background: '#fff', color: ACCENT, fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'background 0.15s, color 0.15s', fontFamily: 'inherit', textAlign: 'left' },

  micContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flexShrink: 0, width: 76 },
  micCircularBtn: {
    width: 54, height: 54, borderRadius: '50%',
    background: '#fff9f6', border: `2px solid ${ACCENT}`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', transition: 'all 0.2s', padding: 0,
    outline: 'none',
  },
  micRecordingState: { borderColor: '#ff4444', background: '#fff0f0' },
  micProcessingState: { borderColor: '#ff9800', background: '#fff8e1' },
  micSuccessState: { borderColor: '#4caf50', background: '#e8f5e9' },
  micIconInner: { fontSize: 22, lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  micLabelUnder: { fontSize: 11, color: '#777', fontWeight: 600, textAlign: 'center', lineHeight: 1.2 },
};

export default ChatScreen;
