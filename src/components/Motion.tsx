'use client';
import { useEffect } from 'react';

// Effets globaux, branchés par attributs dans la page : apparitions au défilement (.reveal),
// chiffres qui comptent (data-count), portrait qui pivote (data-tilt), boutons aimantés (data-magnetic).
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('motion-ok');
    const cleanups: (() => void)[] = [];

    // Apparitions et compteurs : une seule fois, quand l'élément entre à l'écran.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add('is-in');
          const raw = el.dataset.count;
          const m = raw?.match(/^(\d+)(.*)$/);
          if (!m) return;
          const [, num, rest] = m;
          const end = Number(num);
          const t0 = performance.now();
          const step = (t: number) => {
            const k = Math.min((t - t0) / 1400, 1);
            el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + rest;
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }),
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll<HTMLElement>('.reveal, [data-count]').forEach((el) => io.observe(el));
    cleanups.push(() => io.disconnect());

    if (window.matchMedia('(pointer: fine)').matches) {
      // Portrait : léger pivot 3D et reflet qui suit la souris.
      document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
          el.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
          el.style.setProperty('--my', `${(y + 0.5) * 100}%`);
        };
        const leave = () => (el.style.transform = '');
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => (el.removeEventListener('pointermove', move), el.removeEventListener('pointerleave', leave)));
      });

      // Boutons principaux : attirés de quelques pixels vers le curseur.
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
        };
        const leave = () => (el.style.transform = '');
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanups.push(() => (el.removeEventListener('pointermove', move), el.removeEventListener('pointerleave', leave)));
      });
    }
    return () => {
      cleanups.forEach((c) => c());
      root.classList.remove('motion-ok');
    };
  }, []);
  return null;
}
