import { lazy, Suspense, useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { AboutPage } from './AboutPage.tsx';
import { ActivitiesPage } from './ActivitiesPage.tsx';
import { ActivitiesSection } from './ActivitiesSection.tsx';
import type { Language, Page } from './config.ts';
import { ContactPage } from './ContactPage.tsx';
import { DonationModal } from './DonationModal.tsx';
import { Footer } from './Footer.tsx';
import { Gallery } from './Gallery.tsx';
import { Hero } from './Hero.tsx';
import { pageFromHash, pickLanguage } from './links.ts';
import { Navbar } from './Navbar.tsx';
import { translations } from './translations.ts';
import { WelcomeSection } from './WelcomeSection.tsx';

const STORAGE_KEY = 'scco-language';
// Loaded when opened, because its flip cards need an animation library.
const DonationsPage = lazy(() => import('./DonationsPage.tsx').then((m) => ({ default: m.DonationsPage })));
const GENERAL = 'Where Needed Most';

function savedLanguage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // Storage can be blocked in private windows.
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    pickLanguage(window.location.search, savedLanguage(), navigator.languages)
  );
  const [page, setPage] = useState<Page>(() => pageFromHash(window.location.hash));
  const [donatingTo, setDonatingTo] = useState<string | null>(null);
  const t = translations[lang];

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#main') return; // "Skip to content" stays on this page.
      setPage(pageFromHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const titles: Record<Page, string> = {
      home: t.motto,
      about: t.nav.aboutUs,
      activities: t.nav.activities,
      donations: t.nav.donations,
      gallery: t.nav.gallery,
      contact: t.nav.contactUs,
    };
    document.title = `${t.orgName} | ${titles[page]}`;
  }, [t, page]);

  const changeLanguage = (next: Language) => {
    setLang(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies to this visit.
    }
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.history.replaceState(null, '', url);
  };

  const goTo = (next: Page) => {
    if (window.location.hash === `#${next}`) window.scrollTo({ top: 0, behavior: 'smooth' });
    else window.location.hash = next;
  };
  const common = { currentLang: lang, onPageChange: goTo };
  const donate = () => setDonatingTo(GENERAL);

  return (
    <div className="min-h-screen flex flex-col bg-[#0d0618] text-slate-100 font-sans antialiased selection:bg-pink-600 selection:text-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:top-2 focus:start-2 focus:px-4 focus:py-3 focus:rounded-lg focus:bg-amber-400 focus:text-purple-950 focus:font-bold">
        {t.ui.skip}
      </a>
      <Navbar {...common} currentPage={page} onLanguageChange={changeLanguage} onOpenDonateModal={donate} />
      <main id="main" tabIndex={-1} className="flex-grow outline-none">
        {page === 'home' && (
          <>
            <Hero {...common} onOpenDonateModal={donate} />
            <WelcomeSection currentLang={lang} />
            <ActivitiesSection {...common} onOpenDonateModal={(program = GENERAL) => setDonatingTo(program)} />
          </>
        )}
        {page === 'about' && <AboutPage {...common} onOpenDonateModal={donate} />}
        {page === 'activities' && <ActivitiesPage {...common} onOpenDonateModal={donate} />}
        {page === 'donations' && (
          <Suspense fallback={<div className="min-h-screen" />}>
            <DonationsPage {...common} onOpenDonateModal={(program = GENERAL) => setDonatingTo(program)} />
          </Suspense>
        )}
        {page === 'gallery' && <Gallery t={t} lang={lang} />}
        {page === 'contact' && <ContactPage currentLang={lang} />}
      </main>
      <Footer {...common} onOpenDonateModal={donate} onLanguageChange={changeLanguage} />

      {donatingTo && <DonationModal t={t} program={donatingTo} onClose={() => setDonatingTo(null)} />}

      <button
        type="button"
        onClick={donate}
        aria-label={t.nav.donateNow}
        className="fixed bottom-6 left-6 z-40 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold text-xs sm:text-sm shadow-2xl shadow-pink-950 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer"
      >
        <Heart className="w-4 h-4 fill-white" aria-hidden />
        <span className="hidden sm:inline">Support Salem Canaan</span>
        <span className="sm:hidden">Donate</span>
      </button>
    </div>
  );
}
