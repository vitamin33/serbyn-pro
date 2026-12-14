# Funnel setup: the steps that need the owner

Run every command from the project root.

## 1. Newsletter signups to beehiiv (10 minutes)

Today site signups go to a Resend audience and the newsletter is sent from beehiiv.

1. beehiiv → Settings → API → create an API key.
2. Same screen: note the publication id (starts with `pub_`).
3. Copy the API key to the clipboard, then run
   `bash ops/funnel/add_beehiiv_env.sh pub_xxxxxxxx` with your id. The key is
   read from the clipboard. Both values are checked against beehiiv before
   anything is saved.
4. Redeploy production.
5. Test: subscribe on /writing with a second address and look for it in beehiiv.

## 2. Kit checkout (30 minutes)

1. Run `node scripts/build-kit.mjs`. The archive lands in `products/kit/dist/`.
2. Follow `products/kit/src/GUIDE.md` once on a clean user account. The upstream
   install commands in it were not run during the build.
3. Open a store (Lemon Squeezy or Polar handle VAT as the seller of record).
   Create a product at $39, upload the zip, copy the checkout link.
4. Run `bash ops/funnel/set_kit_checkout.sh <link>`, commit, deploy. /kit goes live.
5. Add a link to /kit from /tools once it is live.

## 3. Scorecard result emails (optional)

Without this the scorecard still shows the result on the page with a link to
share, and the email form only subscribes. To send the result by email, Resend
needs a verified domain. `mail.serbyn.io` is already added in Resend and waits
for these DNS records at Namecheap (Advanced DNS):

| Type | Host | Value |
|---|---|---|
| TXT | `resend._domainkey.mail` | the DKIM value shown in Resend → Domains → mail.serbyn.io |
| TXT | `send.mail` | `v=spf1 include:amazonses.com ~all` |
| MX | `send.mail` | `feedback-smtp.us-east-1.amazonses.com`, priority 10 |

Warning: Namecheap allows an MX record only in "Custom MX" mail mode. Switching
to it turns off Namecheap email forwarding for serbyn.io. Check whether anything
uses that forwarding before you switch.

Then: Resend → Domains → Verify, run `bash ops/funnel/add_scorecard_from.sh`,
redeploy.

## 4. Prices

The review price, its terms and the credit line are `ENTRY_OFFERS` and
`ENTRY_UPSELL` in `lib/facts.ts`. The kit price is `KIT.price`. The $300 also
appears in the proof-of-green README and docs/AUDIT.md (PR #2 there).
