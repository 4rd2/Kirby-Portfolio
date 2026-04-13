import PageShell from '../components/PageShell';
import { ABOUT_ME } from '../data';
import grassBg from '../assets/GrassBackground.webp';

const THEME = {
  bg: `#87ceeb url(${grassBg}) center/cover fixed`,
  accent: '#ffffff',
  titleColor: '#ffffff',
  barGradient: 'linear-gradient(to right, #ffffff, #bde8ff, #87ceeb)',
  cardBg: 'rgba(255,255,255,0.18)',
  cardBorder: 'rgba(255,255,255,0.35)',
  escColor: 'rgba(255,255,255,0.55)',
  overlay: {
    background: 'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.25) 0%, transparent 60%)',
  },
};

const CLOUDS = [
  { top: '8%',  width: 180, height: 60,  duration: 28, delay: 0,    opacity: 0.92 },
  { top: '18%', width: 120, height: 42,  duration: 38, delay: -12,  opacity: 0.80 },
  { top: '30%', width: 220, height: 72,  duration: 22, delay: -6,   opacity: 0.95 },
  { top: '12%', width: 90,  height: 32,  duration: 45, delay: -20,  opacity: 0.70 },
  { top: '42%', width: 160, height: 52,  duration: 33, delay: -8,   opacity: 0.85 },
  { top: '55%', width: 100, height: 36,  duration: 50, delay: -30,  opacity: 0.65 },
];

function Cloud({ top, width, height, duration, delay, opacity }) {
  return (
    <div
      style={{
        position: 'fixed',
        top,
        left: 0,
        width,
        height,
        opacity,
        pointerEvents: 'none',
        zIndex: 5,
        animation: `cloudDrift ${duration}s ${delay}s linear infinite`,
      }}
    >
      {/* Main cloud body built from overlapping circles */}
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <div style={{
          position: 'absolute', bottom: 0, left: '10%',
          width: '80%', height: '55%',
          background: 'white', borderRadius: '40px',
        }} />
        <div style={{
          position: 'absolute', bottom: '38%', left: '15%',
          width: '45%', height: '65%',
          background: 'white', borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', bottom: '30%', left: '38%',
          width: '38%', height: '75%',
          background: 'white', borderRadius: '50%',
        }} />
        <div style={{
          position: 'absolute', bottom: '20%', left: '58%',
          width: '28%', height: '55%',
          background: 'white', borderRadius: '50%',
        }} />
      </div>
    </div>
  );
}

const cloudsBgLayer = (
  <>
    <style>{`
      @keyframes cloudDrift {
        from { transform: translateX(-110vw); }
        to   { transform: translateX(110vw); }
      }
    `}</style>
    {CLOUDS.map((c, i) => <Cloud key={i} {...c} />)}
  </>
);

const AboutPage = () => (
  <PageShell title="About Me" theme={THEME} track="about" bgLayer={cloudsBgLayer}>
    <div className="flex flex-col gap-4 text-sm text-gray-100">
      <div className="flex flex-col gap-1 mb-2">
        <div className="text-xl font-bold text-white mb-2">{ABOUT_ME.name}</div>
        <div><span className="text-[#ffb7b2] font-semibold">DEGREE:</span> {ABOUT_ME.degree}</div>
        <div><span className="text-[#ffb7b2] font-semibold">INSTITUTION:</span> {ABOUT_ME.institution}</div>
        <div><span className="text-[#ffb7b2] font-semibold">STATUS:</span> {ABOUT_ME.status}</div>
        <div><span className="text-[#ffb7b2] font-semibold">SPECIALIZATION:</span> {ABOUT_ME.specialization}</div>
      </div>
      <div>
        <h4 className="text-[#f8e9a1] font-semibold border-b border-[#f8e9a1]/30 pb-1 mb-2">RESEARCH INTERESTS</h4>
        <ul className="list-disc pl-5 space-y-1">
          {ABOUT_ME.researchInterests.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div>
        <h4 className="text-[#f8e9a1] font-semibold border-b border-[#f8e9a1]/30 pb-1 mb-2">ACTIVITIES</h4>
        <ul className="list-disc pl-5 space-y-1">
          {ABOUT_ME.activities.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div>
        <h4 className="text-[#f8e9a1] font-semibold border-b border-[#f8e9a1]/30 pb-1 mb-2">PERSONAL</h4>
        <ul className="list-disc pl-5 space-y-1">
          {ABOUT_ME.personal.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </div>
  </PageShell>
);

export default AboutPage;
