import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { playTrack } from '../audio';

const PageShell = ({ title, children, theme = {}, track, bgLayer }) => {
  const navigate = useNavigate();
  const [flash, setFlash] = useState(true);

  const {
    bg = '#0d0b12',
    accent = '#ffb7b2',
    titleColor = '#ffffff',
    barGradient = 'linear-gradient(to right, #ffb7b2, #f8e9a1, #a1c4fd)',
    cardBg = 'rgba(0,0,0,0.2)',
    cardBorder = 'rgba(255,255,255,0.1)',
    escColor = 'rgba(255,255,255,0.3)',
    overlay,
  } = theme;

  useEffect(() => {
    playTrack(track);
    document.body.style.overflow = 'auto';
    const t = setTimeout(() => setFlash(false), 50);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = 'hidden';
    };
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setFlash(true);
        setTimeout(() => navigate('/'), 400);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [navigate]);

  const goBack = () => {
    setFlash(true);
    setTimeout(() => navigate('/'), 400);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      style={{ background: bg, minHeight: '100vh' }}
    >
      {/* Optional atmospheric overlay */}
      {overlay && (
        <div className="fixed inset-0 pointer-events-none" style={overlay} />
      )}

      {/* Background layer — rendered outside the card so backdrop-filter doesn't trap fixed children */}
      {bgLayer}

      {/* White flash overlay */}
      <div
        className="fixed inset-0 z-[300] pointer-events-none"
        style={{ background: 'white', opacity: flash ? 1 : 0, transition: 'opacity 350ms ease' }}
      />

      <div
        className="relative w-full max-w-2xl flex flex-col overflow-hidden rounded-2xl z-10"
        style={{
          border: `1px solid ${accent}33`,
          background: cardBg,
          boxShadow: `0 0 50px ${accent}26`,
          backdropFilter: 'blur(8px)',
        }}
      >
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{ background: barGradient }}
        />

        <div
          className="flex items-center justify-between p-5 mt-2"
          style={{ borderBottom: `1px solid ${cardBorder}` }}
        >
          <h2
            className="text-2xl font-bold uppercase tracking-widest m-0"
            style={{ color: titleColor }}
          >
            {title}
          </h2>
          <button
            onClick={goBack}
            className="flex items-center justify-center w-8 h-8 rounded-full border-none cursor-pointer transition-colors"
            style={{ background: 'transparent', color: `${accent}99` }}
            onMouseEnter={e => e.currentTarget.style.color = accent}
            onMouseLeave={e => e.currentTarget.style.color = `${accent}99`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {children}
        </div>
      </div>

      <div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 text-sm z-10"
        style={{ fontFamily: "'Boogaloo', sans-serif", letterSpacing: '0.06em', color: escColor }}
      >
        Press ESC to return
      </div>
    </div>
  );
};

export default PageShell;
