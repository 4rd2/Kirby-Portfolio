import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { playTrack } from '../audio';

const DEFAULT_GRID_STYLE = {
  top: '80px',
  left: '32px',
  right: '32px',
  bottom: '48px',
};

const PageShell = ({ title, children, theme = {}, track, bgLayer, gridStyle }) => {
  const navigate = useNavigate();
  const [flash, setFlash] = useState(true);

  const {
    bg = '#0d0b12',
    titleColor = '#ffffff',
    escColor = 'rgba(255,255,255,0.3)',
    overlay,
  } = theme;

  useEffect(() => {
    playTrack(track);
    document.body.style.overflow = 'hidden';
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

  return (
    <div
      className="w-screen h-screen relative overflow-hidden"
      style={{ background: bg }}
    >
      {overlay && (
        <div className="fixed inset-0 pointer-events-none" style={overlay} />
      )}

      {bgLayer}

      {/* White flash overlay */}
      <div
        className="fixed inset-0 z-[300] pointer-events-none"
        style={{ background: 'white', opacity: flash ? 1 : 0, transition: 'opacity 350ms ease' }}
      />

      {/* Title */}
      <div className="absolute top-6 left-8 z-10">
        <h2
          className="text-2xl font-bold uppercase tracking-widest m-0"
          style={{ color: titleColor }}
        >
          {title}
        </h2>
      </div>

      {/* Grid content — position and size controlled per page via gridStyle */}
      <div
        className="absolute z-10 overflow-auto"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(20, 1fr)',
          gridTemplateRows: 'repeat(20, 1fr)',
          gap: '4px',
          ...DEFAULT_GRID_STYLE,
          ...gridStyle,
        }}
      >
        {children}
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
