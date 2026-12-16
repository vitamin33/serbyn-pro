import { HubPage } from '@/components/site/hub-page';
import { getHub } from '@/lib/hubs';
import { createMetadata, siteConfig } from '@/lib/seo';

const hub = getHub('claude-code-cost')!;

export const metadata = createMetadata({
  title: hub.title,
  description: hub.description,
  canonicalUrl: `${siteConfig.url}${hub.href}`,
});

export default function Page() {
  return <HubPage hub={hub} />;
}
