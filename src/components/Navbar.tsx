import React, { useState } from 'react';
import { Logo } from './Logo';
import { Language, PageId } from '../types';
import { translations } from '../data/translations';
import {
  Globe,
  Heart,
  Menu,
  X,
  ShieldCheck,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

interface NavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  currentPage: PageId;
  onPageChange: (page: PageId) => void;
  onOpenDonateModal: () => void;
  donationCount: number;
  isAdmin?: boolean;
}

const LANGUAGES: { code: Language; name: string; nativeName: string; flag: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸', dir: 'ltr' },
  { code: 'am', name: 'Amharic', nativeName: 'አማርኛ', flag: '🇪🇹', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentLang,
  onLanguageChange,
  currentPage,
  onPageChange,
  onOpenDonateModal,
  donationCount,
  isAdmin = false,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const t = translations[currentLang];
  const isRtl = currentLang === 'ar';

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.aboutUs },
    { id: 'activities', label: t.nav.activities },
    { id: 'donations', label: t.nav.donations },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'contact', label: t.nav.contactUs },
  ];

  const handleNavClick = (id: PageId) => {
    onPageChange(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentLangObj = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <header
      id="main-navbar"
      className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#0f071ce0] border-b border-purple-900/30 transition-all duration-300"
    >
      {/* Top micro banner */}
      <div className="bg-gradient-to-r from-purple-950 via-fuchsia-950 to-rose-950 border-b border-purple-800/20 text-xs py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-slate-300">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs">
            <span className="inline-flex items-center gap-1 text-amber-400 font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.charitySub}</span>
            </span>
            <span className="hidden md:inline text-purple-400">•</span>
            <span className="hidden md:inline text-slate-400">Addis Ababa, Ethiopia</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <button
              id="nav-admin-quick-link"
              onClick={() => handleNavClick('admin')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full transition-all cursor-pointer ${
                currentPage === 'admin'
                  ? 'bg-amber-400 text-slate-950 font-bold shadow'
                  : isAdmin
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-600/70 hover:bg-emerald-900'
                  : 'bg-purple-900/60 hover:bg-purple-800 text-purple-200 border border-purple-700/50'
              }`}
              title={
                isAdmin
                  ? currentLang === 'ar'
                    ? 'لوحة الإدارة (مسجل الدخول)'
                    : 'Admin Panel (Logged In)'
                  : currentLang === 'ar'
                  ? 'دخول المسؤولين فقط'
                  : 'Admin Login (Staff Only)'
              }
            >
              {isAdmin && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />}
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.nav.adminPanel}</span>
              {isAdmin && (
                <span className="text-[10px] text-emerald-400 font-bold px-1 py-0.2 bg-emerald-900/80 rounded">
                  {currentLang === 'am' ? 'አስተዳዳሪ' : currentLang === 'ar' ? 'مسؤول' : 'Admin'}
                </span>
              )}
              {!isAdmin && donationCount > 0 && (
                <span className="bg-amber-500 text-slate-950 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                  {donationCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between min-h-[5.5rem] py-2">
          {/* Brand Logo - Enlarged & Prominent */}
          <Logo
            variant="horizontal"
            size="lg"
            onClick={() => handleNavClick('home')}
          />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-amber-300 bg-purple-950/70 border border-purple-700/40 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-purple-900/30'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-gradient-to-r from-amber-400 to-rose-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language Selector & Donate CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language Dropdown */}
            <div className="relative">
              <button
                id="language-selector-btn"
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-800/40 text-slate-200 text-sm font-medium transition-colors"
                aria-label="Select Language"
              >
                <Globe className="w-4 h-4 text-amber-400" />
                <span className="text-base leading-none">{currentLangObj.flag}</span>
                <span className="hidden xl:inline">{currentLangObj.nativeName}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {isLangDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsLangDropdownOpen(false)}
                  />
                  <div
                    className={`absolute ${
                      isRtl ? 'left-0' : 'right-0'
                    } mt-2 w-48 rounded-xl bg-[#170a2c] border border-purple-700/50 shadow-2xl p-1.5 z-50 backdrop-blur-2xl`}
                  >
                    <div className="text-[10px] uppercase font-bold tracking-wider text-purple-400 px-3 py-1.5">
                      Languages / اللغات
                    </div>
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        id={`lang-opt-${lang.code}`}
                        onClick={() => {
                          onLanguageChange(lang.code);
                          setIsLangDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                          currentLang === lang.code
                            ? 'bg-purple-900 text-amber-300 font-bold'
                            : 'text-slate-200 hover:bg-purple-950/80 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-base">{lang.flag}</span>
                          <span>{lang.nativeName}</span>
                        </span>
                        <span className="text-[11px] text-slate-400">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Donate Now Button */}
            <button
              id="nav-donate-cta-button"
              onClick={onOpenDonateModal}
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-600 to-rose-600 text-white font-semibold text-sm shadow-lg shadow-pink-900/30 hover:shadow-pink-700/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 overflow-hidden"
            >
              <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Heart className="w-4 h-4 fill-white text-white animate-pulse" />
              <span>{t.nav.donateNow}</span>
            </button>
          </div>

          {/* Mobile Menu Button & Mobile Language Selector */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile Lang Switch */}
            <button
              id="mobile-lang-quick-toggle"
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="p-2 rounded-lg bg-purple-950/80 border border-purple-800/40 text-slate-200 text-sm"
              aria-label="Language Toggle"
            >
              <span className="text-lg">{currentLangObj.flag}</span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl bg-purple-950/70 border border-purple-800/40 text-slate-200 hover:text-white"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-purple-900/40 bg-[#120624] px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-in slide-in-from-top duration-300"
        >
          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-purple-900/70 text-amber-300 font-bold border border-purple-700/50'
                      : 'text-slate-200 hover:bg-purple-950/50'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-amber-400" />}
                </button>
              );
            })}

            <button
              id="mobile-nav-admin"
              onClick={() => handleNavClick('admin')}
              className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                currentPage === 'admin'
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'text-purple-300 hover:bg-purple-950/50'
              }`}
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>{t.nav.adminPanel}</span>
              </span>
              <span className="text-xs bg-purple-900/80 px-2 py-0.5 rounded text-slate-300">
                Manage
              </span>
            </button>
          </div>

          {/* Languages Row in Mobile Menu */}
          <div className="pt-2 border-t border-purple-900/40">
            <div className="text-xs text-purple-300 font-semibold mb-2 px-1">
              Select Language / اختر اللغة
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    onLanguageChange(lang.code);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium border ${
                    currentLang === lang.code
                      ? 'bg-purple-900 text-amber-300 border-amber-400/50 font-bold'
                      : 'bg-purple-950/50 text-slate-300 border-purple-800/40'
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.nativeName}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile CTA */}
          <div className="pt-2">
            <button
              id="mobile-menu-donate-btn"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenDonateModal();
              }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-fuchsia-600 via-pink-600 to-rose-600 text-white font-bold text-center shadow-lg shadow-pink-900/40 flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5 fill-white" />
              <span>{t.nav.donateNow}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
