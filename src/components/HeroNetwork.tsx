// Réseau de nœuds en fond du haut de page : des paquets de données circulent sur les liens.
const nodes: [number, number][] = [
  [80, 140], [300, 90], [520, 210], [760, 120], [980, 230], [1220, 110], [1380, 300],
  [160, 420], [420, 470], [680, 380], [900, 520], [1150, 430], [1330, 620],
  [90, 720], [350, 800], [610, 690], [850, 820], [1090, 740],
];
const links: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [0, 7], [7, 8], [8, 2], [8, 9], [9, 3], [9, 10],
  [10, 4], [10, 11], [11, 5], [11, 12], [6, 12], [7, 13], [13, 14], [14, 8], [14, 15], [15, 9],
  [15, 16], [16, 10], [16, 17], [17, 11], [17, 12],
];
// Chemins parcourus par les paquets (suites de nœuds reliés).
const routes = [
  [0, 7, 8, 9, 10, 11, 12],
  [13, 14, 15, 16, 17, 11, 5],
  [1, 2, 3, 4, 5, 6],
  [14, 8, 2, 3, 9, 10, 4],
];
const d = (r: number[]) => r.map((n, i) => `${i ? 'L' : 'M'}${nodes[n][0]} ${nodes[n][1]}`).join(' ');

export default function HeroNetwork() {
  return (
    <svg aria-hidden viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="net absolute inset-0 h-full w-full">
      <g stroke="rgba(148,180,255,0.14)" strokeWidth="1">
        {links.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      <g fill="#0A1628" stroke="rgba(148,180,255,0.35)" strokeWidth="1.2">
        {nodes.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />
        ))}
      </g>
      <g className="packets">
        {routes.map((r, i) => (
          <circle key={i} r="2.6" fill="#9DBBFF" style={{ filter: 'drop-shadow(0 0 6px #7AA7FF)' }}>
            <animateMotion dur={`${9 + i * 2}s`} begin={`${i * 1.7}s`} repeatCount="indefinite" path={d(r)} />
          </circle>
        ))}
      </g>
    </svg>
  );
}
