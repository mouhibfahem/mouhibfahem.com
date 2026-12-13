// Schéma d'architecture : une requête traverse le client, l'API puis la base de données.
export default function StackFlow({ steps }: { steps: { layer: string; tech: string }[] }) {
  return (
    <ol className="flex items-stretch">
      {steps.map((s, i) => (
        <li key={s.layer} className="flex flex-1 items-center">
          <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5">
            <p className="font-mono text-[11px] text-white/45">{s.layer}</p>
            <p className="mt-0.5 text-sm font-medium text-white">{s.tech}</p>
          </div>
          {i < steps.length - 1 && (
            <span aria-hidden className="relative mx-1.5 h-px w-6 shrink-0 bg-white/20 sm:w-10">
              <span className="flow-dot absolute -top-[3px] left-0 h-[7px] w-[7px] rounded-full bg-sky" style={{ animationDelay: `${i * 0.6}s` }} />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
