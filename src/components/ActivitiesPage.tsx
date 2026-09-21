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
  Compass,
  Sparkles,
  ArrowRight,
  Camera,
  ShieldCheck,
  CheckCircle2,
  Heart,
} from 'lucide-react';

interface ActivitiesPageProps {
  currentLang: Language;
  onPageChange: (page: PageId) => void;
  onOpenDonateModal: () => void;
  programImages?: ProgramImages;
  onChangeProgramImage?: (programKey: ProgramKey) => void;
  isAdmin?: boolean;
}

export const ActivitiesPage: React.FC<ActivitiesPageProps> = ({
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
    number: string;
    title: string;
    desc: string;
    icon: React.ReactNode;
    tag: string;
    location: string;
    image: string;
    points: string[];
  }> = [
    {
      id: 'childcare',
      key: 'childcare',
      number: '01',
      title: t.activities.items.childcareTitle,
      desc: t.activities.items.childcareDesc,
      icon: <Baby className="w-8 h-8 text-pink-400" />,
      tag: 'Safe & Nurturing Care',
      location: 'Bole Bulbula Daycare Hub, Addis Ababa',
      image: programImages?.childcare || DEFAULT_PROGRAM_IMAGES.childcare,
      points: [
        'Safe, supervised daytime care while mothers are at work or training',
        'Balanced nutrition, daily warm meals, and health monitoring',
        'Early childhood cognitive stimulation and social development',
      ],
    },
    {
      id: 'education',
      key: 'education',
      number: '02',
      title: t.activities.items.educationTitle,
      desc: t.activities.items.educationDesc,
      icon: <GraduationCap className="w-8 h-8 text-emerald-400" />,
      tag: 'School Access & Retention',
      location: 'Community Centers & Partner Public Schools',
      image: programImages?.education || DEFAULT_PROGRAM_IMAGES.education,
      points: [
        'School enrollment, fee coverage, backpacks, and uniforms',
        'Dedicated after-school tutoring and reading retention circles',
        'Mentorship preventing dropout and street labor vulnerability',
      ],
    },
    {
      id: 'economic-empowerment',
      key: 'economicEmpowerment',
      number: '03',
      title: t.activities.items.economicEmpowermentTitle,
      desc: t.activities.items.economicEmpowermentDesc,
      icon: <Briefcase className="w-8 h-8 text-amber-400" />,
      tag: 'Vocational & Financial Independence',
      location: 'SCCO Women Livelihood Center',
      image: programImages?.economicEmpowerment || DEFAULT_PROGRAM_IMAGES.economicEmpowerment,
      points: [
        'Vocational training: tailoring, textile weaving, and food preparation',
        'Life skills, financial literacy, and savings cooperatives',
        'Micro-grants and direct linkages with local employment opportunities',
      ],
    },
    {
      id: 'women-protection',
      key: 'womenProtection',
      number: '04',
      title: t.activities.items.womenProtectionTitle,
      desc: t.activities.items.womenProtectionDesc,
      icon: <Shield className="w-8 h-8 text-purple-400" />,
      tag: 'Dignity & Violence Prevention',
      location: 'Bole Bulbula Woreda 12',
      image: programImages?.womenProtection || DEFAULT_PROGRAM_IMAGES.womenProtection,
      points: [
        'Psycho-social counselling and emergency relief for vulnerable women',
        'Legal rights awareness and gender-based violence prevention workshops',
        'Collaborative referral pathways with Women & Children Affairs Office',
      ],
    },
    {
      id: 'youth-community',
      key: 'youthCommunity',
      number: '05',
      title: t.activities.items.youthCommunityTitle,
      desc: t.activities.items.youthCommunityDesc,
      icon: <Users className="w-8 h-8 text-sky-400" />,
      tag: 'Community Independence & Support',
      location: 'Addis Ababa Field Operations',
      image: programImages?.youthCommunity || DEFAULT_PROGRAM_IMAGES.youthCommunity,
      points: [
        'Empowering at-risk youth with vocational apprenticeships and life skills',
        'Specialized home-based and mobility assistance for persons with disabilities',
        'Community care networks and nutritional assistance for vulnerable elders',
      ],
    },
  ];

  return (
    <div id="activities-and-programs-page" className="py-12 sm:py-20 bg-[#0e0717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-700/50 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Official Program Portfolio • Reg. No. 7455</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-wide">
            {t.activities.heading}
          </h1>

          <div className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-purple-500/20 border border-amber-400/40 text-amber-300 text-sm sm:text-base font-extrabold">
            <span>{t.motto}</span>
          </div>

          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 mx-auto mt-6 mb-6 rounded-full" />

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
            {t.activities.subheading}
          </p>
        </div>

        {/* Focus & Philosophy Banner */}
        <div className="mb-16 p-8 rounded-3xl bg-gradient-to-br from-[#1c0a36] via-[#140827] to-[#100520] border border-purple-700/40 shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-amber-400 mb-2">
              <Compass className="w-4 h-4" />
              <span>{t.activities.currentFocusTitle}</span>
            </div>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              {t.activities.currentFocusDesc}
            </p>
          </div>

          <div className="border-t md:border-t-0 md:border-l border-purple-800/40 pt-6 md:pt-0 md:pl-8 flex flex-col justify-center">
            <div className="text-xs uppercase tracking-widest font-bold text-pink-400 mb-2">
              {t.activities.philosophyTitle}
            </div>
            <blockquote className="text-base sm:text-lg text-amber-200/90 italic leading-relaxed border-l-2 border-amber-400 pl-3">
              "{t.activities.philosophyDesc}"
            </blockquote>
          </div>
        </div>

        {/* 5 Programs Detailed List */}
        <div className="space-y-16">
          {programs.map((prog, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={prog.id}
                id={`detailed-program-${prog.id}`}
                className={`p-6 sm:p-10 rounded-3xl bg-[#150929] border border-purple-800/40 shadow-2xl flex flex-col lg:flex-row gap-8 lg:gap-12 items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2 overflow-hidden rounded-2xl shadow-xl relative group">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#150929] via-transparent to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-md text-xs font-mono font-bold bg-amber-400 text-purple-950 shadow">
                      {prog.number}
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-purple-950/90 text-amber-300 border border-purple-700/50 backdrop-blur-md">
                      {prog.tag}
                    </span>
                  </div>

                  {/* Admin Change Button */}
                  {isAdmin && onChangeProgramImage && (
                    <button
                      type="button"
                      onClick={() => onChangeProgramImage(prog.key)}
                      title="Admin: Change cover image"
                      className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-purple-950 text-amber-300 border border-amber-400/60 text-xs font-medium backdrop-blur-md shadow-lg transition-all cursor-pointer"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>Change Photo</span>
                    </button>
                  )}

                  <div className="absolute bottom-4 left-4 text-xs text-slate-300 flex items-center gap-1.5">
                    <span>📍 {prog.location}</span>
                  </div>
                </div>

                {/* Text Content */}
                <div className="w-full lg:w-1/2 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2.5 rounded-xl bg-purple-950/80 border border-purple-800/40">
                        {prog.icon}
                      </div>
                      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                        {prog.title}
                      </h2>
                    </div>

                    <p className="text-slate-200 text-base sm:text-lg leading-relaxed mb-6">
                      {prog.desc}
                    </p>

                    <div className="space-y-3 mb-8">
                      {prog.points.map((point, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-300">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-purple-800/40 flex flex-wrap items-center gap-4">
                    <button
                      onClick={onOpenDonateModal}
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold text-sm shadow-lg flex items-center gap-2 cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-white" />
                      <span>{t.activities.supportThis}</span>
                    </button>

                    <button
                      onClick={() => onPageChange('contactUs')}
                      className="px-5 py-3 rounded-full bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 text-slate-200 hover:text-white text-sm font-semibold transition-colors"
                    >
                      {t.nav.contactUs}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
