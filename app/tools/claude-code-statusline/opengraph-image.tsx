import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';

export const alt = 'A Claude Code status line with a cache countdown';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    kind: 'home',
    eyebrow: 'Tool · Status line',
    title: 'A Claude Code status line that shows the cache countdown',
    strip: ['Runs locally', 'Nothing uploaded', 'Free'],
  });
}
