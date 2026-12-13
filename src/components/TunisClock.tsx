'use client';
import { useEffect, useState } from 'react';

// Heure locale de Tunis, mise à jour chaque minute.
const fmt = () =>
  new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Tunis' }).format(new Date());

export default function TunisClock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="text-sm text-white/60">
      Tunis, <span className="tabular-nums text-white">{time ?? '--:--'}</span>
    </p>
  );
}
