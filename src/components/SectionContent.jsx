import { ABOUT_ME, EXPERIENCE, PROJECTS, CONTACTS } from '../data';

const AboutContent = () => (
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
);

const ExperienceContent = () => (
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
);

const ProjectsContent = () => (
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
);

const ContactsContent = () => (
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
);

const SectionContent = ({ activeSection }) => {
  switch (activeSection) {
    case 'about': return <AboutContent />;
    case 'experience': return <ExperienceContent />;
    case 'projects': return <ProjectsContent />;
    case 'contacts': return <ContactsContent />;
    default: return null;
  }
};

export default SectionContent;
