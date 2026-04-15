import { useState } from 'react';
import placeholderImg from '../assets/Placeholder.webp';

const LABELS = {
  about:      'About Me',
  experience: 'Experience',
  projects:   'Projects',
  contacts:   'Contacts',
};

const Planet = ({ section, img, onNavigate, kirbyActive = false }) => {
  const [hovered, setHovered] = useState(false);
  const active = hovered || kirbyActive;

  return (
    <div
      className="block w-24 h-24 relative cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onNavigate(section)}
    >
      <img
        src={img ?? placeholderImg}
        alt={section}
        className="w-full h-full object-contain transition-transform duration-200"
        style={{ transform: active ? 'scale(1.15)' : 'scale(1)' }}
      />
      {active && (
        <div
          className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-2 rounded-2xl pointer-events-none"
          style={{
            fontFamily: "'Boogaloo', sans-serif",
            fontSize: '1.1rem',
            color: '#fff',
            background: 'rgba(20, 10, 30, 0.85)',
            border: '2px solid #ffb7b2',
            textShadow: '1px 1px 0 #c0504a, 0 0 12px rgba(255,183,178,0.8)',
            boxShadow: '0 0 16px rgba(255,183,178,0.5), 0 4px 12px rgba(0,0,0,0.5)',
            letterSpacing: '0.04em',
          }}
        >
          Planet {LABELS[section]}
        </div>
      )}
    </div>
  );
};

export default Planet;
