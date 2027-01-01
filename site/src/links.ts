import { CONTACT, LANGUAGES, type Language, PAGES, type Page, PHOTOS } from './config.ts';

export function pickLanguage(
  search: string,
  saved: string | null,
  browser: readonly string[]
): Language {
  const code = (value?: string | null) => value?.toLowerCase().split('-')[0];
  for (const candidate of [new URLSearchParams(search).get('lang'), saved]) {
    const match = LANGUAGES.find((lang) => lang === code(candidate));
    if (match) return match;
  }
  // English is the official language, Amharic the second. Others are chosen from the menu.
  return code(browser[0]) === 'am' ? 'am' : 'en';
}

export function pageFromHash(hash: string, hasPhotos = PHOTOS.length > 0): Page {
  const page = PAGES.find((id) => `#${id}` === hash);
  return !page || (page === 'gallery' && !hasPhotos) ? 'home' : page;
}

export const whatsappLink = (text: string) =>
  `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject: string, body: string) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
