import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SectionContent from './SectionContent';
import { playMusic } from '../audio';

const SectionPage = () => {
  const { section } = useParams();
  const navigate = useNavigate();
  const [flash, setFlash] = useState(true);

  // Fade in on arrival
  useEffect(() => {
    playMusic();
    document.body.style.overflow = 'auto';
    const t = setTimeout(() => setFlash(false), 50);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = 'hidden';
    };
  }, []);

  // ESC to go back with flash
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
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: '#0d0b12' }}>

      {/* White flash overlay */}
      <div
        className="fixed inset-0 z-[300] pointer-events-none"
        style={{
          background: 'white',
          opacity: flash ? 1 : 0,
          transition: 'opacity 350ms ease',
        }}
      />

      <div className="relative w-full max-w-2xl flex flex-col overflow-hidden rounded-2xl border border-[#ffb7b2]/20 bg-[#1e1e24]/80 shadow-[0_0_50px_rgba(255,183,178,0.15)]">
        {/* Decorative top bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ffb7b2] via-[#f8e9a1] to-[#a1c4fd]" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/5 p-5 mt-2">
          <h2 className="text-2xl font-bold uppercase tracking-widest text-white/90 m-0">
            {section}
          </h2>
          <button
            onClick={() => {
              setFlash(true);
              setTimeout(() => navigate('/'), 400);
            }}
            className="flex items-center justify-center w-8 h-8 rounded-full text-white/50 hover:text-[#ffb7b2] hover:bg-white/10 transition-colors bg-transparent border-none cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          <SectionContent activeSection={section} />
        </div>
      </div>

      {/* ESC hint */}
      <div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 text-white/30 text-sm"
        style={{ fontFamily: "'Boogaloo', sans-serif", letterSpacing: '0.06em' }}
      >
        Press ESC to return
      </div>
    </div>
  );
};

export default SectionPage;
