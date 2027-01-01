import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowRight, Baby, Briefcase, Copy, GraduationCap, Heart, Shield, Users, type LucideIcon,
} from 'lucide-react';
import { type Language, type Page, type Program, PROGRAM_PHOTOS } from './config.ts';
import type { Text } from './translations.ts';

export interface PageProps {
  t: Text;
  lang: Language;
}

export const PROGRAMS: { id: Program; icon: LucideIcon; color: string }[] = [
  { id: 'childcare', icon: Baby, color: 'text-pink-400' },
  { id: 'education', icon: GraduationCap, color: 'text-emerald-400' },
  { id: 'economicEmpowerment', icon: Briefcase, color: 'text-amber-400' },
  { id: 'womenProtection', icon: Shield, color: 'text-purple-400' },
  { id: 'youthCommunity', icon: Users, color: 'text-sky-400' },
];

export function Emblem({ className }: { className: string }) {
  return <img src="./emblem.svg" alt="" className={`object-contain shrink-0 ${className}`} />;
}

export function DonateLink({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <a
      href="#donations"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white font-bold shadow-lg shadow-pink-950/50 transition-colors ${className}`}
    >
      <Heart className="w-4 h-4 fill-white shrink-0" aria-hidden />
      {children}
    </a>
  );
}

export function SoftLink({ page, children, className = '' }: { page: Page; children: ReactNode; className?: string }) {
  return (
    <a
      href={`#${page}`}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 text-slate-100 font-semibold transition-colors ${className}`}
    >
      {children}
    </a>
  );
}

export const Arrow = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <ArrowRight className={`${className} shrink-0 rtl:rotate-180`} aria-hidden />
);

export function Badge({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-700/50 text-amber-300 text-xs sm:text-sm font-semibold">
      <Icon className="w-4 h-4 text-amber-400 shrink-0" aria-hidden />
      <span>{children}</span>
    </div>
  );
}

export const Motto = ({ children }: { children: ReactNode }) => (
  <p className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/25 to-purple-500/20 border border-amber-400/40 text-amber-300 text-sm sm:text-lg font-extrabold">
    {children}
  </p>
);

export const Rule = () => (
  <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 mx-auto my-6 rounded-full" />
);

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="py-12 sm:py-20 bg-[#0e0717]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </div>
  );
}

export function PageHeader({
  icon, badge, title, motto, intro,
}: { icon: LucideIcon; badge: string; title: string; motto?: string; intro: string }) {
  return (
    <header className="text-center max-w-4xl mx-auto mb-14">
      <Badge icon={icon}>{badge}</Badge>
      <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold text-white leading-tight text-balance">{title}</h1>
      {motto && <div className="mt-4"><Motto>{motto}</Motto></div>}
      <Rule />
      <p className="text-base sm:text-lg text-slate-200 leading-relaxed">{intro}</p>
    </header>
  );
}

/** The program's photo, or its icon on the site's purple while there is no photo. */
export function ProgramCover({ program, title, className }: { program: Program; title: string; className: string }) {
  const { icon: Icon, color } = PROGRAMS.find((p) => p.id === program)!;
  const photo = PROGRAM_PHOTOS[program];
  return photo ? (
    <img src={photo} alt={title} loading="lazy" className={`w-full object-cover ${className}`} />
  ) : (
    <div className={`w-full flex items-center justify-center bg-gradient-to-br from-purple-900/70 via-[#240b45] to-rose-950/70 ${className}`}>
      <Icon className={`w-20 h-20 ${color}`} strokeWidth={1.25} aria-hidden />
    </div>
  );
}

export function CopyRow({ label, value, t }: { label: string; value: string; t: Text }) {
  const [copied, setCopied] = useState(false);
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard blocked: select the text so it can be copied by hand.
      window.getSelection()?.selectAllChildren(valueRef.current!);
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-purple-950/50 border border-purple-800/50">
      <div className="min-w-0">
        <div className="text-xs text-slate-300">{label}</div>
        <div className="mt-1 text-white font-bold break-words">
          <bdi ref={valueRef} dir="ltr">{value}</bdi>
        </div>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`${t.ui.copy}: ${label}`}
        className="shrink-0 min-h-11 px-4 rounded-lg bg-amber-400 hover:bg-amber-300 text-purple-950 font-bold text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
      >
        <Copy className="w-4 h-4" aria-hidden />
        <span aria-live="polite">{copied ? t.ui.copied : t.ui.copy}</span>
      </button>
    </div>
  );
}
