import { createElement } from 'react';
import { ImageResponse } from 'next/og';
import { getPublicBlogPosts } from '@/data/blogPosts';

export const dynamic = 'force-static';
export const dynamicParams = false;

// Only the published subset gets a share image in the static export.
export const generateStaticParams = () =>
  getPublicBlogPosts().map(post => ({ card: `${post.id}.png` }));

export async function GET(_request: Request, { params }: { params: Promise<{ card: string }> }) {
  const { card } = await params;
  const post = getPublicBlogPosts().find(item => `${item.id}.png` === card);
  if (!post) return new Response(null, { status: 404 });

  return new ImageResponse(
    createElement('div', {
      style: {
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', background: '#f5f9f8', color: '#111827',
        padding: '66px 80px', borderLeft: '24px solid #007777',
      },
    },
    createElement('div', { style: { color: '#006a6a', fontSize: 38 } }, 'Rebellious Aging'),
    createElement('div', {
      style: { fontSize: post.title.length > 58 ? 64 : 76, letterSpacing: -2, lineHeight: 1.1 },
    }, post.title),
    createElement('div', {
      style: { fontSize: 32, borderTop: '4px solid #f88379', paddingTop: 18 },
    }, `Notes from Suz   /   #${post.blogNumber}`)),
    { width: 1200, height: 630 }
  );
}
