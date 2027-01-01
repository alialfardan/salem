import { useEffect, useState } from 'react';
import type { Language, Page } from './config.ts';
import { Gallery } from './Gallery.tsx';
import { Home } from './Home.tsx';
import { Footer, Navbar } from './Layout.tsx';
import { pageFromHash, pickLanguage } from './links.ts';
import { About, Activities, Contact, Donations } from './Pages.tsx';
import { translations } from './translations.ts';

const STORAGE_KEY = 'scco-language';
const VIEWS = { home: Home, about: About, activities: Activities, donations: Donations, gallery: Gallery, contact: Contact };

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

  const View = VIEWS[page];
  return (
    <div className="min-h-screen flex flex-col bg-[#0d0618] text-slate-100 font-sans antialiased">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:top-2 focus:start-2 focus:px-4 focus:py-3 focus:rounded-lg focus:bg-amber-400 focus:text-purple-950 focus:font-bold">
        {t.ui.skip}
      </a>
      <Navbar t={t} lang={lang} page={page} onLanguage={changeLanguage} />
      <main id="main" tabIndex={-1} className="flex-grow outline-none">
        <View t={t} lang={lang} />
      </main>
      <Footer t={t} lang={lang} onLanguage={changeLanguage} />
    </div>
  );
}
