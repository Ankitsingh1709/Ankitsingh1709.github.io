import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'about', label: 'About me' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

// Contents list on wide screens: shows where the reader is, like a document's side TOC.
export default function SideNav() {
  const [active, setActive] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.8);
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Contents"
      className={`fixed left-5 top-1/2 z-50 hidden -translate-y-1/2 rounded-2xl bg-[#1C1C1C]/85 px-4 py-4 backdrop-blur transition-opacity duration-300 min-[1440px]:block ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#D7E2EA]/60">Contents</p>
      <ul className="flex flex-col gap-1.5">
        {SECTIONS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className={`block rounded px-1.5 py-0.5 text-sm transition-colors ${
                active === id ? 'bg-[#E5E07A] font-medium text-[#0C0C0C]' : 'text-[#D7E2EA]/80 hover:text-[#D7E2EA]'
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
