import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_PHOTOS, photoUrl } from './config.ts';
import type { Text } from './translations.ts';

const SECONDS = 5;

interface PhotoSliderProps {
  t: Text;
  index: number;
  onChange: (index: number) => void;
}

/** The organization's own photos, changing by themselves until paused, hovered or focused. */
export function PhotoSlider({ t, index, onChange }: PhotoSliderProps) {
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [held, setHeld] = useState(false);
  const count = HERO_PHOTOS.length;

  useEffect(() => {
    if (!playing || held) return;
    const timer = setTimeout(() => onChange((index + 1) % count), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [playing, held, index, count, onChange]);

  const round =
    'absolute z-10 w-11 h-11 rounded-full bg-purple-950/80 hover:bg-purple-900 border border-purple-600/60 text-white flex items-center justify-center cursor-pointer transition-colors';

  return (
    <div
      role="group"
      aria-label={t.gallery.title}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)}
      onBlur={() => setHeld(false)}
      className="mt-12 max-w-4xl mx-auto"
    >
      <div className="relative aspect-[4/3] sm:aspect-[3/2] rounded-3xl overflow-hidden border border-purple-700/50 shadow-2xl bg-[#15092a]">
        {HERO_PHOTOS.map((photo, i) => {
          // Only the photo on show and its neighbours are downloaded.
          const near = [0, 1, count - 1].includes((i - index + count) % count);
          return (
            <img
              key={photo}
              src={near ? photoUrl(photo) : undefined}
              alt={i === index ? `${t.gallery.description} (${i + 1}/${count})` : ''}
              aria-hidden={i !== index}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}
            />
          );
        })}
        <button type="button" aria-label={t.gallery.previous} onClick={() => onChange((index - 1 + count) % count)} className={`${round} start-3 top-1/2 -translate-y-1/2`}>
          <ChevronLeft className="w-5 h-5 rtl:rotate-180" aria-hidden />
        </button>
        <button type="button" aria-label={t.gallery.next} onClick={() => onChange((index + 1) % count)} className={`${round} end-3 top-1/2 -translate-y-1/2`}>
          <ChevronRight className="w-5 h-5 rtl:rotate-180" aria-hidden />
        </button>
        <button type="button" aria-label={playing ? t.ui.pause : t.ui.play} onClick={() => setPlaying(!playing)} className={`${round} end-3 bottom-3`}>
          {playing ? <Pause className="w-4 h-4" aria-hidden /> : <Play className="w-4 h-4" aria-hidden />}
        </button>
      </div>
      <div className="mt-2 flex justify-center">
        {HERO_PHOTOS.map((photo, i) => (
          <button key={photo} type="button" aria-label={`${i + 1}/${count}`} aria-current={i === index} onClick={() => onChange(i)} className="p-2.5 cursor-pointer group">
            <span className={`block h-2 rounded-full transition-all ${i === index ? 'w-7 bg-amber-400' : 'w-2 bg-purple-400/60 group-hover:bg-purple-300'}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
