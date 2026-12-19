import { AGENT_COLORS, Built } from './AgentBuild';
import { ContactButton, LINKEDIN } from './Buttons';

const TEXT = [
  "I'm Ankit, and I get excited when data shows something nobody expected. My path started in India and brought me to Germany, where I've worked with Daimler Truck, Bosch, Stellantis and now PMI. The problem I keep running into is numbers people don't trust. At PMI, vendor files from 70+ markets had been arriving late or wrong for three years, so I built the data-quality checks and alerts that cut late submissions by 70%.",
  "Before I write a single query, I sit down with the stakeholders and pin down three things: why this matters now, what a good result looks like, and what is off the table. The how comes after that. The part I enjoy most is the analysis itself: finding the pattern, and forecasting what comes next.",
  "Outside work you'll find me at the gym, playing guitar, drawing, or out on a long walk. I like learning something new and hard, whether it's a technology or a skill. I'm based in Frankfurt and have a valid work permit for Germany.",
];

// Verbatim from LinkedIn recommendations (Oct 2026). Do not paraphrase.
const QUOTES = [
  {
    text: "He doesn't look at technology in isolation. He seeks to understand the business need behind a problem.",
    name: 'Anum Baig',
    role: 'my manager at PMI',
  },
  {
    text: 'He has demonstrated great initiative by developing a data quality report and learning how to leverage Power Automate to speed up early detection and data quality flags.',
    name: 'James Forsyth',
    role: 'Head of Customer Service Performance Management, PMI',
  },
];

const STATS = [
  { value: '70%', label: 'fewer late data submissions' },
  { value: '60%', label: 'less reporting time' },
  { value: '70+', label: 'markets in my dashboards' },
  { value: '300+', label: 'weekly report users' },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative flex min-h-screen flex-col items-center justify-center px-5 py-20 sm:px-8 md:px-10">
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <Built agent="agent/writer" color={AGENT_COLORS[0]}>
            <h2 className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
              About me
            </h2>
          </Built>
          <div className="flex max-w-[680px] flex-col gap-6 text-center font-medium leading-relaxed text-[#D7E2EA]" style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}>
            {TEXT.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:gap-x-16 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Built key={s.label} agent="agent/analyst" color={AGENT_COLORS[(i + 1) % AGENT_COLORS.length]} delay={i * 0.25} className="mx-auto w-fit">
              <div className="flex flex-col items-center text-center">
                <span className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
                  {s.value}
                </span>
                <span className="mt-2 max-w-[140px] text-xs font-light uppercase tracking-wide text-[#D7E2EA] sm:text-sm">{s.label}</span>
              </div>
            </Built>
          ))}
        </div>
        <div className="flex w-full max-w-[1040px] flex-col items-center gap-10 sm:gap-12">
          <Built agent="agent/review" color={AGENT_COLORS[2]}>
            <h3 className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2rem, 6vw, 72px)' }}>
              What people say
            </h3>
          </Built>
          <div className="grid w-full gap-6 md:grid-cols-2 md:gap-8">
            {QUOTES.map((q, i) => (
              <Built key={q.name} agent="agent/review" color={AGENT_COLORS[2 + i]} delay={0.3 + i * 0.3} className="h-full w-full">
                <figure className="flex h-full flex-col rounded-3xl border border-[#D7E2EA]/20 bg-[#D7E2EA]/[0.04] p-7 text-left text-[#D7E2EA] sm:p-10">
                  <span aria-hidden="true" className="hero-heading font-black leading-none" style={{ fontSize: 'clamp(4rem, 8vw, 6rem)', height: '0.55em' }}>
                    &ldquo;
                  </span>
                  <blockquote className="mt-6 font-medium leading-snug" style={{ fontSize: 'clamp(1.2rem, 2.2vw, 1.6rem)' }}>
                    {q.text}
                  </blockquote>
                  <figcaption className="mt-auto pt-8">
                    <span className="block text-base font-semibold sm:text-lg">{q.name}</span>
                    <span className="block text-sm text-[#D7E2EA]/60 sm:text-base">{q.role}</span>
                  </figcaption>
                </figure>
              </Built>
            ))}
          </div>
          <a
            href={`${LINKEDIN}/details/recommendations/`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#D7E2EA]/40 px-6 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
          >
            Read full recommendations on LinkedIn ↗
          </a>
        </div>
        <ContactButton>Let&apos;s talk</ContactButton>
      </div>
    </section>
  );
}
