const CLOUDS = [
  { top: '8%',  width: 180, height: 60,  duration: 56,  delay: 0,    opacity: 0.92 },
  { top: '18%', width: 120, height: 42,  duration: 76,  delay: -24,  opacity: 0.80 },
  { top: '30%', width: 220, height: 72,  duration: 44,  delay: -12,  opacity: 0.95 },
  { top: '12%', width: 90,  height: 32,  duration: 90,  delay: -40,  opacity: 0.70 },
  { top: '42%', width: 160, height: 52,  duration: 66,  delay: -16,  opacity: 0.85 },
  { top: '55%', width: 100, height: 36,  duration: 100, delay: -60,  opacity: 0.65 },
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

const CloudsBgLayer = (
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

export default CloudsBgLayer;
