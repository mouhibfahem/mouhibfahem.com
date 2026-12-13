// Les compétences présentées comme un fichier TypeScript ouvert dans un éditeur.
type Group = { key: string; items: string[] };

const P = ({ c }: { c: string }) => <span className="text-white/40">{c}</span>;

export default function CodeSkills({ groups }: { groups: Group[] }) {
  const lines: React.ReactNode[] = [
    <span key="c" className="text-white/35">{'// Ce que j’utilise au quotidien, groupé par domaine'}</span>,
    <>
      <span className="text-sky">export const</span> <span className="text-white">mouhib</span> <P c="= {" />
    </>,
    ...groups.map((g) => (
      <span key={g.key} className="block pl-[2ch] -indent-[2ch] sm:pl-[4ch]">
        <span className="text-[#FFCB6B]">{g.key}</span>
        <P c=": [" />
        {g.items.map((it, i) => (
          <span key={it}>
            <span className="text-[#C3E88D]">&apos;{it}&apos;</span>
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
        <span className="border-r border-white/10 border-t-2 border-t-sky bg-[#0B1424] px-4 py-2.5 font-mono text-[13px] text-white/85">
          competences.ts
        </span>
        <span className="px-4 py-2.5 font-mono text-[13px] text-white/35">projets.md</span>
      </div>
      <ol className="py-5 font-mono text-[13px] leading-7 sm:text-sm">
        {lines.map((l, i) => (
          <li key={i} className="grid grid-cols-[3rem_1fr] pr-5">
            <span aria-hidden className="select-none pr-4 text-right text-white/20">{i + 1}</span>
            <span className="min-w-0 whitespace-pre-wrap break-words">{l}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
