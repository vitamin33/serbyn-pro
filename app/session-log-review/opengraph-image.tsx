import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';
import { ENTRY_OFFERS } from '@/lib/facts';

export const alt = 'Team Session Log Review for Claude Code and Codex';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const offer = ENTRY_OFFERS.find(o => o.id === 'session-log-review')!;

export default function Image() {
  return ogCard({
    kind: 'offer',
    eyebrow: 'Team session log review',
    title: 'How often do your coding agents say done with no test run?',
    price: offer.price,
    terms: offer.terms,
    strip: ['Counts only', 'Runs on your machines'],
  });
}
