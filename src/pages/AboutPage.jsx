import PageShell from '../components/PageShell';
import CloudsBgLayer from '../components/CloudsBgLayer';
import Card from '../components/Card';
import { ABOUT_ME } from '../data';
import grassBg from '../assets/GrassBackground.webp';

const THEME = {
  bg: `#87ceeb url(${grassBg}) center/cover fixed`,
  titleColor: '#ffffff',
  escColor: 'rgba(255,255,255,0.75)',
  overlay: {
    background: 'radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.25) 0%, transparent 60%)',
  },
};

const AboutPage = () => (
  <PageShell title="About Me" theme={THEME} track="about" bgLayer={CloudsBgLayer}>
    <Card
      className="p-4 text-sm text-gray-900 overflow-auto flex flex-col gap-4"
      style={{ gridColumn: '11 / span 5', gridRow: '10 / span 5' }}
    >
      <div>
        <div className="font-bold text-base mb-2">{ABOUT_ME.name}</div>
        <div><span className="font-bold">Degree:</span> {ABOUT_ME.degree}</div>
        <div><span className="font-bold">Institution:</span> {ABOUT_ME.institution}</div>
        <div><span className="font-bold">Status:</span> {ABOUT_ME.status}</div>
        <div><span className="font-bold">Specialization:</span> {ABOUT_ME.specialization}</div>
      </div>
      <div>
        <h4 className="font-bold mb-1">Research Interests</h4>
        <ul className="list-disc pl-5 space-y-1">
          {ABOUT_ME.researchInterests.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-1">Activities</h4>
        <ul className="list-disc pl-5 space-y-1">
          {ABOUT_ME.activities.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-1">Personal</h4>
        <ul className="list-disc pl-5 space-y-1">
          {ABOUT_ME.personal.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </Card>
  </PageShell>
);

export default AboutPage;
