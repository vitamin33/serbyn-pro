import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/seo';
import { getAllCaseStudies } from '@/lib/case-studies';
import { getAllBlogPosts, isoDate } from '@/lib/blog-posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  // Stable "content last materially updated" date, NOT build time — a fresh
  // timestamp every build is meaningless freshness noise (F24). Bump when static
  // content materially changes (mirrors lib/facts UPDATED). Posts use their own
  // dates below.
  const siteUpdated = '2026-12-16';

  const caseStudies = getAllCaseStudies();
  const caseStudyRoutes = caseStudies.map(study => ({
    url: `${baseUrl}${study.url}`,
    lastModified: siteUpdated,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const blogPosts = getAllBlogPosts();
  const blogRoutes = blogPosts.map(post => ({
    url: `${baseUrl}${post.url}`,
    lastModified: isoDate(post.updated ?? post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const routes = [
    {
      url: baseUrl,
      lastModified: siteUpdated,
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/audit`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/llm-cost-teardown`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/fractional`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.95,
    },
    {
      url: `${baseUrl}/session-log-review`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: siteUpdated,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/writing`,
      lastModified: siteUpdated,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/methodology`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/claude-code-cost`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-agent-reliability`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools/proof-of-green`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools/claude-code-stop-hook-test-check`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools/claude-code-codex-session-log-audit`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools/claude-code-statusline`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools/agent-done-scorecard`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools/claude-code-cache-rebuilds`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resume`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    ...caseStudyRoutes,
    ...blogRoutes,
    {
      url: `${baseUrl}/legal/privacy`,
      lastModified: siteUpdated,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/legal/refunds`,
      lastModified: siteUpdated,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/legal/terms`,
      lastModified: siteUpdated,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
  ];

  return routes;
}
