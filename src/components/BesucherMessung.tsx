'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';

// Besucher-Messung (A-0451): gemeinsamer Lader /_m/m.js (Umami, cookielos).
// Admin-Seiten werden nicht gemessen: dort wird der Lader nicht geladen, und falls er
// schon von einer öffentlichen Seite geladen ist, verwirft die Hülle alle Admin-Aufrufe.
const WEBSITE_ID = 'af16d180-006c-41ff-a058-d5d266dfe2f8';

type BeforeSend = (typ: string, p: unknown) => unknown;
type MessFenster = Window & { __fiBeforeSend?: BeforeSend; __fiAdminSperre?: boolean };

function adminSperre() {
  const w = window as MessFenster;
  if (w.__fiAdminSperre) return;
  w.__fiAdminSperre = true;
  const orig = w.__fiBeforeSend;
  w.__fiBeforeSend = (typ, p) => {
    if (window.location.pathname.startsWith('/admin')) return false;
    return orig ? orig(typ, p) : p;
  };
}

export default function BesucherMessung() {
  const pathname = usePathname() || '/';
  if (pathname.startsWith('/admin')) return null;
  return (
    <Script
      id="fi-messung"
      src="/_m/m.js"
      strategy="afterInteractive"
      data-website-id={WEBSITE_ID}
      onLoad={adminSperre}
      onReady={adminSperre}
    />
  );
}
