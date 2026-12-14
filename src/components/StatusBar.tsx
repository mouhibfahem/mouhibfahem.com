// Barre d'état façon éditeur de code, en bas de page.
export default function StatusBar() {
  return (
    <div className="border-t border-white/10 bg-[#07101E] font-mono text-[12px] text-white/55">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="flex items-center gap-1.5">
            <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current">
              <path d="M5 3.25a1.75 1.75 0 1 1-2.5 1.58v6.34a1.75 1.75 0 1 1 1.5 0V9.5A2.5 2.5 0 0 1 6.5 7h3A1 1 0 0 0 10.5 6V4.83a1.75 1.75 0 1 1 1.5 0V6a2.5 2.5 0 0 1-2.5 2.5h-3A1 1 0 0 0 5.5 9.5v1.67A1.75 1.75 0 1 1 4 11.17V4.83A1.75 1.75 0 0 1 5 3.25Z" />
            </svg>
            main
          </span>
          <span className="text-emerald-400/90">✓ build réussi</span>
          <span><span className="text-emerald-400">●</span> enigov.tn</span>
          <span><span className="text-emerald-400">●</span> scoutini.com</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {/* Scores Lighthouse mesurés le 13/12/2026 (ordinateur ; mobile : perf 93, accessibilité 96) */}
          <span title="Lighthouse, version ordinateur : performance, accessibilité, bonnes pratiques, SEO">
            Lighthouse <span className="text-emerald-400">100 · 97 · 100 · 100</span>
          </span>
          <span>Next.js · Tailwind</span>
          <span>UTF-8</span>
          <span>fr-TN</span>
        </div>
      </div>
    </div>
  );
}
