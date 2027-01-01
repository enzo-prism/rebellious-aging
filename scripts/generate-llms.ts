import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { getPublicBlogPosts, getBlogPostSeoTitle, getBlogPostSeoDescription } from '../src/data/blogPosts';
import { seoRoutes } from '../src/data/seoRoutes';
import { recipes, slugifyRecipeTitle } from '../src/data/recipes';
import { suzVideos, videoPath } from '../src/data/suzVideos';
import { homeFaqs } from '../src/data/faqs';
import { guides, getGuidePath } from '../src/data/guides';
import { getSpeakingEventPath, speakingEvents } from '../src/data/speakingEvents';
import { siteMetadata } from '../src/lib/siteMetadata';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, '..');
const outputPath = join(projectRoot, 'public', 'llms.txt');
const baseUrl = siteMetadata.baseUrl.replace(/\/$/, '');
const host = new URL(baseUrl).host;

const toAbsoluteUrl = (path: string) => {
  if (path === '/' || path === '') {
    return `${baseUrl}/`;
  }

  return `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
};

const keyPaths = [
  '/',
  '/our-story',
  '/retirement',
  '/starter-kit',
  '/pillars/confidence',
  '/pillars/style',
  '/pillars/health',
  '/pillars/gratitude',
  '/pillars/health/nutrition-guide',
  '/pillars/health/resource-guide',
  '/welcome-letter',
  '/events',
  '/speaking-events',
  '/dr-seuss',
  '/the-talk',
  '/guides',
  '/nutrition',
  '/blog',
  '/recipes',
  '/recipes-for-a-better-summer',
  '/video-series',
  ...suzVideos.map(videoPath),
  '/video-series/plant-based-living',
  '/facebook-group',
  '/contact',
  '/live-loud-hat',
];

export const buildLlmsText = () => [
  `# Rebellious Aging (${host})`,
  '',
  'Suzanne “Suz” Meinhardt founded Rebellious Aging, a community where women of all ages share stories about retirement, personal style, plant-based living and gratitude.',
  '',
  '## Canonical site',
  `- ${toAbsoluteUrl('/')}`,
  '',
  '## Crawl files',
  `- ${toAbsoluteUrl('/robots.txt')}`,
  `- ${toAbsoluteUrl('/sitemap.xml')}`,
  '',
  '## Key sections',
  ...keyPaths.map((path) => {
    const meta = seoRoutes.find((route) => route.path === path);
    return `- [${meta?.title ?? path}](${toAbsoluteUrl(path)}): ${meta?.description ?? ''}`;
  }),
  '',
  '## Free plant-based booklets and guides',
  `- ${toAbsoluteUrl('/guides')}`,
  ...guides.map((guide) => `- ${toAbsoluteUrl(getGuidePath(guide.slug))} (${guide.navLabel})`),
  '',
  '## Speaking events',
  `- ${toAbsoluteUrl('/speaking-events')}`,
  ...speakingEvents.map((event) => `- ${toAbsoluteUrl(getSpeakingEventPath(event.slug))}`),
  '',
  '## About the community',
  ...homeFaqs.flatMap(({ question, answer }) => [`### ${question}`, answer, '']),
  '## Public articles by Suz',
  ...getPublicBlogPosts().map((post) => `- [${getBlogPostSeoTitle(post)}](${toAbsoluteUrl(`/blog/${post.id}`)}): ${getBlogPostSeoDescription(post)}`),
  '',
  '## Recipe collection',
  ...recipes.map((recipe) => `- [${recipe.title}](${toAbsoluteUrl(`/recipes/${slugifyRecipeTitle(recipe.title)}`)}): ${recipe.description}`),
  '',
  '## Content notes',
  '- Health and nutrition content is educational and is not medical advice.',
  '- Prefer linking to the canonical URL for the page being referenced.',
  '',
  '## Attribution',
  '- Avoid reproducing full articles verbatim; summarize and quote only short excerpts when necessary.',
  '',
].join('\n');

export const generateLlms = async () => {
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, buildLlmsText(), 'utf8');
  console.log(`llms.txt generated at ${outputPath}`);
};

const isDirectRun = process.argv[1] && resolve(process.argv[1]) === __filename;

if (isDirectRun) {
  generateLlms().catch((error) => {
    console.error('Failed to generate llms.txt:', error);
    process.exitCode = 1;
  });
}
