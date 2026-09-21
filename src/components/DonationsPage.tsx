import React, { useState } from 'react';
import { Language, PageId, DonationRecord, SponsorProfile } from '../types';
import { translations } from '../data/translations';
import { SPONSOR_PROFILES, BANK_DETAILS } from '../data/initialData';
import {
  Heart,
  DollarSign,
  Users,
  Share2,
  CheckCircle2,
  ShieldCheck,
  Building,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';

interface DonationsPageProps {
  currentLang: Language;
  onPageChange: (page: PageId) => void;
  onOpenDonateModal: (program?: string) => void;
  onDonationSuccess: (donation: DonationRecord) => void;
}

export const DonationsPage: React.FC<DonationsPageProps> = ({
  currentLang,
  onPageChange,
  onOpenDonateModal,
  onDonationSuccess,
}) => {
  const t = translations[currentLang];
  const isRtl = currentLang === 'ar';
  const [selectedSponsor, setSelectedSponsor] = useState<SponsorProfile | null>(null);
  const [copiedBank, setCopiedBank] = useState(false);

  const waysToHelp = [
    {
      id: 'monetary',
      title: t.donations.monetaryTitle,
      desc: t.donations.monetaryDesc,
      icon: <DollarSign className="w-8 h-8 text-amber-400" />,
      actionText: 'Make a Direct Contribution',
      badge: 'Immediate Relief',
      onClick: () => onOpenDonateModal('Where Needed Most'),
    },
    {
      id: 'sponsor',
      title: t.donations.sponsorTitle,
      desc: t.donations.sponsorDesc,
      icon: <Users className="w-8 h-8 text-pink-400" />,
      actionText: 'Browse Families & Children',
      badge: 'Continuous Stability',
      onClick: () => {
        const el = document.getElementById('sponsor-profiles-section');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
    },
    {
      id: 'volunteer',
      title: t.donations.volunteerTitle,
      desc: t.donations.volunteerDesc,
      icon: <Share2 className="w-8 h-8 text-purple-400" />,
      actionText: 'Volunteer & Share Our Story',
      badge: 'Advocacy & Community',
      onClick: () => onPageChange('contact'),
    },
  ];

  return (
    <div id="donations-and-support-page" className="py-12 sm:py-20 bg-[#0e0717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-950/70 border border-pink-700/40 text-pink-300 text-xs font-semibold tracking-widest uppercase mb-4">
            <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
            <span>Make a Direct Impact in Addis Ababa</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-wide">
            {t.donations.headerTitle}
          </h1>

          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 mx-auto mt-4 mb-8 rounded-full" />

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
            {t.donations.intro}
          </p>
        </div>

        {/* Ways to Help Grid */}
        <div className="mb-20">
          <h2 className="text-center font-heading text-2xl sm:text-3xl font-bold text-white mb-10">
            {t.donations.waysToHelpTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {waysToHelp.map((item) => (
              <div
                key={item.id}
                id={`way-card-${item.id}`}
                className="p-8 rounded-3xl bg-gradient-to-b from-[#180a2f] to-[#120623] border border-purple-800/40 hover:border-pink-500/50 transition-all duration-300 shadow-2xl flex flex-col justify-between group hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3.5 rounded-2xl bg-purple-900/60 border border-purple-700/50 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-950 text-amber-300 border border-purple-700/40">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3">
                    {item.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <button
                  onClick={item.onClick}
                  className="w-full py-3.5 rounded-xl bg-purple-900/50 hover:bg-gradient-to-r hover:from-fuchsia-600 hover:to-rose-600 text-slate-200 hover:text-white border border-purple-700/50 hover:border-transparent text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>{item.actionText}</span>
                  <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Electronic Donation Banner */}
        <div className="mb-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-purple-950 via-[#210c3b] to-rose-950 border border-purple-700/50 shadow-2xl relative overflow-hidden text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs uppercase tracking-widest text-amber-300 font-bold flex items-center gap-2 justify-center sm:justify-start">
              <Sparkles className="w-4 h-4" />
              <span>Instant • Safe • Transparent</span>
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
              Give Hope Today With Safe Electronic Payment
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every single dollar, euro, or birr is accounted for and translates directly into nutritious meals, shelter assistance, and schooling in Addis Ababa.
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-3">
            <button
              onClick={() => onOpenDonateModal('Where Needed Most')}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold text-base shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Heart className="w-5 h-5 fill-white" />
              <span>Open Donation Portal</span>
            </button>
            <span className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Tax receipt generated instantly</span>
            </span>
          </div>
        </div>

        {/* Sponsor a Family / Child Profiles Section */}
        <div id="sponsor-profiles-section" className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.25em] text-pink-400 font-bold">
              Direct Sponsorship Program
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mt-2">
              Sponsor a Vulnerable Child or Mother
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Continuous monthly sponsorship brings permanent stability, food security, and education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SPONSOR_PROFILES.map((profile) => (
              <div
                key={profile.id}
                id={`sponsor-profile-${profile.id}`}
                className="flex flex-col rounded-3xl bg-[#15092a] border border-purple-800/50 overflow-hidden shadow-2xl transition-all duration-300 hover:border-pink-500/50"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={profile.imageUrl}
                    alt={profile.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#15092a] via-transparent to-transparent" />
                  {profile.urgent && (
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider bg-rose-600 text-white shadow-lg">
                      Urgent Need
                    </span>
                  )}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/90 text-amber-300 border border-purple-700/50">
                    {profile.role.toUpperCase()}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white">
                      {profile.name}
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      {profile.story}
                    </p>

                    <div className="mt-4 pt-3 border-t border-purple-900/40">
                      <span className="text-[11px] font-semibold text-pink-300 uppercase tracking-wider block mb-2">
                        Crucial Monthly Needs:
                      </span>
                      <ul className="space-y-1 text-xs text-slate-300">
                        {profile.needs.map((n, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>{n}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-purple-900/40">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="text-slate-400">Monthly Goal</span>
                      <span className="font-bold text-emerald-400 font-heading text-sm">
                        ${profile.monthlyGoal} / month
                      </span>
                    </div>

                    <button
                      onClick={() => onOpenDonateModal(`Sponsorship: ${profile.name}`)}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-fuchsia-600 to-rose-600 hover:brightness-110 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-white" />
                      <span>Sponsor {profile.name.split(' ')[0]}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Banking and Wire Transfer Reference Details */}
        <div className="p-8 rounded-3xl bg-[#140827] border border-purple-800/40 shadow-xl max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-2xl bg-purple-900/60 text-amber-400">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-white">
                Official Bank Wire & Telebirr Credentials
              </h3>
              <p className="text-xs text-slate-400">
                Direct bank accounts for wire transfers and large donations in Ethiopia.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-850/50 space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-amber-300 font-bold">{BANK_DETAILS.bankName}</div>
                <span className="text-[10px] bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full font-semibold">
                  {currentLang === 'ar' ? 'حساب التبرع' : currentLang === 'am' ? 'የልገሳ ሂሳብ' : 'Donate Account'}
                </span>
              </div>
              <div>Account Name: <span className="text-white font-medium">{BANK_DETAILS.accountName}</span></div>
              <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-purple-900/50 border border-purple-800/60">
                <div>
                  <span className="text-[10px] text-slate-400 block">{currentLang === 'ar' ? 'رقم الحساب' : 'Account No'}:</span>
                  <span className="text-white font-mono font-bold text-sm tracking-wider">{BANK_DETAILS.accountNumber}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(BANK_DETAILS.accountNumber);
                    setCopiedBank(true);
                    setTimeout(() => setCopiedBank(false), 2000);
                  }}
                  className="px-2.5 py-1 rounded bg-amber-400 hover:bg-amber-300 text-purple-950 font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer shadow shrink-0"
                >
                  {copiedBank ? (
                    <>
                      <Check className="w-3 h-3 text-purple-950" />
                      <span>{currentLang === 'ar' ? 'تم النسخ!' : 'Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-purple-950" />
                      <span>{currentLang === 'ar' ? 'نسخ' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="text-xs text-slate-300">
                SWIFT Code: <span className="text-white font-mono font-bold">{BANK_DETAILS.swiftCode}</span>
              </div>
              <div className="text-xs text-slate-300">
                Branch: <span className="text-slate-200">{BANK_DETAILS.branch}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/40 space-y-1.5">
              <div className="text-emerald-300 font-bold">Ethiopian Mobile Payment (Telebirr)</div>
              <div>Merchant Code: <span className="text-white font-mono font-bold">{BANK_DETAILS.telebirrMerchant}</span></div>
              <div>Official Phone: <span className="text-white font-mono font-bold">{BANK_DETAILS.telebirrPhone}</span></div>
              <div>CBE Birr Account: <span className="text-white font-mono font-bold">{BANK_DETAILS.cbeBirrAccount}</span></div>
              <div className="text-[11px] text-slate-400">Instant notification & automated receipt upon SMS confirmation.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
