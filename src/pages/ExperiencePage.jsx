import PageShell from '../components/PageShell';
import { EXPERIENCE } from '../data';

const THEME = {
  bg: '#021a3a',
  accent: '#38bdf8',
  titleColor: '#7dd3fc',
  barGradient: 'linear-gradient(to right, #0ea5e9, #38bdf8, #0369a1)',
  cardBg: 'rgba(0, 20, 60, 0.55)',
  cardBorder: 'rgba(56,189,248,0.2)',
  escColor: 'rgba(125,211,252,0.4)',
  overlay: {
    background: `
      radial-gradient(ellipse at 60% 80%, rgba(0,80,160,0.4) 0%, transparent 60%),
      radial-gradient(ellipse at 20% 50%, rgba(0,40,100,0.3) 0%, transparent 50%)
    `,
  },
};

const ExperiencePage = () => (
  <PageShell title="Experience" theme={THEME} track="experience">
    <div className="flex flex-col gap-4 text-sm text-gray-100">
      <div className="text-xl font-bold text-white mb-2">EXPERIENCE LOG</div>
      <div className="flex flex-col gap-4">
        {EXPERIENCE.map(item => (
          <div key={item.id} className="p-4 rounded-lg bg-black/20 border border-white/10">
            <div className="text-[#f8e9a1] font-bold mb-2">RECORD {item.id} — {item.role}</div>
            <div className="flex flex-col gap-2 pl-3 border-l-2 border-[#ffb7b2]/30 text-gray-300">
              <div><span className="text-white/50 text-xs uppercase">Organization</span><br />{item.organization}</div>
              <div><span className="text-white/50 text-xs uppercase">Focus</span><br />{item.focus}</div>
              <div className="text-[#ffc9c6] text-xs font-semibold">{item.type}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </PageShell>
);

export default ExperiencePage;
