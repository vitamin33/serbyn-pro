import { createMetadata } from '@/lib/seo';
import { OfferPage } from '@/components/site/offer-page';
import { SESSION_REVIEW_CONTENT } from '@/lib/offer-content';
import { NoteRow, TextLink } from '@/components/ds';
import { ENTRY_UPSELL } from '@/lib/facts';

export const metadata = createMetadata({
  title: 'Team Session Log Review for Claude Code and Codex',
  description:
    '$300 flat, about 1 week. Your developers run one local command on their Claude Code and Codex history, and I send a one-page read of the counts with a readout call.',
  canonicalUrl: 'https://serbyn.io/session-log-review',
});

export default function SessionLogReviewPage() {
  return (
    <OfferPage
      content={SESSION_REVIEW_CONTENT}
      extra={
        <section className="ds-sec" data-size="offer" aria-label="Try it first">
          <div className="ds-wrap" style={{ display: 'grid', gap: 16 }}>
            <NoteRow label="Free">
              Run the command on your own history first.{' '}
              <TextLink href="/blog/audit-claude-code-codex-session-logs-locally">
                The post
              </TextLink>{' '}
              shows the command and how to read each line of the output. The
              other free tools are on{' '}
              <TextLink href="/tools">the tools page</TextLink>.
            </NoteRow>
            <NoteRow label="Next step">{ENTRY_UPSELL}</NoteRow>
          </div>
        </section>
      }
    />
  );
}
