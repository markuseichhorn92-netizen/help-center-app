'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { showsChatWidget } from '@/lib/help/magicline-chat';

// A-0394: Lena-Website-Chat (Messenger-Look) auf allen öffentlichen Seiten (Teambereich ausgenommen).
// Ersetzt den Magicline-Chat-Launcher. Skript + API laufen über angebot.fit-inn-trier.de/lena-chat (Rewrite auf den Lena-Chat-Dienst).
export default function ChatWidgetLoader() {
  const pathname = usePathname();
  if (!showsChatWidget(pathname)) return null;
  return (
    <Script
      id="lena-chat"
      src="https://angebot.fit-inn-trier.de/lena-chat/lena-chat.js"
      data-projekt="website"
      strategy="afterInteractive"
    />
  );
}
