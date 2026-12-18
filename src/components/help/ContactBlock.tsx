import Link from 'next/link';
import { PhoneIcon, SparkIcon, MailIcon, WhatsAppIcon } from './icons';

export const PHONE_DISPLAY = '0651 308524';
export const PHONE_HREF = 'tel:+49651308524';
export const WA_DISPLAY = '+1 775 618 4723';
export const WA_HREF = 'https://wa.me/17756184723?text=Hallo%20Fit-Inn';

// Kontakt-Fallback: KI-Assistent → Telefon → E-Mail.
export default function ContactBlock({ title = 'Nichts gefunden?', hint, idSuffix = 'main' }: {
  title?: string; hint?: string; variant?: 'card' | 'hero'; idSuffix?: string;
}) {
  const tid = `hc-contact-title-${idSuffix}`;
  return (
    <section aria-labelledby={tid} className="lc-contact">
      <h2 id={tid}>{title}</h2>
      <p>{hint ?? 'Wähle den schnellsten Weg – Mitarbeitende sind für Persönliches da.'}</p>
      <div className="lc-contact-ways">
        <Link href="/chat" className="lc-way is-main" data-fi-event="Hilfe-Chat">
          <span className="lc-ic"><SparkIcon /></span>
          <span>KI-Assistent fragen<small>Sofort-Antwort, rund um die Uhr</small></span>
        </Link>
        <a href={PHONE_HREF} className="lc-way">
          <span className="lc-ic"><PhoneIcon /></span>
          <span>Anrufen · {PHONE_DISPLAY}<small>Telefon</small></span>
        </a>
        <a href={WA_HREF} target="_blank" rel="noopener" className="lc-way is-wa" aria-label={`Per WhatsApp schreiben: ${WA_DISPLAY}`}>
          <span className="lc-ic"><WhatsAppIcon /></span>
          <span>Schreib Lena auf WhatsApp<small>{WA_DISPLAY} · Antwort von Lena (KI) – bei Bedarf übernimmt das Team</small></span>
        </a>
      </div>
      <p className="lc-mail">
        <MailIcon className="shrink-0" />
        <span>Lieber schriftlich? <a href="mailto:info@fit-inn-trier.de">info@fit-inn-trier.de</a></span>
      </p>
    </section>
  );
}
