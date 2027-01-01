import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { suzVideos, videoImage, videoPath } from '@/data/suzVideos';
import { getPublicBlogPosts } from '@/data/blogPosts';
import { getSeoRouteByPath } from '@/data/seoRoutes';
import { parseCaptions, readCaptions } from '@/lib/captions';
import { discoveryEvent } from '@/lib/ga4';

describe('Suz’s published video library', () => {
  it('provides unique public pages with matching captions, artwork and companion stories', () => {
    expect(new Set(suzVideos.map(videoPath)).size).toBe(suzVideos.length);
    expect(new Set(suzVideos.map(video => video.youtubeId)).size).toBe(suzVideos.length);
    const stories = getPublicBlogPosts();
    for (const video of suzVideos) {
      expect(stories.some(post => post.id === video.story), video.story).toBe(true);
      expect(existsSync('public' + videoImage(video))).toBe(true);
      expect(getSeoRouteByPath(videoPath(video))?.title).toBe(video.title);
      expect(readCaptions(video.slug).length).toBeGreaterThan(0);
    }
    expect(readCaptions('plant-based-living').at(-1)?.end).toBeGreaterThan(1200);
  });

  it('rejects overlapping or empty tracks', () => {
    expect(() => parseCaptions('WEBVTT\n', 'empty')).toThrow();
    expect(() => parseCaptions('WEBVTT\n\n00:00:01.000 --> 00:00:04.000\nFirst\n\n00:00:03.000 --> 00:00:06.000\nSecond','overlap')).toThrow();
  });

  it('distinguishes navigation from plays and membership', () => {
    const home = new URL('https://www.rebelwithsuz.com/');
    expect(discoveryEvent(videoPath(suzVideos[0]), home)).toBe('suz_video_click');
    expect(discoveryEvent('https://example.org/video-series/give-it-a-tuesday', home)).toBeUndefined();
  });
});
