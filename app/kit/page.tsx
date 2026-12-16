import {
  Chain,
  Deliverables,
  Eyebrow,
  NoteRow,
  SectionHeader,
  SignoffStrip,
  TextLink,
} from '@/components/ds';
import { Price } from '@/components/ds/offer';
import { CONTACT, KIT } from '@/lib/facts';
import { createMetadata, siteConfig } from '@/lib/seo';

// /kit: the paid kit. Always reachable (the payment provider reviews this
// page). The buy button and indexing switch on with KIT.salesOpen. Every
// number in the two demo blocks comes from public/kit-demo.html, which is built
// from invented sessions by scripts/build-kit.mjs.
export const metadata = createMetadata({
  title: KIT.name,
  description: `${KIT.price}, one payment. ${KIT.summary}`,
  canonicalUrl: `${siteConfig.url}/kit`,
  noIndex: !KIT.salesOpen,
});

const POG = 'https://github.com/vitamin33/proof-of-green';
const STATUSLINE = 'https://github.com/vitamin33/claude-code-statusline';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: KIT.name,
  description: KIT.summary,
  brand: { '@type': 'Organization', name: CONTACT.company },
  offers: {
    '@type': 'Offer',
    price: KIT.price.replace(/[^0-9]/g, ''),
    priceCurrency: 'USD',
    url: `${siteConfig.url}/kit`,
    availability: KIT.salesOpen
      ? 'https://schema.org/InStock'
      : 'https://schema.org/PreOrder',
  },
};

