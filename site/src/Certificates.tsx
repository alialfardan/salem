import { useEffect, useRef, useState } from 'react';
import { Award, Building2, Calendar, Eye, GraduationCap, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATES } from './config.ts';
import type { Text } from './translations.ts';

type Certificate = (typeof CERTIFICATES)[number];

const formatDate = (date: string) =>
  date.length === 4
    ? date
    : new Date(date).toLocaleDateString(document.documentElement.lang || 'en', { dateStyle: 'long', timeZone: 'UTC' });

function CertificateDialog({ t, certificate, onClose }: { t: Text; certificate: Certificate; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={certificate.title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-3xl bg-[#16062a] text-slate-100 border border-amber-500/40 shadow-2xl backdrop:bg-black/90"
    >
      <div className="p-4 sm:p-5 border-b border-purple-800/60 flex items-center justify-between gap-4 bg-[#1a0733]">
        <div className="min-w-0">
          <h3 className="font-bold text-white" lang="en"><bdi>{certificate.title}</bdi></h3>
          <p className="text-xs text-slate-300 mt-1" lang="en"><bdi>{certificate.issuer}</bdi></p>
        </div>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label={t.about.certificates.close}
          className="p-2.5 rounded-xl bg-purple-900/60 hover:bg-purple-800 text-white cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" aria-hidden />
        </button>
      </div>
      <div className="p-4 sm:p-6 bg-black/40">
        <img
          src={`certificates/${certificate.id}.webp`}
          alt={certificate.title}
          className="h-[65vh] w-full object-contain"
        />
      </div>
    </dialog>
  );
}

export function Certificates({ t }: { t: Text }) {
  const c = t.about.certificates;
  const [open, setOpen] = useState<Certificate | null>(null);
  return (
    <section className="my-16">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-purple-900/40 to-pink-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold mb-3">
        <Award className="w-4 h-4 text-amber-400 shrink-0" aria-hidden />
        <span>{c.badge}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">{c.title}</h2>
      <p className="mt-3 mb-12 text-slate-300 max-w-3xl leading-relaxed">{c.subtitle}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {CERTIFICATES.map((certificate) => {
          const { id, title, issuer, date, official, number } = certificate;
          const Badge = official ? ShieldCheck : GraduationCap;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setOpen(certificate)}
              className="group text-start rounded-3xl bg-gradient-to-b from-[#1c0936] to-[#120524] border border-purple-800/50 hover:border-amber-400/70 shadow-2xl overflow-hidden transition-colors duration-300 flex flex-col cursor-pointer"
            >
              <span className="block w-full relative aspect-[4/3] bg-slate-950 overflow-hidden">
                <img
                  src={`certificates/small/${id}.webp`}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#120524] via-transparent to-black/30" />
                <span className="absolute top-3.5 start-3.5 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16062a]/90 border border-amber-400/60 text-amber-300 text-xs font-bold">
                  <Badge className="w-3.5 h-3.5 text-amber-400" aria-hidden />
                  {official ? c.official : c.training}
                </span>
                {number && (
                  <span className="absolute top-3.5 end-3.5 px-2.5 py-1 rounded-full bg-purple-950/90 border border-purple-700/60 text-purple-200 text-xs font-semibold">
                    {c.number} {number}
                  </span>
                )}
              </span>
              <span className="p-6 flex-1 w-full flex flex-col">
                <span lang="en" className="text-lg font-bold text-white leading-snug group-hover:text-amber-300 transition-colors">
                  <bdi>{title}</bdi>
                </span>
                <span className="mt-3 flex items-center gap-2 text-xs font-medium text-amber-200">
                  <Building2 className="w-4 h-4 text-amber-400 shrink-0" aria-hidden />
                  <bdi lang="en">{issuer}</bdi>
                </span>
                <span className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                  <Calendar className="w-4 h-4 text-pink-400 shrink-0" aria-hidden />
                  {formatDate(date)}
                </span>
                <span className="mt-auto block pt-6">
                  <span className="pt-4 border-t border-purple-900/50 flex items-center gap-1.5 text-xs font-bold text-amber-400">
                    <Eye className="w-3.5 h-3.5" aria-hidden />
                    {c.view}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {open && <CertificateDialog t={t} certificate={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
