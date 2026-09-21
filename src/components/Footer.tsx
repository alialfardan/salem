import React from 'react';
import { Language, PageId } from '../types';
import { translations } from '../data/translations';
import { Logo } from './Logo';
import {
  Heart,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Globe,
  MessageSquare,
  Send,
} from 'lucide-react';

interface FooterProps {
  currentLang: Language;
  onPageChange: (page: PageId) => void;
  onOpenDonateModal: () => void;
  onLanguageChange: (lang: Language) => void;
}

export const Footer: React.FC<FooterProps> = ({
  currentLang,
  onPageChange,
  onOpenDonateModal,
  onLanguageChange,
}) => {
  const t = translations[currentLang];

  return (
    <footer id="main-application-footer" className="bg-[#090312] border-t border-purple-900/40 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div
              onClick={() => onPageChange('home')}
              className="cursor-pointer inline-block"
            >
              <Logo variant="full" size="lg" />
            </div>

            <div className="inline-block px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold">
              {t.motto}
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              {t.tagline}
            </p>

            <p className="text-xs text-slate-400">
              {t.regNumber}.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/80 border border-purple-800 text-pink-300">
                TRUST
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/80 border border-purple-800 text-amber-300">
                FAITH
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/80 border border-purple-800 text-rose-300">
                LOVE
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => onPageChange('home')}
                  className="text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onPageChange('about')}
                  className="text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  {t.nav.aboutUs}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onPageChange('activities')}
                  className="text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  {t.nav.activities}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onPageChange('donations')}
                  className="text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  {t.nav.donations}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onPageChange('gallery')}
                  className="text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  {t.nav.gallery}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onPageChange('contact')}
                  className="text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
                >
                  {t.nav.contactUs}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onPageChange('admin')}
                  className="text-pink-400 hover:text-pink-300 font-semibold transition-colors cursor-pointer flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{t.nav.adminPanel}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details from Prompt */}
          <div className="lg:col-span-3 space-y-3 text-xs sm:text-sm">
            <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
              {t.contact.headerTitle}
            </h4>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
                <span>{t.contact.addressVal}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="flex flex-col">
                  <a
                    href={`tel:${t.contact.phoneVal}`}
                    className="hover:text-white font-mono"
                  >
                    {t.contact.phoneVal}
                  </a>
                  <a
                    href={`tel:${t.contact.phoneVal2}`}
                    className="hover:text-white font-mono"
                  >
                    {t.contact.phoneVal2}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${t.contact.whatsappVal.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 text-emerald-400 font-mono"
                >
                  WhatsApp: {t.contact.whatsappVal}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Send className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href={`https://t.me/${t.contact.telegramVal.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-sky-300 text-sky-400 font-mono"
                >
                  Telegram: {t.contact.telegramVal}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <a
                  href={`mailto:${t.contact.emailVal}`}
                  className="hover:text-white"
                >
                  {t.contact.emailVal}
                </a>
              </li>
            </ul>
          </div>

          {/* Electronic Donation Quick CTA */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
              {t.donations.headerTitle}
            </h4>
            <p className="text-xs text-slate-400">
              “From Street To Strength!” Protect a Child. Empower a Mother.
            </p>
            <button
              onClick={onOpenDonateModal}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white font-bold text-xs shadow-lg hover:brightness-110 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>{t.nav.donateNow}</span>
            </button>
            <div className="text-[10px] text-slate-400 text-center">
              Bank of Ethiopia • Telebirr • CBE Birr • Cards
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-purple-900/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div>
            © {new Date().getFullYear()} {t.footer.rights}
          </div>

          {/* Multilingual Quick Switcher */}
          <div className="flex items-center gap-2">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400 text-[11px]">Language:</span>
            <div className="flex items-center gap-1.5 text-xs">
              {(['en', 'am', 'ar', 'es', 'de', 'hi'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onLanguageChange(lang)}
                  className={`px-2 py-0.5 rounded cursor-pointer transition-colors ${
                    currentLang === lang
                      ? 'bg-purple-900 text-amber-300 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
