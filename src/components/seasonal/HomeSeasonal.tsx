import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight, Footprints, HeartHandshake, Salad } from 'lucide-react';
import { SeasonPlay } from './SeasonalClient';

/*
 * Homepage and 404 pieces of the December (Christmas) seasonal layer. Every
 * piece is hidden by default (`.ra-season-only`, unlayered in
 * src/seasonal.css so it beats Tailwind's display utilities) and only
 * revealed by the <html data-ra-season> attribute the head script sets
 * before first paint, so nothing shifts. Art is CSS background SVGs from
 * public/seasonal/christmas-2026/ so it only downloads in season.
 * See AGENTS.md "Seasonal layer".
 */

/** "Merry Christmas" chip above the hero eyebrow, with a twinkling star. */
export function SeasonalGreeting() {
  return (
    <p className="ra-season-only ra-show-flex ra-greeting w-fit items-center gap-2 rounded-2xl border border-coral/25 bg-[#FCEFEC] py-1.5 pl-2.5 pr-4 text-sm font-semibold text-coral-dark sm:rounded-full">
      <span aria-hidden="true" className="ra-art ra-art-star ra-greeting-star h-4 w-4 shrink-0" />
      Merry Christmas! Age boldly, celebrate loudly.
    </p>
  );
}

/** A citrus, berry and greens wreath tucked behind the hero photo's top
 *  right corner. Render before the carousel so the photo paints over it. */
export function HeroWreath() {
  return <span aria-hidden="true" className="ra-season-only ra-art ra-art-wreath ra-wreath pointer-events-none" />;
}

/** A string of lights along the top of a section. The bulbs light up with
 *  a double heartbeat when it scrolls into view, then stay lit. */
export function LightsGarland() {
  return (
    <SeasonPlay ariaHidden className="ra-season-only ra-lights pointer-events-none">
      <span className="ra-lights-glow" />
      <span className="ra-lights-bulbs" />
    </SeasonPlay>
  );
}

// General, joyful ideas in Suz's voice. Keep them general: no health claims.
const joyIdeas = [
  {
    icon: Salad,
    title: 'Bring the dish you love',
    body: 'Show up with a colorful, plant-strong favorite. Generosity tastes even better when it’s bright.',
  },
  {
    icon: Footprints,
    title: 'Move after the meal',
    body: 'A walk around the block together counts. Fresh air, good talk, and a few more laughs.',
  },
  {
    icon: HeartHandshake,
    title: 'Say thank you out loud',
    body: 'Tell someone what they mean to you. It’s a gift that never needs wrapping.',
  },
] as const;

const bandStars: readonly CSSProperties[] = [
  { top: '14%', right: '7%', width: 22, animationDelay: '0s' },
  { top: '30%', right: '16%', width: 12, animationDelay: '0.6s' },
  { top: '62%', right: '4%', width: 14, animationDelay: '1.1s' },
  { bottom: '12%', left: '44%', width: 12, animationDelay: '0.3s' },
  { top: '20%', left: '36%', width: 10, animationDelay: '0.9s' },
];

/** Homepage seasonal band: "Joy is a practice", three small holiday ideas,
 *  a citrus garland and confetti on deep teal. */
export function JoyBand() {
  return (
    <section aria-labelledby="ra-joy-title" className="ra-season-only px-4 pb-4 pt-12 sm:px-6 lg:pt-16">
      <SeasonPlay className="ra-joy relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-teal-dark px-6 pb-8 pt-16 text-white shadow-xl sm:px-10 sm:pb-10 sm:pt-20 lg:px-12 lg:pb-12">
        <span aria-hidden="true" className="ra-joy-confetti pointer-events-none absolute inset-0" />
        <span aria-hidden="true" className="ra-joy-glow pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full" />
        <span aria-hidden="true" className="ra-joy-garland pointer-events-none absolute inset-x-0 top-0 h-12" />
        {bandStars.map((style, index) => (
          <span key={index} aria-hidden="true" className="ra-art ra-art-star ra-joy-star pointer-events-none absolute hidden lg:block" style={style} />
        ))}
        <div className="relative grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:items-center lg:gap-14">
          <div>
            <span aria-hidden="true" className="ra-art ra-art-wreath ra-joy-wreath block h-20 w-20 sm:h-24 sm:w-24" />
            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#FFD98A]">Merry Christmas from Suz</p>
            <h2 id="ra-joy-title" className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Joy is a practice. <span className="ra-joy-loud">Celebrate it loudly.</span>
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-white/85">
              Three small ways to make this season feel like you.
            </p>
            <Link
              href="/recipes"
              className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-[#FFD98A] underline decoration-[#FFD98A]/50 underline-offset-4 hover:decoration-[#FFD98A]"
            >
              Find a plant-strong recipe to share
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3">
            {joyIdeas.map(({ icon: Icon, title, body }, index) => (
              <li
                key={title}
                className="ra-joy-card rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm"
                style={{ '--i': index } as CSSProperties}
              >
                <span className="ra-joy-icon flex h-11 w-11 items-center justify-center rounded-full bg-[#FFD98A] text-teal-dark">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-white">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-white/80">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </SeasonPlay>
    </section>
  );
}

/** 404: a gift whose lid hops off and lets a butterfly out (the "R"'s
 *  butterfly). Pure CSS from first paint, since it is always on screen. */
export function NotFoundGift() {
  return (
    <div aria-hidden="true" className="ra-season-only ra-gift pointer-events-none mx-auto mb-6">
      <span className="ra-art ra-art-butterfly ra-gift-butterfly" />
      <span className="ra-art ra-art-gift-lid ra-gift-lid" />
      <span className="ra-art ra-art-gift ra-gift-box" />
    </div>
  );
}
