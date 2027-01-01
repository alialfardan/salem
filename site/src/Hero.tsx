import { type FC, useState } from 'react';
import { HERO_PHOTOS, type Language, NUMBERS, type Page, photoUrl } from './config.ts';
import { useSay } from './phrases.ts';
import { translations } from './translations.ts';
import ShinyText from './reactbits/ShinyText.tsx';
import StarBorder from './reactbits/StarBorder.tsx';
import mesob from './patterns/mesob.svg';
import { Tibeb } from './Tibeb.tsx';
import { PhotoSlider } from './PhotoSlider.tsx';
import { Logo } from './Logo.tsx';
import {
  Heart,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Camera,
  Users,
  GraduationCap,
} from 'lucide-react';

interface HeroProps {
  currentLang: Language;
  onPageChange: (page: Page) => void;
  onOpenDonateModal: () => void;
}

export const Hero: FC<HeroProps> = ({
  currentLang,
  onPageChange,
  onOpenDonateModal,
}) => {
  const t = translations[currentLang];
  const say = useSay();
  const [slide, setSlide] = useState(0);
  const isRtl = currentLang === 'ar';

  return (
    <section
      id="home-hero-section"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 bg-[#0d0618]"
    >
      {/* Background Photography & Atmospheric Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          key={HERO_PHOTOS[slide]}
          src={photoUrl(HERO_PHOTOS[slide], true)}
          alt=""
          className="w-full h-full object-cover object-center opacity-40 scale-105 filter brightness-75 contrast-125"
        />
        {/* Gradient overlays matching the luxury plum palette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0e0717]/90 via-[#150927]/85 to-[#0e0717]" />
        <div className="absolute inset-0 bg-radial-at-t from-purple-900/30 via-transparent to-transparent" />
      </div>

      {/* A mesob, the woven Ethiopian basket, seen from above around the emblem */}
      <img
        src={mesob}
        alt=""
        className="absolute top-32 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] sm:w-[1000px] max-w-none opacity-60 pointer-events-none [mask-image:radial-gradient(circle,#000_23%,rgba(0,0,0,0.28)_31%,transparent_66%)]"
      />

      {/* Subtle decorative celestial light rings */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Official Registered Emblem - Perfectly scaled and seamlessly unified with the website background */}
        <div className="flex flex-col items-center justify-center mb-6">
          <div className="relative group transition-transform duration-300 hover:scale-105">
            <Logo variant="icon-only" size="hero" />
          </div>
        </div>

        {/* Small trust eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-700/50 text-amber-300 text-xs sm:text-sm font-semibold tracking-wider mb-4 shadow-inner">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{say('BOLE BULBULA, WOREDA 12 • ADDIS ABABA, ETHIOPIA • REG. NO. 7455')}</span>
        </div>

        {/* Main Official Header Title */}
        <h1
          id="hero-header-title"
          className="font-heading text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide text-white leading-tight drop-shadow-[0_4px_24px_rgba(168,85,247,0.4)]"
        >
          {t.hero.heading}
        </h1>

        {/* Official Slogan Banner: "From Street To Strength!" */}
        <div className="mt-4 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/25 to-purple-500/20 border border-amber-400/40 text-amber-300 tracking-wider text-sm sm:text-lg font-extrabold shadow-lg">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <ShinyText text={t.hero.mottoBanner} color="#fcd34d" shineColor="#ffffff" speed={2.5} trigger="view" />
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
        </div>

        {/* Official Tagline: Empowering Mothers. Protecting Children. Building Dignified Futures. */}
        <div className="mt-2 text-xs sm:text-base font-bold text-pink-300 tracking-wide">
          {t.hero.taglineBanner}
        </div>

        {/* Motto Pill: TRUST • FAITH • LOVE */}
        <div className="mt-3 inline-flex items-center justify-center gap-3 px-5 py-1.5 rounded-full bg-purple-950/60 border border-purple-700/40 text-slate-300 tracking-[0.25em] text-[10px] sm:text-xs font-semibold">
          <span>{say('TRUST')}</span>
          <span className="text-pink-400">•</span>
          <span>{say('FAITH')}</span>
          <span className="text-pink-400">•</span>
          <span>{say('LOVE')}</span>
        </div>

        {/* Hero Section Sub-heading */}
        <p
          id="hero-subheading-text"
          className="mt-5 max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-normal antialiased"
        >
          {t.hero.subheading}
        </p>

        {/* Primary Call-to-Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <StarBorder
            id="hero-donate-primary-btn"
            onClick={onOpenDonateModal}
            color="#fde68a"
            backgroundColor="linear-gradient(to right, #c026d3, #db2777, #e11d48)"
            borderColor="rgba(253, 230, 138, 0.35)"
            textColor="#ffffff"
            radius={999}
            thickness={2}
            duration={7}
            style={{ padding: '1rem 2rem' }}
            className="w-full sm:w-auto font-bold text-base shadow-xl shadow-pink-950/60"
          >
            <span className="flex items-center justify-center gap-3">
              <Heart className="w-5 h-5 fill-white" aria-hidden />
              {t.hero.donateButton}
            </span>
          </StarBorder>

          <button
            id="hero-explore-programs-btn"
            onClick={() => onPageChange('activities')}
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-purple-950/80 hover:bg-purple-900/90 border border-purple-700/60 text-slate-100 font-semibold text-base hover:text-white transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer hover:border-purple-500"
          >
            <span>{t.hero.discoverPrograms}</span>
            <ArrowRight className={`w-4 h-4 text-amber-400 ${isRtl ? 'rotate-180' : ''}`} />
          </button>

          <button
            id="hero-view-gallery-btn"
            onClick={() => onPageChange('gallery')}
            className="w-full sm:w-auto px-6 py-4 rounded-full bg-slate-900/60 hover:bg-slate-800/80 border border-slate-700/60 text-slate-300 font-medium text-base hover:text-amber-300 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Camera className="w-4 h-4 text-purple-400" />
            <span>{t.hero.photoGallery}</span>
          </button>
        </div>

        <PhotoSlider t={t} index={slide} onChange={setSlide} />

        {/* Live Verified Field Impact Badges */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/30 backdrop-blur-sm flex flex-col items-center justify-center">
            <Users className="w-5 h-5 text-amber-400 mb-1" />
            <span className="text-xl sm:text-2xl font-bold text-white font-heading">
              {NUMBERS.mothers}
            </span>
            <span className="text-xs text-slate-300 mt-0.5">{NUMBERS.mothers} {t.hero.statMothers}</span>
          </div>

          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/30 backdrop-blur-sm flex flex-col items-center justify-center">
            <Heart className="w-5 h-5 text-pink-400 mb-1" />
            <span className="text-xl sm:text-2xl font-bold text-white font-heading">
              {NUMBERS.children}
            </span>
            <span className="text-xs text-slate-300 mt-0.5">{NUMBERS.children} {t.hero.statChildren}</span>
          </div>

          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/30 backdrop-blur-sm flex flex-col items-center justify-center">
            <GraduationCap className="w-5 h-5 text-emerald-400 mb-1" />
            <span className="text-xl sm:text-2xl font-bold text-white font-heading">
              {NUMBERS.childrenInSchool}
            </span>
            <span className="text-xs text-slate-300 mt-0.5">{NUMBERS.childrenInSchool} {t.hero.statEducation}</span>
          </div>

          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/30 backdrop-blur-sm flex flex-col items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-sky-400 mb-1" />
            <span className="text-base sm:text-lg font-bold text-white font-heading">
              {say('Reg. 7455')}
            </span>
            <span className="text-xs text-slate-300 mt-0.5">{t.hero.statTransparency}</span>
          </div>
        </div>
      </div>
      <Tibeb className="absolute bottom-0 z-10" />
    </section>
  );
};
