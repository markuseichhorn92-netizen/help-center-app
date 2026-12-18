// A-0439 Ruhigere Looks für das Hilfe-Center. '' = bisheriger Look C, 'a' | 'b' | 'c' = ruhige Varianten (look-ruhig.css).
// FEST wird beim Einspielen gesetzt; NEXT_PUBLIC_HILFE_LOOK=vorschau (nur Vorschau-Build) erlaubt Umschalten per ?look=.
const FEST = 'b';
export const HILFE_LOOK = process.env.NEXT_PUBLIC_HILFE_LOOK || FEST;
export const LOOKS = ['a', 'b', 'c'] as const;
