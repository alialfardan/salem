import { useContext, useEffect, useRef, useState } from 'react';
import { Calendar, Camera, ChevronLeft, ChevronRight, Filter, MapPin, Maximize2, X } from 'lucide-react';
import { PHOTO_FILTERS, PHOTOS, photoUrl } from './config.ts';
import { GALLERY_ILLUSTRATIONS, stockPhoto } from './originalContent.ts';
import { LanguageContext, useSay } from './phrases.ts';
import type { Text } from './translations.ts';
import { type PageProps, PageShell } from './ui.tsx';

interface Photo {
  id: string;
  title: string;
  titleAm?: string;
  src: string;
  small: string;
  category: 'community' | 'food_aid' | 'maternal' | 'education';
  description?: string;
}

// The organization's own photos first, then the original site's stock pictures.
const ALL: Photo[] = [
  ...PHOTOS.map(({ image, title, titleAm, category }): Photo => ({
    id: image,
    title: title || image.match(/^photos\/(\d+)\.webp$/)?.[1] || '',
    titleAm,
    src: photoUrl(image),
    small: photoUrl(image, true),
    category: category || 'community',
  })),
  ...GALLERY_ILLUSTRATIONS.map(({ photo, ...rest }): Photo => ({ ...rest, src: stockPhoto(photo), small: stockPhoto(photo, 720) })),
];

const categoryLabel = (t: Text, { category }: Photo) =>
  category === 'community' ? t.gallery.community : t.gallery.filters[category];

/** The team's title, or the kind of photo when it has none. */
function useTitle(t: Text) {
  const say = useSay();
  const lang = useContext(LanguageContext);
  return (photo: Photo) => (lang === 'am' && photo.titleAm) || say(photo.title) || categoryLabel(t, photo);
}

function Lightbox({ t, photo, photos, onChange }: { t: Text; photo: Photo; photos: Photo[]; onChange: (photo: Photo | null) => void }) {
  const say = useSay();
  const titleOf = useTitle(t);
  const ref = useRef<HTMLDialogElement>(null);
  const g = t.gallery;
  const step = (by: number) => onChange(photos[(photos.indexOf(photo) + by + photos.length) % photos.length]);
  const button =
    'absolute p-2.5 rounded-full bg-purple-950/80 hover:bg-purple-900 text-white border border-purple-700/50 cursor-pointer';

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
      aria-label={`${g.title}: ${titleOf(photo)}`}
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        const forward = document.documentElement.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') step(e.key === forward ? 1 : -1);
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-3xl bg-[#15092a] text-slate-100 border border-purple-700/60 shadow-2xl backdrop:bg-black/90"
    >
      <div className="relative bg-black">
        <img
          src={photo.src}
          alt={photo.description ? say(photo.description) : `${g.description} (${titleOf(photo)})`}
          onContextMenu={(e) => e.preventDefault()}
          className="h-[60vh] w-full object-contain select-none"
        />
        <button type="button" onClick={() => step(-1)} aria-label={g.previous} className={`${button} start-3 top-1/2 -translate-y-1/2`}>
          <ChevronLeft className="w-5 h-5 rtl:rotate-180" aria-hidden />
        </button>
        <button type="button" onClick={() => step(1)} aria-label={g.next} className={`${button} end-3 top-1/2 -translate-y-1/2`}>
          <ChevronRight className="w-5 h-5 rtl:rotate-180" aria-hidden />
        </button>
        <button type="button" onClick={() => ref.current?.close()} aria-label={g.close} className={`${button} end-3 top-3`}>
          <X className="w-5 h-5" aria-hidden />
        </button>
      </div>
      <div className="p-6 bg-gradient-to-b from-[#180a31] to-[#120624]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3 text-xs text-slate-400">
          <span className="px-3 py-1 rounded-full font-semibold uppercase bg-purple-950 text-amber-300 border border-purple-700/50">
            {categoryLabel(t, photo)}
          </span>
          {photo.description ? g.illustration : <span className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-pink-400" aria-hidden />{g.location}</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-amber-400" aria-hidden />{g.date}</span>
          </span>}
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">{titleOf(photo)}</h2>
        <p className="text-slate-200 text-sm leading-relaxed">{photo.description ? say(photo.description) : g.description}</p>
      </div>
    </dialog>
  );
}

export function Gallery({ t }: PageProps) {
  const say = useSay();
  const titleOf = useTitle(t);
  const g = t.gallery;
  const [filter, setFilter] = useState<(typeof PHOTO_FILTERS)[number]>('all');
  const [open, setOpen] = useState<Photo | null>(null);
  const photos = filter === 'all' ? ALL : ALL.filter((photo) => photo.category === filter);

  return (
    <PageShell>
      <header className="mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-700/50 text-amber-300 text-xs font-semibold mb-3">
          <Camera className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden />
          <span>{g.subtitle}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-wide leading-tight">{g.title}</h1>
        <p className="mt-2 text-slate-300 max-w-xl">{g.subtitle}</p>
      </header>

      <div className="flex items-center gap-2 overflow-x-auto p-1 pb-4 mb-6">
        <Filter className="w-4 h-4 text-slate-400 shrink-0 me-1" aria-hidden />
        {PHOTO_FILTERS.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
              filter === id
                ? 'bg-purple-900 border-amber-400 text-amber-300'
                : 'bg-purple-950/40 border-purple-800/40 text-slate-300 hover:bg-purple-900/40 hover:text-white'
            }`}
          >
            {g.filters[id]}
          </button>
        ))}
      </div>

      {photos.length === 0 && <p role="status" className="py-16 text-center text-slate-300">{g.empty}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setOpen(photo)}
            className="group text-start rounded-2xl bg-[#15092a] border border-purple-800/40 overflow-hidden shadow-xl hover:border-pink-500/60 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <span className="block h-64 overflow-hidden relative">
              <img
                src={photo.small}
                alt=""
                loading="lazy"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none"
              />
              <span className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#15092a] via-[#15092a]/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              <span className="absolute top-3 start-3 flex items-center gap-1.5">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase bg-purple-950/90 text-amber-300 border border-purple-700/50">{categoryLabel(t, photo)}</span>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-pink-600 text-white">{photo.description ? g.illustration : g.attached}</span>
              </span>
              <span className="absolute top-3 end-3 p-2 rounded-xl bg-purple-950/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" aria-hidden />
              </span>
            </span>
            <span className="block p-4 space-y-1.5">
              <span className="block text-base font-bold text-white group-hover:text-amber-300 transition-colors">{titleOf(photo)}</span>
              <span className="text-xs text-slate-300 line-clamp-2">{photo.description ? say(photo.description) : g.description}</span>
              {!photo.description && (
              <span className="pt-2 flex items-center justify-between gap-2 text-[11px] text-slate-400">
                <span className="flex items-center gap-1 min-w-0">
                  <MapPin className="w-3 h-3 text-pink-400 shrink-0" aria-hidden />
                  <span className="truncate">{g.location}</span>
                </span>
                <span className="shrink-0">{g.date}</span>
              </span>
              )}
            </span>
          </button>
        ))}
      </div>

      {open !== null && <Lightbox t={t} photo={open} photos={photos} onChange={setOpen} />}
    </PageShell>
  );
}
