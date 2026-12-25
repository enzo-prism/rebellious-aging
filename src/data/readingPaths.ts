import { getPublicBlogPosts, getNextBlogPost } from './blogPosts';
import type { BlogVisibilityContext } from '@/lib/blogSchedule';

// Editorial reading order, keyed by the permanent numbers printed on Suz’s posts.
// Neighbors in each group should answer a related question, regardless of date.
const paths = [
  { pillar: 'confidence', topics: [
    [32, 65, 105, 83, 96], // Retirement and identity
    [10, 11, 50, 98, 88, 112],
    [66, 67, 68, 109, 101, 102, 108],
    [16, 110, 116, 111, 79, 80],
    [72, 74, 75, 76, 77, 78, 71],
    [2, 42, 73, 55, 91, 92, 87],
    [82, 97, 95, 22, 47, 51, 125, 126, 127],
    [107, 119, 90, 99, 70, 115],
    [8, 30, 60, 123, 122, 57, 7],
  ] },
  { pillar: 'style', topics: [
    [4, 63, 62, 56, 14], [12, 27, 49, 54, 48, 81],
  ] },
  { pillar: 'gratitude', topics: [
    [6, 45, 46, 84, 89, 100, 106],
    [25, 52, 118, 114, 121],
    [86, 93, 104, 103, 113, 43],
  ] },
  { pillar: 'health', topics: [
    [1, 3, 9, 13, 117, 53, 39, 15, 33, 44],
    [17, 19, 18, 24, 31, 38, 41],
    [29, 21, 124, 94, 58, 5],
    [28, 20, 120, 61, 69, 85, 23, 35],
    [34, 40, 26, 59, 36, 37, 64],
  ] },
];

export function readingPath(number: number, context?: BlogVisibilityContext) {
  const path = paths.find(({ topics }) => topics.some(group => group.includes(number)));
  const group = path?.topics.find(numbers => numbers.includes(number));
  if (!group || !path) return;
  const available = getPublicBlogPosts(context);
  const next = getNextBlogPost(number, context);
  const start = group.indexOf(number);
  const neighbors = [...group.slice(start + 1), ...group.slice(0, start)];
  const posts = [neighbors[0], ...neighbors.slice(1).reverse()]
    .flatMap(id => available.filter(post => post.blogNumber === id && post.id !== next?.id))
    .slice(0, 2);
  return { pillar: path.pillar, posts };
}
