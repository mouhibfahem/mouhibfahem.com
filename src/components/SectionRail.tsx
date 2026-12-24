'use client';
import { useEffect, useState } from 'react';

const sections = [
  ['top', 'Accueil'],
  ['enigov', 'EniGov'],
  ['scoutini', 'Scoutini'],
  ['delegue', 'Délégué'],
  ['var', 'VAR explicable'],
  ['projets', 'Projets'],
  ['parcours', 'Parcours'],
  ['certifications', 'Certifications'],
  ['competences', 'Compétences'],
  ['contact', 'Contact'],
] as const;

// Rail de navigation fixe : indique la section en cours de lecture.
export default function SectionRail() {
  const [active, setActive] = useState('top');
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <nav aria-label="Sections" className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <ul className="flex flex-col items-end gap-3">
        {sections.map(([id, label]) => {
          const on = active === id;
          return (
            <li key={id}>
              <a href={`#${id}`} aria-current={on ? 'true' : undefined} className="group flex items-center gap-3 py-0.5">
                <span
                  className={`rounded-full bg-night/90 px-2.5 py-1 text-xs text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100`}
                >
                  {label}
                </span>
                <span
                  className={`block h-[3px] rounded-full transition-all duration-300 ${
                    on ? 'w-8 bg-sky' : 'w-4 bg-slate-400/60 group-hover:bg-slate-400'
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
