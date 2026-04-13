import { useEffect } from 'react';
import kirbyImg from '../assets/KirbyOnStar.webp';
import { playTrack } from '../audio';

const StartScreen = ({ onStart }) => {
  useEffect(() => {
    const handleKey = () => triggerStart();
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const triggerStart = () => {
    playTrack('title');
    onStart();
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-8 cursor-pointer transition-opacity duration-400"
      style={{ background: '#0d0b12' }}
      onClick={triggerStart}
    >
      <div className="space-bg" />

      {/* Title */}
      <div className="flex flex-col items-center gap-2 select-none">
        <h1
          style={{
            fontFamily: "'Boogaloo', sans-serif",
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            color: '#ffb7b2',
            textShadow: `
              3px 3px 0 #c0504a,
              0 0 30px rgba(255,183,178,0.6),
              0 0 60px rgba(255,183,178,0.3)
            `,
            letterSpacing: '0.03em',
            lineHeight: 1.1,
            textAlign: 'center',
          }}
        >
          Kirby's Return to
        </h1>
        <h1
          style={{
            fontFamily: "'Boogaloo', sans-serif",
            fontSize: 'clamp(3rem, 9vw, 7rem)',
            color: '#f8e9a1',
            textShadow: `
              3px 3px 0 #a89020,
              0 0 30px rgba(248,233,161,0.7),
              0 0 60px rgba(248,233,161,0.3)
            `,
            letterSpacing: '0.03em',
            lineHeight: 1.1,
            textAlign: 'center',
          }}
        >
          Portfolio Land
        </h1>
      </div>

      {/* Kirby image */}
      <img src={kirbyImg} alt="Kirby" className="w-32 h-32 object-contain" style={{ filter: 'drop-shadow(0 0 16px rgba(255,183,178,0.7))' }} />

      {/* Prompt */}
      <p
        className="animate-pulse"
        style={{
          fontFamily: "'Boogaloo', sans-serif",
          fontSize: '1.4rem',
          color: '#a1c4fd',
          textShadow: '0 0 12px rgba(161,196,253,0.6)',
          letterSpacing: '0.08em',
        }}
      >
        press any key or click to start
      </p>
    </div>
  );
};

export default StartScreen;
