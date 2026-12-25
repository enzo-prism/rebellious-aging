import { describe, expect, it } from 'vitest';
import { getPublicBlogPosts, getBlogShareImage } from '@/data/blogPosts';
import { readingPath } from '@/data/readingPaths';
import { recipes, getRecipePairings, slugifyRecipeTitle } from '@/data/recipes';
import { discoveryEvent } from '@/lib/ga4';
import { FACEBOOK_GROUP_URL, SUBSTACK_URL } from '@/lib/constants';

describe('Content discovery', () => {
  it('pairs every current essay with two distinct, related public articles', () => {
    const context = { env: { VERCEL_ENV: 'production' }, now: new Date('2026-12-25T20:00:00Z') };
    for (const post of getPublicBlogPosts(context).filter(item => item.blogNumber <= 127)) {
      const related = readingPath(post.blogNumber, context)?.posts ?? [];
      expect(new Set([post.id, ...related.map(item => item.id)]).size, post.id).toBe(3);
      expect(getBlogShareImage(post)).toBe(`/notes/${post.id}.png`);
    }
  });

  it('hides scheduled links even when a related post has been published', () => {
    const context = { env: { VERCEL_ENV: 'production' }, now: new Date('2026-10-16T06:59:59Z') };
    const published = getPublicBlogPosts(context);
    for (const post of published) {
      for (const related of readingPath(post.blogNumber, context)?.posts ?? []) {
        expect(published).toContain(related);
      }
    }
  });

  it('keeps recipe URLs stable and routes readers to two different dishes', () => {
    for (const recipe of recipes) {
      const related = getRecipePairings(recipe);
      expect(recipes.some(other => getRecipePairings(other).includes(recipe)), recipe.title).toBe(true);
      expect(new Set([recipe.id, ...related.map(item => item.id)]).size, recipe.title).toBe(3);
    }
    expect(recipes.filter(r => r.category === 'sauces').map(r => slugifyRecipeTitle(r.title)))
      .toEqual(['lo-mein-noodle-sauce', 'marinara-sauce']);
  });

  it('measures only specific click destinations, separately from completed leads', () => {
    const page = new URL('https://www.rebelwithsuz.com/guides/esselstyn-plant-based-jumpstart');
    expect(discoveryEvent('/recipes/super-salad', page)).toBe('guide_to_recipe');
    expect(discoveryEvent(FACEBOOK_GROUP_URL, page)).toBe('facebook_group_click');
    expect(discoveryEvent(SUBSTACK_URL, page)).toBe('substack_profile_click');
    expect(discoveryEvent('/recipes', page)).toBeUndefined();
    expect(discoveryEvent('https://example.com/recipes/super-salad', page)).toBeUndefined();
  });
});
