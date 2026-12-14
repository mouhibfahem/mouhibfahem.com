'use client';
import { useState } from 'react';

// Cadre de navigateur : une capture d'abord (toujours lisible, même si le site intégré est bloqué),
// puis le vrai site sur demande. Sur mobile, uniquement la capture et le lien, car un site intégré dans 350 px s'affiche mal.
export default function LiveFrame({ url, title, preview }: { url: string; title: string; preview: string }) {
  const [demo, setDemo] = useState(false);
  const host = url.replace(/^https:\/\/(www\.)?/, '');
  return (
    <div className="reveal relative">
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

        {demo ? (
          <>
            <iframe
              title={`Site en direct de ${title}`}
              src={url}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              className="block h-[40rem] w-full bg-[#0E1A2E] lg:h-[44rem]"
            />
            <div className="flex justify-center border-t border-white/10 py-3">
              <button type="button" onClick={() => setDemo(false)} className="link-light text-sm text-white/70">
                Le site ne s&apos;affiche pas ? Revenir à la capture
              </button>
            </div>
          </>
        ) : (
          <div className="relative">
            <img src={preview} alt={`Page d'accueil de ${title}`} width={1440} height={900} loading="lazy" className="block w-full" />
            <div className="flex flex-wrap justify-center gap-3 p-4 md:absolute md:inset-x-0 md:bottom-0 md:bg-gradient-to-t md:from-[#0E1A2E] md:to-transparent md:pb-8 md:pt-24">
              <button type="button" onClick={() => setDemo(true)} className="btn press hidden bg-white text-night md:inline-flex">
                Lancer la démo
              </button>
              <a href={url} target="_blank" rel="noopener noreferrer" className="btn press w-full justify-center border border-white/25 text-white hover:border-white/50 md:w-auto">
                Ouvrir le site
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
