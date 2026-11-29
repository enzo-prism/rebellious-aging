'use client';

import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  SEASON_HERO_PLAYED_ATTRIBUTE,
  SEASON_PAUSED_ATTRIBUTE,
  SEASON_PAUSE_KEY,
  activeSeason,
  heroPlayedStorageKey,
  seasonIsOn,
  seasonPaused,
  seasonalMotionAllowed,
} from '@/lib/seasonal';

// useLayoutEffect warns during the static export's server render.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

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

/* ------------------------------------------------------------------ *
 * Premium pass: the lit hero (light strand, hanging baubles, the pause
 * control). Looping ambience is allowed only because the visitor can pause
 * it (WCAG 2.2.2); under reduced motion or Save-Data nothing loops and the
 * pause button is hidden (src/seasonal.css).
 * ------------------------------------------------------------------ */

/** Strand geometry, mirrored from public/seasonal/christmas-2026/strand.svg:
 *  a 160x52 tile whose wire sags from y=5 to y=15.5 between peaks every 80. */
const STRAND_TILE = { width: 160, height: 52, peak: 5, control: 26 } as const;
/** How far the strand sits above the hero's top edge (src/seasonal.css). */
const STRAND_LIFT = 14;
const STRAND_TILES = 18;

/** Tile width in CSS px at the current breakpoint (kept in step with CSS). */
function strandTileWidth(): number {
  return window.matchMedia('(min-width: 640px)').matches ? 160 : 120;
}

/** y of the strand's wire (relative to the hero's top edge) at hero x. */
function wireY(x: number): number {
  const width = strandTileWidth();
  const scale = width / STRAND_TILE.width;
  const half = width / 2;
  const t = (((x % half) + half) % half) / half;
  const y = (1 - t) * (1 - t) * STRAND_TILE.peak + 2 * (1 - t) * t * STRAND_TILE.control + t * t * STRAND_TILE.peak;
  return y * scale - STRAND_LIFT;
}

/** Marks the hero offscreen (or the tab hidden) so its loops pause. */
function useHeroOffscreen(node: HTMLElement | null) {
  useEffect(() => {
    const hero = node?.closest<HTMLElement>('.ra-hero');
    if (!hero || !seasonIsOn() || typeof IntersectionObserver === 'undefined') return;
    let visible = true;
    const sync = () => {
      if (visible && document.visibilityState !== 'hidden') hero.removeAttribute('data-ra-offscreen');
      else hero.setAttribute('data-ra-offscreen', '');
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      sync();
    });
    observer.observe(hero);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [node]);
}

/**
 * A lit string of lights along the top edge of the homepage hero. Tap or
 * click it and a pluck ripples out from that spot. The hit area is the
 * strand itself (38px+ tall), which sits in the hero's top padding, clear of
 * every control.
 */
