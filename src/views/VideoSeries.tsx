import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { VideoCard } from '@/components/home/VideoCard';
import { videoSeriesData, videoSeriesInfo } from '@/data/videoSeries';
import { suzChannel, suzVideos, videoPath, videoImage } from '@/data/suzVideos';
import { plantBasedTalk } from '@/data/plantBasedTalk';
import ConnectCTA from '@/components/common/ConnectCTA';
import PageShareButton from '@/components/share/PageShareButton';
import PageTopUtilityRow from '@/components/share/PageTopUtilityRow';

const library = [
  ...suzVideos.map(video => ({ ...video, path: videoPath(video), image: videoImage(video) })),
  { ...plantBasedTalk, topic: 'Plant-based living', wide: true },
];
const topics = [...new Set(library.map(video => video.topic))];
const topicId = (label: string) => label.toLowerCase().replaceAll(' ', '-');

export default function VideoSeries() {
  return (
    <div className="min-h-screen bg-background" data-section="video_library">
      <section className="px-4 py-6 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-4xl text-center">
          <PageTopUtilityRow className="mb-4"><PageShareButton /></PageTopUtilityRow>
          <h1 className="mb-5 text-3xl font-bold tracking-tight sm:text-5xl">{videoSeriesInfo.title}</h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-700 sm:text-xl">{videoSeriesInfo.description}</p>
          <a className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-teal px-6 py-3 font-semibold text-white hover:bg-teal-dark" href={suzChannel}>
            Visit Suz’s YouTube channel <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Browse videos by topic" className="flex flex-wrap justify-center gap-2">
          {topics.map(topic => (
            <a key={topic} href={'#' + topicId(topic)} className="inline-flex min-h-11 items-center rounded-full border border-teal/25 px-4 font-medium text-teal hover:bg-teal/5">{topic}</a>
          ))}
          <a href="#interviews" className="inline-flex min-h-11 items-center rounded-full border border-teal/25 px-4 font-medium text-teal hover:bg-teal/5">Original interviews</a>
        </nav>
        <section className="mt-10 rounded-2xl bg-[#f5f9f8] p-5 sm:p-7">
          <h2 className="text-2xl font-bold">Latest from Suz</h2>
          <div className="mt-3 grid gap-x-6 md:grid-cols-3">
            {library.slice(0, 3).map(video => (
              <Link key={video.path} href={video.path} className="flex min-h-12 items-center gap-3 py-2 font-semibold text-teal underline underline-offset-4">
                <Play aria-hidden="true" size={18} className="shrink-0" />{video.title}
              </Link>
            ))}
          </div>
          <a className="mt-2 inline-flex min-h-11 items-center gap-2 font-medium text-teal underline" href={suzChannel + '/shorts'}>See all the latest Shorts on YouTube</a>
        </section>
        {topics.map(topic => (
          <section className="my-12 scroll-mt-28" key={topic} id={topicId(topic)}>
            <h2 className="mb-5 text-2xl font-bold sm:text-3xl">{topic}</h2>
            <div className="grid gap-5 lg:grid-cols-2">
              {library.filter(video => video.topic === topic).map(video => (
                <Link href={video.path} key={video.path} className="group grid overflow-hidden rounded-2xl border border-teal/20 bg-white hover:border-teal sm:grid-cols-[38%_1fr]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-50 sm:aspect-auto sm:min-h-56">
                    <img alt="" src={video.image} loading="lazy" className={'absolute inset-0 h-full w-full ' + (video.wide ? 'object-contain' : 'object-cover ' + (video.topic === 'Suz and Gabe' ? 'object-[50%_70%]' : 'object-[50%_23%]'))} />
                  </div>
                  <div className="flex flex-col items-start p-5">
                    <h3 className="text-xl font-bold">{video.title}</h3>
                    <p className="mb-4 mt-2 leading-relaxed text-gray-700">{video.description}</p>
                    <span className="mt-auto flex items-center gap-2 font-semibold text-teal group-hover:underline">Watch and read along <ArrowRight size={16} aria-hidden="true" /></span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <section id="interviews" className="scroll-mt-28 border-t border-teal/20 py-12">
          <h2 className="text-3xl font-bold">The original interviews</h2>
          <p className="mb-6 mt-3 text-lg text-gray-700">Go back to the beginning with Suz. These early conversations are on Prism’s YouTube channel.</p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {videoSeriesData.map(video => <VideoCard key={video.id} video={video} />)}
          </div>
        </section>
      </div>
      <ConnectCTA />
    </div>
  );
}
