#!/usr/bin/env node
/**
 * PostHog reader for serbyn.io: visits and conversions per URL. Read-only.
 *
 * Env:
 *   POSTHOG_PERSONAL_API_KEY  personal key (phx_...), scope "query:read" only
 *   POSTHOG_PROJECT_ID        numeric project id
 *   POSTHOG_API_HOST          default https://us.posthog.com (EU: https://eu.posthog.com)
 *
 * Usage:
 *   node scripts/seo/posthog.mjs visits 2026-12-01 [end]
 *     CSV: path,pageviews,visitors,newsletter_subscribe,blog_cta_click,crosslink_click
 *
 * Conversions are attributed to the page the event fired on ($pathname).
 * Exits non-zero on any API error; never prints the key.
 */

import fs from 'node:fs';
import os from 'node:os';

// Local runs: fall back to ~/.config/serbyn-seo/posthog.env (chmod 600,
// written by ops/seo/posthog_setup.sh). Real env vars always win.
const localEnv = `${os.homedir()}/.config/serbyn-seo/posthog.env`;
if (fs.existsSync(localEnv))
  for (const line of fs.readFileSync(localEnv, 'utf8').split('\n')) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }

const KEY = process.env.POSTHOG_PERSONAL_API_KEY;
const PROJECT = process.env.POSTHOG_PROJECT_ID;
const HOST = process.env.POSTHOG_API_HOST || 'https://us.posthog.com';

function fail(msg) {
  console.error(`[posthog] ERROR ${msg}`);
  process.exit(1);
}

const [cmd, start, endArg] = process.argv.slice(2);
if (cmd !== 'visits') fail('usage: posthog.mjs visits <start> [end]');
// In a Claude cloud environment the key is a network secret: the proxy adds
// the Authorization header itself, so set POSTHOG_AUTH=proxy and no key.
const PROXY_AUTH = process.env.POSTHOG_AUTH === 'proxy';
if (!PROJECT || (!KEY && !PROXY_AUTH))
  fail('set POSTHOG_PROJECT_ID and POSTHOG_PERSONAL_API_KEY (or POSTHOG_AUTH=proxy)');
const date = /^\d{4}-\d{2}-\d{2}$/;
const end = endArg || start;
if (!date.test(start || '') || !date.test(end)) fail('dates must be YYYY-MM-DD');

const hogql = `
  SELECT
    properties.$pathname AS path,
    countIf(event = '$pageview') AS pageviews,
    uniqIf(person_id, event = '$pageview') AS visitors,
    countIf(event = 'newsletter_subscribe') AS newsletter_subscribe,
    countIf(event = 'blog_cta_click') AS blog_cta_click,
    countIf(event = 'blog_crosslink_click') AS crosslink_click
  FROM events
  WHERE toDate(timestamp) >= toDate('${start}') AND toDate(timestamp) <= toDate('${end}')
    AND properties.$host = 'serbyn.io'
    AND event IN ('$pageview', 'newsletter_subscribe', 'blog_cta_click', 'blog_crosslink_click')
  GROUP BY path
  ORDER BY pageviews DESC
  LIMIT 1000`;

const res = await fetch(`${HOST}/api/projects/${PROJECT}/query/`, {
  method: 'POST',
  headers: {
    ...(KEY ? { Authorization: `Bearer ${KEY}` } : {}),
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ query: { kind: 'HogQLQuery', query: hogql } }),
});
if (!res.ok) fail(`query HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
const { results = [] } = await res.json();

const csv = v => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
console.log('start,end,path,pageviews,visitors,newsletter_subscribe,blog_cta_click,crosslink_click');
for (const r of results) console.log([start, end, ...r].map(v => csv(v ?? '')).join(','));
