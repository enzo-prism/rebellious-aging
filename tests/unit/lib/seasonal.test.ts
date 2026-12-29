import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

import {
  SEASON_ATTRIBUTE,
  SEASON_DAYPART_ATTRIBUTE,
  SEASON_HERO_PLAYED_ATTRIBUTE,
  SEASON_PAUSED_ATTRIBUTE,
  SEASON_PAUSE_KEY,
  SEASON_PHASE_ATTRIBUTE,
  SEASON_OPT_OUT_KEY,
  SEASON_PREVIEW_KEY,
  SEASON_STILL_ATTRIBUTE,
  activeSeason,
  buildSeasonScript,
  christmas2026,
  heroPlayedStorageKey,
  isSeasonInRange,
  seasonDaypart,
  seasonLocalDate,
  seasonLocalMinutes,
  seasonPhase,
  type SeasonalTheme,
} from '@/lib/seasonal';

/* ------------------------------------------------------------------ *
 * The head script is tested by running the exact string the layout
 * ships in a fresh VM context with a fake window/document, so the date
 * gate, opt-out and preview rules are checked as visitors get them.
 * ------------------------------------------------------------------ */

class FakeStorage {
  readonly map = new Map<string, string>();
  getItem(key: string) {
    return this.map.has(key) ? (this.map.get(key) as string) : null;
  }
  setItem(key: string, value: string) {
    this.map.set(key, String(value));
  }
  removeItem(key: string) {
    this.map.delete(key);
  }
}

class FakeElement {
  readonly attributes = new Map<string, string>();
  constructor(attrs: Record<string, string> = {}) {
    for (const [k, v] of Object.entries(attrs)) this.attributes.set(k, v);
  }
  getAttribute(name: string) {
    return this.attributes.has(name) ? (this.attributes.get(name) as string) : null;
  }
  setAttribute(name: string, value: string) {
    this.attributes.set(name, value);
  }
  hasAttribute(name: string) {
    return this.attributes.has(name);
  }
  removeAttribute(name: string) {
    this.attributes.delete(name);
  }
}

type Options = {
  now: string;
  search?: string;
  local?: FakeStorage | 'blocked';
  session?: FakeStorage | 'blocked';
  saveData?: boolean;
  icons?: FakeElement[];
};

function run(theme: SeasonalTheme, options: Options) {
  const html = new FakeElement();
  const icons = options.icons ?? [];
  const observers: { callback: () => void; target: unknown }[] = [];
  const intervals: { callback: () => void; ms: number }[] = [];
  const RealDate = Date;
  const fixed = new RealDate(options.now).getTime();
  class FixedDate extends RealDate {
    constructor(...args: unknown[]) {
      if (args.length === 0) super(fixed);
      else super(...(args as [string]));
    }
  }

  const window: Record<string, unknown> = {
    location: { search: options.search ?? '' },
    navigator: options.saveData ? { connection: { saveData: true } } : {},
  };
  for (const [name, value] of [
    ['localStorage', options.local],
    ['sessionStorage', options.session],
  ] as const) {
    if (value === 'blocked') {
      Object.defineProperty(window, name, {
        get() {
          throw new Error('SecurityError');
        },
      });
    } else {
      window[name] = value ?? new FakeStorage();
    }
  }

  const document = {
    documentElement: html,
    head: {},
    querySelectorAll: (selector: string) => (selector.includes('icon') ? icons : []),
  };

  runInNewContext(buildSeasonScript(theme), {
    window,
    document,
    Date: FixedDate,
    Intl,
    URLSearchParams,
    setInterval: (callback: () => void, ms: number) => {
      intervals.push({ callback, ms });
      return intervals.length;
    },
    MutationObserver: class {
      constructor(private readonly callback: () => void) {}
      observe(target: unknown) {
        observers.push({ callback: this.callback, target });
      }
    },
  });

  return { html, icons, observers, intervals, window };
}

const on = (html: FakeElement) => html.getAttribute(SEASON_ATTRIBUTE) === 'christmas';

