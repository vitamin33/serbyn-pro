#!/usr/bin/env bash
# Sends site newsletter signups to beehiiv instead of Resend.
# Asks for the two values without showing them, then stores them in Vercel
# (production). Run from the project root.
set -euo pipefail
read -r -s -p "beehiiv API key: " KEY; echo
read -r -p "beehiiv publication id (starts with pub_): " PUB
[ -n "$KEY" ] && [ -n "$PUB" ] || { echo "both values are needed"; exit 1; }
CODE=$(curl -s -o /dev/null -w "%{http_code}" \
  "https://api.beehiiv.com/v2/publications/$PUB" \
  -H "Authorization: Bearer $KEY")
[ "$CODE" = "200" ] || { echo "beehiiv answered $CODE, nothing was saved"; exit 1; }
printf '%s' "$KEY" | vercel env add BEEHIIV_API_KEY production >/dev/null
printf '%s' "$PUB" | vercel env add BEEHIIV_PUBLICATION_ID production >/dev/null
echo "saved. redeploy for it to take effect."
