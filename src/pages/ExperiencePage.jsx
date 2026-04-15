import PageShell from '../components/PageShell';
import CloudsBgLayer from '../components/CloudsBgLayer';
import Card from '../components/Card';
// import { EXPERIENCE } from '../data';
import seaBg from '../assets/SeaBackground.webp';

const seaBgLayer = (
  <>
    {CloudsBgLayer}
    <div style={{
      position: 'fixed',
      inset: 0,
      background: `url(${seaBg}) center/cover`,
      zIndex: 6,
      pointerEvents: 'none',
    }} />
  </>
);

const THEME = {
  bg: '#87ceeb',
  titleColor: '#ffffff',
  escColor: 'rgba(255,255,255,0.75)',
};

const ExperiencePage = () => (
  <PageShell theme={THEME} track="experience" bgLayer={seaBgLayer}>
    <Card
      className="p-4 text-sm text-gray-900 overflow-auto"
      style={{ gridColumn: '11 / span 5', gridRow: '10 / span 5' }}
    >
      {/* content goes here */}
    </Card>
  </PageShell>
);

export default ExperiencePage;
