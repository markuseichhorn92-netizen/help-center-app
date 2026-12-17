// Chat-Einstellungen. Die Magicline-Konstanten bleiben nur für den Test; eingebaut ist seit A-0394 der Lena-Website-Chat.
export const MAGICLINE_CHAT_SRC =
  "https://fit-inn-trier.web.magicline.com/chatbot/widget/widget.js?uuid=a48084fc-8418-4bb1-b987-4bf4d852398f&studioId=1210005460&studioName=Fit-Inn%20Trier";
export const MAGICLINE_CHAT_SCRIPT_ID = "ml-member-chatbot-widget-script";
export const MAGICLINE_CHAT_IFRAME_ID = "ml-member-chatbot-widget-iframe";

// Teambereich bekommt kein Kunden-Chat-Widget.
export function showsChatWidget(pathname: string | null | undefined): boolean {
  return !(pathname === "/admin" || (pathname ?? "").startsWith("/admin/"));
}

// A-0394: Öffnet den Lena-Website-Chat (Skript lädt per next/script, daher Wiederholungen bis window.LenaChat da ist).
export function openMagicline(maxTries = 60, delayMs = 150): () => void {
  let tries = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const go = () => {
    const lena = (window as unknown as { LenaChat?: { oeffnen: () => void } }).LenaChat;
    if (lena) { lena.oeffnen(); return; }
    if (++tries < maxTries) timer = setTimeout(go, delayMs);
  };
  go();
  return () => { if (timer) clearTimeout(timer); };
}
