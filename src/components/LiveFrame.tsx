// Cadre de navigateur contenant le vrai site en direct (défilable, cliquable).
export default function LiveFrame({ url, title }: { url: string; title: string }) {
  const host = url.replace(/^https:\/\/(www\.)?/, '');
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white shadow-frame">
      <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-3 w-3 rounded-full bg-[#E5E7EB]" />
          <span className="h-3 w-3 rounded-full bg-[#E5E7EB]" />
          <span className="h-3 w-3 rounded-full bg-[#E5E7EB]" />
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto min-w-0 truncate rounded-md bg-white px-4 py-1 text-sm text-muted ring-1 ring-line transition-colors duration-150 hover:text-ink"
        >
          {host}
        </a>
        <span className="w-[3.25rem]" aria-hidden />
      </div>
      <iframe
        title={`Site en direct de ${title}`}
        src={url}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        className="block h-[34rem] w-full sm:h-[42rem]"
      />
    </div>
  );
}
