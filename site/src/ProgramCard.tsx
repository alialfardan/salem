import { type ReactNode, useState } from 'react';
import { Check, Heart, RotateCw } from 'lucide-react';
import type { Program } from './config.ts';
import FlipCard from './reactbits/FlipCard.tsx';
import type { Text } from './translations.ts';

interface ProgramCardProps {
  t: Text;
  id: string;
  program: Program;
  title: string;
  desc: string;
  icon: ReactNode;
  tag: string;
  number: string;
  image: string;
  onDonate: () => void;
}

/** A program card that flips over, when pressed or swiped, to show what the program offers. */
export function ProgramCard({ t, id, program, title, desc, icon, tag, number, image, onDonate }: ProgramCardProps) {
  const [flipped, setFlipped] = useState(false);
  const points = t.activities.points[program];

  const heading = (
    <p className="font-heading text-lg font-bold text-white flex items-center gap-3">
      <span className="p-2 rounded-xl bg-purple-950/70 border border-purple-800/40 shrink-0">{icon}</span>
      {title}
    </p>
  );

  return (
    <div id={`activity-card-${id}`}>
      <h3 className="sr-only">{title}</h3>
      <FlipCard
        // Screen readers get the text of the side on show, because a button hides its content from them.
        ariaLabel={[title, ...(flipped ? points : [desc])].join('. ')}
        onFlipChange={setFlipped}
        width={480}
        height={440}
        radius={16}
        tiltMax={6}
        hoverScale={1.02}
        background="linear-gradient(to bottom, #2a0f4d, #170a2c)"
        className="w-full!"
        front={
          <div className="h-full flex flex-col border border-purple-700/50 rounded-2xl overflow-hidden">
            <div className="relative h-44 shrink-0">
              <img src={image} alt="" draggable={false} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#230d42] via-transparent to-transparent" />
              <div className="absolute top-4 start-4 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-amber-400 text-purple-950">{number}</span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-950/90 text-amber-300 border border-purple-700/50">{tag}</span>
              </div>
            </div>
            <div data-face className="p-5 flex-1 min-h-0 flex flex-col">
              {heading}
              <p className="mt-3 text-slate-200 text-sm leading-relaxed">{desc}</p>
              <p className="mt-auto pt-3 text-sm font-semibold text-pink-300 flex items-center gap-2">
                <RotateCw className="w-4 h-4" />
                {t.activities.learnMore}
              </p>
            </div>
          </div>
        }
        back={
          <div data-face className="h-full p-5 flex flex-col border border-amber-400/70 rounded-2xl">
            {heading}
            <ul className="mt-6 space-y-5 text-base text-slate-100 leading-relaxed">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-1 text-emerald-400 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-3 text-pink-300">
              <RotateCw className="w-4 h-4" />
            </p>
          </div>
        }
      />
      <button
        type="button"
        onClick={onDonate}
        className="mt-4 w-full min-h-11 px-4 py-2.5 rounded-full bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 hover:border-pink-500 text-sm font-semibold text-slate-100 flex items-center justify-center gap-2 cursor-pointer transition-colors"
      >
        <Heart className="w-4 h-4 text-pink-400 fill-current" aria-hidden />
        {t.activities.supportThis}
      </button>
    </div>
  );
}