export function HeroStrand() {
  const [node, setNode] = useState<HTMLSpanElement | null>(null);
  const [pluck, setPluck] = useState<{ at: number; n: number } | null>(null);
  useHeroOffscreen(node);

  const onPointerDown = (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (!seasonalMotionAllowed() || seasonPaused()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const at = Math.floor((event.clientX - rect.left) / strandTileWidth());
    setPluck((current) => ({ at, n: (current?.n ?? 0) + 1 }));
  };

  return (
    <span ref={setNode} aria-hidden="true" className="ra-season-only ra-show-flex ra-strand" onPointerDown={onPointerDown}>
      <span className="ra-strand-pool" />
      {Array.from({ length: STRAND_TILES }, (_, i) => (
        <span
          key={i}
          className="ra-tile"
          data-pluck={pluck ? (pluck.n % 2 ? 'a' : 'b') : undefined}
          style={
            {
              '--i': i,
              animationDelay: pluck ? `${Math.abs(i - pluck.at) * 0.06}s` : undefined,
            } as CSSProperties
          }
        >
          <span className="ra-tile-glow ra-tile-glow-a ra-loop" />
          <span className="ra-tile-glow ra-tile-glow-b ra-loop" />
          <span className="ra-tile-bulbs" />
          <span className="ra-tile-flash" />
        </span>
      ))}
    </span>
  );
}

const baubles = [
  { id: 'coral', x: 6, y: 2, size: 40, phone: true },
  { id: 'gold', x: 46, y: -8, size: 28, phone: true },
  { id: 'teal', x: 92, y: 6, size: 46, phone: false },
] as const;

/**
 * Glossy baubles hanging from the strand into the empty space beside the
 * greeting. Their strings are measured to meet the wire exactly. Tap one and
 * it swings; otherwise they sway gently (paused with everything else).
 */
export function HeroBaubles() {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [swing, setSwing] = useState<Record<string, number>>({});

  useIsoLayoutEffect(() => {
    const box = ref.current;
    const hero = box?.closest<HTMLElement>('.ra-hero');
    if (!box || !hero || !seasonIsOn()) return;
    const measure = () => {
      const heroRect = hero.getBoundingClientRect();
      const boxRect = box.getBoundingClientRect();
      const top = boxRect.top - heroRect.top;
      box.querySelectorAll<HTMLElement>('.ra-hang').forEach((hang) => {
        const x = boxRect.left - heroRect.left + hang.offsetLeft + hang.offsetWidth / 2;
        // String length from the wire down to the bauble's hook.
        hang.style.setProperty('--drop', `${Math.max(12, top + hang.offsetTop - wireY(x)).toFixed(1)}px`);
      });
      box.setAttribute('data-ready', '');
    };
    measure();
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(hero);
    window.addEventListener('resize', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="ra-baubles"
    >
      {baubles.map((b) => (
        <span
          key={b.id}
          className={`ra-hang ra-hang-${b.id}${b.phone ? '' : ' ra-hang-wide'}`}
          style={{ '--x': `${b.x}px`, '--y': `${b.y}px`, '--s': `${b.size}px` } as CSSProperties}
        >
          <span
            className="ra-bauble ra-loop"
            data-swing={swing[b.id] ? (swing[b.id] % 2 ? 'a' : 'b') : undefined}
            onAnimationEnd={(event) => {
              if (event.animationName.startsWith('ra-swing')) setSwing((current) => ({ ...current, [b.id]: 0 }));
            }}
          >
            <span className="ra-bauble-string" />
            <span
              className={`ra-art ra-bauble-art ra-art-bauble-${b.id}`}
              onPointerDown={() => {
                if (!seasonalMotionAllowed() || seasonPaused()) return;
                setSwing((current) => ({ ...current, [b.id]: (current[b.id] ?? 0) + 1 }));
              }}
            />
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * "Pause holiday animations": a small gold snowflake toggle on the greeting
 * sign. It stops every looping decoration (lights, marquee, snow, sway) and
 * remembers the choice. Hidden under reduced motion and Save-Data, where
 * nothing loops in the first place.
 */
export function HolidayPauseButton() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setPaused(seasonPaused());
  }, []);

  const toggle = () => {
    const next = !seasonPaused();
    const html = document.documentElement;
    if (next) html.setAttribute(SEASON_PAUSED_ATTRIBUTE, '');
    else html.removeAttribute(SEASON_PAUSED_ATTRIBUTE);
    try {
      if (next) window.localStorage.setItem(SEASON_PAUSE_KEY, '1');
      else window.localStorage.removeItem(SEASON_PAUSE_KEY);
    } catch {
      // Storage is blocked: the choice lasts for this page view.
    }
    setPaused(next);
  };

  return (
    <button
      type="button"
      className="ra-pause"
      aria-pressed={paused}
      aria-label="Pause holiday animations"
      title={paused ? 'Play holiday animations' : 'Pause holiday animations'}
      onClick={toggle}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="ra-pause-flake">
        <path
          d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5M9.6 3.9 12 6.3l2.4-2.4M9.6 20.1 12 17.7l2.4 2.4M3.3 10.1l3.3.9-.9 3.3M20.7 13.9l-3.3-.9.9-3.3M5.7 3.6l.9 3.3-3.3.9M18.3 20.4l-.9-3.3 3.3-.9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="ra-pause-play">
        <path d="M9 7.2v9.6L16.6 12Z" fill="currentColor" />
      </svg>
    </button>
  );
}

/** A decorative piece that replays a small reaction when tapped (the 404
 *  gift). It stays aria-hidden and is never focusable. */
export function TapReplay({ className, children }: { readonly className: string; readonly children: ReactNode }) {
  const [taps, setTaps] = useState(0);
  return (
    <div
      aria-hidden="true"
      className={className}
      data-tap={taps ? (taps % 2 ? 'a' : 'b') : undefined}
      onPointerDown={() => {
        if (seasonalMotionAllowed()) setTaps((n) => n + 1);
      }}
    >
      {children}
    </div>
  );
}
