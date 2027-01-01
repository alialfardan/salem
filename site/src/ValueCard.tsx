import { type ReactNode, useState } from 'react';
import { RotateCw } from 'lucide-react';
import FlipCard from './reactbits/FlipCard.tsx';

interface ValueCardProps {
  id: string;
  title: string;
  tag: string;
  desc: string;
  hint: string;
  icon: ReactNode;
  color: string;
}

/** A guiding value as an illustration; flipping it shows what the value means. */
export function ValueCard({ id, title, tag, desc, hint, icon, color }: ValueCardProps) {
  const [flipped, setFlipped] = useState(false);
  const badge = (
    <span className="text-xs font-semibold border px-2.5 py-1 rounded-full bg-[#170a2c]/80" style={{ color, borderColor: color }}>
      {tag}
    </span>
  );

  return (
    <div id={`value-card-${id}`}>
      <h4 className="sr-only">{title}</h4>
      <FlipCard
        // Screen readers get the text of the side on show, because a button hides its content from them.
        ariaLabel={flipped ? `${title}. ${desc}` : `${title}. ${hint}`}
        onFlipChange={setFlipped}
        width={480}
        height={500}
        radius={16}
        tiltMax={6}
        hoverScale={1.02}
        background="#170f30"
        className="w-full!"
        front={
          <div className="h-full flex flex-col items-center">
            <img
              src={`values/${id}.webp`}
              alt=""
              loading="lazy"
              draggable={false}
              className="flex-1 min-h-0 w-full object-contain"
            />
            <div data-face className="px-5 pb-6 flex flex-col items-center gap-3 text-center">
              <p className="font-heading text-2xl font-bold" style={{ color }}>{title}</p>
              {badge}
              <p className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <RotateCw className="w-4 h-4" />
                {hint}
              </p>
            </div>
          </div>
        }
        back={
          <div data-face className="relative h-full p-7 flex flex-col items-center justify-center gap-5 text-center border rounded-2xl" style={{ borderColor: color }}>
            <span className="w-16 h-16 rounded-2xl border flex items-center justify-center" style={{ color, borderColor: color }}>
              {icon}
            </span>
            <p className="font-heading text-2xl font-bold" style={{ color }}>{title}</p>
            {badge}
            <p className="text-lg text-slate-100 leading-relaxed">{desc}</p>
            <RotateCw className="absolute bottom-6 w-4 h-4 text-slate-200" />
          </div>
        }
      />
    </div>
  );
}
