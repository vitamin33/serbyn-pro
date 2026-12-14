import { test, expect, type Page, type Request } from '@playwright/test';
import {
  BANDS,
  FIXES,
  MAX_POINTS,
  QUESTIONS,
  bandFor,
  decodeAnswers,
  emailContent,
  encodeAnswers,
  scoreAnswers,
  selectFixes,
} from '../../lib/tools/scorecard';

// /tools/agent-done-scorecard: twelve questions, a score, a band and three
// fixes, all computed in the browser. No dev server is needed for the first
// block. The browser block needs one.

const PATH = '/tools/agent-done-scorecard';
const best = QUESTIONS.map(q => q.options.findIndex(o => o.points === 3));
const worst = QUESTIONS.map(q => q.options.findIndex(o => o.points === 0));

test.describe('scorecard, scoring logic', () => {
  test('every question has a best answer worth 3 and a worst worth 0', () => {
    for (const q of QUESTIONS) {
      expect(Math.max(...q.options.map(o => o.points)), q.id).toBe(3);
      expect(Math.min(...q.options.map(o => o.points)), q.id).toBe(0);
      expect(FIXES[q.id].post.href, q.id).toMatch(/^\/blog\/[a-z0-9-]+$/);
    }
    expect(MAX_POINTS).toBe(QUESTIONS.length * 3);
  });

  test('all best answers give 100 and the top band, with no fixes', () => {
    expect(scoreAnswers(best)).toBe(100);
    expect(bandFor(100).id).toBe(BANDS[BANDS.length - 1].id);
    expect(selectFixes(best)).toEqual([]);
  });

  test('all worst answers give 0 and the bottom band, with three fixes', () => {
    expect(scoreAnswers(worst)).toBe(0);
    expect(bandFor(0).id).toBe(BANDS[0].id);
    expect(selectFixes(worst)).toHaveLength(3);
  });

  test('fix selection is deterministic and ordered by value', () => {
    const a = selectFixes(worst);
    expect(selectFixes([...worst])).toEqual(a);
    // all priority 3 questions lose 9 points, so the first three in order win
    const top = QUESTIONS.filter(q => q.priority === 3).map(q => q.id);
    expect(a).toEqual(top.slice(0, 3));
    // fixing the first one moves the next in
    const better = worst.slice();
    better[QUESTIONS.findIndex(q => q.id === a[0])] =
      best[QUESTIONS.findIndex(q => q.id === a[0])];
    expect(selectFixes(better)).toEqual([a[1], a[2], top[3]]);
  });

  test('bands are in order and cover 0 to 100', () => {
    const froms = BANDS.map(b => b.from);
    expect(froms[0]).toBe(0);
    expect([...froms].sort((x, y) => x - y)).toEqual(froms);
    expect(bandFor(24).id).not.toBe(bandFor(25).id);
  });

  test('the hash code round-trips and rejects bad input', () => {
    expect(decodeAnswers(encodeAnswers(worst))).toEqual(worst);
    expect(decodeAnswers('123')).toBeNull();
    expect(decodeAnswers('x'.repeat(QUESTIONS.length))).toBeNull();
    expect(decodeAnswers('9'.repeat(QUESTIONS.length))).toBeNull();
  });

  test('the email is built from ids and carries the honest note', () => {
    const ids = selectFixes(worst);
    const { subject, text } = emailContent(
      0,
      'on-trust',
      ids,
      'https://example.test'
    );
    expect(subject).toContain('0 of 100');
    expect(text).toContain('not a benchmark');
    for (const id of ids) expect(text).toContain(FIXES[id].post.href);
  });
});

function watch(page: Page): Request[] {
  const bad: Request[] = [];
  page.on('request', req => {
    const url = new URL(req.url());
    const sameOrigin = url.origin === new URL(page.url()).origin;
    if (!sameOrigin || req.method() !== 'GET' || req.postData()) bad.push(req);
  });
  return bad;
}

test.describe('scorecard, page', () => {
  test('completing the form shows a result with no outside request', async ({
    page,
  }) => {
    const res = await page.goto(PATH);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await page.waitForLoadState('networkidle');
    const bad = watch(page);

    await expect(page.getByTestId('sc-show')).toBeDisabled();
    for (let i = 0; i < QUESTIONS.length; i++) {
      await page.getByTestId(`sc-${QUESTIONS[i].id}-${worst[i]}`).check();
    }
    await expect(page.getByTestId('sc-progress')).toContainText('12 of 12');
    await page.getByTestId('sc-show').click();

    await expect(page.getByTestId('sc-result')).toBeVisible();
    await expect(page.getByTestId('sc-score')).toContainText('0');
    await expect(page.getByTestId('sc-fixes').locator('li')).toHaveCount(3);
    await expect(page).toHaveURL(new RegExp(`#r=${encodeAnswers(worst)}$`));
    await expect(page.locator('body')).toContainText('not a benchmark');
    await page.waitForTimeout(500);
    expect(bad.map(r => `${r.method()} ${r.url()}`)).toEqual([]);
  });

  test('a link with the hash opens the same result', async ({ page }) => {
    await page.goto(`${PATH}#r=${encodeAnswers(best)}`);
    await expect(page.getByTestId('sc-result')).toBeVisible();
    await expect(page.getByTestId('sc-score')).toContainText('100');
  });

  test('the email form says it subscribes, in either wording', async ({
    page,
  }) => {
    await page.goto(`${PATH}#r=${encodeAnswers(worst)}`);
    const form = page.getByTestId('sc-result');
    await expect(form).toContainText('subscribes you to False Green');
    await expect(form).toContainText(
      /Email me this result|Get the next field report by email/
    );
  });
});
