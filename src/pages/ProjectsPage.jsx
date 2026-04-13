import PageShell from '../components/PageShell';
import { PROJECTS } from '../data';

const THEME = {
  bg: '#2a0505',
  accent: '#f97316',
  titleColor: '#fca572',
  barGradient: 'linear-gradient(to right, #dc2626, #f97316, #7f1d1d)',
  cardBg: 'rgba(60, 10, 5, 0.55)',
  cardBorder: 'rgba(249,115,22,0.2)',
  escColor: 'rgba(252,165,114,0.4)',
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
    <div className="flex flex-col gap-4 text-sm text-gray-100">
      <div className="text-xl font-bold text-white mb-2">PROJECTS DATABASE</div>
      <div className="flex flex-col gap-3">
        {PROJECTS.map(p => (
          <a
            key={p.url}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-lg bg-black/20 border border-white/10 hover:border-[#96e6a1]/50 hover:bg-white/5 transition-all no-underline text-inherit"
          >
            <span className="text-lg font-semibold text-[#96e6a1]">{p.label}</span>
            <span className="text-xs bg-white/10 px-2 py-1 rounded-full">{p.type}</span>
          </a>
        ))}
      </div>
    </div>
  </PageShell>
);

export default ProjectsPage;
