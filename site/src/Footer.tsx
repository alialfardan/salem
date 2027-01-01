import type { FC, ReactNode } from 'react';
import type { Language, Page } from './config.ts';
import { LANGUAGES } from './Navbar.tsx';
import { Tibeb } from './Tibeb.tsx';
import { translations } from './translations.ts';
import { Globe, Heart, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';

interface FooterProps {
  currentLang: Language;
  onPageChange: (page: Page) => void;
  onOpenDonateModal: () => void;
  onLanguageChange: (lang: Language) => void;
}

const FooterHeading = ({ children }: { children: ReactNode }) => (
  <h2 className="font-heading text-base font-bold text-white mb-5">{children}</h2>
);

const LINK = 'text-slate-300 hover:text-amber-300 transition-colors cursor-pointer';

export const Footer: FC<FooterProps> = ({ currentLang, onPageChange, onOpenDonateModal, onLanguageChange }) => {
  const t = translations[currentLang];
  const pages: [Page, string][] = [
    ['home', t.nav.home],
    ['about', t.nav.aboutUs],
    ['activities', t.nav.activities],
    ['donations', t.nav.donations],
    ['gallery', t.nav.gallery],
    ['contact', t.nav.contactUs],
  ];

  return (
    <footer id="main-application-footer" className="bg-[#090312] text-sm text-slate-300">
      <Tibeb />
      {/* The space at the bottom keeps the floating donate button off the last line. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28">
        <div className="pb-10 border-b border-purple-900/50 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="font-heading text-2xl sm:text-3xl font-extrabold text-amber-300">{t.motto}</p>
            <p className="mt-3 text-base text-slate-200 leading-relaxed">{t.tagline}</p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenDonateModal}
              className="w-full md:w-auto min-h-12 px-8 py-3.5 rounded-full bg-gradient-to-r from-fuchsia-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold text-base flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Heart className="w-5 h-5 fill-white" aria-hidden />
              {t.nav.donateNow}
            </button>
            <p className="mt-3 text-xs text-slate-400 text-center">{t.ui.bankTitle}</p>
          </div>
        </div>

        <div className="py-12 grid sm:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1fr] gap-x-12 gap-y-12">
          <nav aria-label={t.footer.quickLinks}>
            <FooterHeading>{t.footer.quickLinks}</FooterHeading>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3.5">
              {pages.map(([page, label]) => (
                <li key={page}>
                  <button type="button" onClick={() => onPageChange(page)} className={`${LINK} text-start`}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <FooterHeading>{t.nav.contactUs}</FooterHeading>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-pink-400 shrink-0" aria-hidden />
                {t.contact.addressVal}
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-pink-400 shrink-0" aria-hidden />
                <span className="flex flex-wrap gap-x-5 gap-y-2">
                  {[t.contact.phoneVal, t.contact.phoneVal2].map((phone) => (
                    <a key={phone} href={`tel:${phone}`} dir="ltr" className={LINK}>{phone}</a>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-pink-400 shrink-0" aria-hidden />
                <a href={`mailto:${t.contact.emailVal}`} className={LINK}>{t.contact.emailVal}</a>
              </li>
              <li className="pt-1 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${t.contact.whatsappVal.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 px-4 rounded-full border border-emerald-500/50 hover:bg-emerald-500/15 text-emerald-300 font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden />
                  WhatsApp
                </a>
                <a
                  href={`https://t.me/${t.contact.telegramVal.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 px-4 rounded-full border border-sky-500/50 hover:bg-sky-500/15 text-sky-300 font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" aria-hidden />
                  Telegram
                </a>
              </li>
            </ul>
          </div>

          <div>
            <FooterHeading>
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-pink-400" aria-hidden />
                {t.ui.language}
              </span>
            </FooterHeading>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3.5">
              {LANGUAGES.map(({ code: lang, nativeName }) => (
                <li key={lang}>
                  <button
                    type="button"
                    lang={lang}
                    aria-current={currentLang === lang || undefined}
                    onClick={() => onLanguageChange(lang)}
                    className={currentLang === lang ? 'text-amber-300 font-bold cursor-pointer' : LINK}
                  >
                    {nativeName}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-7 border-t border-purple-900/50 flex flex-col md:flex-row justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <p>{t.regNumber}</p>
        </div>
      </div>
    </footer>
  );
};
