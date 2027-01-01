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
