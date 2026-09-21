import React from 'react';
import { Language, PageId, ProgramImages, ProgramKey } from '../types';
import { translations } from '../data/translations';
import { DEFAULT_PROGRAM_IMAGES } from '../data/initialData';
import {
  Baby,
  GraduationCap,
  Briefcase,
  Shield,
  Users,
  ArrowRight,
  Camera,
  ShieldCheck,
  Sparkles,
  Compass,
} from 'lucide-react';

interface ActivitiesSectionProps {
  currentLang: Language;
  onPageChange: (page: PageId) => void;
  onOpenDonateModal: () => void;
  programImages?: ProgramImages;
  onChangeProgramImage?: (programKey: ProgramKey) => void;
  isAdmin?: boolean;
}

export const ActivitiesSection: React.FC<ActivitiesSectionProps> = ({
  currentLang,
  onPageChange,
  onOpenDonateModal,
  programImages,
  onChangeProgramImage,
  isAdmin = false,
}) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ar';

  const programs: Array<{
    id: string;
    key: ProgramKey;
    title: string;
    desc: string;
    icon: React.ReactNode;
    tag: string;
    number: string;
    image: string;
  }> = [
    {
      id: 'childcare',
      key: 'childcare',
      number: '01',
      title: t.activities.items.childcareTitle,
      desc: t.activities.items.childcareDesc,
      icon: <Baby className="w-6 h-6 text-pink-400" />,
      tag: 'Nurturing & Safety',
      image: programImages?.childcare || DEFAULT_PROGRAM_IMAGES.childcare,
    },
    {
      id: 'education',
      key: 'education',
      number: '02',
      title: t.activities.items.educationTitle,
      desc: t.activities.items.educationDesc,
      icon: <GraduationCap className="w-6 h-6 text-emerald-400" />,
      tag: 'School Access & Retention',
      image: programImages?.education || DEFAULT_PROGRAM_IMAGES.education,
    },
    {
      id: 'economic-empowerment',
      key: 'economicEmpowerment',
      number: '03',
      title: t.activities.items.economicEmpowermentTitle,
      desc: t.activities.items.economicEmpowermentDesc,
      icon: <Briefcase className="w-6 h-6 text-amber-400" />,
      tag: 'Vocational & Livelihood',
      image: programImages?.economicEmpowerment || DEFAULT_PROGRAM_IMAGES.economicEmpowerment,
    },
    {
      id: 'women-protection',
      key: 'womenProtection',
      number: '04',
      title: t.activities.items.womenProtectionTitle,
      desc: t.activities.items.womenProtectionDesc,
      icon: <Shield className="w-6 h-6 text-purple-400" />,
      tag: 'Dignity & Prevention',
      image: programImages?.womenProtection || DEFAULT_PROGRAM_IMAGES.womenProtection,
    },
    {
      id: 'youth-community',
      key: 'youthCommunity',
      number: '05',
      title: t.activities.items.youthCommunityTitle,
      desc: t.activities.items.youthCommunityDesc,
      icon: <Users className="w-6 h-6 text-sky-400" />,
      tag: 'Independence & Inclusion',
      image: programImages?.youthCommunity || DEFAULT_PROGRAM_IMAGES.youthCommunity,
    },
  ];

  return (
    <section id="activities-section" className="py-20 bg-[#0e0717] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-700/50 text-pink-300 text-xs uppercase tracking-widest font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>5 Pillars of Impact • Addis Ababa</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-wide">
              {t.activities.heading}
            </h2>
            <p className="mt-2 text-slate-300 max-w-xl text-sm sm:text-base">
              {t.activities.subheading}
            </p>
          </div>

          <div className="mt-6 md:mt-0 flex items-center gap-3">
            {isAdmin && onChangeProgramImage && (
              <button
                onClick={() => onChangeProgramImage('childcare')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-purple-950/90 border border-amber-500/60 text-amber-300 hover:text-white hover:bg-purple-900 transition-colors cursor-pointer shadow"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  {currentLang === 'am'
                    ? 'አስተዳዳሪ፡ የፕሮግራም ፎቶዎችን ይለውጡ'
                    : currentLang === 'ar'
                    ? 'إدارة: تغيير صور البرامج'
                    : 'Admin: Upload Program Photos'}
                </span>
              </button>
            )}

            <button
              onClick={() => onPageChange('activities')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
            >
              <span>{t.activities.viewAll}</span>
              <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* Current Focus Banner */}
        <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-950/70 via-slate-900/80 to-purple-950/70 border border-purple-800/40 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-amber-400">
                {t.activities.currentFocusTitle}
              </span>
              <p className="text-sm sm:text-base text-slate-200 mt-1 leading-relaxed">
                {t.activities.currentFocusDesc}
              </p>
            </div>
          </div>
          <div className="shrink-0 text-center md:text-right">
            <span className="text-xs text-slate-400 block">{t.activities.philosophyTitle}</span>
            <span className="text-xs sm:text-sm font-bold text-pink-300 max-w-xs block mt-1">
              "{t.activities.philosophyDesc}"
            </span>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((act) => (
            <div
              key={act.id}
              id={`activity-card-${act.id}`}
              className="group flex flex-col rounded-2xl bg-[#170a2c] border border-purple-900/40 hover:border-purple-600/60 overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-1.5"
            >
              {/* Photo & Change Button */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={act.image}
                  alt={act.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#170a2c] via-transparent to-transparent" />
                
                {/* Number Badge & Tag */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-400 text-purple-950 shadow">
                    {act.number}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/90 text-amber-300 border border-purple-700/50 backdrop-blur-md">
                    {act.tag}
                  </span>
                </div>

                {/* Change cover photo - Strictly for ADMIN only */}
                {isAdmin && onChangeProgramImage && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onChangeProgramImage(act.key);
                    }}
                    title="Admin: Change cover image"
                    className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-purple-950 text-amber-300 border border-amber-400/60 text-xs font-medium backdrop-blur-md shadow-lg transition-all cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Change</span>
                  </button>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-xl bg-purple-950/70 border border-purple-800/40 shrink-0">
                      {act.icon}
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                      {act.title}
                    </h3>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {act.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-purple-900/40 flex items-center justify-between mt-auto">
                  <button
                    onClick={() => onPageChange('activities')}
                    className="text-xs font-semibold text-pink-400 hover:text-pink-300 transition-colors flex items-center gap-1"
                  >
                    <span>{t.activities.learnMore}</span>
                    <ArrowRight className={`w-3 h-3 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>

                  <button
                    onClick={onOpenDonateModal}
                    className="px-3 py-1.5 rounded-full bg-purple-950/80 hover:bg-purple-900 border border-purple-700/50 text-xs font-medium text-slate-200 hover:text-white transition-colors"
                  >
                    {t.activities.supportThis}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
