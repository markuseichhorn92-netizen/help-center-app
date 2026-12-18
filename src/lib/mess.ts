// Besucher-Messung (A-0451): sichere Hülle um window.fiMess aus /_m/m.js (Umami, cookielos).
// Fehlt der Lader (Admin, Entwicklung, Blocker), passiert einfach nichts.

type MessDaten = Record<string, string | number | boolean>;

declare global {
  interface Window {
    fiMess?: (name: string, daten?: MessDaten) => void;
  }
}

export function mess(name: string, daten: MessDaten = {}): void {
  try {
    if (typeof window === 'undefined') return;
    if (window.location.pathname.startsWith('/admin')) return;
    window.fiMess?.(name, daten);
  } catch {
    // Messung darf die Seite nie stören.
  }
}

/** Suchbegriff für die Messung: klein, Leerraum zusammengefasst, max. 40 Zeichen. */
export function suchBegriff(q: string): string {
  return q.trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 40);
}
