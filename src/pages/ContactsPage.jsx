import PageShell from '../components/PageShell';
import Card from '../components/Card';
import { CONTACTS } from '../data';

const THEME = {
  bg: '#0d0d14',
  titleColor: '#ffffff',
  escColor: 'rgba(255,255,255,0.6)',
  overlay: {
    background: `
      radial-gradient(ellipse at 50% 0%, rgba(148,163,184,0.06) 0%, transparent 60%),
      radial-gradient(ellipse at 80% 40%, rgba(100,116,139,0.08) 0%, transparent 50%)
    `,
  },
};

const ContactsPage = () => (
  <PageShell title="Contacts" theme={THEME} track="contacts">
    <Card
      className="p-4 text-sm text-gray-900 overflow-auto flex flex-col gap-3"
      style={{ gridColumn: '11 / span 5', gridRow: '10 / span 5' }}
    >
      {CONTACTS.map(c => (
        <a
          key={c.id}
          href={c.url}
          target="_blank"
          rel="noopener noreferrer"
          className="no-underline text-inherit"
        >
          <div className="font-bold">{c.label}</div>
          <div className="text-xs text-gray-500 break-all">{c.url}</div>
        </a>
      ))}
    </Card>
  </PageShell>
);

export default ContactsPage;
