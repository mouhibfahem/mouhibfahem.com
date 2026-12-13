// Petit terminal : les lignes apparaissent une à une, une seule fois au chargement.
const lines: { text: string; kind: 'cmd' | 'out' | 'ok' }[] = [
  { text: 'whoami', kind: 'cmd' },
  { text: 'mouhib-fahem, élève ingénieur logiciel', kind: 'out' },
  { text: 'curl -sI enigov.tn scoutini.com', kind: 'cmd' },
  { text: '200 OK   enigov.tn', kind: 'ok' },
  { text: '200 OK   scoutini.com', kind: 'ok' },
];

export default function HeroTerminal() {
  return (
    <div className="w-[21rem] overflow-hidden rounded-xl border border-white/10 bg-[#0B1424]/90 font-mono text-[13px] shadow-showcase backdrop-blur">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
        <span className="ml-2 text-xs text-white/40">mouhib@enicarthage: ~</span>
      </div>
      <div className="space-y-1.5 p-4">
        {lines.map((l, i) => (
          <p key={i} className="type-line whitespace-nowrap" style={{ animationDelay: `${700 + i * 450}ms` }}>
            {l.kind === 'cmd' && <span className="text-sky">~ $ </span>}
            {l.kind === 'ok' && <span className="text-emerald-400">● </span>}
            <span className={l.kind === 'cmd' ? 'text-white' : 'text-white/65'}>{l.text}</span>
          </p>
        ))}
        <p className="type-line" style={{ animationDelay: `${700 + lines.length * 450}ms` }}>
          <span className="text-sky">~ $ </span>
          <span className="caret inline-block h-4 w-2 translate-y-0.5 bg-white/80" />
        </p>
      </div>
    </div>
  );
}
