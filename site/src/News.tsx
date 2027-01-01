import { useContext } from 'react';
import { CalendarDays } from 'lucide-react';
import { photoExists, photoUrl } from './config.ts';
import { LanguageContext, useSay } from './phrases.ts';

interface Activity {
  title: string;
  titleAm?: string;
  date?: string;
  text?: string;
  textAm?: string;
  photos?: string[];
}

// One file for each activity, written by the team in the editing panel.
const ACTIVITIES = Object.values(
  import.meta.glob<Activity>('../content/news/*.json', { eager: true, import: 'default' })
)
  .filter((activity) => activity.title)
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

/** The team's latest activities, newest first. Shows nothing until there is one. */
export function News({ limit }: { limit?: number }) {
  const lang = useContext(LanguageContext);
  const say = useSay();
  if (!ACTIVITIES.length) return null;

  const day = (date: string) => {
    const value = new Date(`${date.slice(0, 10)}T00:00:00Z`);
    if (Number.isNaN(value.getTime())) return date;
    return value.toLocaleDateString(lang, { dateStyle: 'long', timeZone: 'UTC', calendar: 'gregory' });
  };

  return (
    <section id="latest-activities" className="mb-16">
      <h2 className="font-heading text-3xl font-bold text-white mb-8">{say('Latest Activities')}</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {ACTIVITIES.slice(0, limit).map((activity) => {
          const amharic = lang === 'am' && activity.titleAm;
          const title = amharic ? activity.titleAm! : activity.title;
          const text = (lang === 'am' && activity.textAm) || activity.text;
          const photos = (activity.photos ?? []).filter(photoExists);
          return (
            <article key={`${activity.date}${activity.title}`} className="rounded-3xl overflow-hidden bg-[#180a2f] border border-purple-800/50 flex flex-col">
              {photos.length > 0 && (
                <div tabIndex={photos.length > 1 ? 0 : undefined} className="flex overflow-x-auto snap-x snap-mandatory">
                  {photos.map((photo, i) => (
                    <img
                      key={photo}
                      src={photoUrl(photo)}
                      alt={photos.length > 1 ? `${title} (${i + 1}/${photos.length})` : title}
                      loading="lazy"
                      className="w-full shrink-0 snap-center aspect-[4/3] object-cover object-top"
                    />
                  ))}
                </div>
              )}
              <div className="p-6 flex-1" dir="auto" lang={lang === 'am' ? 'am' : 'en'}>
                {activity.date && (
                  <p className="text-sm text-amber-300 flex items-center gap-2 mb-3" lang={lang}>
                    <CalendarDays className="w-4 h-4 shrink-0" aria-hidden />
                    {day(activity.date)}
                  </p>
                )}
                <h3 className="font-heading text-xl font-bold text-white break-words">{title}</h3>
                {text && <p className="mt-3 text-slate-200 leading-relaxed whitespace-pre-line break-words">{text}</p>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
