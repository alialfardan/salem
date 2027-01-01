import { type ReactNode, useState } from 'react';
import { RotateCw } from 'lucide-react';
import FlipCard from './reactbits/FlipCard.tsx';

interface ValueCardProps {
  id: string;
  title: string;
  tag: string;
  desc: string;
  hint: string;
  photo: number;
  position: string;
  /** Enlarges the photo around its lower part, for photos with an empty top. */
  zoom: string;
  icon: ReactNode;
  color: string;
}

/** A guiding value as one of the organization's own photos; flipping it shows what the value means. */
export function ValueCard({ id, title, tag, desc, hint, photo, position, zoom, icon, color }: ValueCardProps) {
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
        height={400}
        radius={16}
        tiltMax={6}
        hoverScale={1.02}
        background="linear-gradient(to bottom, #2a0f4d, #170a2c)"
        className="w-full!"
        front={
          <div className="relative h-full overflow-hidden">
            <img
              src={`photos/${photo}.webp`}
              alt=""
              loading="lazy"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: position, scale: zoom, transformOrigin: '50% 95%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12051f] via-[#12051f]/35 via-45% to-transparent" />
            <div data-face className="absolute inset-x-0 bottom-0 p-6 text-start">
              <p className="font-heading text-2xl font-bold text-white flex flex-wrap items-center gap-x-3 gap-y-2">
                {title}
                {badge}
              </p>
              <p className="mt-3 text-sm font-semibold text-pink-200 flex items-center gap-2">
                <RotateCw className="w-4 h-4" />
                {hint}
              </p>
            </div>
          </div>
        }
        back={
          <div data-face className="h-full p-6 flex flex-col text-start border rounded-2xl" style={{ borderColor: color }}>
            <span className="w-14 h-14 rounded-2xl border flex items-center justify-center" style={{ color, borderColor: color }}>
              {icon}
            </span>
            <p className="mt-5 font-heading text-2xl font-bold text-white flex flex-wrap items-center gap-x-3 gap-y-2">
              {title}
              {badge}
            </p>
            <p className="mt-4 text-base text-slate-100 leading-relaxed">{desc}</p>
            <RotateCw className="mt-auto w-4 h-4 text-pink-200" />
          </div>
        }
      />
    </div>
  );
}
