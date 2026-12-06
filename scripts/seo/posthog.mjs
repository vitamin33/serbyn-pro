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
 *   node scripts/seo/posthog.mjs referrers 2026-11-01 [end]
 *     CSV: path,referring_domain,pageviews (external referrers only; use it to
 *     see visits from chatgpt.com, perplexity.ai, claude.ai, copilot, etc.)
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
if (cmd !== 'visits' && cmd !== 'referrers')
  fail('usage: posthog.mjs visits|referrers <start> [end]');
// In a Claude cloud environment the key is a network secret: the proxy adds
// the Authorization header itself, so set POSTHOG_AUTH=proxy and no key.
const PROXY_AUTH = process.env.POSTHOG_AUTH === 'proxy';
if (!PROJECT || (!KEY && !PROXY_AUTH))
  fail('set POSTHOG_PROJECT_ID and POSTHOG_PERSONAL_API_KEY (or POSTHOG_AUTH=proxy)');
// Node's fetch ignores HTTPS_PROXY unless NODE_USE_ENV_PROXY=1, so without it
// the request skips the proxy and arrives with no key (HTTP 401, checked in
// the serbyn-seo environment on 2026-12-06). Re-run this script with it set.
if (PROXY_AUTH && process.env.NODE_USE_ENV_PROXY !== '1') {
  const { spawnSync } = await import('node:child_process');
  const r = spawnSync(process.execPath, process.argv.slice(1), {
    stdio: 'inherit',
    env: { ...process.env, NODE_USE_ENV_PROXY: '1', NODE_NO_WARNINGS: '1' },
  });
  process.exit(r.status ?? 1);
}
const date = /^\d{4}-\d{2}-\d{2}$/;
const end = endArg || start;
if (!date.test(start || '') || !date.test(end)) fail('dates must be YYYY-MM-DD');

const range = `toDate(timestamp) >= toDate('${start}') AND toDate(timestamp) <= toDate('${end}')
    AND properties.$host = 'serbyn.io'`;

const QUERIES = {
  visits: {
    header: 'path,pageviews,visitors,newsletter_subscribe,blog_cta_click,crosslink_click',
    hogql: `
  SELECT
    properties.$pathname AS path,
    countIf(event = '$pageview') AS pageviews,
    uniqIf(person_id, event = '$pageview') AS visitors,
    countIf(event = 'newsletter_subscribe') AS newsletter_subscribe,
    countIf(event = 'blog_cta_click') AS blog_cta_click,
    countIf(event = 'blog_crosslink_click') AS crosslink_click
  FROM events
  WHERE ${range}
    AND event IN ('$pageview', 'newsletter_subscribe', 'blog_cta_click', 'blog_crosslink_click')
  GROUP BY path
  ORDER BY pageviews DESC
  LIMIT 1000`,
  },
  referrers: {
    header: 'path,referring_domain,pageviews',
    hogql: `
  SELECT
    properties.$pathname AS path,
    properties.$referring_domain AS referring_domain,
    count() AS pageviews
  FROM events
  WHERE ${range}
    AND event = '$pageview'
    AND referring_domain NOT IN ('$direct', 'serbyn.io', '')
    AND referring_domain IS NOT NULL
  GROUP BY path, referring_domain
  ORDER BY pageviews DESC
  LIMIT 1000`,
  },
};
const { header, hogql } = QUERIES[cmd];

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
console.log(`start,end,${header}`);
for (const r of results) console.log([start, end, ...r].map(v => csv(v ?? '')).join(','));
