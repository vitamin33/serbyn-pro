import '@/styles/tools.css';
import { Eyebrow, TextLink } from '@/components/ds';
import { createMetadata, PERSON_ID, siteConfig } from '@/lib/seo';
import { entriesIn, GROUPS, LIBRARY } from '@/lib/tools/library';

const PAGE_URL = `${siteConfig.url}/tools`;
const DESCRIPTION =
  'Free tools for teams that use Claude Code and Codex. Check that done means done, and see where the spend goes. They run locally, with the full source. No email needed.';

export const metadata = createMetadata({
  title: 'Claude Code tools for engineering teams',
  description: DESCRIPTION,
  canonicalUrl: PAGE_URL,
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Claude Code tools for engineering teams',
  url: PAGE_URL,
  description: DESCRIPTION,
  author: { '@id': PERSON_ID },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: LIBRARY.length,
    itemListElement: LIBRARY.map((e, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: e.name,
      url: `${siteConfig.url}${e.href}`,
    })),
  },
};

export default function ToolsHubPage() {
  return (
    <div className="ds-tool">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="ds-wrap ds-tool-wrap">
        <header className="ds-tool-head">
          <Eyebrow tone="accent">Tools</Eyebrow>
          <h1 className="ds-h1" data-size="index">
            Claude Code tools for engineering teams
          </h1>
          <p className="ds-intro">
            These are free, they run on your machine, and I built and use them
            on my own work. Every page shows the install command and the code in
            full. Nothing needs your email.
          </p>
        </header>

        {GROUPS.map(g => (
          <section key={g.id} className="ds-tool-sec">
            <Eyebrow as="p">{g.blurb}</Eyebrow>
            <h2 className="ds-h2">{g.title}</h2>
            <ul className="ds-tool-cards">
              {entriesIn(g.id).map(e => (
                <li key={e.slug} className="ds-tool-card">
                  <p className="ds-tool-card-meta">{e.kind}</p>
                  <h3>{e.name}</h3>
                  <p>{e.job}</p>
                  <p className="ds-tool-card-meta">{e.runsWhere}</p>
                  <TextLink href={e.href} strong>
                    Open the tool
                  </TextLink>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section className="ds-tool-sec">
          <Eyebrow as="p">Reading and paid help</Eyebrow>
          <h2 className="ds-h2">The numbers behind them</h2>
          <p>
            Each tool comes from a measurement I wrote up. The posts are on{' '}
            <TextLink href="/writing">the writing page</TextLink>, and I
            collected them by subject in two guides:{' '}
            <TextLink href="/claude-code-cost">
              Claude Code cost and the prompt cache
            </TextLink>{' '}
            and{' '}
            <TextLink href="/ai-agent-reliability">
              verifying what AI agents report as done
            </TextLink>
            . If you lead a team and want the same read on your developers&apos;
            sessions, I do a paid{' '}
            <TextLink href="/session-log-review">session log review</TextLink>,
            and the broader <TextLink href="/audit">audit</TextLink>.
          </p>
          <p>
            For one developer there is also{' '}
            <TextLink href="/kit">the Reliability and Cost Kit</TextLink>, a
            paid report that puts the edits, the test runs and the claims from
            your own sessions in order.
          </p>
        </section>
      </div>
    </div>
  );
}
