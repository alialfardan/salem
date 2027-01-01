import type { CSSProperties, FC } from 'react';
import type { Language } from './config.ts';
import SpotlightCard from './reactbits/SpotlightCard.tsx';
import { translations } from './translations.ts';
import { Shield, Sparkles, HeartHandshake, MapPin } from 'lucide-react';

const VALUE_CARD = {
  '--spotlight-card-surface': '#1d0d36',
  '--spotlight-card-border': 'rgba(107, 33, 168, 0.5)',
} as CSSProperties;

interface WelcomeSectionProps {
  currentLang: Language;
}

export const WelcomeSection: FC<WelcomeSectionProps> = ({ currentLang }) => {
  const t = translations[currentLang];

  return (
    <section id="welcome-section" className="py-20 bg-[#120722] relative overflow-hidden border-t border-purple-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/50 border border-purple-700/40 text-pink-300 text-xs font-semibold tracking-wider uppercase mb-4">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>Addis Ababa Grassroots Mission</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-wide">
            {t.welcome.title}
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 mx-auto mt-4 rounded-full" />

          {/* Welcome Text from Prompt */}
          <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
            {t.welcome.intro}
          </p>
        </div>

        {/* Core Values Section */}
        <div className="mt-16">
          <h3 className="text-center text-sm font-semibold uppercase tracking-[0.25em] text-amber-400/90 mb-10">
            {t.welcome.coreValuesHeading}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Value 1: Trust */}
            <SpotlightCard
              id="value-card-trust"
              spotlightColor="#fbbf24"
              intensity={0.28}
              borderGlow={1}
              className="group"
              style={VALUE_CARD}
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7" />
              </div>
              <h4 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3 flex items-center gap-2">
                <span>{t.welcome.values.trustTitle}</span>
                <span className="text-xs text-amber-400 font-normal tracking-normal border border-amber-400/30 px-2 py-0.5 rounded-full">
                  Transparency
                </span>
              </h4>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t.welcome.values.trustDesc}
              </p>
            </SpotlightCard>

            {/* Value 2: Faith */}
            <SpotlightCard
              id="value-card-faith"
              spotlightColor="#c084fc"
              intensity={0.28}
              borderGlow={1}
              className="group"
              style={VALUE_CARD}
            >
              <div className="w-14 h-14 rounded-2xl bg-purple-400/10 border border-purple-400/30 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7" />
              </div>
              <h4 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3 flex items-center gap-2">
                <span>{t.welcome.values.faithTitle}</span>
                <span className="text-xs text-purple-400 font-normal tracking-normal border border-purple-400/30 px-2 py-0.5 rounded-full">
                  Hope & Vision
                </span>
              </h4>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t.welcome.values.faithDesc}
              </p>
            </SpotlightCard>

            {/* Value 3: Love */}
            <SpotlightCard
              id="value-card-love"
              spotlightColor="#fb7185"
              intensity={0.28}
              borderGlow={1}
              className="group"
              style={VALUE_CARD}
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-400/10 border border-rose-400/30 flex items-center justify-center text-rose-400 mb-6 group-hover:scale-110 transition-transform">
                <HeartHandshake className="w-7 h-7" />
              </div>
              <h4 className="font-heading text-xl sm:text-2xl font-bold text-white mb-3 flex items-center gap-2">
                <span>{t.welcome.values.loveTitle}</span>
                <span className="text-xs text-rose-400 font-normal tracking-normal border border-rose-400/30 px-2 py-0.5 rounded-full">
                  Compassion
                </span>
              </h4>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t.welcome.values.loveDesc}
              </p>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
