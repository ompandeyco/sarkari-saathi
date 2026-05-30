import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';

const LS_KEY = 'sarkari_applied_schemes';

export function getApplied() {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(window.localStorage.getItem(LS_KEY) || '[]'); }
  catch { return []; }
}

export function saveApplied(ids) {
  if (typeof window !== 'undefined') {
    try { window.localStorage.setItem(LS_KEY, JSON.stringify(ids)); }
    catch (e) { console.error('Failed to save to localStorage:', e); }
  }
}

export function trackApplying(id) {
  if (!id) return;
  const current = getApplied();
  if (!current.includes(id)) {
    current.push(id);
    saveApplied(current);
  }
}

export function fireConfetti() {
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.6 },
    colors: ['#FF6B35', '#FF8C42', '#22C55E', '#3B82F6', '#FBBF24'],
  });
}

// ── Toast ──────────────────────────────────────────
let _setToast = null;
export function registerToastSetter(fn) { _setToast = fn; }
export function showToast(msg) { _setToast && _setToast(msg); }

export function Toast() {
  const [msg, setMsg] = useToastState();
  useEffect(() => { registerToastSetter(setMsg); }, [setMsg]);
  if (!msg) return null;
  return (
    <div style={{
      position: 'fixed', bottom: 90, left: '50%', transform: 'translateX(-50%)',
      background: '#22C55E', color: '#fff', padding: '12px 24px',
      borderRadius: 50, fontSize: 15, fontWeight: 700,
      boxShadow: '0 4px 20px rgba(0,0,0,0.2)', zIndex: 9999,
      whiteSpace: 'nowrap', animation: 'toastIn 0.3s ease',
    }}>
      {msg}
    </div>
  );
}

// simple local hook for toast
function useToastState() {
  const [msg, setMsg] = useToastSingleton();
  return [msg, setMsg];
}

// We need a singleton – store outside component
let _globalMsg = '';
let _globalSub = null;
function useToastSingleton() {
  const [v, set] = useRef([_globalMsg, (m) => {
    _globalMsg = m;
    _globalSub && _globalSub(m);
  }]).current;
  const [val, setVal] = [v, set];
  // re-render on change
  const [, forceRender] = useForceRender();
  useEffect(() => {
    _globalSub = (m) => { forceRender(); };
    return () => { _globalSub = null; };
  }, [forceRender]);
  return [_globalMsg, (m) => {
    _globalMsg = m;
    _globalSub && _globalSub(m);
    if (m) setTimeout(() => { _globalMsg = ''; _globalSub && _globalSub(''); }, 2000);
  }];
}

function useForceRender() {
  const [n, setN] = useState(0);
  return [n, () => setN(x => x + 1)];
}
