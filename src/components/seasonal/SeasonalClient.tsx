'use client';

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import {
  SEASON_HERO_PLAYED_ATTRIBUTE,
  activeSeason,
  heroPlayedStorageKey,
  seasonIsOn,
  seasonalMotionAllowed,
} from '@/lib/seasonal';

/*
 * Client pieces of the seasonal layer (homepage and 404 only). Everything is
 * hidden until <html data-ra-season> is set by the head script, so these
 * render nothing visible out of season. See AGENTS.md "Seasonal layer".
 */

/**
 * Runs a below-the-fold seasonal moment where visitors can see it. After
 * hydration it marks its box `data-play="armed"` (CSS may then hide the
 * pieces that are about to animate in) and switches to `data-play="true"`
 * the first time the box is well on screen. It never arms out of season,
 * for reduced motion, for Save-Data visitors, or without
 * IntersectionObserver, so without JS everything simply shows at rest.
 */
export function SeasonPlay({
  children,
  className = '',
  ariaHidden = false,
  as: Tag = 'div',
}: {
  readonly children: ReactNode;
  readonly className?: string;
  readonly ariaHidden?: boolean;
  readonly as?: 'div' | 'section';
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [play, setPlay] = useState<'armed' | 'true' | undefined>(undefined);

  useEffect(() => {
    const node = ref.current;
    if (!node || !seasonIsOn() || !seasonalMotionAllowed()) return;
    if (typeof IntersectionObserver === 'undefined') return;
    setPlay('armed');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setPlay('true');
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      className={className}
      data-play={play}
      aria-hidden={ariaHidden || undefined}
    >
      {children}
    </Tag>
  );
}

// One burst of confetti from the bow, fanned out along the ribbon so it
// stays clear of the hero text. Pure CSS (timed from first paint, in step
// with the ribbons); `x`/`y` are the landing offset in px at desktop size
// (scaled down on smaller screens). Every piece (delay + duration) is done
// within 5s (WCAG 2.2.2).
const confetti = [
  { x: -300, y: -40, r: 260, c: '#E4513F', s: 'rect', d: 0.08 },
  { x: -250, y: -56, r: -210, c: '#F2B33D', s: 'star', d: 0.06 },
  { x: -200, y: -30, r: 320, c: '#1BA39C', s: 'rect', d: 0.05 },
  { x: -150, y: -52, r: -280, c: '#F59A2F', s: 'dot', d: 0.04 },
  { x: -100, y: -60, r: 300, c: '#54B86E', s: 'rect', d: 0.02 },
  { x: -60, y: -44, r: -240, c: '#F2B33D', s: 'star', d: 0 },
  { x: 60, y: -48, r: 220, c: '#B83F31', s: 'rect', d: 0 },
  { x: 100, y: -62, r: -300, c: '#44999C', s: 'dot', d: 0.02 },
  { x: 150, y: -34, r: 200, c: '#F2B33D', s: 'rect', d: 0.04 },
  { x: 200, y: -54, r: -200, c: '#E4513F', s: 'star', d: 0.05 },
  { x: 250, y: -28, r: 340, c: '#FFD98A', s: 'dot', d: 0.06 },
  { x: 300, y: -46, r: -320, c: '#D87567', s: 'rect', d: 0.08 },
  { x: -335, y: -20, r: 180, c: '#006C70', s: 'rect', d: 0.12 },
  { x: 335, y: -24, r: -190, c: '#F2B33D', s: 'dot', d: 0.11 },
  { x: -28, y: -64, r: 240, c: '#54B86E', s: 'star', d: 0.1 },
  { x: 30, y: -58, r: -260, c: '#F59A2F', s: 'rect', d: 0.09 },
] as const;

/**
 * The homepage "wrap-up": a coral and a teal satin ribbon zip in from
 * opposite sides along the bottom of the hero, a bow ties itself where they
 * meet, and a sparkler burst plus a puff of confetti go off. It plays once
 * per session from first paint (pure CSS); this component only records that
 * it has played so later views in the session start finished.
 */
export function HeroWrapUp() {
  useEffect(() => {
    if (!activeSeason || !seasonIsOn()) return;
    const html = document.documentElement;
    if (html.hasAttribute(SEASON_HERO_PLAYED_ATTRIBUTE)) return;
    try {
      window.sessionStorage.setItem(heroPlayedStorageKey(activeSeason), '1');
    } catch {
      // Storage is blocked: it may play again on the next full load.
    }
    const started = performance.now();
    const markPlayed = () => html.setAttribute(SEASON_HERO_PLAYED_ATTRIBUTE, '');
    const timer = window.setTimeout(markPlayed, 4_800);
    return () => {
      window.clearTimeout(timer);
      // Leaving the page mid-show: finish it so a client-side return to the
      // homepage doesn't replay. (Ignores React's dev double-mount.)
      if (performance.now() - started > 300) markPlayed();
    };
  }, []);

  return (
    <div aria-hidden="true" className="ra-season-only ra-wrapup pointer-events-none">
      <span className="ra-art ra-ribbon ra-ribbon-coral" />
      <span className="ra-art ra-ribbon ra-ribbon-teal" />
      <span className="ra-bow-anchor">
        <span className="ra-burst">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className="ra-ray" style={{ '--a': `${i * 36}deg` } as CSSProperties} />
          ))}
        </span>
        <span className="ra-confetti">
          {confetti.map((p, i) => (
            <span
              key={i}
              className={`ra-bit ra-bit-${p.s}`}
              style={
                {
                  '--x': `${p.x}px`,
                  '--y': `${p.y}px`,
                  '--r': `${p.r}deg`,
                  '--c': p.c,
                  animationDelay: `${1.45 + p.d}s`,
                } as CSSProperties
              }
            />
          ))}
        </span>
        <span className="ra-art ra-art-bow ra-bow" />
      </span>
    </div>
  );
}
