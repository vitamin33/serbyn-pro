import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';

export const alt =
  'proof-of-green: a Claude Code plugin that checks every done';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    kind: 'home',
    eyebrow: 'Tool · Claude Code plugin',
    title: 'proof-of-green: check that done had a test run behind it',
    strip: ['Runs locally', 'Nothing uploaded', 'Free'],
  });
}