describe('seasonal date gate', () => {
  it('ships Christmas 2026 on the Pacific calendar, Nov 27 to Dec 31 inclusive', () => {
    expect(activeSeason).toEqual({ ...christmas2026, endsOn: '2026-12-25' });
    expect(christmas2026).toMatchObject({
      startsOn: '2026-11-27',
      endsOn: '2026-12-31',
      timeZone: 'America/Los_Angeles',
    });
  });

  it.each([
    ['2026-11-27T07:59:59Z', false], // Nov 26, 11:59 pm Pacific
    ['2026-11-27T08:00:00Z', true], // Nov 27, midnight Pacific
    ['2026-12-25T18:00:00Z', true],
    ['2027-01-01T07:59:59Z', true], // Dec 31, 11:59 pm Pacific
    ['2027-01-01T08:00:00Z', false], // Jan 1, midnight Pacific
    ['2026-07-04T12:00:00Z', false],
  ])('isSeasonInRange(%s) is %s', (now, expected) => {
    expect(isSeasonInRange(christmas2026, new Date(now))).toBe(expected);
  });

  it('formats the local day in the theme time zone', () => {
    expect(seasonLocalDate(new Date('2026-11-27T07:59:59Z'), 'America/Los_Angeles')).toBe('2026-11-26');
  });

  it.each([
    ['2026-11-27T07:59:59Z', false],
    ['2026-11-27T08:00:00Z', true],
    ['2027-01-01T07:59:59Z', true],
    ['2027-01-01T08:00:00Z', false],
  ])('the head script at %s sets the attribute: %s', (now, expected) => {
    expect(on(run(christmas2026, { now }).html)).toBe(expected);
  });
});

describe('seasonal head script overrides', () => {
  const outOfSeason = '2026-08-01T12:00:00Z';
  const inSeason = '2026-12-10T12:00:00Z';

  it('?season=christmas previews out of season and remembers it for the tab', () => {
    const session = new FakeStorage();
    expect(on(run(christmas2026, { now: outOfSeason, search: '?season=christmas', session }).html)).toBe(true);
    expect(session.getItem(SEASON_PREVIEW_KEY)).toBe('1');
    expect(on(run(christmas2026, { now: outOfSeason, session }).html)).toBe(true);
  });

  it('?season=off opts out in season and remembers it', () => {
    const local = new FakeStorage();
    expect(on(run(christmas2026, { now: inSeason, search: '?season=off', local }).html)).toBe(false);
    expect(local.getItem(SEASON_OPT_OUT_KEY)).toBe('off');
    expect(on(run(christmas2026, { now: inSeason, local }).html)).toBe(false);
  });

  it('?season=auto clears both overrides', () => {
    const local = new FakeStorage();
    const session = new FakeStorage();
    local.setItem(SEASON_OPT_OUT_KEY, 'off');
    session.setItem(SEASON_PREVIEW_KEY, '1');
    expect(on(run(christmas2026, { now: inSeason, search: '?season=auto', local, session }).html)).toBe(true);
    expect(local.getItem(SEASON_OPT_OUT_KEY)).toBeNull();
    expect(session.getItem(SEASON_PREVIEW_KEY)).toBeNull();
    expect(on(run(christmas2026, { now: outOfSeason, local, session }).html)).toBe(false);
  });

  it('ignores unknown values', () => {
    expect(on(run(christmas2026, { now: outOfSeason, search: '?season=halloween' }).html)).toBe(false);
  });

  it('still follows the calendar when storage is blocked', () => {
    expect(on(run(christmas2026, { now: inSeason, local: 'blocked', session: 'blocked' }).html)).toBe(true);
    expect(on(run(christmas2026, { now: outOfSeason, local: 'blocked', session: 'blocked' }).html)).toBe(false);
    expect(
      on(run(christmas2026, { now: inSeason, search: '?season=off', local: 'blocked', session: 'blocked' }).html),
    ).toBe(false);
  });

  it('fails closed when the date gate throws', () => {
    const broken = { ...christmas2026, timeZone: 'Not/AZone' };
    expect(on(run(broken, { now: inSeason }).html)).toBe(false);
  });
});

