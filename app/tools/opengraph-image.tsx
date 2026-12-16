import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';

export const alt = 'Free Claude Code and Codex tools that run locally';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    kind: 'home',
    eyebrow: 'Tools',
    title: 'Claude Code tools for engineering teams',
    strip: ['Runs locally', 'Nothing uploaded', 'Free'],
  });
}
