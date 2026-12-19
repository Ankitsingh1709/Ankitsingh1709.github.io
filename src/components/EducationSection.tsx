import { AGENT_COLORS, Built } from './AgentBuild';

const EDUCATION = [
  { title: 'MBA and Engineering', place: 'Hochschule Hof, Germany', date: '2024' },
  { title: 'B.E. Electrical Engineering', place: 'Rajiv Gandhi Technical University, India', date: '2018' },
];

type Item = { title: string; place: string; date: string; href?: string };

function List({ heading, items }: { heading: string; items: Item[] }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-medium uppercase tracking-widest opacity-60">{heading}</h3>
      {items.map((item, i) => (
        <Built key={item.title} agent="agent/verify" color={AGENT_COLORS[i % AGENT_COLORS.length]} delay={i * 0.15} className="w-full">
        <div className="flex items-baseline justify-between gap-4 border-t border-[#0C0C0C]/15 py-5">
          <div>
            {item.href ? (
              <a href={item.href} target="_blank" rel="noreferrer" className="font-medium underline-offset-4 hover:underline" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.5rem)' }}>
                {item.title} ↗
              </a>
            ) : (
              <p className="font-medium" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.5rem)' }}>
                {item.title}
              </p>
            )}
            <p className="font-light opacity-60">{item.place}</p>
          </div>
          <span className="shrink-0 font-light opacity-60">{item.date}</span>
        </div>
        </Built>
      ))}
    </div>
  );
}

export default function EducationSection() {
  return (
    <section id="education" className="relative z-20 -mt-10 rounded-t-[40px] bg-white px-5 py-20 text-[#0C0C0C] sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32">
      <Built agent="agent/verify" color={AGENT_COLORS[4]} className="mx-auto mb-16 w-fit sm:mb-20">
        <h2 className="text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2.5rem, 9vw, 130px)' }}>
          Education
        </h2>
      </Built>
      <div className="mx-auto max-w-3xl">
        <List heading="Degrees" items={EDUCATION} />
      </div>
    </section>
  );
}
