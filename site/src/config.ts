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
 * Gallery photos, e.g. { src: 'photos/class.jpg', alt: 'Sewing class' }.
 * The gallery page and its links stay hidden while this list is empty.
 */
export const PHOTOS: { src: string; alt: string }[] = [];
