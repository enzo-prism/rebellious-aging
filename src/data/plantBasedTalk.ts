import { videoEmbed } from '../lib/videoEmbed';

const youtubeId = 'vGDZRW8FTWw';

export const plantBasedTalk = {
  youtubeId,
  path: '/video-series/plant-based-living',
  title: 'Whole-Food, Plant-Based Living with Suz',
  description: 'Watch Suzanne Meinhardt explore what goes on your plate, why she starts by adding plants and how a Dr. Seuss book got her thinking about aging.',
  videoTitle: 'Rebellious Aging: A Whole Food Plant-Based Lifestyle Before Illness Forces a Choice',
  watchUrl: `https://www.youtube.com/watch?v=${youtubeId}`,
  embedUrl: videoEmbed(youtubeId),
  image: `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`,
  uploadDate: '2026-07-05T15:27:46Z',
};
