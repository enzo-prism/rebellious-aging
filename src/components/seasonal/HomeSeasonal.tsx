import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight, Footprints, HeartHandshake, Salad } from 'lucide-react';
import { HeroBaubles, HolidayPauseButton, SeasonPlay, TapReplay } from './SeasonalClient';

/*
 * Homepage and 404 pieces of the December (Christmas) seasonal layer. Every
 * piece is hidden by default (`.ra-season-only`, unlayered in
 * src/seasonal.css so it beats Tailwind's display utilities) and only
 * revealed by the <html data-ra-season> attribute the head script sets
 * before first paint, so nothing shifts. Art is CSS background SVGs from
 * public/seasonal/christmas-2026/ so it only downloads in season.
 * See AGENTS.md "Seasonal layer".
 */

/** One greeting per phase of the season; CSS shows the one matching
 *  <html data-ra-phase> (advent when unset). Greetings only: no offers. */
const greetings = [
  { phase: 'advent', big: 'Merry Christmas!', small: 'Age boldly, celebrate loudly.' },
  { phase: 'eve', big: 'Merry Christmas!', small: 'Celebrate loudly, rebels!' },
  { phase: 'newyear', big: 'Happy New Year!', small: 'Here’s to a bold, loud 2027.' },
] as const;

/**
 * The hero greeting as a little marquee sign: gold-foil lettering on deep
 * teal, framed by chasing bulbs, with the pause control tucked into its
 * right end and lit baubles hanging beside it from the strand above. Same
 * slot as the old chip, so nothing below moves.
 */
export function SeasonalGreeting() {
  return (
    <div className="ra-season-only ra-show-flex ra-greet-row">
      <div className="ra-marquee">
        <span aria-hidden="true" className="ra-marquee-dots ra-marquee-dots-a ra-loop" />
        <span aria-hidden="true" className="ra-marquee-dots ra-marquee-dots-b ra-loop" />
        <span aria-hidden="true" className="ra-art ra-art-star ra-greeting-star ra-loop" />
        <p className="ra-greet-text">
          {greetings.map((g) => (
            <span key={g.phase} className={`ra-when ra-when-${g.phase}`}>
              <span className="ra-greet-big">
                <span className="ra-foil">{g.big}</span>
                <span aria-hidden="true" className="ra-foil ra-foil-sheen">
                  {g.big}
                </span>
              </span>{' '}
              <span className="ra-greet-small">{g.small}</span>
            </span>
          ))}
        </p>
        <HolidayPauseButton />
      </div>
      <HeroBaubles />
    </div>
  );
}

/** Settled snow along the top edge of the hero photo, and the warm pool
 *  the wreath's lights throw onto the photo's corner (brighter after dark).
 *  Render inside the photo column, before the carousel. */
export function HeroPhotoDressing() {
  return (
    <>
      <span aria-hidden="true" className="ra-season-only ra-art ra-wreath-lights pointer-events-none" />
      <span aria-hidden="true" className="ra-season-only ra-snowcap pointer-events-none" />
    </>
  );
}

// Three depths of snow over the hero photo. x is % across, t the fall time,
// d a negative delay so the snow is already falling at first paint, w the
// sway in px. `m` flakes also show on phones (16 + nothing else = within the
// 20-particle phone budget; 30 on desktop, within 40).
const flakes = [
  ...[4, 13, 21, 30, 38, 47, 55, 63, 71, 79, 88, 95].map((x, i) => ({ layer: 'far', x, t: 15 + (i % 4) * 1.6, d: -((i * 2.9) % 15), w: 6 + (i % 3) * 3, s: 3 + (i % 2), m: i % 2 === 0 })),
  ...[8, 18, 27, 36, 45, 58, 67, 76, 85, 93].map((x, i) => ({ layer: 'mid', x, t: 10.5 + (i % 3) * 1.4, d: -((i * 2.3) % 10.5), w: 10 + (i % 3) * 4, s: 5 + (i % 3), m: i % 2 === 1 })),
  ...[11, 33, 52, 70, 86, 24, 61, 97].map((x, i) => ({ layer: 'near', x, t: 7 + (i % 3) * 0.9, d: -((i * 1.9) % 7), w: 18 + (i % 2) * 8, s: 12 + (i % 3) * 3, m: i < 2 })),
];

/** Gentle three-layer snowfall clipped to the hero photo. Pure CSS, loops
 *  only while motion is allowed and not paused, and pauses offscreen. In the
 *  New Year week the flakes turn to gold sparkle and confetti. */
export function HeroSnow() {
  return (
    <>
      <span aria-hidden="true" className="ra-season-only ra-photo-pool pointer-events-none" />
      <span aria-hidden="true" className="ra-season-only ra-snow pointer-events-none">
        {flakes.map((f, i) => (
          <span
            key={i}
            className={`ra-flake ra-flake-${f.layer}${f.m ? ' ra-flake-m' : ''}`}
            style={
              {
                '--x': `${f.x}%`,
                '--t': `${f.t}s`,
                '--d': `${f.d.toFixed(2)}s`,
                '--w': `${f.w}px`,
                '--s': `${f.s}px`,
                '--y0': `${(i * 37) % 100}%`,
              } as CSSProperties
            }
          >
            <span className="ra-flake-fall ra-loop">
              <span className="ra-flake-dot ra-loop" />
            </span>
          </span>
        ))}
      </span>
    </>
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
      <span className="ra-lights-glow-b" />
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
            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#FFD98A]">
              <span className="ra-not-newyear">Merry Christmas from Suz</span>
              <span className="ra-only-newyear">Happy New Year from Suz</span>
            </p>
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
 *  butterfly). Pure CSS from first paint, since it is always on screen. Tap
 *  the gift and it wiggles again while the butterfly hops. */
export function NotFoundGift() {
  return (
    <TapReplay className="ra-season-only ra-gift mx-auto mb-6">
      <span className="ra-art ra-art-butterfly ra-gift-butterfly" />
      <span className="ra-art ra-art-gift-lid ra-gift-lid" />
      <span className="ra-art ra-art-gift ra-gift-box" />
    </TapReplay>
  );
}
