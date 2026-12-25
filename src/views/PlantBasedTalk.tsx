import Link from 'next/link';
import PageBreadcrumbs from '@/components/seo/PageBreadcrumbs';
import Seo from '@/components/seo/Seo';
import PageShareButton from '@/components/share/PageShareButton';
import { plantBasedTalk as talk } from '@/data/plantBasedTalk';
import { siteMetadata } from '@/lib/siteMetadata';

export default function PlantBasedTalk() {
  const url = siteMetadata.baseUrl + talk.path;
  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <Seo jsonLd={{
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        '@id': `${url}#video`,
        mainEntityOfPage: url,
        url,
        name: talk.videoTitle,
        description: talk.description,
        thumbnailUrl: [talk.image],
        uploadDate: talk.uploadDate,
        embedUrl: talk.embedUrl,
        creator: { '@id': siteMetadata.author.id },
        publisher: { '@id': `${siteMetadata.baseUrl}/#organization` },
      }} />
      <PageBreadcrumbs items={[
        { path: '/video-series', name: 'Video Series' },
        { path: talk.path, name: 'Plant-Based Living' },
      ]} />
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">{talk.title}</h1>
      <iframe src={talk.embedUrl} title={talk.videoTitle}
        className="aspect-video w-full rounded-2xl border-0 bg-black"
        allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      <div className="my-5 flex flex-wrap items-center justify-between gap-3">
        <a href={talk.watchUrl} className="font-semibold text-teal underline">Watch on YouTube</a>
        <PageShareButton />
      </div>
      <p className="max-w-3xl text-lg leading-relaxed text-gray-700">{talk.description}</p>
      <h2 className="mb-3 mt-8 text-2xl font-bold">What can I add to my plate today?</h2>
      <p className="max-w-3xl text-lg leading-relaxed text-gray-700">
        A handful of berries in your oatmeal. A scoop of beans on your salad. Start with something you like.
        For more ideas, try <Link className="text-teal underline" href="/recipes/intro-to-a-buddha-bowl-rebel-remix">Suz’s Buddha bowl</Link> or
        browse the <Link className="text-teal underline" href="/the-talk#resources">free guides, books and films from the talk</Link>.
      </p>
    </article>
  );
}
