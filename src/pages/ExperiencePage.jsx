import PageShell from '../components/PageShell';
import CloudsBgLayer from '../components/CloudsBgLayer';
import Card from '../components/Card';
import { EXPERIENCE } from '../data';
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
  <PageShell title="Experience" theme={THEME} track="experience" bgLayer={seaBgLayer}>
    <Card
      className="p-4 text-sm text-gray-900 overflow-auto flex flex-col gap-4"
      style={{ gridColumn: '11 / span 5', gridRow: '10 / span 5' }}
    >
      {[['Research', 'ACADEMIC RESEARCH'], ['Internships', 'INTERNSHIP']].map(([header, type]) => (
        <div key={type}>
          <h4 className="font-bold pb-1 mb-2">{header}</h4>
          <ul className="flex flex-col gap-1">
            {EXPERIENCE.filter(item => item.type === type).map(item => (
              <li key={item.id}>{item.role}; {item.organization}; {item.focus};</li>
            ))}
          </ul>
        </div>
      ))}
    </Card>
  </PageShell>
);

export default ExperiencePage;
