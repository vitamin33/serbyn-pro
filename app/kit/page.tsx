import { notFound } from 'next/navigation';
import { Deliverables, Eyebrow, TextLink } from '@/components/ds';
import { Price } from '@/components/ds/offer';
import { KIT } from '@/lib/facts';
import { createMetadata, siteConfig } from '@/lib/seo';

// /kit: the paid kit. GATED on KIT.checkoutUrl and a non-empty KIT.contents in
// lib/facts.ts. Until both are set this route is a 404 and nothing links here,
// so the site never sells an archive that does not exist.
const live = Boolean(KIT.checkoutUrl) && KIT.contents.length > 0;

export const metadata = createMetadata({
  title: KIT.name,
  description: `${KIT.price}, one payment. ${KIT.summary}`,
  canonicalUrl: `${siteConfig.url}/kit`,
  noIndex: !live,
});

export default function KitPage() {
  if (!live) notFound();
  return (
    <div style={{ padding: '80px 0 120px' }}>
      <div className="ds-wrap ds-stack" style={{ gap: 40 }}>
        <header className="ds-stack" style={{ gap: 20, maxWidth: 720 }}>
          <Eyebrow>Kit · one payment</Eyebrow>
          <h1 className="ds-h1" data-size="offer">
            {KIT.name}
          </h1>
          <p className="ds-lede">{KIT.summary}</p>
          <Price price={KIT.price} terms="one payment · instant download" />
          <div className="ds-actions">
            <a className="ds-btn" href={KIT.checkoutUrl}>
              Buy the kit →
            </a>
          </div>
          <p style={{ margin: 0, color: 'var(--muted)' }}>
            Every tool in it is also free and open on{' '}
            <TextLink href="/tools">the tools page</TextLink>. The kit saves you
            the setup time.
          </p>
        </header>
        <section aria-labelledby="h-kit-in">
          <h2 id="h-kit-in" className="ds-h2">
            What is in the archive
          </h2>
          <div className="ds-mt-40">
            <Deliverables
              items={KIT.contents.map(c => ({
                title: c.title,
                body: c.detail,
              }))}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
