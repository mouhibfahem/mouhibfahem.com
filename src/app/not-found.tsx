// Page 404 façon terminal.
export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-night px-5 text-white">
      <div className="w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-[#0B1424] font-mono text-sm shadow-showcase">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
        </div>
        <div className="space-y-2 p-6">
          <p>
            <span className="text-sky">~ $ </span>cd /cette-page
          </p>
          <p className="text-[#FF8A80]">bash: /cette-page : aucun fichier ou dossier de ce type</p>
          <p className="text-white/60">Erreur 404 : la page demandée n&apos;existe pas.</p>
          <p className="pt-4">
            <span className="text-sky">~ $ </span>
            <a href="/" className="link-light text-white">
              cd ~ (retour à l&apos;accueil)
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
