import { useEffect, useState } from 'react';
import logoImg from '../assets/logo.jpeg';

// Replaces the sliding scroll: a curtain covers the screen, the page jumps, the curtain opens.
export const goTo = (hash) => window.dispatchEvent(new CustomEvent('go', { detail: hash }));

export default function PageTransition() {
  const [phase, setPhase] = useState('');
  useEffect(() => {
    let timers = [];
    const jump = (hash) => {
      window.location.hash = hash;
      requestAnimationFrame(() => {
        if (hash === '#home' || hash === '#/pricing') window.scrollTo(0, 0);
        else document.getElementById(hash.slice(1))?.scrollIntoView();
      });
    };
    const go = (hash) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return jump(hash);
      timers.forEach(clearTimeout);
      setPhase('cover');
      timers = [
        setTimeout(() => { jump(hash); setPhase('reveal'); }, 550),
        setTimeout(() => setPhase(''), 1200),
      ];
    };
    const click = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      go(a.getAttribute('href'));
    };
    const custom = (e) => go(e.detail);
    document.addEventListener('click', click, true);
    window.addEventListener('go', custom);
    return () => { document.removeEventListener('click', click, true); window.removeEventListener('go', custom); timers.forEach(clearTimeout); };
  }, []);

  if (!phase) return null;
  return (
    <div className={`curtain ${phase} fixed inset-0 z-[70] bg-navy flex flex-col items-center justify-center`} aria-hidden="true">
      <img src={logoImg} alt="" className="pop w-24 h-24 rounded-full" />
      <svg viewBox="0 0 100 20" className="w-32 mt-3 text-leaf"><path className="quick" pathLength="1" d="M3 3Q50 28 97 3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
    </div>
  );
}
