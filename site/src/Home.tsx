import { Camera, Compass, GraduationCap, Heart, HeartHandshake, MapPin, Shield, ShieldCheck, Sparkles, Users, type LucideIcon } from 'lucide-react';
import { PHOTOS, STATS } from './config.ts';
import type { Text } from './translations.ts';
import { Arrow, Badge, DonateLink, Emblem, Motto, type PageProps, ProgramCover, PROGRAMS, Rule, SoftLink } from './ui.tsx';

export function Values({ t }: { t: Text }) {
  const values: [LucideIcon, string, string, string][] = [
    [Shield, 'text-amber-400 bg-amber-400/10 border-amber-400/30', t.values.trustTitle, t.values.trustDesc],
    [Sparkles, 'text-purple-400 bg-purple-400/10 border-purple-400/30', t.values.faithTitle, t.values.faithDesc],
    [HeartHandshake, 'text-rose-400 bg-rose-400/10 border-rose-400/30', t.values.loveTitle, t.values.loveDesc],
  ];
  return (
    <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
      {values.map(([Icon, color, title, text]) => (
        <div key={title} className="p-8 rounded-2xl bg-gradient-to-b from-purple-950/60 to-[#180b2c] border border-purple-800/40 shadow-xl">
          <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-6 ${color}`}>
            <Icon className="w-7 h-7" aria-hidden />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">{title}</h3>
          <p className="text-slate-300 leading-relaxed">{text}</p>
        </div>
      ))}
    </div>
  );
}

function Hero({ t }: { t: Text }) {
  const stats: [LucideIcon, string, number, string][] = [
    [Users, 'text-amber-400', STATS.mothers, t.hero.mothers],
    [Heart, 'text-pink-400', STATS.children, t.hero.children],
    [GraduationCap, 'text-emerald-400', STATS.education, t.hero.education],
    [ShieldCheck, 'text-sky-400', STATS.registration, t.ui.registration],
  ];
  return (
    <section className="relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24 bg-[#0d0618]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgb(126_34_206/0.35),transparent_60%),radial-gradient(circle_at_90%_95%,rgb(225_29_72/0.16),transparent_40%)]" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Emblem className="w-24 h-28 md:w-28 md:h-32 mx-auto mb-5" />
        <Badge icon={MapPin}>{t.contact.addressVal}</Badge>
        <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide text-white leading-tight text-balance drop-shadow-[0_4px_24px_rgba(168,85,247,0.55)]">
          {t.orgName}
        </h1>
        <div className="mt-5"><Motto>{t.motto}</Motto></div>
        <p className="mt-4 text-sm sm:text-base font-bold text-pink-300">{t.tagline}</p>
        <p className="mt-5 max-w-3xl mx-auto sm:text-lg text-slate-200 leading-relaxed">{t.hero.subheading}</p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <DonateLink className="w-full sm:w-auto px-8 py-4">{t.nav.donateNow}</DonateLink>
          <SoftLink page="activities" className="w-full sm:w-auto px-7 py-4">{t.hero.discoverPrograms}<Arrow /></SoftLink>
          {PHOTOS.length > 0 && (
            <SoftLink page="gallery" className="w-full sm:w-auto px-6 py-4">
              <Camera className="w-4 h-4" aria-hidden />{t.hero.photoGallery}
            </SoftLink>
          )}
        </div>

        <dl className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {stats.map(([Icon, color, value, label]) => (
            <div key={label} className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/30 flex flex-col items-center">
              <Icon className={`w-5 h-5 mb-1 ${color}`} aria-hidden />
              <dt className="order-last text-xs sm:text-sm text-slate-300 mt-0.5">{label}</dt>
              <dd className="text-2xl font-bold text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Home({ t }: PageProps) {
  return (
    <>
      <Hero t={t} />

      <section className="py-20 bg-[#120722] border-t border-purple-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-balance">{t.welcome.title}</h2>
            <Rule />
            <p className="sm:text-lg text-slate-200 leading-relaxed">{t.welcome.intro}</p>
          </div>
          <p className="text-center text-lg font-semibold text-amber-400 mt-14 mb-8">{t.welcome.coreValuesHeading}</p>
          <Values t={t} />
        </div>
      </section>

      <section className="py-20 bg-[#0e0717]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">{t.activities.heading}</h2>
              <p className="mt-2 text-slate-300 max-w-xl">{t.activities.subheading}</p>
            </div>
            <a href="#activities" className="inline-flex items-center gap-2 py-2 font-semibold text-amber-400 hover:text-amber-300">
              {t.activities.viewAll}<Arrow />
            </a>
          </div>

          <div className="mb-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-950/70 via-slate-900/80 to-purple-950/70 border border-purple-800/40 flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
              <Compass className="w-6 h-6" aria-hidden />
            </div>
            <div>
              <h3 className="font-bold text-amber-400">{t.activities.currentFocusTitle}</h3>
              <p className="text-slate-200 mt-1 leading-relaxed">{t.activities.currentFocusDesc}</p>
              <p className="mt-3 font-bold text-pink-300">{t.activities.philosophyDesc}</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {PROGRAMS.map(({ id }) => {
              const { title, desc } = t.activities.items[id];
              return (
                <article key={id} className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)] flex flex-col rounded-2xl bg-[#170a2c] border border-purple-900/40 hover:border-purple-600/60 overflow-hidden shadow-2xl transition-colors">
                  <ProgramCover program={id} title={title} className="h-44" />
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-5">{desc}</p>
                    <div className="pt-4 mt-auto border-t border-purple-900/40">
                      <a href="#donations" className="inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-pink-400 hover:text-pink-300">
                        {t.activities.supportThis}<Arrow className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
