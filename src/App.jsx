import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { playTrack } from './audio';
import KirbyCenterpiece from './components/KirbyCenterpiece';
import Planet from './components/Planet';
import StartScreen from './components/StartScreen';
import starImg from './assets/star.webp';
import planet1Img from './assets/Planet1.webp';
import planet2Img from './assets/Planet2.webp';
import planet3Img from './assets/Planet3.webp';

const ACCEL = 0.05;

const MAX_SPEED = 4;
const FRICTION = 0.95;
const PARTICLE_COLORS = ['#f8e9a1'];
const PARTICLE_LIFETIME = 40;
const RADIUS = 240;
const PLANET_SIZE = 96;

let nextParticleId = 0;
let hasStarted = false;
let lastSection = null;

const PLANETS = [
  { section: 'about', angle: -90, img: starImg },
  { section: 'experience', angle: 0, img: planet1Img },
  { section: 'projects', angle: 180, img: planet2Img },
  { section: 'contacts', angle: 90, img: planet3Img },
];

function planetStyle(angle) {
  const rad = (angle * Math.PI) / 180;
  return {
    position: 'absolute',
    left: `calc(50% + ${Math.round(Math.cos(rad) * RADIUS)}px - ${PLANET_SIZE / 2}px)`,
    top: `calc(50% + ${Math.round(Math.sin(rad) * RADIUS)}px - ${PLANET_SIZE / 2}px)`,
  };
}

