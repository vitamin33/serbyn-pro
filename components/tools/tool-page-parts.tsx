import type { ReactNode } from 'react';
import { Eyebrow, TextLink } from '@/components/ds';
import { LIBRARY } from '@/lib/tools/library';
import { siteConfig } from '@/lib/seo';

/** Source code in full, with a line saying where it was copied from. */
export function CodeBlock({
  title,
  code,
  origin,
  collapsed,
}: {
  title: string;
  code: string;
  origin?: string;
  /** Long files sit in a closed details element. The code is still in the page. */
  collapsed?: boolean;
}) {
  const lines = code.replace(/\n$/, '').split('\n').length;
  const body = (
    <pre className="ds-tool-code" tabIndex={0}>
      <code>{code}</code>
    </pre>
  );
  return (
    <figure className="ds-tool-fig">
      <figcaption className="ds-tool-figcap">
        <span>{title}</span>
        <span>{lines} lines</span>
      </figcaption>
      {collapsed ? (
        <details className="ds-tool-details">
          <summary>Show the full file</summary>
          {body}
        </details>
      ) : (
        body
      )}
      {origin ? <p className="ds-tool-origin">{origin}</p> : null}
    </figure>
  );
}

/** Commands to run, one block per command so each one copies cleanly. */
export function Commands({ lines }: { lines: string[] }) {
  return (
    <div className="ds-tool-cmds">
      {lines.map(l => (
        <pre key={l} className="ds-tool-code" tabIndex={0}>
          <code>{l}</code>
        </pre>
      ))}
    </div>
  );
}

export function RelatedLinks({
  repo,
  repoLabel,
  posts,
}: {
  repo: string;
  repoLabel: string;
  posts: { slug: string; title: string }[];
}) {
  return (
    <section className="ds-tool-sec">
      <Eyebrow as="p">Source and write-ups</Eyebrow>
      <h2 className="ds-h2">Where to read more</h2>
      <ul className="ds-tool-links">
        <li>
          <TextLink href={repo} external>
            {repoLabel}
          </TextLink>
        </li>
        {posts.map(p => (
          <li key={p.slug}>
            <TextLink href={`/blog/${p.slug}`}>{p.title}</TextLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function OtherTools({ current }: { current: string }) {
  const others = LIBRARY.filter(e => e.href !== current);
  return (
    <section className="ds-tool-sec">
      <Eyebrow as="p">More free tools</Eyebrow>
      <h2 className="ds-h2">The rest of the library</h2>
      <ul className="ds-tool-links">
        {others.map(e => (
          <li key={e.href}>
            <TextLink href={e.href}>{e.name}</TextLink>
          </li>
        ))}
        <li>
          <TextLink href="/tools">All tools</TextLink>
        </li>
      </ul>
    </section>
  );
}

export function ToolFrame({
  jsonLd,
  children,
}: {
  jsonLd: object;
  children: ReactNode;
}) {
  return (
    <div className="ds-tool">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="ds-wrap ds-tool-wrap">{children}</div>
    </div>
  );
}

/** schema.org SoftwareSourceCode for a free, open-source tool. */
export function sourceCodeLd({
  name,
  url,
  description,
  repo,
  language,
  personId,
}: {
  name: string;
  url: string;
  description: string;
  repo: string;
  language: string;
  personId: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name,
    url,
    description,
    codeRepository: repo,
    programmingLanguage: language,
    license: 'https://opensource.org/license/mit',
    isAccessibleForFree: true,
    author: { '@id': personId },
    publisher: { '@type': 'Organization', name: siteConfig.name },
  };
}
