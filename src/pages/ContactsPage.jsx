import PageShell from '../components/PageShell';
import { CONTACTS } from '../data';

const THEME = {
  bg: '#0d0d14',
  accent: '#94a3b8',
  titleColor: '#cbd5e1',
  barGradient: 'linear-gradient(to right, #334155, #94a3b8, #1e293b)',
  cardBg: 'rgba(15, 15, 25, 0.7)',
  cardBorder: 'rgba(148,163,184,0.15)',
  escColor: 'rgba(148,163,184,0.35)',
  overlay: {
    background: `
      radial-gradient(ellipse at 50% 0%, rgba(148,163,184,0.06) 0%, transparent 60%),
      radial-gradient(ellipse at 80% 40%, rgba(100,116,139,0.08) 0%, transparent 50%)
    `,
  },
};

const ContactsPage = () => (
  <PageShell title="Contacts" theme={THEME} track="contacts">
    <div className="flex flex-col gap-4 text-sm text-gray-100">
      <div className="text-xl font-bold text-white mb-2">COMMUNICATION CHANNELS</div>
      <div className="flex flex-col gap-4">
        {CONTACTS.map(c => (
          <a
            key={c.id}
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-4 rounded-lg bg-black/20 border border-white/10 hover:border-[#a6c1ee]/50 transition-all no-underline text-inherit"
          >
            <span className="text-[#a6c1ee]/50 font-mono text-xl">{c.id}</span>
            <div className="flex-1">
              <div className="text-[#a6c1ee] font-bold text-lg">{c.label}</div>
              <div className="text-xs text-gray-400 break-all">{c.url}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  </PageShell>
);

export default ContactsPage;