function App() {
  const navigate = useNavigate();
  const [started, setStarted] = useState(hasStarted);
  const [flash, setFlash] = useState(false);
  const [flyTarget, setFlyTarget] = useState(null); // { x, y } top-left of Kirby div at destination
  const flyingRef = useRef(false);
  const [activeSection, setActiveSection] = useState(null);
  const activeSectionRef = useRef(null);

  const handlePlanetNavigate = (section) => {
    if (flyingRef.current) return;
    flyingRef.current = true;

    const planet = PLANETS.find(p => p.section === section);
    const rad = (planet.angle * Math.PI) / 180;
    const centerX = window.innerWidth  / 2 + Math.round(Math.cos(rad) * RADIUS);
    const centerY = window.innerHeight / 2 + Math.round(Math.sin(rad) * RADIUS);
    setFlyTarget({ x: centerX - PLANET_SIZE / 2, y: centerY - PLANET_SIZE / 2 });

    setTimeout(() => {
      setFlash(true);
      setTimeout(() => {
        lastSection = section;
        navigate(`/${section}`);
        setFlash(false);
        setFlyTarget(null);
        flyingRef.current = false;
      }, 400);
    }, 650);
  };
  const startPos = (() => {
    if (lastSection) {
      const planet = PLANETS.find(p => p.section === lastSection);
      const rad = (planet.angle * Math.PI) / 180;
      return {
        x: window.innerWidth  / 2 + Math.round(Math.cos(rad) * RADIUS) - PLANET_SIZE / 2,
        y: window.innerHeight / 2 + Math.round(Math.sin(rad) * RADIUS) - PLANET_SIZE / 2,
      };
    }
    return { x: window.innerWidth / 2 - PLANET_SIZE / 2, y: window.innerHeight / 2 - PLANET_SIZE / 2 };
  })();
  const [pos, setPos] = useState(startPos);
  const [particles, setParticles] = useState([]);
  const keysRef = useRef(new Set());
  const rafRef = useRef(null);
  const posRef = useRef(startPos);
  const velRef = useRef({ vx: 0, vy: 0 });
  const particlesRef = useRef([]);

  useEffect(() => {
    if (hasStarted) playTrack('title');
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      keysRef.current.add(e.key.toLowerCase());
      if (e.key === 'Enter' && activeSectionRef.current) {
        handlePlanetNavigate(activeSectionRef.current);
      }
    };
    const onKeyUp = (e) => keysRef.current.delete(e.key.toLowerCase());

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const loop = () => {
      const keys = keysRef.current;
      let { vx, vy } = velRef.current;

      const movingX = keys.has('a') || keys.has('arrowleft') || keys.has('d') || keys.has('arrowright');
      const movingY = keys.has('w') || keys.has('arrowup') || keys.has('s') || keys.has('arrowdown');

      if (flyingRef.current) { rafRef.current = requestAnimationFrame(loop); return; }

      if (keys.has('w') || keys.has('arrowup')) vy -= ACCEL;
      if (keys.has('s') || keys.has('arrowdown')) vy += ACCEL;
      if (keys.has('a') || keys.has('arrowleft')) vx -= ACCEL;
      if (keys.has('d') || keys.has('arrowright')) vx += ACCEL;

      vx = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, vx));
      vy = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, vy));

      if (!movingX) vx *= FRICTION;
      if (!movingY) vy *= FRICTION;

      if (Math.abs(vx) < 0.01) vx = 0;
      if (Math.abs(vy) < 0.01) vy = 0;

      let { x, y } = posRef.current;
      x = Math.max(0, Math.min(window.innerWidth - 96, x + vx));
      y = Math.max(0, Math.min(window.innerHeight - 96, y + vy));

      velRef.current = { vx, vy };
      posRef.current = { x, y };

      // Detect which planet Kirby is overlapping
      const kirbyX = x + PLANET_SIZE / 2;
      const kirbyY = y + PLANET_SIZE / 2;
      let found = null;
      for (const planet of PLANETS) {
        const rad = (planet.angle * Math.PI) / 180;
        const px = window.innerWidth  / 2 + Math.round(Math.cos(rad) * RADIUS);
        const py = window.innerHeight / 2 + Math.round(Math.sin(rad) * RADIUS);
        const dist = Math.sqrt((kirbyX - px) ** 2 + (kirbyY - py) ** 2);
        if (dist < PLANET_SIZE * 0.75) { found = planet.section; break; }
      }
      if (found !== activeSectionRef.current) {
        activeSectionRef.current = found;
        setActiveSection(found);
      }

      const speed = Math.sqrt(vx * vx + vy * vy);
      let newParticles = particlesRef.current
        .map(p => ({ ...p, life: p.life - 1, x: p.x + p.vx, y: p.y + p.vy }))
        .filter(p => p.life > 0);

      if (speed > 0.5) {
        const count = speed > 2 ? 2 : 1;
        for (let i = 0; i < count; i++) {
          newParticles.push({
            id: nextParticleId++,
            x: x + 40 + (Math.random() - 0.5) * 20,
            y: y + 40 + (Math.random() - 0.5) * 20,
            vx: -vx * 0.3 + (Math.random() - 0.5) * 1.2,
            vy: -vy * 0.3 + (Math.random() - 0.5) * 1.2,
            life: PARTICLE_LIFETIME,
            maxLife: PARTICLE_LIFETIME,
            color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
            size: 1 + Math.random() * 1.5,
          });
        }
      }

      particlesRef.current = newParticles;
      setPos({ x, y });
      setParticles([...newParticles]);

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {!started && (
        <StartScreen onStart={() => {
          setFlash(true);
          setTimeout(() => { hasStarted = true; setStarted(true); }, 400);
          setTimeout(() => { setFlash(false); }, 400);
        }} />
      )}

      {/* White flash overlay */}
      <div
        className="fixed inset-0 z-[300] pointer-events-none transition-opacity duration-400"
        style={{ background: 'white', opacity: flash ? 1 : 0 }}
      />
      <div className="space-bg" />

      {/* Planets in a circle around the center */}
      {PLANETS.map(({ section, angle, img }) => (
        <div key={section} style={planetStyle(angle)}>
          <Planet section={section} img={img} onNavigate={handlePlanetNavigate} kirbyActive={activeSection === section} />
        </div>
      ))}

      {/* Particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: p.life / p.maxLife,
            zIndex: 40,
            transform: 'translate(-50%, -50%)',
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
        />
      ))}

      {/* Kirby — freely movable with WASD */}
      <div
        className="absolute z-50"
        style={{
          left: flyTarget ? flyTarget.x : pos.x,
          top:  flyTarget ? flyTarget.y : pos.y,
          transform: flyTarget ? 'scale(0)' : 'scale(1)',
          transformOrigin: 'center',
          transition: flyTarget
            ? 'left 650ms ease-in, top 650ms ease-in, transform 650ms ease-in'
            : 'none',
        }}
      >
        <KirbyCenterpiece />
      </div>
    </div>
  );
}

export default App;
