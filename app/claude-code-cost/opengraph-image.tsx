import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';
import { getHub } from '@/lib/hubs';

const hub = getHub('claude-code-cost')!;

export const alt =
  'Claude Code cost and the prompt cache: posts and free tools';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    kind: 'home',
    eyebrow: 'Guide',
    title: hub.h1,
    strip: hub.ogStrip,
  });
}
