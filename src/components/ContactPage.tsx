import React, { useState } from 'react';
import { Language, ContactMessage } from '../types';
import { translations } from '../data/translations';
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  Send,
  CheckCircle2,
  Heart,
  Sparkles,
  MessageSquare,
  Globe,
  ExternalLink,
} from 'lucide-react';

interface ContactPageProps {
  currentLang: Language;
  onSendMessage: (msg: ContactMessage) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  currentLang,
  onSendMessage,
}) => {
  const t = translations[currentLang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [purpose, setPurpose] = useState<'general' | 'volunteer' | 'partnership' | 'donation'>('general');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const newMsg: ContactMessage = {
      id: `msg-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: subject.trim() || 'General Inquiry',
      purpose,
      message: message.trim(),
      date: new Date().toISOString().split('T')[0],
      status: 'new',
    };

    onSendMessage(newMsg);
    setIsSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <div id="contact-us-page" className="py-12 sm:py-20 bg-[#0e0717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-700/50 text-amber-300 text-xs font-semibold tracking-widest uppercase mb-4">
            <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
            <span>Connect with our Addis Ababa Team</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-wide">
            {t.contact.headerTitle}
          </h1>

          <div className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-purple-500/20 border border-amber-400/40 text-amber-300 text-sm sm:text-base font-extrabold">
            <span>{t.motto}</span>
          </div>

          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 mx-auto mt-6 mb-6 rounded-full" />

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
            {t.contact.intro}
          </p>
        </div>

        {/* Contact Info Cards & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-4">
            {/* Card 1: Address */}
            <div className="p-6 rounded-2xl bg-[#150929] border border-purple-800/40 shadow-xl flex items-start gap-4">
              <div className="p-3 rounded-xl bg-purple-900/60 text-amber-400 shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  {t.contact.addressTitle}
                </h3>
                <p className="text-base font-bold text-white mt-1">
                  {t.contact.addressVal}
                </p>
                <span className="text-xs text-amber-300 block mt-0.5">
                  Reg. No. 7455 • In collaboration with local Women and Children Affairs Office
                </span>
              </div>
            </div>

            {/* Card 2: Phone Numbers */}
            <div className="p-6 rounded-2xl bg-[#150929] border border-purple-800/40 shadow-xl flex items-start gap-4">
              <div className="p-3 rounded-xl bg-pink-900/60 text-pink-400 shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  {t.contact.phoneTitle}
                </h3>
                <div className="mt-1 flex flex-col gap-1">
                  <a
                    href={`tel:${t.contact.phoneVal}`}
                    className="text-base font-semibold text-white hover:text-amber-300 font-mono transition-colors"
                  >
                    {t.contact.phoneVal}
                  </a>
                  <a
                    href={`tel:${t.contact.phoneVal2}`}
                    className="text-base font-semibold text-white hover:text-amber-300 font-mono transition-colors"
                  >
                    {t.contact.phoneVal2}
                  </a>
                </div>
                <span className="text-xs text-slate-400 block mt-1">
                  Voice calls & direct assistance
                </span>
              </div>
            </div>

            {/* Card 3: WhatsApp Direct */}
            <div className="p-6 rounded-2xl bg-[#150929] border border-emerald-900/40 shadow-xl flex items-start gap-4">
              <div className="p-3 rounded-xl bg-emerald-900/60 text-emerald-400 shrink-0">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  {t.contact.whatsappTitle}
                </h3>
                <a
                  href={`https://wa.me/${t.contact.whatsappVal.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold text-emerald-400 hover:text-emerald-300 mt-1 inline-flex items-center gap-1.5 transition-colors font-mono"
                >
                  <span>{t.contact.whatsappVal}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <span className="text-xs text-slate-400 block mt-0.5">
                  Click to chat directly with our outreach team
                </span>
              </div>
            </div>

            {/* Card 4: Telegram Channel */}
            <div className="p-6 rounded-2xl bg-[#150929] border border-sky-900/40 shadow-xl flex items-start gap-4">
              <div className="p-3 rounded-xl bg-sky-900/60 text-sky-400 shrink-0">
                <Send className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  {t.contact.telegramTitle}
                </h3>
                <a
                  href={`https://t.me/${t.contact.telegramVal.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold text-sky-400 hover:text-sky-300 mt-1 inline-flex items-center gap-1.5 transition-colors font-mono"
                >
                  <span>{t.contact.telegramVal}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <span className="text-xs text-slate-400 block mt-0.5">
                  Join for updates, announcements, and direct inquiries
                </span>
              </div>
            </div>

            {/* Card 5: Official Email */}
            <div className="p-6 rounded-2xl bg-[#150929] border border-purple-800/40 shadow-xl flex items-start gap-4">
              <div className="p-3 rounded-xl bg-purple-900/60 text-purple-300 shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  {t.contact.emailTitle}
                </h3>
                <a
                  href={`mailto:${t.contact.emailVal}`}
                  className="text-base font-semibold text-white hover:text-amber-300 mt-1 block transition-colors"
                >
                  {t.contact.emailVal}
                </a>
                <span className="text-xs text-slate-400 block mt-0.5">
                  Direct humanitarian support & institutional partnerships
                </span>
              </div>
            </div>

            {/* Card 6: Website & Working Hours */}
            <div className="p-6 rounded-2xl bg-[#150929] border border-purple-800/40 shadow-xl flex items-start gap-4">
              <div className="p-3 rounded-xl bg-amber-900/50 text-amber-400 shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  {t.contact.hoursTitle}
                </h3>
                <p className="text-sm font-semibold text-white mt-1">
                  {t.contact.hoursVal}
                </p>
                <div className="mt-2 pt-2 border-t border-purple-900/40">
                  <span className="text-xs text-slate-400">{t.contact.websiteTitle}: </span>
                  <a
                    href={t.contact.websiteVal}
                    className="text-xs font-semibold text-amber-300 hover:underline inline-flex items-center gap-1"
                  >
                    <span>{t.contact.websiteVal}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media Channels */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/70 to-slate-900/80 border border-purple-800/40 shadow-xl">
              <h3 className="text-xs uppercase font-bold tracking-wider text-pink-300 mb-3">
                {t.contact.followUsTitle}
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-purple-900/40 hover:bg-purple-800/60 border border-purple-700/40 text-slate-200 hover:text-white flex items-center justify-between"
                >
                  <span>Facebook</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-purple-900/40 hover:bg-purple-800/60 border border-purple-700/40 text-slate-200 hover:text-white flex items-center justify-between"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-purple-900/40 hover:bg-purple-800/60 border border-purple-700/40 text-slate-200 hover:text-white flex items-center justify-between"
                >
                  <span>TikTok</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-purple-900/40 hover:bg-purple-800/60 border border-purple-700/40 text-slate-200 hover:text-white flex items-center justify-between"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#15092b] border border-purple-700/50 shadow-2xl">
              <h3 className="font-heading text-2xl font-bold text-white mb-2">
                Send Us a Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-6">
                Fill out the form below and our team in Bole Bulbula, Addis Ababa will connect with you promptly.
              </p>

              {isSubmitted ? (
                <div className="p-8 rounded-2xl bg-emerald-950/40 border border-emerald-700/50 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-heading text-xl font-bold text-white">
                    {t.contact.form.successMsg}
                  </h4>
                  <p className="text-xs text-slate-300">
                    Your inquiry has been archived into our administration management portal.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-purple-900 text-white text-xs font-semibold hover:bg-purple-800"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        {t.contact.form.name} *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rachel Adams"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        {t.contact.form.email} *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        {t.contact.form.phone}
                      </label>
                      <input
                        type="tel"
                        placeholder="+251..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        {t.contact.form.purpose}
                      </label>
                      <select
                        value={purpose}
                        onChange={(e) => setPurpose(e.target.value as any)}
                        className="w-full px-4 py-2.5 rounded-xl bg-purple-950/80 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                      >
                        <option value="general">{t.contact.form.purposeGeneral}</option>
                        <option value="volunteer">{t.contact.form.purposeVolunteer}</option>
                        <option value="partnership">{t.contact.form.purposePartnership}</option>
                        <option value="donation">{t.contact.form.purposeDonation}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t.contact.form.subject} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Partnership Proposal / Volunteer"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      {t.contact.form.message} *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="How can we collaborate or assist you?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-purple-950/60 border border-purple-800/60 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-fuchsia-600 via-pink-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.contact.form.sendBtn}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Closing Motto Card */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-purple-950/60 via-pink-950/40 to-purple-950/60 border border-purple-800/40 text-center">
              <p className="text-amber-300 text-sm font-bold">
                {t.contact.closingNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
