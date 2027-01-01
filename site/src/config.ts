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
 * Gallery photos, grouped under the headings in translations.ts (gallery.groups).
 * Photos of children need their guardians' consent before they go in here:
 * this repository is public. An empty list hides the gallery page and its links.
 */
export const PHOTO_GROUPS = ['team', 'events'] as const;
export const PHOTOS: { src: string; group: (typeof PHOTO_GROUPS)[number]; width: number; height: number }[] = [
  { src: 'photos/team-1.webp', group: 'team', width: 1100, height: 733 },
  { src: 'photos/team-2.webp', group: 'team', width: 1100, height: 825 },
  { src: 'photos/team-3.webp', group: 'team', width: 827, height: 1100 },
  { src: 'photos/team-4.webp', group: 'team', width: 827, height: 1100 },
  { src: 'photos/team-5.webp', group: 'team', width: 1079, height: 800 },
  { src: 'photos/team-6.webp', group: 'team', width: 827, height: 1100 },
  { src: 'photos/team-7.webp', group: 'team', width: 1100, height: 825 },
  { src: 'photos/events-1.webp', group: 'events', width: 720, height: 879 },
  { src: 'photos/events-2.webp', group: 'events', width: 876, height: 584 },
  { src: 'photos/events-3.webp', group: 'events', width: 1013, height: 832 },
  { src: 'photos/events-4.webp', group: 'events', width: 1080, height: 719 },
  { src: 'photos/events-5.webp', group: 'events', width: 944, height: 1100 },
];
