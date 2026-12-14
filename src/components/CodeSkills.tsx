'use client';
import { useState } from 'react';

// Les compétences présentées comme un fichier TypeScript ouvert dans un éditeur.
// Cliquer une compétence ouvre l'onglet projets.md avec les projets qui l'utilisent.
type Group = { key: string; items: string[] };

const P = ({ c }: { c: string }) => <span className="text-white/55">{c}</span>;

export default function CodeSkills({ groups, uses }: { groups: Group[]; uses: Record<string, string[]> }) {
  const [skill, setSkill] = useState<string | null>(null);
  const lines: React.ReactNode[] = [
    <span key="c" className="text-white/55">{'// Ce que j’utilise au quotidien, groupé par domaine'}</span>,
    <>
      <span className="text-sky">export const</span> <span className="text-white">mouhib</span> <P c="= {" />
    </>,
    ...groups.map((g) => (
      <span key={g.key} className="block pl-[2ch] -indent-[2ch] sm:pl-[4ch]">
        <span className="text-[#FFCB6B]">{g.key}</span>
        <P c=": [" />
        {g.items.map((it, i) => (
          <span key={it}>
            {uses[it] ? (
              <button
                type="button"
                onClick={() => setSkill(it)}
                className="rounded text-[#C3E88D] underline decoration-[#C3E88D]/30 underline-offset-4 transition-colors duration-150 hover:bg-[#C3E88D]/10 hover:decoration-[#C3E88D]"
              >
                &apos;{it}&apos;
              </button>
            ) : (
              <span className="text-[#C3E88D]">&apos;{it}&apos;</span>
            )}
            {i < g.items.length - 1 && <P c=", " />}
          </span>
        ))}
        <P c="]," />
      </span>
    )),
    <>
      <P c="}" /> <span className="text-sky">as const</span>
      <P c=";" />
    </>,
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B1424] shadow-showcase">
      <div className="flex items-center border-b border-white/10 bg-white/[0.03]">
        {(['competences.ts', 'projets.md'] as const).map((t) => {
          const on = (t === 'projets.md') === (skill !== null);
          return (
            <button
              key={t}
              type="button"
              onClick={() => setSkill(t === 'competences.ts' ? null : skill ?? Object.keys(uses)[0])}
              className={`border-r border-t-2 border-white/10 px-4 py-2.5 font-mono text-[13px] ${
                on ? 'border-t-sky bg-[#0B1424] text-white/85' : 'border-t-transparent text-white/55 hover:text-white/80'
              }`}
            >
              {t}
            </button>
          );
        })}
      </div>
      {skill !== null ? (
        <div className="swap-in px-6 py-5 font-mono text-[13px] leading-7 sm:text-sm" aria-live="polite">
          <p className="text-sky"># {skill}</p>
          <p className="text-white/55">Utilisé dans {uses[skill].length} projet{uses[skill].length > 1 ? 's' : ''} :</p>
          <ul className="mt-2">
            {uses[skill].map((p) => (
              <li key={p} className="text-white/85">
                <span className="text-[#FFCB6B]">- </span>
                {p}
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setSkill(null)} className="mt-4 text-white/60 hover:text-white">
            {'← retour à competences.ts'}
          </button>
        </div>
      ) : (
      <ol className="py-5 font-mono text-[13px] leading-7 sm:text-sm">
        {lines.map((l, i) => (
          <li key={i} data-n={i + 1} className="code-line grid grid-cols-[3rem_1fr] pr-5">
            <span className="min-w-0 whitespace-pre-wrap break-words">{l}</span>
          </li>
        ))}
      </ol>
      )}
    </div>
  );
}
