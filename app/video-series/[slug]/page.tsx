import { notFound } from 'next/navigation';
import { suzVideos, videoImage, videoPath } from '@/data/suzVideos';
import { buildMetadata } from '@/lib/nextMetadata';
import WatchVideo from '@/views/WatchVideo';

export const generateStaticParams = () => suzVideos.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

async function resolveVideo({ params }: Props) {
  const { slug } = await params;
  return suzVideos.find(video => video.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const video = await resolveVideo(props);
  return buildMetadata({ ...video, path: videoPath(video), image: videoImage(video) });
}

export default async function VideoPage(props: Props) {
  return <WatchVideo video={await resolveVideo(props)} />;
}
