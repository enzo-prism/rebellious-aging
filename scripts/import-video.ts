import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { getPublicBlogPosts } from '../src/data/blogPosts';
import { suzChannel, suzVideos, type SuzVideo } from '../src/data/suzVideos';
import { parseCaptions } from '../src/lib/captions';

const [historyFile, folder, flag] = process.argv.slice(2);
if (!folder || !historyFile || (flag && flag !== '--check')) {
  throw Error('Use npm run video:import -- <YouTube posts export> <approved video folder> [--check]');
}
const readJson = (path: string) => JSON.parse(readFileSync(path, 'utf8'));
const entry = readJson(join(folder, 'video.json'));
const { slug, youtubeId, title, topic, description, question, story } = entry;
const fields = [slug, youtubeId, title, topic, description, question, story];
if (entry.approved !== true || fields.some(field => typeof field !== 'string' || !field.trim())
  || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug === 'plant-based-living'
  || !/^[a-zA-Z0-9_-]{11}$/.test(youtubeId) || !/^[A-Za-z0-9 -]+$/.test(topic)) {
  throw Error('An approved entry with a valid slug, topic, public copy and YouTube ID is required.');
}
if (!getPublicBlogPosts({ env: { VERCEL_ENV: 'production' } }).some(post => post.id === story)) {
  throw Error('The companion essay is not public.');
}
// Only the selected ID and date are imported. Never copy private queue data into the site.
const feed = readJson(historyFile);
const posts = Array.isArray(feed) ? feed : feed.posts;
const post = posts.find((item: { id: string }) => item.id === youtubeId);
if (post?.privacyStatus !== 'public' || typeof post.published !== 'string' || !(Date.parse(post.published) <= Date.now())) {
  throw Error('The channel export must show a public release, not a scheduled post.');
}
const url = new URL('https://www.youtube.com/oembed');
url.searchParams.set('format', 'json');
url.searchParams.set('url', 'https://www.youtube.com/watch?v=' + youtubeId);
const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
if (!response.ok || (await response.json()).author_url?.toLowerCase() !== suzChannel.toLowerCase()) {
  throw Error('Cannot verify a public video on Suz’s own channel.');
}
const captions = readFileSync(join(folder, 'captions.vtt'), 'utf8');
parseCaptions(captions, slug);
const image = readFileSync(join(folder, 'still.webp'));
if (image.toString('ascii', 0, 4) !== 'RIFF' || image.toString('ascii', 8, 12) !== 'WEBP') {
  throw Error('Provide a WebP still from the published clip.');
}
const record: SuzVideo = {
  slug, youtubeId, published: post.published, title, topic, description, question, story,
  ...(entry.wide === true && { wide: true }),
};
if (flag === '--check') {
  console.log('Verified public video and assets:', title);
} else {
  const cover = 'public/videos/' + youtubeId + '.webp';
  const track = 'public/captions/' + slug + '.vtt';
  if (suzVideos.some(video => video.youtubeId === youtubeId || video.slug === slug) || existsSync(cover) || existsSync(track)) {
    throw Error('Video or assets already exist. No files changed.');
  }
  writeFileSync(track, captions, { flag: 'wx' });
  writeFileSync(cover, image, { flag: 'wx' });
  writeFileSync('src/data/approvedVideos.json', JSON.stringify([record, ...suzVideos], null, 2) + '\n');
  console.log('Added', title, 'locally. Run npm run readiness:verify before release.');
}
