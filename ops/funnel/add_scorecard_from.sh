#!/usr/bin/env bash
# Turns on result emails for the scorecard. Works only after mail.serbyn.io
# shows as verified in Resend (see ops/funnel/SETUP.md). Run from the project root.
set -euo pipefail
KEY=$(grep '^RESEND_API_KEY=' .env.local | cut -d= -f2- | tr -d '"')
STATUS=$(curl -s https://api.resend.com/domains \
  -H "Authorization: Bearer $KEY" | python3 -c "
import json,sys
d=json.load(sys.stdin).get('data',[])
print(next((x['status'] for x in d if x['name']=='mail.serbyn.io'),'missing'))")
[ "$STATUS" = "verified" ] || { echo "mail.serbyn.io is '$STATUS', not verified yet"; exit 1; }
FROM='Vitalii Serbyn <scorecard@mail.serbyn.io>'
printf '%s' "$FROM" | vercel env add SCORECARD_FROM_EMAIL production >/dev/null
echo "saved. redeploy for it to take effect."
