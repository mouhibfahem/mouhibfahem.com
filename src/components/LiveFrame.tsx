// Cadre de navigateur sombre. Sur ordinateur : le vrai site en direct (défilable, cliquable).
// Sur mobile : une capture nette qui ouvre le site, car un site intégré dans 350 px s'affiche mal.
export default function LiveFrame({ url, title, preview }: { url: string; title: string; preview: string }) {
  const host = url.replace(/^https:\/\/(www\.)?/, '');
  return (
    <div className="relative">
      <div aria-hidden className="glow absolute -inset-x-10 -top-10 bottom-0 opacity-70" />
      <div className="relative overflow-hidden rounded-2xl bg-[#0E1A2E] shadow-showcase">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-3 w-3 rounded-full bg-white/15" />
            <span className="h-3 w-3 rounded-full bg-white/15" />
            <span className="h-3 w-3 rounded-full bg-white/15" />
          </div>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto flex min-w-0 items-center gap-2 truncate rounded-md bg-white/[0.06] px-4 py-1 text-sm text-white/60 transition-colors duration-150 hover:text-white"
          >
            <svg aria-hidden viewBox="0 0 16 16" className="h-3 w-3 shrink-0 fill-current">
              <path d="M8 1a4 4 0 0 0-4 4v2H3v8h10V7h-1V5a4 4 0 0 0-4-4Zm-2 6V5a2 2 0 1 1 4 0v2H6Z" />
            </svg>
            {host}
          </a>
          <span className="w-[3.25rem]" aria-hidden />
        </div>

        <a href={url} target="_blank" rel="noopener noreferrer" className="group relative block md:hidden">
          <img src={preview} alt={`Page d'accueil de ${title}`} width={1440} height={900} loading="lazy" className="block w-full" />
          <span className="m-4 flex items-center justify-center rounded-lg bg-white py-3 text-sm font-medium text-night shadow-frame transition-transform duration-150 group-active:scale-[0.97]">
            Ouvrir {host} en direct
          </span>
        </a>

        <iframe
          title={`Site en direct de ${title}`}
          src={url}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          className="hidden h-[40rem] w-full bg-[#0E1A2E] md:block lg:h-[44rem]"
        />
      </div>
    </div>
  );
}