describe('seasonal head script extras', () => {
  const inSeason = '2026-12-10T12:00:00Z';

  it('marks Save-Data visitors as still', () => {
    expect(run(christmas2026, { now: inSeason, saveData: true }).html.hasAttribute(SEASON_STILL_ATTRIBUTE)).toBe(true);
    expect(run(christmas2026, { now: inSeason }).html.hasAttribute(SEASON_STILL_ATTRIBUTE)).toBe(false);
  });

  it('marks the hero wrap-up as played when it already ran this session', () => {
    const session = new FakeStorage();
    expect(run(christmas2026, { now: inSeason, session }).html.hasAttribute(SEASON_HERO_PLAYED_ATTRIBUTE)).toBe(false);
    session.setItem(heroPlayedStorageKey(christmas2026), '1');
    expect(run(christmas2026, { now: inSeason, session }).html.hasAttribute(SEASON_HERO_PLAYED_ATTRIBUTE)).toBe(true);
  });

  it('swaps every icon link for the seasonal favicon, and only in season', () => {
    const icons = [new FakeElement({ rel: 'icon', href: '/favicon.ico' }), new FakeElement({ rel: 'icon', href: '/a.png' })];
    run(christmas2026, { now: inSeason, icons });
    for (const icon of icons) {
      expect(icon.getAttribute('href')).toBe(christmas2026.icon);
      expect(icon.getAttribute('type')).toBe('image/svg+xml');
    }
    const outIcons = [new FakeElement({ rel: 'icon', href: '/favicon.ico' })];
    run(christmas2026, { now: '2026-08-01T12:00:00Z', icons: outIcons });
    expect(outIcons[0].getAttribute('href')).toBe('/favicon.ico');
  });

  it('restores the attribute if something resets <html>', () => {
    const { html, observers } = run(christmas2026, { now: inSeason });
    const htmlObserver = observers.find((o) => o.target === html);
    expect(htmlObserver).toBeDefined();
    html.removeAttribute(SEASON_ATTRIBUTE);
    htmlObserver?.callback();
    expect(on(html)).toBe(true);
  });

  it('escapes markup in the inline config', () => {
    const script = buildSeasonScript({ ...christmas2026, icon: '/x</script><script>alert(1)</script>.svg' });
    expect(script).not.toContain('</script>');
    expect(script).toContain('\\u003c/script>');
  });
});

