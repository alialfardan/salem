import contact from '../content/contact.json' with { type: 'json' };
import gallery from '../content/gallery.json' with { type: 'json' };
import homePhotos from '../content/home-photos.json' with { type: 'json' };
import numbers from '../content/numbers.json' with { type: 'json' };

export const LANGUAGES = ['en', 'am', 'ar', 'es', 'de', 'hi'] as const;
export type Language = (typeof LANGUAGES)[number];

export const PAGES = ['home', 'about', 'activities', 'donations', 'gallery', 'contact'] as const;
export type Page = (typeof PAGES)[number];

/**
 * The files in content/ are edited by the team in Pages CMS (.pages.yml).
 * WhatsApp and the bank details stay here on purpose: donors send money and
 * confirmations there, so nobody may change them from the editing panel.
 */
export const NUMBERS = numbers;

export const CONTACT = {
  phones: [contact.phone1, contact.phone2],
  whatsapp: '+251932200964',
  telegram: contact.telegram.replace('@', ''),
  email: contact.email,
};

export const BANK = {
  accountName: 'Salem Canaan Charity Organization (SCCO)',
  accountNumber: '1000668629974',
  swift: 'CBETETAA',
  telebirr: '+251932200964',
};

export type Program =
  | 'childcare'
  | 'education'
  | 'economicEmpowerment'
  | 'womenProtection'
  | 'youthCommunity';

export interface TeamPhoto {
  image: string;
  title?: string;
  titleAm?: string;
  category?: 'community' | 'food_aid' | 'maternal' | 'education';
}

/** The photos in public/photos, listed by vite.config.ts. Undefined in the tests. */
declare const __PHOTO_FILES__: string[] | undefined;

const fileOf = (image: string) => image.replace(/^\/?photos\//, '');

/** False for a photo that was removed from the folder but is still listed, so that it is left out. */
export const photoExists = (image?: string) =>
  Boolean(image) && (typeof __PHOTO_FILES__ === 'undefined' || __PHOTO_FILES__.includes(fileOf(image!)));

/** The address of a photo on the site. The build makes these files: see scripts/photos.mjs. */
export function photoUrl(image: string, small = false): string {
  if (import.meta.env?.DEV) return `photos/${fileOf(image)}`;
  const file = fileOf(image).replace(/(?<!\.webp)$/i, '.webp');
  return `photos/${small ? 'small/' : ''}${file}`;
}

/** Gallery photos in display order. An empty list hides the gallery page and its links. */
export const PHOTOS = ((gallery.photos ?? []) as TeamPhoto[]).filter((photo) => photoExists(photo.image));

/** Photos in the slider at the top of the home page, in order. */
export const HERO_PHOTOS = homePhotos.photos.map((photo) => photo.image).filter(photoExists);

export const PHOTO_FILTERS = ['all', 'food_aid', 'maternal', 'education', 'community'] as const;

/**
 * Certificates in display order: public/certificates/<id>.webp and small/.
 * Titles and issuers are as printed on the documents. `official` marks papers
 * issued to the organization; the others are training taken by its team.
 * `date` is a year alone where the document's date is ambiguous.
 */
export const CERTIFICATES: { id: number; title: string; issuer: string; date: string; official?: true; number?: string }[] = [
  { id: 10, title: 'Basics of Safeguarding Children', issuer: 'Alison', date: '2025-03-01' },
  { id: 9, title: 'International Aid and Humanitarian Response Training', issuer: 'Alison', date: '2025-03-05' },
  { id: 8, title: 'Police and Human Rights', issuer: 'Amnesty International, Human Rights Academy', date: '2025' },
  { id: 7, title: 'Gender-Based Violence Information Management System', issuer: 'International Rescue Committee (IRC)', date: '2025-06-04' },
  { id: 6, title: 'E-course on child protection case management for front liners', issuer: 'UNICEF and American University of Beirut', date: '2025-05-16' },
  { id: 5, title: 'Leadership for Planning and Decision-Making with Adolescents', issuer: 'UNICEF', date: '2025-05-13' },
  { id: 4, title: 'Child Rights Toolkit: Integrating Child Rights in International Partnerships', issuer: 'UNICEF', date: '2025-05-07' },
  { id: 3, title: 'Certificate of Registration', issuer: 'Authority for Civil Society Organizations', date: '2024-10-02', official: true, number: '7455' },
  { id: 2, title: 'Taxpayer Registration Certificate', issuer: 'Ministry of Revenues', date: '2024-11-06', official: true },
  { id: 1, title: 'Signed Project Agreement', issuer: 'Addis Ababa City Administration Bureau of Finance', date: '2025-06-02', official: true },
];
