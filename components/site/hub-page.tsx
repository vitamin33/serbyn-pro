import '@/styles/tools.css';
import { Eyebrow, Faq, Masthead, TextLink } from '@/components/ds';
import { getAllBlogPosts, isoDate } from '@/lib/blog-posts';
import { UPDATED } from '@/lib/facts';
import { hubPostSlugs, type Hub } from '@/lib/hubs';
import { generateFaqSchema, PERSON_ID, siteConfig } from '@/lib/seo';
import { LIBRARY } from '@/lib/tools/library';

// Shared page for the topic hubs. A hub is a curated guide: the posts in
// reading order with one line on what each teaches, the matching free tools,
// a short FAQ taken from the posts, and the paid offer that fits.

export function HubPage({ hub }: { hub: Hub }) {
  const posts = new Map(getAllBlogPosts().map(p => [p.slug, p]));
  const tools = hub.tools
    .map(href => LIBRARY.find(t => t.href === href))
    .filter((t): t is (typeof LIBRARY)[number] => Boolean(t));
  const slugs = hubPostSlugs(hub).filter(s => posts.has(s));
  const url = `${siteConfig.url}${hub.href}`;

  const learnOf = (slug: string) =>
    hub.sections.flatMap(s => s.posts).find(p => p.slug === slug)?.learn ?? '';

  const collectionLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: hub.h1,
    url,
    description: hub.description,
    author: { '@id': PERSON_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: slugs.length,
      itemListElement: slugs.map((slug, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: posts.get(slug)!.title,
        url: `${siteConfig.url}/blog/${slug}`,
      })),
    },
  };
  const faqLd = generateFaqSchema(hub.faq.map(f => ({ q: f.q, a: f.a })));

  const postLink = (slug: string) => {
    const post = posts.get(slug);
    return post ? (
      <TextLink href={`/blog/${slug}`}>{post.title}</TextLink>
    ) : null;
  };

  return (
    <div className="ds-tool">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}
      <div className="ds-wrap ds-tool-wrap">
        <header className="ds-tool-head">
          <Eyebrow tone="accent">Guide</Eyebrow>
          <h1 className="ds-h1" data-size="index">
            {hub.h1}
          </h1>
          <p className="ds-hub-byline">
            By Vitalii Serbyn · {slugs.length} posts · {tools.length} tools ·
            Updated {UPDATED}
          </p>
          <p className="ds-intro">{hub.intro}</p>
        </header>

        {/* a hub this small lists every post below anyway */}
        {hub.startHere.length < slugs.length && (
          <section className="ds-tool-sec" aria-labelledby="start-here">
            <Eyebrow as="p">New here</Eyebrow>
            <h2 className="ds-h2" id="start-here">
              Start here
            </h2>
            <ol className="ds-hub-list">
              {hub.startHere
                .filter(slug => posts.has(slug))
                .map(slug => (
                  <li key={slug} className="ds-hub-item">
                    <div>
                      <p>{postLink(slug)}</p>
                      <p className="ds-hub-learn">{learnOf(slug)}</p>
                    </div>
                  </li>
                ))}
            </ol>
          </section>
        )}

        {hub.sections.map(section => (
          <section
            key={section.id}
            className="ds-tool-sec"
            aria-labelledby={section.id}
          >
            <Eyebrow as="p">
              {section.posts.length === 1
                ? '1 post'
                : `${section.posts.length} posts`}
            </Eyebrow>
            <h2 className="ds-h2" id={section.id}>
              {section.heading}
            </h2>
            <p className="ds-hub-note">{section.context}</p>
            <ol className="ds-hub-list">
              {section.posts
                .filter(p => posts.has(p.slug))
                .map(p => {
                  const post = posts.get(p.slug)!;
                  return (
                    <li key={p.slug} className="ds-hub-item">
                      <div>
                        <p>{postLink(p.slug)}</p>
                        <p className="ds-hub-learn">{p.learn}</p>
                        <p className="ds-tool-card-meta">
                          {isoDate(post.date)} · {post.readingTime} min read
                        </p>
                      </div>
                    </li>
                  );
                })}
            </ol>
          </section>
        ))}

        <section className="ds-tool-sec" aria-labelledby="hub-tools">
          <Eyebrow as="p">Free, no email</Eyebrow>
          <h2 className="ds-h2" id="hub-tools">
            Tools you can run
          </h2>
          <p className="ds-hub-note">
            These go with the posts. They run on your machine, and each page
            shows the code.
          </p>
          <ul className="ds-tool-cards">
            {tools.map(e => (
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

        <section className="ds-tool-sec" aria-labelledby="hub-faq">
          <Eyebrow as="p">Questions people ask</Eyebrow>
          <h2 className="ds-h2" id="hub-faq">
            Short answers
          </h2>
          <Faq
            items={hub.faq.map(f => ({
              id: f.id,
              q: f.q,
              a: (
                <>
                  {f.a} {postLink(f.postSlug)}
                </>
              ),
            }))}
          />
        </section>

        <div className="ds-hub-end">
          <Masthead
            variant="card"
            location={`hub_${hub.slug.replace(/-/g, '_')}`}
            id={`hub-${hub.slug}-newsletter`}
          />
        </div>

        <p className="ds-hub-end">
          {hub.offer.map((part, i) =>
            'href' in part ? (
              <TextLink key={i} href={part.href}>
                {part.label}
              </TextLink>
            ) : (
              <span key={i}>{part.text}</span>
            )
          )}
        </p>
      </div>
    </div>
  );
}
