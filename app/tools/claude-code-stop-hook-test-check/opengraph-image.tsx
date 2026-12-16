import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';

export const alt =
  'A Claude Code Stop hook that checks a test ran after the last edit';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    kind: 'home',
    eyebrow: 'Tool · Stop hook',
    title: 'A Stop hook that checks a test ran after the last edit',
    strip: ['Runs locally', 'Nothing uploaded', 'Free'],
  });
}
