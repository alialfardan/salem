import { type ReactNode, useEffect, useState } from 'react';
import { Check, Heart } from 'lucide-react';
import type { Program } from './config.ts';
import { PROGRAM_IMAGE_POSITION } from './originalContent.ts';
import AccordionGallery from './reactbits/AccordionGallery.tsx';
import type { Text } from './translations.ts';

export interface ProgramItem {
  id: string;
  key: Program;
  title: string;
  desc: string;
  icon: ReactNode;
  tag: string;
  number: string;
  image: string;
}

interface ProgramAccordionProps {
  t: Text;
  isRtl: boolean;
  programs: ProgramItem[];
  onDonate: (program: Program) => void;
}

const WIDE = window.matchMedia('(min-width: 1024px)');

/** The five programs as photos that widen when chosen, with the chosen program's details below. */
export function ProgramAccordion({ t, isRtl, programs, onDonate }: ProgramAccordionProps) {
  const [active, setActive] = useState(0);
  const [wide, setWide] = useState(WIDE.matches);

  useEffect(() => {
    const update = () => setWide(WIDE.matches);
    WIDE.addEventListener('change', update);
    return () => WIDE.removeEventListener('change', update);
  }, []);

  return (
    <div id="programs-accordion">
      <AccordionGallery
        label={t.activities.heading}
        rtl={isRtl}
        active={active}
        onChange={setActive}
        orientation={wide ? 'horizontal' : 'vertical'}
        height={wide ? 440 : 350}
        expandRatio={wide ? 0.5 : 0.44}
        tilt={wide ? 5 : 0}
        gap={10}
        accentColor="#fbbf24"
        overlayColor="#12051f"
        items={programs.map((program) => ({
          id: `program-${program.id}`,
          image: program.image,
          position: PROGRAM_IMAGE_POSITION[program.key],
          label: program.title,
          caption: (open) => (
            <span
              className={`absolute inset-0 flex text-start pointer-events-none transition-colors duration-500 ${
                open ? 'bg-gradient-to-t from-[#12051f] via-transparent' : 'bg-[#12051f]/50'
              } ${wide && !open ? 'flex-col justify-between p-3' : open ? 'flex-col justify-between p-4' : 'items-center gap-3 px-4'}`}
            >
              <span className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-400 text-purple-950">{program.number}</span>
                {open && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/90 text-amber-300 border border-purple-700/50">
                    {program.tag}
                  </span>
                )}
              </span>
              <span
                data-caption
                className={`font-heading font-bold text-white hyphens-auto [text-shadow:0_1px_8px_rgba(0,0,0,0.9)] ${open ? 'text-xl sm:text-2xl' : 'text-sm lg:text-xs xl:text-sm leading-snug'}`}
              >
                {program.title}
              </span>
            </span>
          ),
        }))}
      />

      {/* All five sit in one grid cell, so the page keeps its height when the choice changes. */}
      <div className="mt-5 grid rounded-2xl bg-gradient-to-r from-[#2a0f4d] to-[#170a2c] border border-purple-700/50">
        {programs.map(({ id, key, title, desc, icon }, i) => (
          <div
            key={id}
            role="tabpanel"
            id={`program-${id}-panel`}
            aria-labelledby={`program-${id}-tab`}
            className={`[grid-area:1/1] p-6 sm:p-8 grid lg:grid-cols-2 gap-6 lg:gap-10 content-start transition-opacity duration-300 motion-reduce:transition-none ${
              i === active ? 'opacity-100' : 'opacity-0 invisible'
            }`}
          >
            <div className="flex flex-col items-start">
              <h3 className="font-heading text-xl font-bold text-white flex items-center gap-3">
                <span className="p-2 rounded-xl bg-purple-950/70 border border-purple-800/40 shrink-0">{icon}</span>
                {title}
              </h3>
              <p className="mt-4 text-slate-200 text-base leading-relaxed">{desc}</p>
            </div>
            <div className="flex flex-col">
              <ul className="space-y-3 text-base text-slate-100 leading-relaxed">
                {t.activities.points[key].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check className="w-5 h-5 mt-0.5 text-emerald-400 shrink-0" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onDonate(key)}
                className="mt-6 sm:self-start min-h-11 px-6 py-3 rounded-full bg-gradient-to-r from-fuchsia-600 to-rose-600 hover:from-fuchsia-500 hover:to-rose-500 text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-current" aria-hidden />
                {t.activities.supportThis}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
