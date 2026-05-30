import { useState, useEffect } from 'react';
import WelcomeScreen  from './components/WelcomeScreen';
import ChatScreen     from './components/ChatScreen';
import LoadingScreen  from './components/LoadingScreen';
import ResultsScreen  from './components/ResultsScreen';
import matchEarning   from './utils/matchEarning';
import matchSchemes, { matchWithRAG } from './utils/matchSchemes';
import ChoiceScreen   from './components/ChoiceScreen';

const SCREENS = { SPLASH: 'splash', WELCOME: 'welcome', CHAT: 'chat', CHOICE: 'choice', LOADING: 'loading', RESULTS: 'results' };

function App() {
  const initScreen = typeof window !== 'undefined' && sessionStorage.getItem('sarkari_splash_seen') ? SCREENS.WELCOME : SCREENS.SPLASH;
  const [screen,  setScreen]  = useState(initScreen);
  const [lang,    setLang]    = useState('hi');
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [choiceType, setChoiceType] = useState(null);

  useEffect(() => {
    if (screen === SCREENS.SPLASH) {
      const t = setTimeout(() => {
        if (typeof window !== 'undefined') sessionStorage.setItem('sarkari_splash_seen', '1');
        setScreen(SCREENS.WELCOME);
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [screen]);

  // ── Run matching with min 2s loading time ────────────────
  useEffect(() => {
    if (screen !== SCREENS.LOADING) return;

    let isMounted = true;
    let timer;

    const runMatching = async () => {
      const start = Date.now();
      let matched;
      if (choiceType === 'schemes') {
        const ragResult = await matchWithRAG(answers, lang);
        if (ragResult && ragResult.schemes && ragResult.schemes.length > 0) {
          matched = { type: 'schemes', success: true, data: ragResult.schemes };
        } else {
          matched = await matchSchemes(answers, lang);
        }
      } else {
        matched = await matchEarning(answers);
      }
      
      const elapsed = Date.now() - start;
      const wait = Math.max(0, 2000 - elapsed);

      timer = setTimeout(() => {
        if (isMounted) {
          setResults(matched);
          setScreen(SCREENS.RESULTS);
        }
      }, wait);
    };

    runMatching();

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [screen, answers]);

  const handleChatComplete = (collectedAnswers) => {
      setAnswers(collectedAnswers);
      setScreen(SCREENS.CHOICE);
    };
  
    const handleChoice = (type) => {
      setChoiceType(type);
      setScreen(SCREENS.LOADING);
    };

  const handleRestart = () => {
    setAnswers({});
    setResults(null);
    setChoiceType(null);
    setScreen(SCREENS.WELCOME);
  };

  return (
    <div style={shell}>
      {screen === SCREENS.SPLASH && (
        <div style={splashStyle}>
          <div className="splash-fade-in">
            <div style={{ fontSize: 48, marginBottom: 16 }}>🇮🇳</div>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 8 }}>कमाई साथी</div>
            <div style={{ fontSize: 14, color: '#fff', opacity: 0.9 }}>लोड हो रहा है...</div>
          </div>
          <style>{`
            @keyframes splashFadeIn {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }
            .splash-fade-in {
              animation: splashFadeIn 0.5s ease-out forwards;
              display: flex;
              flex-direction: column;
              align-items: center;
            }
          `}</style>
        </div>
      )}
      {screen === SCREENS.WELCOME && (
        <WelcomeScreen
          lang={lang}
          setLang={setLang}
          onStart={() => setScreen(SCREENS.CHAT)}
        />
      )}
      {screen === SCREENS.CHAT && (
        <ChatScreen
          lang={lang}
          onComplete={handleChatComplete}
        />
      )}
      {screen === SCREENS.CHOICE && (
        <ChoiceScreen
          lang={lang}
          onChoose={handleChoice}
        />
      )}
      {screen === SCREENS.LOADING && (
        <LoadingScreen lang={lang} />
      )}
      {screen === SCREENS.RESULTS && (
        <ResultsScreen
          lang={lang}
          results={results}
          answers={answers}
          onRestart={handleRestart}
          onSwitchChoice={(newType) => {
            setChoiceType(newType);
            setScreen(SCREENS.LOADING);
          }}
        />
      )}
    </div>
  );
}

const shell = {
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  background: '#e8e8e8',
};

const splashStyle = {
  width: '100%',
  maxWidth: 480,
  minHeight: '100vh',
  background: '#FF6B35',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  animation: 'fadeOut 0.5s ease 1s forwards', // The timeout is 1.5s, so start fadeOut at 1s
};

export default App;
