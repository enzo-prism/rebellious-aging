import type { Caption } from '@/lib/captions';

export default function VideoTranscript({ cues, slug, youtubeId }: { cues: Caption[]; slug: string; youtubeId: string }) {
  const paragraphs: Array<{ start: number; text: string }> = [];
  for (const cue of cues) {
    const last = paragraphs.at(-1);
    if (!last || (last.text.length > 180 && /[.!?]$/.test(last.text)) || last.text.length > 460) {
      paragraphs.push({ start: Math.floor(cue.start), text: cue.text });
    } else {
      last.text += ' ' + cue.text;
    }
  }
  return (
    <section className="mt-8 border-t border-teal/20 pt-6">
      <h2 className="text-2xl font-bold">Read along with Suz</h2>
      <p className="mt-2 text-gray-700">This transcript was made with speech recognition and may contain errors. Each time opens that moment on YouTube.</p>
      <a className="inline-flex min-h-11 items-center font-medium text-teal underline" download href={'/captions/' + slug + '.vtt'}>Download captions (VTT)</a>
      <details className="mt-2 rounded-2xl border border-teal/20 bg-white px-5">
        <summary className="cursor-pointer py-4 text-lg font-semibold text-teal">Video transcript</summary>
        {paragraphs.map(({ start, text }) => (
          <p key={start} className="mb-5 text-lg leading-relaxed text-gray-800">
            <a className="mr-3 font-semibold text-teal underline" href={`https://www.youtube.com/watch?v=${youtubeId}&t=${start}s`}>
              {Math.floor(start / 60)}:{String(start % 60).padStart(2, '0')}
            </a>{text}
          </p>
        ))}
      </details>
    </section>
  );
}
