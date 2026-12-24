'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { personalData } from '@/data/portfolioData';

type Item = { label: string; hint: string; run: () => void };

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const open = (url: string) => window.open(url, '_blank', 'noopener');

// Palette de commandes (Ctrl+K / ⌘K), comme dans un éditeur de code.
export default function CommandPalette() {
  const [isOpen, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const items: Item[] = useMemo(
    () => [
      { label: 'EniGov', hint: 'Section', run: () => go('enigov') },
      { label: 'Scoutini', hint: 'Section', run: () => go('scoutini') },
      { label: 'Délégué général', hint: 'Section', run: () => go('delegue') },
      { label: 'VAR explicable', hint: 'Section', run: () => go('var') },
      { label: 'Projets', hint: 'Section', run: () => go('projets') },
      { label: 'Parcours', hint: 'Section', run: () => go('parcours') },
      { label: 'Certifications', hint: 'Section', run: () => go('certifications') },
      { label: 'Compétences', hint: 'Section', run: () => go('competences') },
      { label: 'Contact', hint: 'Section', run: () => go('contact') },
      { label: 'Télécharger mon CV', hint: 'PDF', run: () => open(personalData.cvPath) },
      {
        label: "Copier l'adresse email",
        hint: personalData.email,
        run: () => {
          navigator.clipboard?.writeText(personalData.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      { label: 'LinkedIn', hint: 'Lien externe', run: () => open(personalData.linkedin) },
      { label: 'GitHub', hint: 'Lien externe', run: () => open(personalData.github) },
      { label: 'Ouvrir enigov.tn', hint: 'Lien externe', run: () => open('https://enigov.tn') },
      { label: 'Ouvrir scoutini.com', hint: 'Lien externe', run: () => open('https://www.scoutini.com') },
      { label: 'Raccourcis clavier', hint: 'j  k  g  ?', run: () => window.dispatchEvent(new Event('open-shortcuts')) },
    ],
    [],
  );

  const results = items.filter((i) => (i.label + ' ' + i.hint).toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-palette', onOpen);
    // Message pour les curieux qui ouvrent la console.
    console.log(
      '%cVous lisez la console ?%c\nOn devrait parler : ' + personalData.email + '\nAstuce : Ctrl+K pour la palette, ? pour les raccourcis clavier.',
      'font: 600 16px system-ui; color: #7AA7FF',
      'font: 13px system-ui; color: inherit',
    );
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-palette', onOpen);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActive(0);
      setTimeout(() => input.current?.focus(), 0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const choose = (item?: Item) => {
    if (!item) return;
    item.run();
    if (!item.label.startsWith('Copier')) setOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-night/60 px-4 pt-[14vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Palette de commandes"
        className="palette-in w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-[#0B1424] text-white shadow-showcase"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4">
          <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 fill-white/40">
            <path d="M8.5 3a5.5 5.5 0 0 1 4.38 8.82l3.65 3.65-1.06 1.06-3.65-3.65A5.5 5.5 0 1 1 8.5 3Zm0 1.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
          </svg>
          <input
            ref={input}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') (e.preventDefault(), setActive((a) => Math.min(a + 1, results.length - 1)));
              if (e.key === 'ArrowUp') (e.preventDefault(), setActive((a) => Math.max(a - 1, 0)));
              if (e.key === 'Enter') choose(results[active]);
            }}
            placeholder="Aller à une section, ouvrir un lien…"
            aria-label="Rechercher une commande"
            className="h-14 flex-1 bg-transparent text-[15px] outline-none focus-visible:outline-none placeholder:text-white/35"
          />
          <kbd className="rounded border border-white/15 px-1.5 py-0.5 font-mono text-[11px] text-white/45">Échap</kbd>
        </div>
        <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-white/45">Aucun résultat pour « {query} »</li>}
          {results.map((r, i) => (
            <li key={r.label} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(r)}
                className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-[15px] transition-colors duration-100 ${
                  i === active ? 'bg-white/[0.08]' : ''
                }`}
              >
                <span>{r.label.startsWith('Copier') && copied ? 'Email copié' : r.label}</span>
                <span className="truncate font-mono text-xs text-white/40">{r.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Bouton de l'en-tête qui ouvre la palette (pour qui ne connaît pas le raccourci).
export function PaletteButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('open-palette'))}
      className="press inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full border border-white/15 text-sm text-white/70 hover:border-white/35 hover:text-white lg:h-auto lg:w-auto lg:px-3 lg:py-1.5"
      aria-label="Rechercher (Ctrl K)"
    >
      <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current">
        <path d="M8.5 3a5.5 5.5 0 0 1 4.38 8.82l3.65 3.65-1.06 1.06-3.65-3.65A5.5 5.5 0 1 1 8.5 3Zm0 1.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
      </svg>
      <kbd className="hidden font-mono text-xs lg:inline">Ctrl K</kbd>
    </button>
  );
}
