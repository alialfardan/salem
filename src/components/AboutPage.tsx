import React from 'react';
import { Language, PageId, CertificateItem } from '../types';
import { translations } from '../data/translations';
import { Logo } from './Logo';
import { CertificateSection } from './CertificateSection';
import {
  Eye,
  Target,
  Shield,
  Heart,
  Sparkles,
  MapPin,
  CheckCircle2,
  Users,
  Compass,
  TrendingUp,
  Globe2,
  HandHeart,
  GraduationCap,
  Baby,
} from 'lucide-react';

interface AboutPageProps {
  currentLang: Language;
  onPageChange: (page: PageId) => void;
  onOpenDonateModal: () => void;
  certificates?: CertificateItem[];
  isAdmin?: boolean;
  onAddCertificate?: (cert: CertificateItem) => void;
  onDeleteCertificate?: (id: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  currentLang,
  onPageChange,
  onOpenDonateModal,
  certificates = [],
  isAdmin = false,
  onAddCertificate,
  onDeleteCertificate,
}) => {
  const t = translations[currentLang];

  return (
    <div id="about-us-page" className="py-12 sm:py-20 bg-[#0e0717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="flex justify-center mb-6">
            <div className="transition-transform duration-300 hover:scale-105">
              <Logo variant="icon-only" size="lg" />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-700/50 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>Bole Bulbula, Woreda 12 • Addis Ababa, Ethiopia</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-wide">
            {t.about.headerTitle}
          </h1>

          <div className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-purple-500/20 border border-amber-400/40 text-amber-300 text-sm sm:text-base font-extrabold">
            <span>{t.motto}</span>
          </div>

          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 mx-auto mt-6 mb-6 rounded-full" />

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
            {t.about.intro}
          </p>
        </div>

        {/* Legal Registration & Official Partnership Card */}
        <div className="mb-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-950/80 via-slate-900/90 to-purple-950/80 border border-purple-700/50 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">
                Official Government Registration
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mt-0.5">
                {t.regNumber}
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                {t.about.regNotice}
              </p>
            </div>
          </div>
          <button
            onClick={() => onPageChange('contactUs')}
            className="shrink-0 px-6 py-3 rounded-full bg-purple-900/60 hover:bg-purple-800 border border-purple-600 text-white text-sm font-semibold transition-all"
          >
            {t.nav.contactUs}
          </button>
        </div>

        {/* Certificate Section: Official Legal Certifications & Accreditations */}
        <CertificateSection
          currentLang={currentLang}
          certificates={certificates}
          isAdmin={isAdmin}
          onAddCertificate={onAddCertificate}
          onDeleteCertificate={onDeleteCertificate}
        />

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 mt-16">
          {/* Mission */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#1b0a33] to-[#140827] border border-pink-700/40 shadow-xl relative overflow-hidden">
            <div className="w-14 h-14 rounded-2xl bg-pink-400/15 border border-pink-400/40 flex items-center justify-center text-pink-400 mb-6">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-4">
              {t.about.missionTitle}
            </h3>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              {t.about.missionDesc}
            </p>
          </div>

          {/* Vision */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#1b0a33] to-[#140827] border border-amber-700/40 shadow-xl relative overflow-hidden">
            <div className="w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-400/40 flex items-center justify-center text-amber-400 mb-6">
              <Eye className="w-7 h-7" />
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-4">
              {t.about.visionTitle}
            </h3>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              {t.about.visionDesc}
            </p>
          </div>
        </div>

        {/* Our Current Focus & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Current Focus */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-[#160a2c] border border-purple-800/50 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-700/50 text-pink-300 text-xs font-semibold tracking-wider uppercase mb-4">
                <Compass className="w-4 h-4 text-pink-400" />
                <span>{t.about.currentFocusTitle}</span>
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-4">
                Targeted Community Support in Bole Bulbula
              </h3>
              <p className="text-slate-300 text-base leading-relaxed mb-6">
                {t.about.currentFocusDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-purple-900/60 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Mothers raising children alone</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Mothers dependent on begging</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Childcare & schooling integration</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Vocational & livelihood support</span>
              </div>
            </div>
          </div>

          {/* Philosophy: From Assistance to Empowerment */}
          <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#240b45] to-[#120623] border border-pink-600/40 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-pink-500/20 border border-pink-500/40 flex items-center justify-center text-pink-400 mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white mb-4">
                {t.about.philosophyTitle}
              </h3>
              <blockquote className="text-base sm:text-lg text-amber-200/90 italic leading-relaxed border-l-4 border-amber-400 pl-4 my-4">
                {t.about.philosophyDesc}
              </blockquote>
            </div>

            <div className="mt-6 pt-6 border-t border-purple-800/40 text-xs text-slate-300">
              Sustainable pathways created through education, market-linked skills, and continuous support.
            </div>
          </div>
        </div>

        {/* Verified Field Impact Numbers */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#190831] via-[#15072a] to-[#110521] border border-purple-700/50 shadow-2xl mb-16">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-amber-400">
              Field Verification & Results
            </span>
            <h3 className="font-heading text-3xl font-bold text-white mt-2">
              {t.about.impactTitle}
            </h3>
            <p className="text-slate-300 text-sm sm:text-base mt-2">
              {t.about.impactDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-purple-950/50 border border-purple-800/40 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-amber-400/15 text-amber-400 flex items-center justify-center mb-4">
                <Users className="w-7 h-7" />
              </div>
              <span className="text-4xl font-extrabold text-white font-heading">150</span>
              <span className="text-lg font-bold text-amber-300 mt-2">{t.about.impactMothers}</span>
              <p className="text-xs text-slate-400 mt-2">
                Mothers identified in collaboration with local authorities for livelihood pathways.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-purple-950/50 border border-purple-800/40 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-pink-400/15 text-pink-400 flex items-center justify-center mb-4">
                <Baby className="w-7 h-7" />
              </div>
              <span className="text-4xl font-extrabold text-white font-heading">318</span>
              <span className="text-lg font-bold text-pink-300 mt-2">{t.about.impactChildren}</span>
              <p className="text-xs text-slate-400 mt-2">
                Children protected from street hardships with nurturing daycare and safe environments.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-purple-950/50 border border-purple-800/40 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-emerald-400/15 text-emerald-400 flex items-center justify-center mb-4">
                <GraduationCap className="w-7 h-7" />
              </div>
              <span className="text-4xl font-extrabold text-white font-heading">38</span>
              <span className="text-lg font-bold text-emerald-300 mt-2">{t.about.impactEducation}</span>
              <p className="text-xs text-slate-400 mt-2">
                Vulnerable children actively supported to enter, attend, and remain in formal schooling.
              </p>
            </div>
          </div>

          <p className="text-center text-slate-400 text-sm mt-8">
            {t.about.impactNote}
          </p>
        </div>

        {/* Our Future & Long-Term Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 sm:p-10 rounded-3xl bg-[#150a2b] border border-purple-800/40 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-400/15 text-sky-400 flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white mb-4">
                {t.about.futureTitle}
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                {t.about.futureDesc}
              </p>
            </div>
            <div className="mt-6 pt-6 border-t border-purple-900/60 flex items-center gap-3 text-sky-300 text-xs font-semibold">
              <Globe2 className="w-4 h-4" />
              <span>Addis Ababa • Nationwide Ethiopia • Across Africa</span>
            </div>
          </div>

          {/* Work With Us */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#240c42] to-[#160729] border border-amber-500/40 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-400/15 text-amber-400 flex items-center justify-center mb-6">
                <HandHeart className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-white mb-4">
                {t.about.workWithUsTitle}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                {t.about.workWithUsDesc}
              </p>
              <div className="p-4 rounded-2xl bg-amber-400/10 border border-amber-400/30 text-amber-300 font-bold text-center text-sm sm:text-base">
                {t.about.workWithUsCall}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-purple-800/40 flex flex-wrap gap-4">
              <button
                onClick={() => onPageChange('contactUs')}
                className="flex-1 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-pink-600 hover:from-amber-400 hover:to-pink-500 text-white font-bold text-sm shadow-lg transition-all"
              >
                {t.nav.contactUs}
              </button>
              <button
                onClick={onOpenDonateModal}
                className="flex-1 px-6 py-3 rounded-full bg-purple-950 hover:bg-purple-900 border border-purple-700 text-slate-100 font-semibold text-sm transition-all"
              >
                {t.nav.donateNow}
              </button>
            </div>
          </div>
        </div>

        {/* Core Principles: Trust • Faith • Love */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#140926] border border-purple-800/40 shadow-2xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-pink-400">
              Guiding Principles
            </span>
            <h3 className="font-heading text-3xl font-bold text-white mt-2">
              {t.about.coreValuesTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-purple-950/40 border border-purple-850/50">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-amber-400" />
                <h4 className="font-heading text-xl font-bold text-white">
                  {t.welcome.values.trustTitle}
                </h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {t.welcome.values.trustDesc}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-purple-950/40 border border-purple-850/50">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-purple-400" />
                <h4 className="font-heading text-xl font-bold text-white">
                  {t.welcome.values.faithTitle}
                </h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {t.welcome.values.faithDesc}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-purple-950/40 border border-purple-850/50">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-6 h-6 text-rose-400" />
                <h4 className="font-heading text-xl font-bold text-white">
                  {t.welcome.values.loveTitle}
                </h4>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                {t.welcome.values.loveDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
