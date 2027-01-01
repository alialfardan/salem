export const LANGUAGES = ['en', 'am', 'ar', 'es', 'de', 'hi'] as const;
export type Language = (typeof LANGUAGES)[number];
export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  am: 'አማርኛ',
  ar: 'العربية',
  es: 'Español',
  de: 'Deutsch',
  hi: 'हिन्दी',
};

export const PAGES = ['home', 'about', 'activities', 'donations', 'gallery', 'contact'] as const;
export type Page = (typeof PAGES)[number];

export const CONTACT = {
  phones: ['+251932200964', '+251953157324'],
  whatsapp: '+251932200964',
  telegram: 'canaan09',
  email: 'salemcanaan1003@gmail.com',
};

export const BANK = {
  accountName: 'Salem Canaan Charity Organization (SCCO)',
  accountNumber: '1000668629974',
  swift: 'CBETETAA',
  telebirr: '+251932200964',
};

export const STATS = { mothers: 150, children: 318, education: 38, registration: 7455 };

export type Program =
  | 'childcare'
  | 'education'
  | 'economicEmpowerment'
  | 'womenProtection'
  | 'youthCommunity';

/**
 * Real photos only. Put files in public/photos/ and name them here, e.g.
 * childcare: 'photos/childcare.jpg'. A program without a photo shows its icon.
 */
export const PROGRAM_PHOTOS: Partial<Record<Program, string>> = {};

/**
 * Gallery photos by number, in display order: public/photos/<number>.webp
 * and a smaller copy in public/photos/small/. This repository is public, so
 * confirm guardians' consent before adding photos of children.
 * An empty list hides the gallery page and its links.
 */
export const PHOTOS: number[] = [
  35, 42, 48, 41, 39, 47, 45, 14, 43, 40, 17, 12, 44, 38, 15, 28,
  46, 16, 13, 21, 31, 6, 36, 49, 11, 22, 3, 20, 8, 33, 4, 2,
  23, 19, 10, 37, 9, 30, 7, 5, 25, 27, 24, 26, 34, 32, 18, 29,
];

export const PHOTO_FILTERS = ['all', 'food_aid', 'maternal', 'education', 'community'] as const;
