import { useState } from 'react';
import { Globe, Mail, MapPin, Menu, MessageSquare, Phone, Send, Sparkles, X } from 'lucide-react';
import { CONTACT, LANGUAGE_NAMES, LANGUAGES, type Language, type Page, PHOTOS } from './config.ts';
import { whatsappLink } from './links.ts';
import type { Text } from './translations.ts';
import { DonateLink, Emblem } from './ui.tsx';

interface LayoutProps {
  t: Text;
  lang: Language;
  page: Page;
  onLanguage: (lang: Language) => void;
}

function navItems(t: Text): [Page, string][] {
  const items: [Page, string][] = [
    ['home', t.nav.home],
    ['about', t.nav.aboutUs],
    ['activities', t.nav.activities],
    ['donations', t.nav.donations],
    ['gallery', t.nav.gallery],
    ['contact', t.nav.contactUs],
  ];
  return items.filter(([id]) => id !== 'gallery' || PHOTOS.length > 0);
}

function LanguageSelect({ t, lang, onLanguage }: Omit<LayoutProps, 'page'>) {
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">{t.ui.language}</span>
      <Globe className="w-4 h-4 text-amber-400 absolute start-3 pointer-events-none" aria-hidden />
      <select
        value={lang}
        onChange={(e) => onLanguage(e.target.value as Language)}
        className="h-11 ps-9 pe-2 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-800/60 text-slate-100 text-sm font-medium cursor-pointer"
      >
        {LANGUAGES.map((code) => (
          <option key={code} value={code} lang={code}>{LANGUAGE_NAMES[code]}</option>
        ))}
      </select>
    </label>
  );
}

export function Navbar({ t, lang, page, onLanguage }: LayoutProps) {
  const [open, setOpen] = useState(false);
  const items = navItems(t);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0f071c]/95 border-b border-purple-900/40">
      <div className="hidden sm:block bg-gradient-to-r from-purple-950 via-fuchsia-950 to-rose-950 border-b border-purple-800/20">
        <p className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 text-xs text-amber-400 font-medium flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden />
          {t.charitySub}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 min-h-20 py-2">
        <a href="#home" lang="en" dir="ltr" className="flex items-center gap-3 shrink-0">
          <Emblem className="w-11 h-13 sm:w-13 sm:h-15" />
          <span className="flex flex-col">
            <span className="flex items-center gap-2">
              <span className="text-base sm:text-2xl font-extrabold tracking-wide text-white drop-shadow-[0_2px_8px_rgba(168,85,247,0.5)]">SALEM CANAAN</span>
              <span className="hidden sm:inline text-xs font-extrabold px-1.5 py-0.5 rounded bg-pink-500/20 text-pink-300 border border-pink-500/30">SCCO</span>
            </span>
            <span className="text-[9px] sm:text-xs tracking-[0.14em] font-bold text-amber-300">“FROM STREET TO STRENGTH!”</span>
            <span className="hidden sm:block text-[10px] tracking-[0.16em] font-semibold text-slate-300">TRUST • FAITH • LOVE</span>
          </span>
        </a>

        <nav aria-label={t.ui.menu} className="hidden xl:flex items-center gap-1">
          {items.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={page === id ? 'page' : undefined}
              className={`px-2.5 py-2.5 rounded-lg text-sm leading-tight text-center font-medium border transition-colors ${
                page === id
                  ? 'text-amber-300 bg-purple-950/70 border-purple-700/40'
                  : 'text-slate-300 border-transparent hover:text-white hover:bg-purple-900/30'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block"><LanguageSelect t={t} lang={lang} onLanguage={onLanguage} /></div>
          <div className="hidden sm:block"><DonateLink className="px-5 h-11 text-sm whitespace-nowrap">{t.nav.donateNow}</DonateLink></div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t.ui.menu}
            className="xl:hidden w-11 h-11 inline-flex items-center justify-center rounded-xl bg-purple-950/70 border border-purple-800/40 text-slate-100 cursor-pointer"
          >
            {open ? <X className="w-6 h-6" aria-hidden /> : <Menu className="w-6 h-6" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="xl:hidden border-t border-purple-900/40 bg-[#120624] px-4 pt-3 pb-6 max-h-[calc(100dvh-5rem)] overflow-y-auto">
          <nav aria-label={t.ui.menu} className="grid gap-1">
            {items.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                aria-current={page === id ? 'page' : undefined}
                className={`px-4 py-3 rounded-xl text-base font-medium ${
                  page === id ? 'bg-purple-900/70 text-amber-300 font-bold' : 'text-slate-200 hover:bg-purple-950/50'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="sm:hidden mt-4 pt-4 border-t border-purple-900/40 flex items-center justify-between gap-3">
            <LanguageSelect t={t} lang={lang} onLanguage={onLanguage} />
            <span onClick={() => setOpen(false)}>
              <DonateLink className="px-6 h-11 text-sm">{t.nav.donateNow}</DonateLink>
            </span>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer({ t, lang, onLanguage }: Omit<LayoutProps, 'page'>) {
  const link = 'inline-block py-1 hover:text-amber-300 transition-colors';
  return (
    <footer className="bg-[#090312] border-t border-purple-900/40 text-slate-300 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Emblem className="w-16 h-18" />
            <p className="text-lg font-extrabold text-white">{t.orgName}</p>
            <p className="text-amber-300 font-bold">{t.motto}</p>
            <p className="leading-relaxed">{t.tagline}</p>
            <p className="text-slate-400">{t.regNumber}</p>
          </div>

          <div>
            <h2 className="font-bold text-white mb-3">{t.footer.quickLinks}</h2>
            <ul className="space-y-1">
              {navItems(t).map(([id, label]) => (
                <li key={id}><a href={`#${id}`} className={link}>{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-white mb-3">{t.nav.contactUs}</h2>
            <ul className="space-y-2">
              <li className="flex gap-2.5"><MapPin className="w-4 h-4 mt-1 text-pink-400 shrink-0" aria-hidden />{t.contact.addressVal}</li>
              {CONTACT.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-amber-400 shrink-0" aria-hidden />
                  <a href={`tel:${phone}`} className={link}><bdi dir="ltr">{phone}</bdi></a>
                </li>
              ))}
              <li className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden />
                <a href={whatsappLink('')} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Send className="w-4 h-4 text-sky-400 shrink-0" aria-hidden />
                <a href={`https://t.me/${CONTACT.telegram}`} target="_blank" rel="noopener noreferrer" className={link}>Telegram</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" aria-hidden />
                <a href={`mailto:${CONTACT.email}`} className={`${link} break-all`}>{CONTACT.email}</a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-bold text-white">{t.donations.headerTitle}</h2>
            <p className="text-slate-400">{t.about.workWithUsCall}</p>
            <DonateLink className="w-full h-12 px-5">{t.nav.donateNow}</DonateLink>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-purple-900/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <LanguageSelect t={t} lang={lang} onLanguage={onLanguage} />
        </div>
      </div>
    </footer>
  );
}
