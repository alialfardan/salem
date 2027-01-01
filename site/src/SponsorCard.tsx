import { useState } from 'react';
import { useSay } from './phrases.ts';
import { CheckCircle2, Heart, RotateCw } from 'lucide-react';
import type { SPONSOR_PROFILES } from './originalContent.ts';
import FlipCard from './reactbits/FlipCard.tsx';

interface SponsorCardProps {
  profile: (typeof SPONSOR_PROFILES)[number];
  onSponsor: () => void;
}

/** A sponsorship card that flips over, when pressed or swiped, to show the monthly needs. */
export function SponsorCard({ profile, onSponsor }: SponsorCardProps) {
  const say = useSay();
  const [flipped, setFlipped] = useState(false);
  const goal = (
    <p className="flex items-center justify-between text-sm">
      <span className="text-slate-300">{say('Monthly Goal')}</span>
      <span className="font-bold text-emerald-400 font-heading"><bdi>${profile.monthlyGoal}</bdi> {say('/ month')}</span>
    </p>
  );

  return (
    <div id={`sponsor-profile-${profile.id}`}>
      <h3 className="sr-only">{say(profile.name)}</h3>
      <FlipCard
        // Screen readers get the text of the side on show, because a button hides its content from them.
        ariaLabel={[profile.name, ...(flipped ? profile.needs : [profile.story]), `$${profile.monthlyGoal} ${say('/ month')}`].map(say).join('. ')}
        onFlipChange={setFlipped}
        width={480}
        height={470}
        radius={24}
        tiltMax={6}
        hoverScale={1.02}
        background="linear-gradient(to bottom, #2a0f4d, #15092a)"
        className="w-full!"
        front={
          <div className="h-full flex flex-col border border-purple-700/50 rounded-3xl overflow-hidden">
            <div className="relative h-48 shrink-0">
              <img src={profile.imageUrl} alt="" draggable={false} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#220d40] via-transparent to-transparent" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold uppercase bg-purple-950/90 text-amber-300 border border-purple-700/50">
                {say(profile.role)}
              </span>
              {profile.urgent && (
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-[11px] uppercase font-bold tracking-wider bg-rose-600 text-white">
                  {say('Urgent Need')}
                </span>
              )}
            </div>
            <div data-face className="p-5 flex-1 min-h-0 flex flex-col">
              <p className="font-heading text-xl font-bold text-white">{say(profile.name)}</p>
              <p className="text-sm text-slate-200 mt-2 leading-relaxed">{say(profile.story)}</p>
              <div className="mt-auto pt-3 space-y-3">
                {goal}
                <p className="text-sm font-semibold text-pink-300 flex items-center gap-2">
                  <RotateCw className="w-4 h-4" />
                  {say('See the monthly needs')}
                </p>
              </div>
            </div>
          </div>
        }
        back={
          <div data-face className="h-full p-6 flex flex-col border border-amber-400/70 rounded-3xl">
            <p className="font-heading text-xl font-bold text-white">{say(profile.name)}</p>
            <p className="mt-5 text-sm font-semibold text-pink-300">{say('Crucial Monthly Needs:')}</p>
            <ul className="mt-4 space-y-4 text-base text-slate-100">
              {profile.needs.map((need) => (
                <li key={need} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  {say(need)}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-4 border-t border-purple-700/50 space-y-3">
              {goal}
              <RotateCw className="w-4 h-4 text-pink-300" />
            </div>
          </div>
        }
      />
      <button
        type="button"
        onClick={onSponsor}
        className="mt-4 w-full min-h-11 py-3 rounded-xl bg-gradient-to-r from-fuchsia-600 to-rose-600 hover:brightness-110 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
      >
        <Heart className="w-4 h-4 fill-white" aria-hidden />
        {say(profile.action)}
      </button>
    </div>
  );
}
