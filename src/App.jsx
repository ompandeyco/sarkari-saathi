import { useState, useEffect } from 'react';
import WelcomeScreen  from './components/WelcomeScreen';
import ChatScreen     from './components/ChatScreen';
import LoadingScreen  from './components/LoadingScreen';
import ResultsScreen  from './components/ResultsScreen';
import matchSchemes   from './utils/matchSchemes';

const SCREENS = { WELCOME: 'welcome', CHAT: 'chat', LOADING: 'loading', RESULTS: 'results' };

function App() {
  const [screen,  setScreen]  = useState(SCREENS.WELCOME);
  const [lang,    setLang]    = useState('hi');
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState([]);

  // ── Run matching with min 2s loading time ────────────────
  useEffect(() => {
    if (screen !== SCREENS.LOADING) return;

    let isMounted = true;
    let timer;

    const runMatching = async () => {
      const start = Date.now();
      const matched = await matchSchemes(answers);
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
    setScreen(SCREENS.LOADING);
  };

  const handleRestart = () => {
    setAnswers({});
    setResults([]);
    setScreen(SCREENS.WELCOME);
  };

  return (
    <div style={shell}>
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
      {screen === SCREENS.LOADING && (
        <LoadingScreen lang={lang} />
      )}
      {screen === SCREENS.RESULTS && (
        <ResultsScreen
          lang={lang}
          results={results}
          answers={answers}
          onRestart={handleRestart}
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

export default App;