describe('seasonal time arc (phase and daypart)', () => {
  // Midnight Pacific is 08:00Z in December (PST, UTC-8).
  it.each([
    ['2026-11-27T08:00:00Z', 'advent'],
    ['2026-12-24T07:59:59Z', 'advent'], // Dec 23, 11:59 pm
    ['2026-12-24T08:00:00Z', 'eve'], // Dec 24, midnight
    ['2026-12-26T07:59:59Z', 'eve'], // Dec 25, 11:59 pm
    ['2026-12-26T08:00:00Z', 'newyear'], // Dec 26, midnight
    ['2027-01-01T07:59:59Z', 'newyear'], // Dec 31, 11:59 pm
  ])('seasonPhase(%s) is %s, and the head script agrees', (now, expected) => {
    expect(seasonPhase(christmas2026, new Date(now))).toBe(expected);
    expect(run(christmas2026, { now }).html.getAttribute(SEASON_PHASE_ATTRIBUTE)).toBe(expected);
  });

  it('turns everything off at local midnight on Jan 1', () => {
    const { html } = run(christmas2026, { now: '2027-01-01T08:00:00Z' });
    expect(on(html)).toBe(false);
    expect(html.getAttribute(SEASON_PHASE_ATTRIBUTE)).toBeNull();
    expect(html.getAttribute(SEASON_DAYPART_ATTRIBUTE)).toBeNull();
  });

  it('a preview outside the season shows advent', () => {
    expect(seasonPhase(christmas2026, new Date('2027-02-01T20:00:00Z'))).toBe('advent');
    const { html } = run(christmas2026, { now: '2027-02-01T20:00:00Z', search: '?season=christmas' });
    expect(html.getAttribute(SEASON_PHASE_ATTRIBUTE)).toBe('advent');
  });

  it('reads local minutes on the Pacific clock', () => {
    expect(seasonLocalMinutes(new Date('2026-12-10T08:00:00Z'), 'America/Los_Angeles')).toBe(0);
    expect(seasonLocalMinutes(new Date('2026-12-11T00:47:00Z'), 'America/Los_Angeles')).toBe(16 * 60 + 47);
  });

  // Dec 10: sunset 16:47 Pacific, so dusk runs 16:17 to 17:17 (00:17Z to 01:17Z).
  it.each([
    ['2026-12-11T00:16:59Z', 'day'],
    ['2026-12-11T00:17:00Z', 'dusk'],
    ['2026-12-11T01:16:59Z', 'dusk'],
    ['2026-12-11T01:17:00Z', 'night'],
    ['2026-12-10T08:00:00Z', 'night'], // midnight
    ['2026-12-10T14:29:00Z', 'night'], // 6:29 am
    ['2026-12-10T14:30:00Z', 'day'], // 6:30 am
    ['2026-12-10T20:00:00Z', 'day'], // noon
  ])('seasonDaypart(%s) is %s, and the head script agrees', (now, expected) => {
    expect(seasonDaypart(christmas2026, new Date(now))).toBe(expected);
    expect(run(christmas2026, { now }).html.getAttribute(SEASON_DAYPART_ATTRIBUTE)).toBe(expected);
  });

  it('uses the later December sunset in the last week (16:55 on Dec 31)', () => {
    expect(seasonDaypart(christmas2026, new Date('2027-01-01T00:24:59Z'))).toBe('day'); // 16:24:59
    expect(seasonDaypart(christmas2026, new Date('2027-01-01T00:25:00Z'))).toBe('dusk');
    expect(run(christmas2026, { now: '2027-01-01T00:25:00Z' }).html.getAttribute(SEASON_DAYPART_ATTRIBUTE)).toBe('dusk');
  });

  it('re-checks the daypart every 10 minutes', () => {
    const { intervals } = run(christmas2026, { now: '2026-12-10T20:00:00Z' });
    expect(intervals.map((i) => i.ms)).toEqual([600_000]);
  });

  it('honours ?phase= and ?daypart= previews in season, and ignores bad values', () => {
    const now = '2026-12-10T20:00:00Z';
    const eve = run(christmas2026, { now, search: '?season=christmas&phase=eve&daypart=night' });
    expect(eve.html.getAttribute(SEASON_PHASE_ATTRIBUTE)).toBe('eve');
    expect(eve.html.getAttribute(SEASON_DAYPART_ATTRIBUTE)).toBe('night');
    expect(eve.intervals).toEqual([]);
    const bad = run(christmas2026, { now, search: '?phase=halloween&daypart=noon' });
    expect(bad.html.getAttribute(SEASON_PHASE_ATTRIBUTE)).toBe('advent');
    expect(bad.html.getAttribute(SEASON_DAYPART_ATTRIBUTE)).toBe('day');
  });

  it('ignores the previews when the season is off', () => {
    const { html } = run(christmas2026, { now: '2026-08-01T12:00:00Z', search: '?phase=eve&daypart=night' });
    expect(html.getAttribute(SEASON_PHASE_ATTRIBUTE)).toBeNull();
    expect(html.getAttribute(SEASON_DAYPART_ATTRIBUTE)).toBeNull();
    const optedOut = run(christmas2026, { now: '2026-12-10T20:00:00Z', search: '?season=off&phase=eve' });
    expect(optedOut.html.getAttribute(SEASON_PHASE_ATTRIBUTE)).toBeNull();
  });

  it('restores a remembered pause, and only in season', () => {
    const local = new FakeStorage();
    local.setItem(SEASON_PAUSE_KEY, '1');
    expect(run(christmas2026, { now: '2026-12-10T20:00:00Z', local }).html.hasAttribute(SEASON_PAUSED_ATTRIBUTE)).toBe(true);
    expect(run(christmas2026, { now: '2026-08-01T12:00:00Z', local }).html.hasAttribute(SEASON_PAUSED_ATTRIBUTE)).toBe(false);
    expect(run(christmas2026, { now: '2026-12-10T20:00:00Z' }).html.hasAttribute(SEASON_PAUSED_ATTRIBUTE)).toBe(false);
  });
});

describe('seasonal art', () => {
  const root = path.resolve(__dirname, '../../..');

  it('ships every art file the seasonal stylesheet references', () => {
    const css = readFileSync(path.join(root, 'src/seasonal.css'), 'utf8');
    const urls = [...css.matchAll(/url\(['"]?(\/seasonal\/[^'")]+)['"]?\)/g)].map((m) => m[1]);
    expect(urls.length).toBeGreaterThan(10);
    for (const url of urls) {
      expect(existsSync(path.join(root, 'public', url)), url).toBe(true);
    }
    expect(existsSync(path.join(root, 'public', christmas2026.icon))).toBe(true);
  });

  it('keeps every art url behind the season attribute', () => {
    const css = readFileSync(path.join(root, 'src/seasonal.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const rules = css.split('}');
    for (const rule of rules) {
      if (!rule.includes('url(')) continue;
      expect(rule, rule.slice(0, 120)).toContain(`[${SEASON_ATTRIBUTE}`);
    }
  });
});
