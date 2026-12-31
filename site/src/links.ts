import { CONTACT, Language, LANGUAGES } from './content.ts';

export function pickLanguage(
  search: string,
  saved: string | null,
  browser: readonly string[]
): Language {
  const candidates = [new URLSearchParams(search).get('lang'), saved, ...browser];
  for (const candidate of candidates) {
    const match = LANGUAGES.find((lang) => candidate?.toLowerCase().split('-')[0] === lang);
    if (match) return match;
  }
  return 'en';
}

export const whatsappLink = (text: string) =>
  `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject: string, body: string) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
