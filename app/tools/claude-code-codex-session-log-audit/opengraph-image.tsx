import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';

export const alt = 'Audit Claude Code and Codex session logs locally';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    kind: 'home',
    eyebrow: 'Tool · Local audit',
    title: 'Audit your Claude Code and Codex session logs in one command',
    strip: ['Runs locally', 'Nothing uploaded', 'Free'],
  });
}
