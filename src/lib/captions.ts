import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface Caption { start: number; end: number; text: string }

// Our publishing format is plain WebVTT with unnamed cues and no positioning.
function seconds(stamp: string) {
  const [hours, minutes, value] = stamp.split(':').map(Number);
  return hours * 3600 + minutes * 60 + value;
}

export function readCaptions(slug: string): Caption[] {
  const file = readFileSync(join(process.cwd(), 'public', 'captions', slug + '.vtt'), 'utf8');
  return parseCaptions(file, slug);
}

export function parseCaptions(file: string, slug: string): Caption[] {
  const [header, ...blocks] = file.trim().split(/\r?\n\r?\n+/);
  if (header !== 'WEBVTT' || !blocks.length) throw Error('Missing captions for ' + slug);
  let previous = 0;
  return blocks.map(block => {
    const [times, ...lines] = block.split(/\r?\n/);
    const [start, end] = times.split(' --> ').map(seconds);
    const text = lines.join(' ').trim();
    if (!(start >= previous && end > start) || !text) throw Error('Invalid cue in ' + slug + ' at ' + times);
    previous = end;
    return { start, end, text };
  });
}
