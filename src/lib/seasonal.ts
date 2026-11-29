/* ------------------------------------------------------------------ *
 * Seasonal layer: a small, optional celebration on top of the design,
 * never a re-theme. See AGENTS.md "Seasonal layer".
 *
 * The site is a static export, so the season is decided in the browser by a
 * tiny inline <head> script (`buildSeasonScript`) that sets
 * <html data-ra-season="christmas"> before first paint. Decorations switch
 * on and off on Suz's local calendar day (Pacific) without a redeploy, and
 * every seasonal style in src/seasonal.css is keyed off that attribute, so
 * nothing shifts and nothing downloads out of season.
 *
 * This module has no imports so the unit tests can load it directly.
 * ------------------------------------------------------------------ */

export const SEASON_ATTRIBUTE = 'data-ra-season';
/** Set before first paint when the homepage wrap-up already played this
 *  session (it then renders in its finished state). */
export const SEASON_HERO_PLAYED_ATTRIBUTE = 'data-ra-season-played';
/** Set before first paint for Save-Data visitors: no seasonal motion. */
export const SEASON_STILL_ATTRIBUTE = 'data-ra-season-still';

/** `?season=christmas` previews, `?season=off` opts out, `?season=auto` resets. */
export const SEASON_QUERY_PARAM = 'season';
/** localStorage: "off" keeps decorations off in this browser. */
export const SEASON_OPT_OUT_KEY = 'ra-season';
/** sessionStorage: "1" forces the season on for this tab (previews/QA). */
export const SEASON_PREVIEW_KEY = 'ra-season-preview';

export type SeasonName = 'christmas';

export type SeasonalTheme = {
  readonly id: string;
  readonly name: SeasonName;
  /** Inclusive local calendar days (YYYY-MM-DD) in `timeZone`. */
  readonly startsOn: string;
  readonly endsOn: string;
  readonly timeZone: string;
  /** Seasonal favicon swapped in by the head script. */
  readonly icon: string;
};

/** From the day after Thanksgiving through New Year's Eve. Art lives in
 *  public/seasonal/christmas-2026/. */
export const christmas2026: SeasonalTheme = {
  id: 'christmas-2026',
  name: 'christmas',
  startsOn: '2026-11-27',
  endsOn: '2026-12-31',
  timeZone: 'America/Los_Angeles',
  icon: '/seasonal/christmas-2026/icon.svg',
};

/** The season this build knows about, or null to ship no seasonal script. */
export const activeSeason: SeasonalTheme | null = christmas2026;

/** sessionStorage key: the homepage wrap-up (ribbons, bow, confetti) has
 *  played this session. */
export function heroPlayedStorageKey(theme: SeasonalTheme): string {
  return `ra-season-hero:${theme.id}`;
}

/** YYYY-MM-DD for `now` on the theme's local calendar. */
export function seasonLocalDate(now: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone,
  }).format(now);
}

export function isSeasonInRange(theme: SeasonalTheme, now: Date): boolean {
  const today = seasonLocalDate(now, theme.timeZone);
  return today >= theme.startsOn && today <= theme.endsOn;
}

/** Client helper: true when the active season is switched on for this page. */
export function seasonIsOn(): boolean {
  if (typeof document === 'undefined' || !activeSeason) return false;
  return document.documentElement.getAttribute(SEASON_ATTRIBUTE) === activeSeason.name;
}

/** Client helper: seasonal motion is allowed for this visitor. */
export function seasonalMotionAllowed(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  if (document.documentElement.hasAttribute(SEASON_STILL_ATTRIBUTE)) return false;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !connection?.saveData;
}

/**
 * Inline <head> script. It runs synchronously before first paint, so
 * seasonal art never flashes in or shifts layout, and it fails closed (no
 * attribute) on any error. In season it also:
 * - marks Save-Data visitors (no seasonal motion),
 * - marks a homepage wrap-up that already played this session,
 * - swaps the favicon links for the seasonal icon, and keeps doing so with a
 *   MutationObserver because Next can re-insert its metadata <link>s,
 * - restores the attribute if React resets <html> after a hydration error.
 * Storage access is individually guarded because blocked site data makes
 * even the `localStorage` getter throw.
 */
export function buildSeasonScript(theme: SeasonalTheme): string {
  const config = JSON.stringify({
    attribute: SEASON_ATTRIBUTE,
    played: SEASON_HERO_PLAYED_ATTRIBUTE,
    playedKey: heroPlayedStorageKey(theme),
    still: SEASON_STILL_ATTRIBUTE,
    name: theme.name,
    startsOn: theme.startsOn,
    endsOn: theme.endsOn,
    timeZone: theme.timeZone,
    param: SEASON_QUERY_PARAM,
    optOutKey: SEASON_OPT_OUT_KEY,
    previewKey: SEASON_PREVIEW_KEY,
    icon: theme.icon,
  }).replace(/</g, '\\u003c');

  return `(function(c){try{
var d=document.documentElement;
function area(n){try{return window[n]||null}catch(e){return null}}
function get(s,k){try{return s?s.getItem(k):null}catch(e){return null}}
function put(s,k,v){try{if(s){if(v===null)s.removeItem(k);else s.setItem(k,v)}}catch(e){}}
var ls=area("localStorage"),ss=area("sessionStorage"),q=null;
try{q=new URLSearchParams(window.location.search).get(c.param)}catch(e){}
if(q==="off"){put(ls,c.optOutKey,"off");put(ss,c.previewKey,null)}
else if(q===c.name){put(ls,c.optOutKey,null);put(ss,c.previewKey,"1")}
else if(q==="auto"){put(ls,c.optOutKey,null);put(ss,c.previewKey,null)}
if(q==="off"||get(ls,c.optOutKey)==="off")return;
var on=q===c.name||get(ss,c.previewKey)==="1";
if(!on){var t=new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:c.timeZone}).format(new Date());
on=/^\\d{4}-\\d{2}-\\d{2}$/.test(t)&&t>=c.startsOn&&t<=c.endsOn}
if(!on)return;
d.setAttribute(c.attribute,c.name);
try{var n=window.navigator;if(n&&n.connection&&n.connection.saveData)d.setAttribute(c.still,"")}catch(e){}
if(get(ss,c.playedKey)==="1")d.setAttribute(c.played,"");
try{new MutationObserver(function(){if(d.getAttribute(c.attribute)!==c.name)d.setAttribute(c.attribute,c.name)}).observe(d,{attributes:true,attributeFilter:[c.attribute]})}catch(e){}
function icons(){var l=document.querySelectorAll('link[rel~="icon"]');for(var i=0;i<l.length;i++){if(l[i].getAttribute("href")!==c.icon){l[i].setAttribute("href",c.icon);l[i].setAttribute("type","image/svg+xml")}}}
icons();try{new MutationObserver(icons).observe(document.head,{childList:true})}catch(e){}
}catch(e){}})(${config});`;
}
