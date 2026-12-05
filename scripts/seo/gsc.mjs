#!/usr/bin/env node
/**
 * Google Search Console reader for serbyn.io. Read-only, no dependencies.
 *
 * Auth: a Google Cloud service account, added in Search Console as a
 * *Restricted* user on the serbyn.io property. Its JSON key is passed as
 *   GSC_SA_KEY_B64   base64 of the key JSON (cloud tasks), or
 *   GSC_SA_KEY_FILE  path to the key JSON (local, chmod 600)
 *   GSC_SITE         property id, default "https://serbyn.io/" (URL-prefix property)
 *
 * Usage:
 *   node scripts/seo/gsc.mjs sites                    properties this key can read
 *   node scripts/seo/gsc.mjs pages 2026-12-01 [end]   per-URL clicks,impr,ctr,position (CSV)
 *   node scripts/seo/gsc.mjs queries 2026-12-01 [end] per URL+query rows (CSV)
 *   node scripts/seo/gsc.mjs inspect <url>            index status of one URL (CSV row)
 *
 * Exits non-zero on any API error, prints the HTTP status, never a token.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';

const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly';
const SITE = process.env.GSC_SITE || 'https://serbyn.io/';

function loadKey() {
  if (process.env.GSC_SA_KEY_B64)
    return JSON.parse(Buffer.from(process.env.GSC_SA_KEY_B64, 'base64').toString('utf8'));
  const file = process.env.GSC_SA_KEY_FILE || `${os.homedir()}/.config/serbyn-seo/gsc-key.json`;
  if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8'));
  fail('no credentials: set GSC_SA_KEY_B64 or GSC_SA_KEY_FILE (or run ops/seo/gsc_setup.sh)');
}

function fail(msg) {
  console.error(`[gsc] ERROR ${msg}`);
  process.exit(1);
}

async function accessToken() {
  const key = loadKey();
  const now = Math.floor(Date.now() / 1000);
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: key.client_email,
    scope: SCOPE,
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })}`;
  const sig = crypto.sign('RSA-SHA256', Buffer.from(unsigned), key.private_key).toString('base64url');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${sig}`,
    }),
  });
  if (!res.ok) fail(`token exchange HTTP ${res.status}`);
  return (await res.json()).access_token;
}

async function api(token, method, url, body) {
  const res = await fetch(url, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) fail(`${method} ${url.split('?')[0]} HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res.json();
}

const csv = v => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const site = encodeURIComponent(SITE);
const BASE = 'https://searchconsole.googleapis.com/webmasters/v3';

async function analytics(token, start, end, dimensions) {
  const rows = [];
  for (let startRow = 0; ; startRow += 25000) {
    const r = await api(token, 'POST', `${BASE}/sites/${site}/searchAnalytics/query`, {
      startDate: start,
      endDate: end,
      dimensions,
      rowLimit: 25000,
      startRow,
      dataState: 'final',
    });
    rows.push(...(r.rows || []));
    if (!r.rows || r.rows.length < 25000) break;
  }
  return rows;
}

const [cmd, a, b] = process.argv.slice(2);
const token = await accessToken();

if (cmd === 'sites') {
  const r = await api(token, 'GET', `${BASE}/sites`);
  for (const s of r.siteEntry || []) console.log(`${s.siteUrl}\t${s.permissionLevel}`);
} else if (cmd === 'pages' || cmd === 'queries') {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a || '')) fail('date YYYY-MM-DD required');
  const dims = cmd === 'pages' ? ['page'] : ['page', 'query'];
  const rows = await analytics(token, a, b || a, dims);
  console.log(`start,end,${dims.join(',')},clicks,impressions,ctr,position`);
  for (const r of rows)
    console.log(
      [a, b || a, ...r.keys, r.clicks, r.impressions, r.ctr.toFixed(4), r.position.toFixed(2)]
        .map(csv)
        .join(',')
    );
} else if (cmd === 'inspect') {
  if (!a) fail('url required');
  const r = await api(token, 'POST', 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
    inspectionUrl: a,
    siteUrl: SITE,
  });
  const s = r.inspectionResult?.indexStatusResult || {};
  console.log('url,verdict,coverage_state,last_crawl,google_canonical');
  console.log([a, s.verdict, s.coverageState, s.lastCrawlTime, s.googleCanonical].map(v => csv(v ?? '')).join(','));
} else {
  fail('usage: gsc.mjs sites | pages <start> [end] | queries <start> [end] | inspect <url>');
}
