#!/usr/bin/env bash
# Puts the kit's checkout link into lib/facts.ts, which makes /kit live.
# Usage: bash ops/funnel/set_kit_checkout.sh https://...
set -euo pipefail
URL="${1:-}"
case "$URL" in https://*) ;; *) echo "give the https checkout link"; exit 1;; esac
python3 - "$URL" <<'PY'
import sys, re
p = 'lib/facts.ts'; s = open(p).read()
new, n = re.subn(r"checkoutUrl: (undefined|'[^']*'),[^\n]*", f"checkoutUrl: '{sys.argv[1]}',", s, count=1)
assert n == 1, 'checkoutUrl line not found'
open(p, 'w').write(new)
PY
echo "set. /kit is live after the next deploy."
