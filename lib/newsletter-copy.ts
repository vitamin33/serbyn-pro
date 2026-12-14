// The newsletter's one promise. Plain module (no 'use client') so server pages
// and metadata can import it too.
export const NEWSLETTER = {
  name: 'False Green',
  blurb:
    'one measured experiment on AI agents per email: what I tested, what it cost, what the numbers showed. 1-2 emails a month.',
  cadence: '1-2 emails a month',
} as const;
