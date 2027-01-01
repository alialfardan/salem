import { BANK, CONTACT, type Program } from './config.ts';
import { whatsappLink } from './links.ts';

/** Stock photos of the original site, served by Unsplash. */
export const stockPhoto = (id: string, width = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export const ILLUSTRATION_NOTE = 'Illustrative photos.';

export const PROGRAM_IMAGES: Record<Program, string> = {
  childcare: stockPhoto('1489710437720-ebb67ec84dd2'),
  education: stockPhoto('1509062522246-3755977927d7'),
  economicEmpowerment: stockPhoto('1573496359142-b8d87734a5a2'),
  womenProtection: stockPhoto('1531206715517-5c0ba140b2b8'),
  youthCommunity: stockPhoto('1542601906990-b4d3fb778b09'),
};

/** Keeps the face in view: it is near the top edge of this photo. */
export const PROGRAM_IMAGE_POSITION: Partial<Record<Program, string>> = { economicEmpowerment: '50% 10%' };

export const GALLERY_ILLUSTRATIONS = [
  { id: 'photo-1', photo: '1542601906990-b4d3fb778b09', category: 'community', title: 'Community Gathering & Fellowship', description: 'Mothers, elders, and families coming together in unity and mutual support.' },
  { id: 'photo-2', photo: '1488521787991-ed7bbaae773c', category: 'food_aid', title: 'Emergency Food Aid Distribution', description: 'Essential flour, grains, cooking oil, and nutritious food packages for vulnerable households.' },
  { id: 'photo-3', photo: '1573496359142-b8d87734a5a2', category: 'maternal', title: 'Maternal Craft & Sewing Workshop', description: 'Artisan tailoring and small enterprise training to help mothers achieve economic independence.' },
  { id: 'photo-4', photo: '1509062522246-3755977927d7', category: 'education', title: 'Children Learning with Hope', description: 'School books, tutoring, and emotional support in a safe educational environment.' },
  { id: 'photo-5', photo: '1500937386664-56d1dfef3854', category: 'community', title: 'Agricultural Community Sustenance', description: 'Urban farming and cooperative gardens to sustain families.' },
  { id: 'photo-6', photo: '1593113598332-cd288d649433', category: 'food_aid', title: 'Warm Meal Sharing for Children', description: 'Hot, balanced meals that nourish both body and mind.' },
  { id: 'photo-7', photo: '1531206715517-5c0ba140b2b8', category: 'maternal', title: 'Mothers Health & Guidance Circle', description: 'Maternal nutrition and wellbeing support circles.' },
  { id: 'photo-8', photo: '1489710437720-ebb67ec84dd2', category: 'education', title: 'Joy & Early Childhood Development', description: 'Fostering creativity, emotional health, and joy among younger children.' },
] as const;

/** Typical needs, without the invented names and stories of the original site. */
export const SPONSOR_PROFILES = [
  {
    id: 'sp-1',
    name: 'A Mother & Her Children',
    role: 'family',
    story: 'A single mother who has lost her daily income and strives to keep her children nourished and attending primary school.',
    needs: ['Monthly Food Ration', 'School Uniforms & Books', 'Safe Rent Subsidy'],
    monthlyGoal: 85,
    imageUrl: stockPhoto('1531206715517-5c0ba140b2b8', 600),
    action: 'Sponsor a Family',
    urgent: true,
  },
  {
    id: 'sp-2',
    name: 'A Child in School',
    role: 'child',
    story: 'A school-age child whose family struggles to afford required school books and nutritious daily meals.',
    needs: ['Tuition & Learning Kit', 'Daily Balanced Meal', 'Preventive Healthcare Checkups'],
    monthlyGoal: 45,
    imageUrl: stockPhoto('1489710437720-ebb67ec84dd2', 600),
    action: 'Sponsor a Child',
    urgent: false,
  },
  {
    id: 'sp-3',
    name: 'A Mother Starting Work (Artisan Sewing Micro-Grant)',
    role: 'mother',
    story: 'A manual sewing machine and raw cotton let a trained mother earn a sustainable income.',
    needs: ['Sewing Equipment Grant', 'Fabric Supply', 'Micro-Enterprise Mentorship'],
    monthlyGoal: 120,
    imageUrl: stockPhoto('1573496359142-b8d87734a5a2', 600),
    action: 'Sponsor a Mother',
    urgent: true,
  },
];

export const CURRENCY_SYMBOLS = { USD: '$', EUR: '€', ETB: 'Br', GBP: '£', SAR: 'ر.س' };

export const BANK_DETAILS = {
  bankName: 'Commercial Bank of Ethiopia (CBE)',
  accountName: BANK.accountName,
  accountNumber: BANK.accountNumber,
  swiftCode: BANK.swift,
  branch: 'Bole Bulbula Woreda 12 Branch, Addis Ababa',
  telebirrPhone: BANK.telebirr,
  cbeBirrAccount: BANK.accountNumber,
};

/** Add Facebook, Instagram, TikTok and LinkedIn here once the organization's own pages are known. */
export const SOCIAL: [string, string][] = [
  ['WhatsApp', whatsappLink('')],
  ['Telegram', `https://t.me/${CONTACT.telegram}`],
];
