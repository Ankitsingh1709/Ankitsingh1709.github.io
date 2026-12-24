import { AGENT_COLORS, Built } from './AgentBuild';

type Cert = {
  title: string;
  issuer: string;
  date: string;
  image?: string;
  verify?: string;
};

const MS = 'https://learn.microsoft.com/en-us/users/ankitsingh-4978/credentials/';

const CERTS: Cert[] = [
  {
    title: 'Microsoft Certified: Fabric Analytics Engineer Associate (DP-600)',
    issuer: 'Microsoft',
    date: 'Dec 2026',
    image: 'certs/dp-600.jpg',
    verify: 'https://learn.microsoft.com/api/credentials/share/en-us/Ankitsingh-4978/E09BC38738F090CF?sharingId=C4FE623D418D3061',
  },
  {
    title: 'Microsoft Certified: Power BI Data Analyst Associate (PL-300)',
    issuer: 'Microsoft · renewed 2026',
    date: 'Nov 2023',
    image: 'certs/pl-300.jpg',
    verify: `${MS}f0d9e4c1f763cd6b`,
  },
  {
    title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
    issuer: 'Microsoft',
    date: 'Oct 2025',
    image: 'certs/ai-900.jpg',
    verify: `${MS}99b649b902cffef5`,
  },
  {
    title: 'Generative AI & Agentic AI for Developers',
    issuer: 'IIT Patna · 6-month programme',
    date: 'Oct 2026',
    image: 'certs/iit-patna.jpg',
    verify: 'https://verification.iitpatna.com/verify/IITP/GID/USDC/0112',
  },
  {
    title: 'Google Cloud Gen AI Academy APAC 2026',
    issuer: 'Google Cloud · Hack2skill · Cohort 3',
    date: 'Sep 2026',
    image: 'certs/gen-ai-academy.jpg',
    verify: 'https://certificate.hack2skill.com/claim/5181539e0a8c9420e2f7a0c26e8e822e6dfc18649de90d78703b7e0be8d7a542',
  },
  {
    title: 'Gen AI Academy Ideathon',
    issuer: 'Google Cloud · Hack2skill · participation',
    date: 'Nov 2026',
    image: 'certs/ideathon.jpg',
    verify: 'https://certificate.hack2skill.com/verify/2026H2S09GCGENAIAPACC3I-P00752',
  },
  {
    title: 'Technical Consulting Job Simulation',
    issuer: 'SAP on Forage',
    date: 'Aug 2023',
    image: 'certs/sap-forage.jpg',
  },
];

function Card({ cert }: { cert: Cert }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#0C0C0C]/15 bg-white">
      {cert.image ? (
        <a href={`/${cert.image}`} target="_blank" rel="noreferrer" className="block bg-[#F3F4F6]" aria-label={`Open the ${cert.title} certificate`}>
          <img
            src={`/${cert.image}`}
            alt={`${cert.title} certificate`}
            loading="lazy"
            className="aspect-[16/10] w-full object-contain p-3 transition-transform duration-300 hover:scale-[1.03]"
          />
        </a>
      ) : (
        <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 bg-[#0C0C0C] px-6 text-center text-[#D7E2EA]">
          <span className="text-xs uppercase tracking-widest opacity-60">{cert.issuer}</span>
          <span className="font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            {cert.title.match(/\(([^)]+)\)$/)?.[1] ?? 'Certified'}
          </span>
          <span className="text-sm opacity-60">{cert.date}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-1 p-5">
        <h3 className="font-medium leading-snug" style={{ fontSize: 'clamp(1rem, 1.4vw, 1.15rem)' }}>
          {cert.title}
        </h3>
        <p className="font-light opacity-60">
          {cert.issuer} · {cert.date}
        </p>
        <div className="mt-auto flex gap-5 pt-4 text-sm font-medium uppercase tracking-wider">
          {cert.image && (
            <a href={`/${cert.image}`} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
              View certificate ↗
            </a>
          )}
          {cert.verify && (
            <a href={cert.verify} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
              Verify ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative z-20 -mt-10 rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <Built agent="agent/verify" color={AGENT_COLORS[3]} className="mx-auto mb-16 w-fit sm:mb-20">
        <h2 className="text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2.5rem, 9vw, 130px)' }}>
          Certifications
        </h2>
      </Built>
      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((cert, i) => (
          <Built key={cert.title} agent="agent/verify" color={AGENT_COLORS[i % AGENT_COLORS.length]} delay={(i % 3) * 0.12} className="h-full w-full">
            <Card cert={cert} />
          </Built>
        ))}
      </div>
    </section>
  );
}
