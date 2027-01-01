import { type ReactNode, useState } from 'react';
import {
  Baby, Building, Clock, Compass, Eye, GraduationCap, HandCoins, HandHeart, Heart, Mail, MapPin,
  MessageSquare, Phone, Send, Share2, Shield, Sparkles, Target, TrendingUp, Users, type LucideIcon,
} from 'lucide-react';
import { BANK, CONTACT, STATS } from './config.ts';
import { Values } from './Home.tsx';
import { mailLink, whatsappLink } from './links.ts';
import { Arrow, CopyRow, DonateLink, PageHeader, type PageProps, PageShell, ProgramCover, PROGRAMS, SoftLink } from './ui.tsx';

function Panel({ icon: Icon, color, title, children }: { icon: LucideIcon; color: string; title: string; children: ReactNode }) {
  return (
    <section className="p-7 sm:p-10 rounded-3xl bg-gradient-to-br from-[#1b0a33] to-[#140827] border border-purple-800/50 shadow-xl">
      <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-6 ${color}`}>
        <Icon className="w-7 h-7" aria-hidden />
      </div>
      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{title}</h2>
      <div className="text-slate-200 sm:text-lg leading-relaxed">{children}</div>
    </section>
  );
}

const AMBER = 'text-amber-400 bg-amber-400/15 border-amber-400/40';
const PINK = 'text-pink-400 bg-pink-400/15 border-pink-400/40';
const SKY = 'text-sky-400 bg-sky-400/15 border-sky-400/40';
const PURPLE = 'text-purple-300 bg-purple-400/15 border-purple-400/40';

export function About({ t }: PageProps) {
  const impact: [LucideIcon, string, number, string][] = [
    [Users, 'text-amber-400', STATS.mothers, t.hero.mothers],
    [Baby, 'text-pink-400', STATS.children, t.hero.children],
    [GraduationCap, 'text-emerald-400', STATS.education, t.hero.education],
  ];
  return (
    <PageShell>
      <PageHeader icon={MapPin} badge={t.contact.addressVal} title={t.about.headerTitle} motto={t.motto} intro={t.about.intro} />

      <section className="mb-8 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-950/80 via-slate-900/90 to-purple-950/80 border border-purple-700/50 flex flex-col sm:flex-row items-start gap-5">
        <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center shrink-0 ${AMBER}`}>
          <Shield className="w-8 h-8" aria-hidden />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">{t.regNumber}</h2>
          <p className="text-slate-300 mt-2 leading-relaxed">{t.about.regNotice}</p>
        </div>
      </section>

      <section className="mb-8 p-6 sm:p-8 rounded-3xl bg-[#150929] border border-purple-800/40 grid md:grid-cols-2 gap-8 items-center">
        <a href="registration-certificate.webp" target="_blank" rel="noopener" className="block rounded-2xl overflow-hidden border border-purple-700/50 hover:border-amber-400 transition-colors">
          <img src="registration-certificate.webp" alt={t.about.certificate.title} width={1071} height={746} loading="lazy" className="w-full h-auto" />
        </a>
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">{t.about.certificate.title}</h2>
          <p className="text-slate-300 mt-3 leading-relaxed">{t.about.certificate.issued}</p>
          <a href="registration-certificate.webp" target="_blank" rel="noopener" className="inline-block mt-5 py-1 font-bold text-amber-300 underline decoration-purple-500 underline-offset-4 hover:text-white">
            {t.about.certificate.view}
          </a>
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        <Panel icon={Target} color={PINK} title={t.about.missionTitle}>{t.about.missionDesc}</Panel>
        <Panel icon={Eye} color={AMBER} title={t.about.visionTitle}>{t.about.visionDesc}</Panel>
        <Panel icon={Compass} color={PURPLE} title={t.activities.currentFocusTitle}>{t.activities.currentFocusDesc}</Panel>
        <Panel icon={Sparkles} color={PINK} title={t.activities.philosophyTitle}>{t.activities.philosophyDesc}</Panel>
      </div>

      <section className="my-16 p-7 sm:p-12 rounded-3xl bg-gradient-to-br from-[#190831] to-[#110521] border border-purple-700/50 text-center">
        <h2 className="text-3xl font-bold text-white">{t.about.impactTitle}</h2>
        <p className="text-slate-300 mt-2 max-w-3xl mx-auto">{t.about.impactDesc}</p>
        <dl className="mt-10 grid md:grid-cols-3 gap-6">
          {impact.map(([Icon, color, value, label]) => (
            <div key={label} className="p-6 rounded-2xl bg-purple-950/50 border border-purple-800/40 flex flex-col items-center">
              <Icon className={`w-8 h-8 mb-3 ${color}`} aria-hidden />
              <dt className="order-last text-lg font-bold text-amber-300 mt-2">{label}</dt>
              <dd className="text-4xl font-extrabold text-white">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-slate-400 mt-8">{t.about.impactNote}</p>
      </section>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <Panel icon={TrendingUp} color={SKY} title={t.about.futureTitle}>{t.about.futureDesc}</Panel>
        <Panel icon={HandHeart} color={AMBER} title={t.about.workWithUsTitle}>
          {t.about.workWithUsDesc}
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <DonateLink className="px-6 py-3">{t.nav.donateNow}</DonateLink>
            <SoftLink page="contact" className="px-6 py-3">{t.nav.contactUs}</SoftLink>
          </div>
        </Panel>
      </div>

      <h2 className="text-3xl font-bold text-white text-center mb-10">{t.about.coreValuesTitle}</h2>
      <Values t={t} />
    </PageShell>
  );
}

export function Activities({ t }: PageProps) {
  return (
    <PageShell>
      <PageHeader icon={Sparkles} badge={t.regNumber} title={t.activities.heading} motto={t.motto} intro={t.activities.subheading} />

      <section className="mb-14 p-7 sm:p-8 rounded-3xl bg-gradient-to-br from-[#1c0a36] to-[#100520] border border-purple-700/40 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="font-bold text-amber-400 mb-2">{t.activities.currentFocusTitle}</h2>
          <p className="text-slate-200 leading-relaxed">{t.activities.currentFocusDesc}</p>
        </div>
        <div className="border-t md:border-t-0 md:border-s border-purple-800/40 pt-6 md:pt-0 md:ps-8">
          <h2 className="font-bold text-pink-400 mb-2">{t.activities.philosophyTitle}</h2>
          <p className="text-lg text-amber-200 leading-relaxed">{t.activities.philosophyDesc}</p>
        </div>
      </section>

      <div className="space-y-10">
        {PROGRAMS.map(({ id }, index) => {
          const { title, desc } = t.activities.items[id];
          return (
            <article
              key={id}
              className={`p-5 sm:p-10 rounded-3xl bg-[#150929] border border-purple-800/40 shadow-2xl flex flex-col gap-8 lg:gap-12 items-center ${
                index % 2 ? 'lg:flex-row-reverse' : 'lg:flex-row'
              }`}
            >
              <div className="w-full lg:w-1/2 overflow-hidden rounded-2xl">
                <ProgramCover program={id} title={title} className="h-56 sm:h-72" />
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">{title}</h2>
                <p className="text-slate-200 sm:text-lg leading-relaxed mb-8">{desc}</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <DonateLink className="px-6 py-3">{t.activities.supportThis}</DonateLink>
                  <SoftLink page="contact" className="px-5 py-3">{t.nav.contactUs}</SoftLink>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}

export function Donations({ t }: PageProps) {
  const ways: [LucideIcon, string, string, string][] = [
    [HandCoins, 'text-amber-400', t.donations.monetaryTitle, t.donations.monetaryDesc],
    [Users, 'text-pink-400', t.donations.sponsorTitle, t.donations.sponsorDesc],
    [Share2, 'text-purple-400', t.donations.volunteerTitle, t.donations.volunteerDesc],
  ];
  return (
    <PageShell>
      <PageHeader icon={Heart} badge={t.motto} title={t.donations.headerTitle} intro={t.donations.intro} />

      <section className="mb-20 p-5 sm:p-10 rounded-3xl bg-gradient-to-r from-purple-950 via-[#210c3b] to-rose-950 border border-purple-700/50 shadow-2xl max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-purple-900/60 text-amber-400"><Building className="w-6 h-6" aria-hidden /></div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">{t.ui.bankTitle}</h2>
            <p className="text-amber-300 font-semibold mt-1">{t.ui.bankName}</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <CopyRow t={t} label={t.ui.accountNumber} value={BANK.accountNumber} />
          <CopyRow t={t} label={t.ui.accountName} value={BANK.accountName} />
          <CopyRow t={t} label={t.ui.swift} value={BANK.swift} />
          <CopyRow t={t} label={t.ui.telebirr} value={BANK.telebirr} />
        </div>
        <p className="mt-6 text-slate-200 leading-relaxed">{t.ui.after}</p>
        <a
          href={whatsappLink(t.ui.tellMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold transition-colors"
        >
          <MessageSquare className="w-5 h-5" aria-hidden />{t.ui.tell}
        </a>
        <p className="mt-5 text-sm font-semibold text-slate-200">{t.ui.safety}</p>
      </section>

      <h2 className="text-center text-2xl sm:text-3xl font-bold text-white mb-10">{t.donations.waysToHelpTitle}</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {ways.map(([Icon, color, title, text]) => (
          <div key={title} className="p-8 rounded-3xl bg-gradient-to-b from-[#180a2f] to-[#120623] border border-purple-800/40 shadow-2xl">
            <Icon className={`w-9 h-9 mb-6 ${color}`} aria-hidden />
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">{title}</h3>
            <p className="text-slate-300 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
      <div className="text-center mt-10">
        <SoftLink page="contact" className="px-7 py-4">{t.nav.contactUs}<Arrow /></SoftLink>
      </div>
    </PageShell>
  );
}

function MessageForm({ t }: Pick<PageProps, 't'>) {
  const f = t.contact.form;
  const purposes = [f.purposeGeneral, f.purposeVolunteer, f.purposePartnership, f.purposeDonation];
  const [name, setName] = useState('');
  const [purpose, setPurpose] = useState(0);
  const [message, setMessage] = useState('');
  const [missing, setMissing] = useState(false);

  const send = (via: 'whatsapp' | 'email') => {
    if (!message.trim()) {
      setMissing(true);
      document.getElementById('message')?.focus();
      return;
    }
    const body = [message.trim(), name.trim()].filter(Boolean).join('\n\n');
    if (via === 'whatsapp') {
      window.open(whatsappLink(`${purposes[purpose]}\n\n${body}`), '_blank', 'noopener');
    } else {
      window.location.href = mailLink(purposes[purpose], body);
    }
  };

  const field = 'mt-2 w-full px-4 py-3 rounded-xl bg-purple-950 border border-purple-600 text-white text-base';
  return (
    <form
      noValidate
      onSubmit={(e) => { e.preventDefault(); send('whatsapp'); }}
      className="p-6 sm:p-10 rounded-3xl bg-[#150929] border border-purple-700/50 shadow-2xl space-y-5 font-semibold text-slate-200"
    >
      <label className="block">
        {f.name}
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
      </label>
      <label className="block">
        {f.purpose}
        <select value={purpose} onChange={(e) => setPurpose(Number(e.target.value))} className={field}>
          {purposes.map((label, i) => <option key={i} value={i}>{label}</option>)}
        </select>
      </label>
      <div>
        <label htmlFor="message">{f.message}</label>
        <textarea
          id="message"
          rows={5}
          required
          value={message}
          onChange={(e) => { setMessage(e.target.value); setMissing(false); }}
          aria-invalid={missing}
          aria-describedby={missing ? 'message-error' : undefined}
          className={field}
        />
        {missing && <p id="message-error" role="alert" className="mt-2 text-rose-300">{t.ui.missing}</p>}
      </div>
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="flex-1 min-w-fit inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold cursor-pointer">
          <MessageSquare className="w-5 h-5" aria-hidden />{t.ui.sendWhatsapp}
        </button>
        <button type="button" onClick={() => send('email')} className="flex-1 min-w-fit inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-purple-950 hover:bg-purple-900 border border-purple-600 text-white font-bold cursor-pointer">
          <Mail className="w-5 h-5" aria-hidden />{t.ui.sendEmail}
        </button>
      </div>
      <p className="text-sm font-normal text-slate-300">{t.ui.hint}</p>
    </form>
  );
}

export function Contact({ t }: PageProps) {
  const c = t.contact;
  const link = 'block py-0.5 hover:text-amber-300 underline decoration-purple-500 underline-offset-4';
  const ltr = (value: string) => <bdi dir="ltr">{value}</bdi>;
  const cards: [LucideIcon, string, string, ReactNode][] = [
    [MapPin, AMBER, c.addressTitle, c.addressVal],
    [Phone, PINK, c.phoneTitle, CONTACT.phones.map((p) => <a key={p} href={`tel:${p}`} className={link}>{ltr(p)}</a>)],
    [MessageSquare, 'text-emerald-400 bg-emerald-400/15 border-emerald-400/40', c.whatsappTitle,
      <a href={whatsappLink('')} target="_blank" rel="noopener noreferrer" className={link}>{ltr(CONTACT.whatsapp)}</a>],
    [Send, SKY, c.telegramTitle,
      <a href={`https://t.me/${CONTACT.telegram}`} target="_blank" rel="noopener noreferrer" className={link}>{ltr(`@${CONTACT.telegram}`)}</a>],
    [Mail, PURPLE, c.emailTitle, <a href={`mailto:${CONTACT.email}`} className={`${link} break-all text-sm sm:text-base`}>{ltr(CONTACT.email)}</a>],
    [Clock, AMBER, c.hoursTitle, c.hoursVal],
  ];
  return (
    <PageShell>
      <PageHeader icon={MessageSquare} badge={t.regNumber} title={c.headerTitle} motto={t.motto} intro={c.intro} />
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          {cards.map(([Icon, color, title, body]) => (
            <div key={title} className="p-5 sm:p-6 rounded-2xl bg-[#150929] border border-purple-800/40 flex items-start gap-4">
              <div className={`p-3 rounded-xl border shrink-0 ${color}`}><Icon className="w-6 h-6" aria-hidden /></div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-slate-400">{title}</h2>
                <div className="mt-1 text-white font-bold">{body}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-7 space-y-6">
          <MessageForm t={t} />
          <p className="p-6 rounded-2xl bg-gradient-to-r from-purple-950 via-rose-950/60 to-purple-950 border border-purple-800/40 text-center font-bold text-amber-300">
            {c.closingNote}
          </p>
        </div>
      </div>
    </PageShell>
  );
}
