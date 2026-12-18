import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Outfit } from "next/font/google";
import "./globals.css";
import "./look-c.css";
import "./look-ruhig.css";
import { HILFE_LOOK, LOOKS } from "@/lib/help/look";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieBanner from "@/components/CookieBanner";
import { PageTracker } from "@/components/PageTracker";
import ChatWidgetLoader from "@/components/help/ChatWidgetLoader";
import MotionProvider from "@/components/MotionProvider";
import LookC from "@/components/help/LookC";
import BesucherMessung from "@/components/BesucherMessung";

const archivo = Archivo({ subsets: ["latin"], display: "swap", variable: "--font-archivo" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", weight: ["500"], variable: "--font-plex" });

const outfit = Outfit({ subsets: ["latin"], display: "swap", weight: ["500", "600", "700", "800"], variable: "--font-outfit" });

const SITE = "https://hilfe.fit-inn-trier.de";
const VORSCHAU = HILFE_LOOK === "vorschau";
const LOOK_ATTR = (LOOKS as readonly string[]).includes(HILFE_LOOK) ? HILFE_LOOK : undefined;
// Nur Vorschau-Build: ?look=a|b|c|ist merken (Sitzung) und vor dem ersten Zeichnen setzen.
const VORSCHAU_SKRIPT = `(function(){try{var q=new URLSearchParams(location.search).get('look');if(q){sessionStorage.setItem('hilfe-look',q);}var l=sessionStorage.getItem('hilfe-look')||'a';if(l!=='ist'){document.documentElement.setAttribute('data-look',l);}document.documentElement.setAttribute('data-vorschau',l);}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Hilfe-Center | Fit-Inn Trier", template: "%s | Hilfe-Center Fit-Inn Trier" },
  description: "Antworten rund um deine Mitgliedschaft, Öffnungszeiten und das Training im Fit-Inn Trier – oder frag direkt per KI-Assistent oder Telefon.",
  manifest: "/manifest.json",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Fit-Inn Hilfe" },
  icons: { icon: "/favicon.png", apple: "/favicon.png" },
  openGraph: { siteName: "Hilfe-Center Fit-Inn Trier", locale: "de_DE", type: "website" },
  other: { "mobile-web-app-capable": "yes" },
};

// Zoom bleibt erlaubt (WCAG 1.4.4).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A4958",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${archivo.variable} ${plex.variable} ${outfit.variable}`} data-look={LOOK_ATTR} suppressHydrationWarning>
      <head>
        {VORSCHAU && <meta name="robots" content="noindex, nofollow" />}
        {VORSCHAU && <script dangerouslySetInnerHTML={{ __html: VORSCHAU_SKRIPT }} />}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var a=location.pathname.indexOf('/admin')===0;if(a&&(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches))){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-surface font-sans text-ink antialiased dark:bg-[#07181d] dark:text-[#e8f1f3]">
        {VORSCHAU && (
          <nav className="lr-vorschau" aria-label="Vorschau: Look wählen">
            <span>Vorschau – nicht live:</span>
            <a href="?look=ist">Heute</a><a href="?look=a">A</a><a href="?look=b">B</a><a href="?look=c">C</a>
          </nav>
        )}
        <a href="#main" className="hc-skip">Zum Inhalt springen</a>
        <MotionProvider>
          <LookC>
            <Header />
            <main id="main" className="flex-grow">{children}</main>
            <Footer />
          </LookC>
          <CookieBanner />
        </MotionProvider>
        <PageTracker />
        <ChatWidgetLoader />
        {/* Besucher-Messung (A-0451), nicht auf /admin */}
        <BesucherMessung />
      </body>
    </html>
  );
}
