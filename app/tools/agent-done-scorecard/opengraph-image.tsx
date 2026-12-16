import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-card';

export const alt = "Can you trust your agent's done? A 12-question self-check";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard({
    kind: 'home',
    eyebrow: 'Tool · Self-check',
    title: "Can you trust your agent's 'done'?",
    strip: ['12 questions', 'No sign-up', 'Free'],
  });
}
