'use client';

import { useEffect, useRef, useState } from 'react';
import { videoEmbed } from '@/lib/videoEmbed';
import type { Caption } from '@/lib/captions';

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
    YT: typeof YT;
  }
}

let api: Promise<void> | undefined;
function youtubeReady() {
  if (window.YT?.Player) return Promise.resolve();
  if (!api) api = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { resolve(); previous?.(); };
    script.onerror = () => { api = undefined; reject(); };
    document.head.appendChild(script);
  });
  return api;
}

interface Props {
  title: string;
  youtubeId: string;
  cues?: Caption[];
  portrait?: boolean;
  autoplay?: boolean;
}

export default function VideoPlayer({ title, youtubeId, cues, portrait, autoplay }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [showText, setShowText] = useState(true);
  const [started, setStarted] = useState(false);
  const [caption, setCaption] = useState('');
  useEffect(() => {
    if (autoplay) frame.current?.focus();
    let active = true;
    let player: YT.Player | undefined;
    let timer: number | undefined;
    let counted = false;
    const stop = () => window.clearInterval(timer);
    youtubeReady().then(() => {
      if (!active || !frame.current) return;
      player = new window.YT.Player(frame.current, {
        events: {
          onStateChange: ({ data, target }) => {
            if (!active) return;
            stop();
            if (data !== window.YT.PlayerState.PLAYING) {
              if (data === window.YT.PlayerState.ENDED) { setCaption(''); setStarted(false); }
              return;
            }
            setStarted(true);
            if (!counted && process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true') {
              window.gtag?.('event', 'suz_video_play', { video_id: youtubeId, section: cues ? 'watch' : 'archive' });
              counted = true;
            }
            if (cues) timer = window.setInterval(() => {
              const time = target.getCurrentTime();
              const current = cues.find(cue => cue.start <= time && time < cue.end);
              setCaption(current?.text ?? '');
            }, 150);
          },
        },
      });
    }).catch(() => { /* The native iframe and full transcript still work without the API. */ });
    return () => {
      active = false;
      stop();
      player?.destroy();
    };
  }, [youtubeId, cues, autoplay]);

  return (
    <>
      <iframe
        ref={frame} title={title} tabIndex={0}
        src={videoEmbed(youtubeId, autoplay)}
        className={autoplay ? 'h-full w-full' : 'mx-auto w-full rounded-2xl border-0 bg-black ' + (portrait ? 'aspect-[9/16] max-w-[min(38vh,26rem)]' : 'aspect-video')}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen
      />
      {cues && <div className="mt-3 text-center">
        {showText && started && <p className="min-h-28 rounded-xl bg-gray-900 px-4 py-2 text-lg leading-relaxed text-white sm:min-h-20">{caption}</p>}
        <button type="button" aria-pressed={showText} onClick={() => setShowText(value => !value)}
          className="min-h-11 font-semibold text-teal underline underline-offset-4">{showText ? 'Hide' : 'Show'} captions below video</button>
      </div>}
    </>
  );
}
