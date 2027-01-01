import Link from 'next/link';
import { FacebookGroupButton } from '@/components/common/FacebookGroupCta';
import VideoPlayer from '@/components/common/VideoPlayer';
import VideoTranscript from '@/components/common/VideoTranscript';
import PageShareButton from '@/components/share/PageShareButton';
import PageBreadcrumbs from '@/components/seo/PageBreadcrumbs';
import Seo from '@/components/seo/Seo';
import { getPublicBlogPosts } from '@/data/blogPosts';
import { suzChannel, videoPath, videoImage, type SuzVideo } from '@/data/suzVideos';
import { videoEmbed } from '@/lib/videoEmbed';
import { readCaptions } from '@/lib/captions';
import { siteMetadata } from '@/lib/siteMetadata';

export default function WatchVideo({ video }: { video: SuzVideo }) {
  const url = siteMetadata.baseUrl + videoPath(video);
  const cues = readCaptions(video.slug);
  const story = getPublicBlogPosts().find(post => post.id === video.story);
  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6" data-section="watch">
      <Seo jsonLd={{
        '@context': 'https://schema.org', '@type': 'VideoObject', '@id': url + '#video',
        mainEntityOfPage: url, url, name: video.title, description: video.description,
        thumbnailUrl: [siteMetadata.baseUrl + videoImage(video)], uploadDate: video.published,
        embedUrl: videoEmbed(video.youtubeId),
        creator: { '@id': siteMetadata.author.id },
        caption: siteMetadata.baseUrl + '/captions/' + video.slug + '.vtt',
      }} />
      <PageBreadcrumbs items={[{ name: 'Videos with Suz', path: '/video-series' }, { name: video.title, path: videoPath(video) }]} />
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-gray-900 md:text-5xl">{video.title}</h1>
      <div className={video.wide ? '' : 'grid items-start gap-6 md:grid-cols-[2fr_3fr]'}>
        <VideoPlayer key={video.slug} title={video.title} youtubeId={video.youtubeId} cues={cues} portrait={!video.wide} />
        <div>
          <div className="my-4 flex flex-wrap items-center justify-between gap-2">
            <a className="inline-flex min-h-11 items-center font-semibold text-teal underline" href={'https://www.youtube.com/watch?v=' + video.youtubeId}>Watch on YouTube</a>
            <PageShareButton />
          </div>
          <p className="max-w-3xl text-lg leading-relaxed text-gray-700">{video.description}</p>
          <div className="my-6 rounded-2xl border border-teal/15 bg-[#f5f9f8] p-5">
            <h2 className="mb-4 text-xl font-bold">{video.question}</h2>
            <FacebookGroupButton>Join the conversation</FacebookGroupButton>
          </div>
          <div className="flex flex-col items-start font-semibold text-teal underline underline-offset-4">
            {story && <Link className="inline-flex min-h-11 items-center" href={'/blog/' + story.id}>Read {story.title}</Link>}
            <a className="inline-flex min-h-11 items-center" href={suzChannel}>Visit Suz’s YouTube channel</a>
          </div>
        </div>
      </div>
      <VideoTranscript cues={cues} slug={video.slug} youtubeId={video.youtubeId} />
    </article>
  );
}
