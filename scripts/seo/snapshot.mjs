#!/usr/bin/env node
/**
 * Daily per-URL snapshot: Search Console + PostHog for one day, joined by
 * path, written to seo/metrics/<date>.csv. Default date: today minus 3 days
 * (GSC data lag).
 *
 * Usage:
 *   node scripts/seo/snapshot.mjs [YYYY-MM-DD]
 *
 * All or nothing: if either source fails, nothing is written and the exit
 * code is non-zero. It never overwrites an existing snapshot.
 * GSC rows with dataState "final" only, so a day that is not final yet
 * comes back with fewer rows, not with estimates.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const date =
  process.argv[2] ||
  new Date(Date.now() - 3 * 86400000).toISOString().slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail('date must be YYYY-MM-DD');

const out = path.join('seo', 'metrics', `${date}.csv`);
if (fs.existsSync(out)) fail(`${out} already exists, not overwriting`);

function fail(msg) {
  console.error(`[snapshot] ERROR ${msg}`);
  process.exit(1);
}

function run(script, args) {
  try {
    return execFileSync('node', [script, ...args], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (err) {
    fail(`${script} failed: ${(err.stderr || err.message).trim()}`);
  }
}

// Minimal CSV parser: handles quoted fields with commas and "" escapes.
function parse(text) {
  const rows = [];
  for (const line of text.trim().split('\n')) {
    const cells = [];
    let cur = '';
    let q = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (q && c === '"' && line[i + 1] === '"') (cur += '"'), i++;
      else if (c === '"') q = !q;
      else if (c === ',' && !q) cells.push(cur), (cur = '');
      else cur += c;
    }
    cells.push(cur);
    rows.push(cells);
  }
  const [head, ...body] = rows;
  return body.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

const toPath = url => {
  const p = new URL(url, 'https://serbyn.io').pathname;
  return p.length > 1 ? p.replace(/\/$/, '') : '/';
};

const gsc = parse(run('scripts/seo/gsc.mjs', ['pages', date]));
const ph = parse(run('scripts/seo/posthog.mjs', ['visits', date]));

const byPath = new Map();
const row = p => {
  if (!byPath.has(p))
    byPath.set(p, {
      clicks: 0, impressions: 0, ctr: '', position: '',
      pageviews: 0, visitors: 0, newsletter_subscribe: 0, blog_cta_click: 0, crosslink_click: 0,
    });
  return byPath.get(p);
};
for (const g of gsc) {
  const r = row(toPath(g.page));
  Object.assign(r, { clicks: +g.clicks, impressions: +g.impressions, ctr: g.ctr, position: g.position });
}
for (const v of ph) {
  if (!v.path) continue;
  const r = row(toPath(v.path));
  for (const k of ['pageviews', 'visitors', 'newsletter_subscribe', 'blog_cta_click', 'crosslink_click'])
    r[k] += +v[k] || 0;
}

const cols = ['clicks', 'impressions', 'ctr', 'position', 'pageviews', 'visitors',
  'newsletter_subscribe', 'blog_cta_click', 'crosslink_click'];
const lines = [`date,path,${cols.join(',')}`];
for (const [p, r] of [...byPath].sort((a, b) => b[1].impressions - a[1].impressions || b[1].pageviews - a[1].pageviews))
  lines.push([date, /[",]/.test(p) ? `"${p.replace(/"/g, '""')}"` : p, ...cols.map(c => r[c])].join(','));

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, lines.join('\n') + '\n');
console.log(`[snapshot] ${out}: ${byPath.size} paths (gsc ${gsc.length}, posthog ${ph.length})`);
