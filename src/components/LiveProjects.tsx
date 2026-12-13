'use client';

import { useState } from 'react';

export type LiveProject = {
  id: string;
  title: string;
  url: string;
  role: string;
  text: string;
  tags: string[];
};

export default function LiveProjects({ projects }: { projects: LiveProject[] }) {
  const [active, setActive] = useState(0);
  // Une iframe n'est créée qu'à la première ouverture de son onglet, puis gardée pour conserver le défilement.
  const [opened, setOpened] = useState<boolean[]>(projects.map((_, i) => i === 0));
  const current = projects[active];

  const open = (i: number) => {
    setActive(i);
    setOpened((o) => o.map((v, j) => v || j === i));
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start">
      <div className="overflow-hidden rounded-xl border border-line bg-white shadow-frame">
        <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-3 w-3 rounded-full bg-[#E5E7EB]" />
            <span className="h-3 w-3 rounded-full bg-[#E5E7EB]" />
            <span className="h-3 w-3 rounded-full bg-[#E5E7EB]" />
          </div>
          <div role="tablist" aria-label="Plateformes" className="flex gap-1">
            {projects.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={i === active}
                aria-controls={`frame-${p.id}`}
                onClick={() => open(i)}
                className={`press rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  i === active ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>
          <a
            href={current.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto hidden min-w-0 truncate rounded-md bg-white px-3 py-1.5 text-sm text-muted ring-1 ring-line hover:text-ink sm:block"
          >
            {current.url.replace('https://', '')}
          </a>
        </div>
        <div className="relative h-[34rem] sm:h-[40rem]">
          {projects.map(
            (p, i) =>
              opened[i] && (
                <iframe
                  key={p.id}
                  id={`frame-${p.id}`}
                  role="tabpanel"
                  title={`Site en direct de ${p.title}`}
                  src={p.url}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  className={`absolute inset-0 h-full w-full transition-opacity duration-200 ${
                    i === active ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                />
              ),
          )}
        </div>
      </div>

      <div key={current.id} className="swap-in">
        <p className="inline-flex items-center gap-2 rounded-full bg-teal/10 px-3 py-1 text-sm font-medium text-teal">
          <span className="h-2 w-2 rounded-full bg-teal" aria-hidden />
          En ligne
        </p>
        <h3 className="mt-4 text-3xl font-semibold tracking-tight text-ink">{current.title}</h3>
        <p className="mt-1 text-muted">{current.role}</p>
        <p className="mt-5 leading-relaxed text-ink">{current.text}</p>
        <p className="mt-5 text-sm leading-relaxed text-muted">{current.tags.join(', ')}</p>
        <a href={current.url} target="_blank" rel="noopener noreferrer" className="link mt-6 inline-block font-medium">
          Ouvrir {current.url.replace('https://www.', '').replace('https://', '')}
        </a>
      </div>
    </div>
  );
}