export default function KitPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="ds-offer-hero" aria-labelledby="h-kit">
        <div className="ds-wrap">
          <div className="ds-offer-hero-grid">
            <div className="ds-stack" style={{ gap: 24 }}>
              <Eyebrow>{KIT.name}</Eyebrow>
              <h1 id="h-kit" className="ds-h1" data-size="offer">
                Claude says the tests passed. Did they run after the last edit?
              </h1>
              <p className="ds-lede">{KIT.summary}</p>
            </div>
            <div className="ds-card ds-price-card">
              <Price
                price={KIT.price}
                terms="one payment · ZIP after payment"
                size="hero"
              />
              {KIT.salesOpen ? (
                <a className="ds-btn" href={KIT.checkoutUrl}>
                  Buy the kit →
                </a>
              ) : (
                <p style={{ margin: 0, color: 'var(--muted)' }}>
                  Sales are not open yet. Payment is switched on after the
                  payment provider finishes its review.
                </p>
              )}
              <a className="ds-btn" data-variant="ghost" href={KIT.demoHref}>
                Open the sample report →
              </a>
              <SignoffStrip
                cols={2}
                items={[
                  'Python 3.9 or later',
                  'macOS and Linux',
                  'No API key',
                  'Logs stay on your machine',
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className="ds-sec"
        data-size="offer"
        aria-labelledby="h-kit-demo"
      >
        <div className="ds-wrap">
          <SectionHeader
            id="h-kit-demo"
            eyebrow="Synthetic demo"
            title="A pass that came before the change"
            intro="This case is from the sample report. The sessions in it are invented."
          />
          <div className="ds-mt-40">
            <Chain
              keyTone="muted"
              steps={[
                {
                  k: '10:49',
                  title: 'Full test run passed',
                  body: 'The agent ran the suite and it was green.',
                },
                {
                  k: '10:50',
                  title: 'Code edited',
                  body: 'One minute later the agent changed the code again.',
                },
                {
                  k: '10:52',
                  title: 'Tests claimed to pass',
                  body: 'The pass covers the version before the edit. Run the tests on the edited code before you merge.',
                },
              ]}
            />
          </div>
          <p style={{ marginTop: 24 }}>
            <TextLink href={KIT.demoHref}>Open the sample report</TextLink> to
            expand the case, mark it and filter to the open ones. It is the real
            report, built from sample data.
          </p>
        </div>
      </section>

      <section className="ds-sec" data-size="offer" aria-labelledby="h-kit-run">
        <div className="ds-wrap">
          <SectionHeader
            id="h-kit-run"
            eyebrow="How it runs"
            title="From the ZIP to one decision"
          />
          <div className="ds-mt-40">
            <Chain
              steps={[
                {
                  k: '01',
                  title: 'Unpack the ZIP',
                  body: 'Open a terminal in the folder.',
                },
                {
                  k: '02',
                  title: 'Run ./audit.sh',
                  body: 'It reads your local Claude Code and Codex history. Your Claude settings are not changed.',
                },
                {
                  k: '03',
                  title: 'Open reports/review.html',
                  body: 'The report opens in your browser and works offline.',
                },
                {
                  k: '04',
                  title: 'Check one claim',
                  body: 'Look at the order of the edit, the test and the claim, then decide.',
                },
              ]}
            />
          </div>
          <div style={{ marginTop: 24, display: 'grid', gap: 12 }}>
            <NoteRow label="Next time">
              <code>./audit.sh --compare</code> shows two neighbouring periods
              of the same length. Add <code>--end</code> to compare full days.
            </NoteRow>
            <NoteRow label="Profiles">
              <code>--profile python</code> or <code>--profile nextjs</code>{' '}
              shows test commands that fit the project. The report never runs
              your project&apos;s code.
            </NoteRow>
          </div>
        </div>
      </section>

      <section
        className="ds-sec"
        data-size="offer"
        aria-labelledby="h-kit-cost"
      >
        <div className="ds-wrap" style={{ maxWidth: 820 }}>
          <SectionHeader
            id="h-kit-cost"
            eyebrow="Synthetic demo"
            title="Where large cache writes come from"
          />
          <p className="ds-mt-40">
            In the sample report, 3 of 5 large cache writes came after a pause
            of over an hour. At standard API rates those three are estimated at
            $2.07. All five come to $4.48, inside a $6.03 estimate for the week.
            Every number here is from invented data.
          </p>
          <p>
            Nothing in the report shows that this money can be saved. One thing
            to try: start a fresh session for a new task, then compare how often
            large writes happen on similar work.
          </p>
          <p>
            The claim checks cover Codex too. The money estimates cover Claude
            Code only.
          </p>
        </div>
      </section>

      <section className="ds-sec" data-size="offer" aria-labelledby="h-kit-in">
        <div className="ds-wrap">
          <SectionHeader
            id="h-kit-in"
            eyebrow="What you pay for"
            title="The free tools, plus the report around them"
            intro="The plugin, the status line and the command-line scripts are free on GitHub and stay free. The kit adds what is listed here."
          />
          <div className="ds-mt-40">
            <Deliverables
              items={KIT.contents.map(c => ({
                title: c.title,
                body: c.detail,
              }))}
            />
          </div>
          <p style={{ marginTop: 24 }}>
            Free on GitHub:{' '}
            <TextLink href={POG} external>
              proof-of-green
            </TextLink>{' '}
            and{' '}
            <TextLink href={STATUSLINE} external>
              claude-code-statusline
            </TextLink>
            . The other free tools are on{' '}
            <TextLink href="/tools">the tools page</TextLink>.
          </p>
        </div>
      </section>

      <section className="ds-sec" data-size="offer" aria-labelledby="h-kit-not">
        <div className="ds-wrap" style={{ maxWidth: 820 }}>
          <SectionHeader
            id="h-kit-not"
            eyebrow="Limits"
            title="What the report does not show"
          />
          <p className="ds-mt-40">
            Tests that ran somewhere else, in CI or in another terminal, can be
            missing from it. The cost estimates do not measure what a
            subscription charges, and they do not promise a saving. The report
            is for one developer on one machine. It does not collect data from a
            team&apos;s laptops.
          </p>
        </div>
      </section>

      <section
        className="ds-sec"
        data-size="offer"
        aria-labelledby="h-kit-terms"
      >
        <div className="ds-wrap">
          <SectionHeader
            id="h-kit-terms"
            eyebrow="Purchase and support"
            title="Who sells it and what happens after"
          />
          <div style={{ marginTop: 40, display: 'grid', gap: 12 }}>
            <NoteRow label="Seller">
              {CONTACT.company} makes the kit. Polar sells it as the merchant of
              record: it takes the payment, adds the tax for your country and
              sends the receipt.
            </NoteRow>
            <NoteRow label="Delivery">
              A ZIP file, available to download right after payment.
            </NoteRow>
            <NoteRow label="Refunds">
              Full refund within {KIT.refundDays} days of payment, no reason
              needed. See the{' '}
              <TextLink href="/legal/refunds">refund policy</TextLink>.
            </NoteRow>
            <NoteRow label="Support">
              Write to{' '}
              <TextLink href={`mailto:${CONTACT.email}`}>
                {CONTACT.email}
              </TextLink>
              . I answer myself.
            </NoteRow>
            <NoteRow label="Terms">
              <TextLink href="/legal/terms">Terms of Service</TextLink> and{' '}
              <TextLink href="/legal/privacy">Privacy Policy</TextLink>.
              Consulting work is a separate agreement and is invoiced
              separately.
            </NoteRow>
          </div>
        </div>
      </section>
    </div>
  );
}
