#!/usr/bin/env bash
# Sends site newsletter signups to beehiiv instead of Resend.
# Usage: copy the beehiiv API key to the clipboard, then run
#   bash ops/funnel/add_beehiiv_env.sh pub_xxxxxxxx
# The key is read from the clipboard, so it is never typed or shown. The script
# checks both values against beehiiv before it saves them in Vercel (production).
set -euo pipefail
PUB="${1:-}"
case "$PUB" in pub_*) ;; *) echo "give the publication id (starts with pub_)"; exit 1;; esac
KEY="$(pbpaste | tr -d '[:space:]')"
[ -n "$KEY" ] || { echo "the clipboard is empty: copy the API key first"; exit 1; }
CODE=$(curl -s -o /dev/null -w "%{http_code}" \
  "https://api.beehiiv.com/v2/publications/$PUB" \
  -H "Authorization: Bearer $KEY")
[ "$CODE" = "200" ] || { echo "beehiiv answered $CODE: wrong key in the clipboard or wrong id. nothing saved"; exit 1; }
printf '%s' "$KEY" | vercel env add BEEHIIV_API_KEY production >/dev/null
printf '%s' "$PUB" | vercel env add BEEHIIV_PUBLICATION_ID production >/dev/null
echo "saved both in Vercel production. redeploy for it to take effect."
