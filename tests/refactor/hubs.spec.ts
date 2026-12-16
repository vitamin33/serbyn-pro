import { test, expect } from '@playwright/test';
import { getAllBlogPosts } from '../../lib/blog-posts';
import { HUBS, hubForPost, hubPostSlugs } from '../../lib/hubs';

// Topic hubs: one guide page per subject. Every published post belongs to
// exactly one hub, and each hub page links to every post it lists.

test.describe('hubs — assignment', () => {
  test('every published post is listed in exactly one hub', () => {
    for (const post of getAllBlogPosts()) {
      const owners = HUBS.filter(h => hubPostSlugs(h).includes(post.slug));
      expect(
        owners.map(h => h.slug),
        post.slug
      ).toHaveLength(1);
      expect(hubForPost(post.slug)?.slug, post.slug).toBe(owners[0].slug);
    }
  });

  test('no hub lists a slug that is not a published post, or lists one twice', () => {
    const published = new Set(getAllBlogPosts().map(p => p.slug));
    for (const hub of HUBS) {
      const slugs = hubPostSlugs(hub);
      expect(new Set(slugs).size, `${hub.slug} duplicates`).toBe(slugs.length);
      for (const slug of slugs) expect(published.has(slug), slug).toBe(true);
      for (const slug of hub.startHere) expect(slugs, slug).toContain(slug);
      for (const f of hub.faq) expect(slugs, f.id).toContain(f.postSlug);
    }
  });

  test('every hub has a description of 50 to 160 characters', () => {
    for (const hub of HUBS) {
      expect(hub.description.length, hub.slug).toBeGreaterThan(50);
      expect(hub.description.length, hub.slug).toBeLessThanOrEqual(160);
    }
  });
});

test.describe('hubs — pages', () => {
  for (const hub of HUBS) {
    test(`${hub.href} renders, has one H1 and links to every post`, async ({
      page,
    }) => {
      const res = await page.goto(hub.href);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      for (const slug of hubPostSlugs(hub)) {
        await expect(
          page.locator(`a[href="/blog/${slug}"]`).first(),
          slug
        ).toBeVisible();
      }
      for (const href of hub.tools) {
        await expect(page.locator(`a[href="${href}"]`).first()).toBeVisible();
      }
      const ld = await page
        .locator('script[type="application/ld+json"]')
        .allTextContents();
      expect(ld.join(' ')).toContain('"CollectionPage"');
      expect(ld.join(' ')).toContain('"FAQPage"');
    });

    test(`${hub.href} has an og:image`, async ({ request }) => {
      const html = await (await request.get(hub.href)).text();
      expect(html).toMatch(/<meta property="og:image"/);
    });
  }

  test('a post links back to its hub', async ({ page }) => {
    const hub = HUBS[0];
    await page.goto(`/blog/${hubPostSlugs(hub)[0]}`);
    await expect(page.locator(`a[href="${hub.href}"]`).first()).toBeVisible();
  });
});
