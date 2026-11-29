import { activeSeason, buildSeasonScript } from '@/lib/seasonal';

/**
 * Sets <html data-ra-season> before first paint while a season is active
 * (or previewed), and swaps in the seasonal favicon. Render inside the root
 * layout's <head>. See AGENTS.md "Seasonal layer".
 */
export default function SeasonScript() {
  if (!activeSeason) return null;
  return <script id="ra-season" dangerouslySetInnerHTML={{ __html: buildSeasonScript(activeSeason) }} />;
}
