import { NextResponse } from 'next/server';
import { siteConfig } from '@/lib/seo';
import {
  emailContent,
  bandFor,
  isBandId,
  isFixId,
  type QuestionId,
} from '@/lib/tools/scorecard';
import {
  resultEmailsConfigured,
  subscribeEmail,
} from '@/lib/newsletter-subscribe';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MAX_BODY = 2000;
const MAX_FIXES = 3;

// One result email per address per ten minutes, per server instance. It is a
// brake on someone pointing the form at a stranger's inbox, not a guarantee.
const RECENT = new Map<string, number>();
const WINDOW_MS = 10 * 60 * 1000;

function tooSoon(email: string): boolean {
  const now = Date.now();
  RECENT.forEach((t, k) => {
    if (now - t > WINDOW_MS) RECENT.delete(k);
  });
  if (RECENT.has(email)) return true;
  RECENT.set(email, now);
  return false;
}

const bad = (status: number, error: string) =>
  NextResponse.json({ ok: false, error }, { status });

// POST { email, score, band, fixes }. Subscribes the address to False Green,
// then, when RESEND_API_KEY and SCORECARD_FROM_EMAIL are both set, emails the
// result. The email is built here from the known ids. Nothing else from the
// body is used, and the answers themselves are never sent.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY) return bad(413, 'too large');
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return bad(400, 'bad request');
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return bad(400, 'bad request');
  }

  const email =
    typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!EMAIL_RE.test(email)) return bad(422, 'invalid email');

  const score = body.score;
  if (
    typeof score !== 'number' ||
    !Number.isInteger(score) ||
    score < 0 ||
    score > 100
  ) {
    return bad(422, 'invalid score');
  }
  const band = body.band;
  if (!isBandId(band) || bandFor(score).id !== band) {
    return bad(422, 'invalid band');
  }
  const fixes = body.fixes;
  if (
    !Array.isArray(fixes) ||
    fixes.length > MAX_FIXES ||
    !fixes.every(isFixId) ||
    new Set(fixes).size !== fixes.length
  ) {
    return bad(422, 'invalid fixes');
  }
  const fixIds = fixes as QuestionId[];

  const sub = await subscribeEmail(email, 'scorecard');
  if (sub === 'stub') {
    // Fail closed: the caller must not believe the address was captured.
    return NextResponse.json({ ok: false, stub: true }, { status: 503 });
  }
  if (sub === 'error') return bad(502, 'provider error');

  let emailed = false;
  if (resultEmailsConfigured() && !tooSoon(email)) {
    const { subject, text } = emailContent(score, band, fixIds, siteConfig.url);
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.SCORECARD_FROM_EMAIL,
          to: [email],
          subject,
          text,
        }),
      });
      emailed = res.ok;
    } catch {
      emailed = false;
    }
  }
  return NextResponse.json({ ok: true, emailed });
}
