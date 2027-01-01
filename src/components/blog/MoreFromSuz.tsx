import Link from 'next/link';
import { readingPath } from '@/data/readingPaths';

export function MoreFromSuz({ number }: { number: number }) {
  const path = readingPath(number);
  if (!path) return null;
  return (
    <section className="my-8 border-t border-teal/20 pt-6 print:hidden">
      <h2 className="mb-3 text-xl font-semibold">A little more on {path.pillar}</h2>
      <ul className="space-y-2 text-teal underline underline-offset-4">
        {[32, 65].includes(number) && <li><Link href="/retirement">More on life after retirement</Link></li>}
        {path.posts.map(post => (
          <li key={post.id}><Link href={`/blog/${post.id}`}>{post.title}</Link></li>
        ))}
        <li><Link href={`/pillars/${path.pillar}`}>Explore {path.pillar}</Link></li>
      </ul>
    </section>
  );
}
