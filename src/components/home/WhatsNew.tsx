import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import type { HomeBlogCard } from '@/data/blogListing';
import { openingQuestion } from '@/data/facebookGroupHighlights';
import { featuredVideo, videoImage, videoPath } from '@/data/suzVideos';
import { FACEBOOK_GROUP_URL } from '@/lib/constants';

export default function WhatsNew({ story }: { story?: HomeBlogCard }) {
  const card = 'group flex flex-col justify-between rounded-2xl border border-teal/20 bg-white p-5 transition-colors hover:border-teal focus-visible:outline-teal sm:p-6';
  const action = 'mt-5 flex items-center gap-2 font-semibold text-teal underline-offset-4 group-hover:underline';
  return (
    <section data-section="whats_new" aria-labelledby="whats-new" className="border-t border-teal/10 bg-[#f5f9f8] px-4 py-10 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <h2 id="whats-new" className="mb-6 text-3xl font-bold sm:text-4xl">What’s new with Suz</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Link href={videoPath(featuredVideo)} className="group relative overflow-hidden rounded-2xl border border-teal/20 bg-stone-50 text-gray-900 focus-visible:outline-teal">
            <img src={videoImage(featuredVideo)} alt="" width="900" height="704" loading="lazy"
              className="absolute inset-0 h-[72%] w-full object-contain" />
            <div className="relative flex min-h-64 h-full flex-col justify-end text-center">
              <h3 className="text-xl font-bold">{featuredVideo.title}</h3>
              <span className="mb-3 mt-1 flex items-center justify-center gap-2 font-semibold text-teal"><Play size={18} fill="currentColor" aria-hidden="true" />Watch Suz and Gabe</span>
            </div>
          </Link>
          {story && <Link href={'/blog/' + story.id} className={card}>
            <div>
              <p className="mb-2 text-sm font-semibold text-teal">From Suz’s notebook</p>
              <h3 className="text-2xl font-bold">{story.title}</h3>
              <p className="mt-3 leading-relaxed text-gray-700">{story.excerpt}</p>
            </div>
            <span className={action}>Read the story <ArrowRight size={18} aria-hidden="true" /></span>
          </Link>}
          <a href={FACEBOOK_GROUP_URL} target="_blank" rel="noopener noreferrer" className={card}>
            <div>
              <p className="mb-2 text-sm font-semibold text-teal">Pull up a chair</p>
              <h3 className="text-2xl font-bold">{openingQuestion}</h3>
              <p className="mt-3 leading-relaxed text-gray-700">A walk with a friend? A dance lesson? Tell us in the private Facebook group.</p>
            </div>
            <span className={action}>Join the conversation <ArrowRight size={18} aria-hidden="true" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
