'use client';
import { useEffect, useRef, useState } from 'react';
import { tunisiaPath } from '@/data/tunisia';

type Hop = { place: string; when: string; what: string; school: string };

// Positions des villes dans le viewBox (même projection que le contour).
const nodes = [
  { x: 325, y: 451 },
  { x: 275, y: 195 },
  { x: 239.6, y: 80 },
];
// Route lissée par des points de l'intérieur (Médenine, ouest de Gabès, Sfax, Enfidha) pour rester sur terre.
const routeD =
  'M325 451 C314.9 447.5, 282.1 443.5, 264.5 430 C246.9 416.5, 223.7 393.3, 219.7 370 C215.7 346.7, 231.2 319.2, 240.4 290 C249.6 260.8, 273.4 218.3, 275 195 C276.6 171.7, 255.9 169.2, 250 150 C244.1 130.8, 241.3 91.7, 239.6 80';

// Parcours dessiné comme un paquet réseau qui remonte la Tunisie, de Ben Guerdane à Tunis.
export default function TunisiaRoute({ hops }: { hops: Hop[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [active, setActive] = useState(hops.length - 1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] ${on ? 'tn-on' : ''}`}>
      <svg viewBox="0 0 400 750" className="mx-auto w-full max-w-[22rem]" role="img" aria-label="Carte de la Tunisie : parcours de Ben Guerdane à Monastir puis Tunis">
        <defs>
          <pattern id="tn-dots" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="1.2" cy="1.2" r="1.2" fill="rgba(122,167,255,0.22)" />
          </pattern>
          <clipPath id="tn-clip">
            <path d={tunisiaPath} />
          </clipPath>
          <radialGradient id="tn-glow">
            <stop offset="0" stopColor="#7AA7FF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#7AA7FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path d={tunisiaPath} fill="#0E1A2E" />
        <rect width="400" height="750" fill="url(#tn-dots)" clipPath="url(#tn-clip)" />
        <path d={tunisiaPath} fill="none" stroke="rgba(122,167,255,0.45)" strokeWidth="1.2" strokeLinejoin="round" />

        <path d={routeD} pathLength={1} className="tn-line tn-route" fill="none" stroke="#7AA7FF" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="1" />
        <circle r="5" fill="#fff" className="tn-packet" style={{ offsetPath: `path('${routeD}')` }} />

        {nodes.map((n, i) => {
          const h = hops[i];
          const isActive = i === active;
          return (
            <g
              key={h.place}
              role="button"
              tabIndex={0}
              aria-label={`${h.place}, ${h.when} : ${h.what}`}
              aria-pressed={isActive}
              onClick={() => setActive(i)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setActive(i))}
              className="tn-node cursor-pointer outline-none"
              style={{ transitionDelay: `${[0, 1.45, 2.2][i]}s` }}
            >
              <circle cx={n.x} cy={n.y} r="34" fill="url(#tn-glow)" opacity={isActive ? 1 : 0.45} />
              <circle cx={n.x} cy={n.y} r={isActive ? 8 : 6.5} fill={isActive ? '#7AA7FF' : '#0A1628'} stroke="#7AA7FF" strokeWidth="2.2" />
              <text x={n.x - 16} y={n.y + 5} textAnchor="end" fill="#fff" fontSize="17" fontWeight="600">
                {h.place}
              </text>
              <text x={n.x - 16} y={n.y + 24} textAnchor="end" fill="rgba(255,255,255,0.6)" fontSize="12" fontFamily="var(--font-mono)">
                saut {i + 1} · {h.when.replace(' à ', '-')}
              </text>
            </g>
          );
        })}
      </svg>

      <ol className="space-y-3">
        {hops.map((h, i) => (
          <li key={h.place}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`w-full rounded-xl border px-5 py-4 text-left transition-colors duration-200 ${
                i === active ? 'border-sky/50 bg-white/[0.05]' : 'border-white/10 hover:border-white/25'
              }`}
            >
              <span className="font-mono text-[13px] text-sky">
                saut {i + 1} · {h.when}
              </span>
              <span className="mt-1 block text-2xl font-semibold tracking-tight">{h.place}</span>
              <span className="mt-2 block text-white/85">{h.what}</span>
              <span className="block text-white/60">{h.school}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
