export type Language = 'en' | 'am' | 'ar' | 'es' | 'de' | 'hi';

export type PageId = 'home' | 'about' | 'activities' | 'donations' | 'gallery' | 'contact' | 'admin';

export type Currency = 'USD' | 'EUR' | 'ETB' | 'GBP' | 'SAR';

export interface DonationRecord {
  id: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  currency: Currency;
  frequency: 'one-time' | 'monthly';
  paymentMethod: 'card' | 'telebirr' | 'cbe_birr' | 'paypal' | 'bank_transfer';
  date: string;
  status: 'completed' | 'pending';
  targetProgram: string;
  dedication?: string;
  isAnonymous?: boolean;
  receiptNumber: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'food_aid' | 'maternal' | 'education' | 'community';
  imageUrl: string;
  description: string;
  location: string;
  date: string;
  isUserUploaded?: boolean;
}

export interface ProgramImages {
  childcare: string;
  education: string;
  economicEmpowerment: string;
  womenProtection: string;
  youthCommunity: string;
  foodAid?: string;
  maternal?: string;
  childWelfare?: string;
}

export type ProgramKey =
  | 'childcare'
  | 'education'
  | 'economicEmpowerment'
  | 'womenProtection'
  | 'youthCommunity'
  | 'foodAid'
  | 'maternal'
  | 'childWelfare';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  purpose: 'general' | 'volunteer' | 'partnership' | 'donation';
  message: string;
  date: string;
  status: 'new' | 'read' | 'replied';
}

export interface SponsorProfile {
  id: string;
  name: string;
  role: 'mother' | 'child' | 'family';
  age?: number;
  familyMembersCount?: number;
  story: string;
  needs: string[];
  monthlyGoal: number;
  currentRaised: number;
  imageUrl: string;
  urgent?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer?: string;
  issueDate?: string;
  registrationNumber?: string;
  imageUrl: string;
  description?: string;
  isUserUploaded?: boolean;
  createdAt?: string;
}

export interface SiteContent {
  // Key metrics & numbers
  mothersCount?: string | number;
  childrenCount?: string | number;
  educationCount?: string | number;
  regNumber?: string;
  // Bank & financial accounts
  bankName?: string;
  accountName?: string;
  accountNumber?: string;
  swiftCode?: string;
  branch?: string;
  telebirrMerchant?: string;
  telebirrPhone?: string;
  cbeBirrAccount?: string;
  // Texts & headlines (overrides per language or primary)
  motto?: string;
  tagline?: string;
  welcomeIntro?: string;
  aboutMission?: string;
  aboutVision?: string;
}
