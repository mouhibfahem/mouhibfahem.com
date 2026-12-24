'use client';
import { useEffect, useRef, useState } from 'react';
import { personalData } from '@/data/portfolioData';

type Line = { text: string; kind: 'cmd' | 'out' | 'ok' | 'err' };

// Lignes jouées une fois au chargement, avant que le visiteur prenne la main.
const intro: Line[] = [
  { text: 'whoami', kind: 'cmd' },
  { text: 'mouhib-fahem, ingénieur logiciel', kind: 'out' },
  { text: 'curl -sI enigov.tn scoutini.com', kind: 'cmd' },
  { text: '200 OK   enigov.tn', kind: 'ok' },
  { text: '200 OK   scoutini.com', kind: 'ok' },
  { text: "Tapez « help » pour explorer.", kind: 'out' },
];

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const open = (url: string) => window.open(url, '_blank', 'noopener');

// Chaque commande renvoie sa réponse et, au besoin, déclenche une action.
const commands: Record<string, () => string | null> = {
  help: () => 'whoami  projets  enigov  scoutini  var  parcours  certifs  cv  contact  github  linkedin  clear   (raccourcis : ?)',
  whoami: () => 'Mouhib Fahem, élève ingénieur en génie informatique à l’ENICarthage',
  projets: () => (go('projets'), '→ section Projets'),
  enigov: () => (go('enigov'), '→ EniGov, en direct'),
  scoutini: () => (go('scoutini'), '→ Scoutini, en direct'),
  var: () => (go('var'), '→ VAR explicable, vision par ordinateur'),
  parcours: () => (go('parcours'), '→ De Ben Guerdane à Tunis'),
  certifs: () => (go('certifications'), '→ 11 certifications vérifiables'),
  cv: () => (open(personalData.cvPath), 'Ouverture du CV…'),
  contact: () => (go('contact'), personalData.email),
  github: () => (open(personalData.github), 'Ouverture de GitHub…'),
  linkedin: () => (open(personalData.linkedin), 'Ouverture de LinkedIn…'),
  sudo: () => 'Permission refusée. Mais vous pouvez m’écrire : ' + personalData.email,
  clear: () => null,
};

export default function HeroTerminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);
  const [value, setValue] = useState('');
  const body = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // Lecture de l'intro ligne par ligne (instantanée si l'utilisateur réduit les animations).
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setLines(intro);
      setReady(true);
      return;
    }
    const timers = intro.map((l, i) => setTimeout(() => setLines((p) => [...p, l]), 700 + i * 420));
    timers.push(setTimeout(() => setReady(true), 700 + intro.length * 420));
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase().split(/\s+/)[0];
    if (!cmd) return;
    const fn = commands[cmd] as (() => string | null) | undefined;
    if (cmd === 'clear') return setLines([]);
    const out = fn ? fn() : `commande introuvable : ${cmd}. Tapez « help ».`;
    setLines((p) => [...p, { text: raw.trim(), kind: 'cmd' }, ...(out ? [{ text: out, kind: (fn ? 'out' : 'err') as Line['kind'] }] : [])]);
  };

  return (
    <div
      className="w-[min(19.5rem,calc(100vw-2.5rem))] overflow-hidden rounded-xl border border-white/10 bg-[#0B1424]/95 font-mono text-[13px] shadow-showcase backdrop-blur"
      onClick={() => input.current?.focus()}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
        <span className="ml-2 text-xs text-white/40">mouhib@enicarthage: ~</span>
      </div>
      <div ref={body} className="h-44 space-y-1.5 xl:h-[13.5rem] overflow-y-auto p-4" aria-live="polite">
        {lines.map((l, i) => (
          <p key={i} className="type-line break-words">
            {l.kind === 'cmd' && <span className="text-sky">~ $ </span>}
            {l.kind === 'ok' && <span className="text-emerald-400">● </span>}
            <span className={l.kind === 'cmd' ? 'text-white' : l.kind === 'err' ? 'text-[#FF8A80]' : 'text-white/65'}>{l.text}</span>
          </p>
        ))}
        {ready && (
          <form
            className="flex items-center"
            onSubmit={(e) => {
              e.preventDefault();
              run(value);
              setValue('');
            }}
          >
            <span className="text-sky">~ $&nbsp;</span>
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-label="Commande du terminal (tapez help)"
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-white caret-sky outline-none focus-visible:outline-none placeholder:text-white/25"
              placeholder="help"
            />
          </form>
        )}
      </div>
      {/* Sur écran tactile, des commandes à toucher plutôt qu'à taper */}
      <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2.5 xl:hidden">
        {['whoami', 'cv', 'enigov', 'scoutini', 'contact'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              run(c);
            }}
            className="press rounded-md border border-white/15 px-2.5 py-1.5 text-xs text-white/80 active:bg-white/10"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
