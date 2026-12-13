'use client';
import { useEffect, useState } from 'react';

// Mesure en direct le temps de réponse du site (2e requête, une fois la connexion établie).
export default function PingBadge({ url }: { url: string }) {
  const [ms, setMs] = useState<number | null | 'down'>(null);

  useEffect(() => {
    let alive = true;
    const hit = () => fetch(url, { mode: 'no-cors', cache: 'no-store' });
    (async () => {
      try {
        await hit();
        const t = performance.now();
        await hit();
        if (alive) setMs(Math.round(performance.now() - t));
      } catch {
        if (alive) setMs('down');
      }
    })();
    return () => {
      alive = false;
    };
  }, [url]);

  const down = ms === 'down';
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${
        down ? 'bg-white/10 text-white/60' : 'bg-emerald-400/10 text-emerald-300'
      }`}
    >
      <span className="relative flex h-2 w-2" aria-hidden>
        {!down && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${down ? 'bg-white/40' : 'bg-emerald-400'}`} />
      </span>
      {down ? 'Statut indisponible' : 'En ligne'}
      {typeof ms === 'number' && <span className="font-mono text-xs text-emerald-300/70">{ms} ms</span>}
    </p>
  );
}
