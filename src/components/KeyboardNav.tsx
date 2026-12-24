'use client';
import { useEffect, useState } from 'react';

const ids = ['top', 'enigov', 'scoutini', 'delegue', 'var', 'projets', 'parcours', 'certifications', 'competences', 'contact'];

const keys = [
  ['j', 'section suivante'],
  ['k', 'section précédente'],
  ['g', 'retour en haut'],
  ['G', 'aller au contact'],
  ['Ctrl K', 'palette de commandes'],
  ['?', 'afficher cette aide'],
];

// Raccourcis clavier façon Vim pour parcourir le portfolio.
export default function KeyboardNav() {
  const [help, setHelp] = useState(false);

  useEffect(() => {
    const current = () => {
      const y = window.innerHeight * 0.35;
      let idx = 0;
      ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= y) idx = i;
      });
      return idx;
    };
    const go = (i: number) =>
      document.getElementById(ids[Math.max(0, Math.min(ids.length - 1, i))])?.scrollIntoView({ behavior: 'smooth' });

    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.ctrlKey || e.metaKey || e.altKey || t.closest('input, textarea, [contenteditable="true"], [role="dialog"]')) return;
      if (e.key === 'j') go(current() + 1);
      else if (e.key === 'k') go(current() - 1);
      else if (e.key === 'g') go(0);
      else if (e.key === 'G') go(ids.length - 1);
      else if (e.key === '?') setHelp((h) => !h);
      else if (e.key === 'Escape') setHelp(false);
    };
    const onOpen = () => setHelp(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-shortcuts', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-shortcuts', onOpen);
    };
  }, []);

  if (!help) return null;
  return (
    <div
      role="dialog"
      aria-label="Raccourcis clavier"
      className="palette-in fixed bottom-6 left-6 z-50 w-72 rounded-xl border border-white/10 bg-[#0B1424]/95 p-4 font-mono text-[13px] text-white shadow-showcase backdrop-blur"
    >
      <div className="mb-3 flex items-center justify-between">
        <p className="text-white/60">Raccourcis clavier</p>
        <button type="button" onClick={() => setHelp(false)} className="text-white/60 hover:text-white" aria-label="Fermer l'aide">
          Échap
        </button>
      </div>
      <dl className="space-y-2">
        {keys.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-3">
            <dt>
              <kbd className="rounded border border-white/20 px-1.5 py-0.5 text-sky">{k}</kbd>
            </dt>
            <dd className="text-white/70">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
