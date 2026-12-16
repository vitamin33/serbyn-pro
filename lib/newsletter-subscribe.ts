// Subscribe an address to the False Green list. Same providers and the same
// order as app/api/subscribe/route.ts, which is left as it is: beehiiv when
// BEEHIIV_API_KEY and BEEHIIV_PUBLICATION_ID are set, else a Resend audience
// when RESEND_API_KEY and RESEND_AUDIENCE_ID are set, else fail closed.
// Only the presence of a variable is ever checked here, never its value in a
// log or a response.

export type SubscribeResult = 'ok' | 'stub' | 'error';

export async function subscribeEmail(
  email: string,
  campaign: string
): Promise<SubscribeResult> {
  const beehiivKey = process.env.BEEHIIV_API_KEY;
  const publication = process.env.BEEHIIV_PUBLICATION_ID;
  try {
    if (beehiivKey && publication) {
      const res = await fetch(
        `https://api.beehiiv.com/v2/publications/${publication}/subscriptions`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${beehiivKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            reactivate_existing: false,
            send_welcome_email: true,
            utm_source: 'serbyn.io',
            utm_medium: 'tool',
            utm_campaign: campaign,
            referring_site: 'https://serbyn.io',
          }),
        }
      );
      return res.ok ? 'ok' : 'error';
    }

    const key = process.env.RESEND_API_KEY;
    const audience = process.env.RESEND_AUDIENCE_ID;
    if (!key || !audience) {
      console.warn(
        '[newsletter-subscribe] no provider configured, dropping signup (stub mode).'
      );
      return 'stub';
    }
    const res = await fetch(
      `https://api.resend.com/audiences/${audience}/contacts`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, unsubscribed: false }),
      }
    );
    return res.ok ? 'ok' : 'error';
  } catch {
    return 'error';
  }
}

/** True when result emails can be sent: both variables are set. */
export function resultEmailsConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY && process.env.SCORECARD_FROM_EMAIL
  );
}
