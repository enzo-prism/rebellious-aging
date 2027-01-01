import approvedVideos from './approvedVideos.json';

// Public releases only. See docs/publishing.md for the approval and caption checks.
export const suzChannel = 'https://www.youtube.com/@RebelliousAging-Suz';

export interface SuzVideo {
  slug: string;
  youtubeId: string;
  published: string;
  title: string;
  topic: string;
  description: string;
  question: string;
  story: string;
  wide?: boolean;
}

export const suzVideos: SuzVideo[] = [...approvedVideos].sort((a, b) => b.published.localeCompare(a.published));

export const videoPath = (video: SuzVideo) => '/video-series/' + video.slug;
export const videoImage = (video: SuzVideo) => '/videos/' + video.youtubeId + '.webp';
export const featuredVideo = suzVideos.find(video => video.slug === 'give-it-a-tuesday')!;
