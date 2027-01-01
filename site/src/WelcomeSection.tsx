import type { FC } from 'react';
import type { Language } from './config.ts';
import { ValueCard } from './ValueCard.tsx';
import { translations } from './translations.ts';
import { Shield, Sparkles, HeartHandshake, MapPin } from 'lucide-react';

const VALUES = [
  { key: 'trust', tag: 'Transparency', photo: 42, zoom: '1', position: '70% 30%', color: '#fbbf24', icon: <Shield className="w-7 h-7" aria-hidden /> },
  { key: 'faith', tag: 'Hope & Vision', photo: 18, position: '45% 50%', zoom: '1.55', color: '#c084fc', icon: <Sparkles className="w-7 h-7" aria-hidden /> },
  { key: 'love', tag: 'Compassion', photo: 9, zoom: '1', position: '50% 30%', color: '#fb7185', icon: <HeartHandshake className="w-7 h-7" aria-hidden /> },
] as const;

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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {VALUES.map(({ key, ...value }) => (
              <ValueCard
                key={key}
                id={key}
                title={t.welcome.values[`${key}Title`]}
                desc={t.welcome.values[`${key}Desc`]}
                hint={t.activities.learnMore}
                {...value}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
