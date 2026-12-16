#!/usr/bin/env bash
# Opens kit sales: shows the buy button on /kit and makes the page indexable.
# Run only after Polar approved the account and a real $39 payment worked.
set -euo pipefail
CODE=$(curl -s -o /dev/null -w "%{http_code}" -L \
  "$(grep -A1 'checkoutUrl:' lib/facts.ts | grep -o "https://[^']*")")
[ "$CODE" = "200" ] || { echo "checkout link answered $CODE, not opening sales"; exit 1; }
grep -q 'salesOpen: false' lib/facts.ts || { echo "sales are already open"; exit 0; }
sed -i '' 's/salesOpen: false/salesOpen: true/' lib/facts.ts
echo "sales open in lib/facts.ts. add /kit to app/sitemap.ts, commit and deploy."
