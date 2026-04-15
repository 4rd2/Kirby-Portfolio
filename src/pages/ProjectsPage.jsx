import PageShell from '../components/PageShell';
import Card from '../components/Card';
import { PROJECTS } from '../data';

const THEME = {
  bg: '#2a0505',
  titleColor: '#ffffff',
  escColor: 'rgba(255,255,255,0.6)',
  overlay: {
    background: `
      radial-gradient(ellipse at 50% 100%, rgba(180,30,0,0.5) 0%, transparent 60%),
      radial-gradient(ellipse at 80% 60%, rgba(120,20,0,0.3) 0%, transparent 50%),
      radial-gradient(ellipse at 20% 80%, rgba(200,60,0,0.25) 0%, transparent 40%)
    `,
  },
};

const ProjectsPage = () => (
  <PageShell title="Projects" theme={THEME} track="projects">
    <Card
      className="p-4 text-sm text-gray-900 overflow-auto flex flex-col gap-3"
      style={{ gridColumn: '11 / span 5', gridRow: '10 / span 5' }}
    >
      {PROJECTS.map(p => (
        <a
          key={p.url}
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="no-underline text-inherit flex items-center justify-between"
        >
          <span className="font-bold">{p.label}</span>
          <span className="text-xs text-gray-600 bg-gray-100 border border-black px-2 py-0.5">{p.type}</span>
        </a>
      ))}
    </Card>
  </PageShell>
);

export default ProjectsPage;
