#!/usr/bin/env bash
# One-time: store a PostHog personal API key for local reads.
# Create the key first: PostHog > Settings > Personal API keys,
# read-only scopes (Query: Read), limited to the serbyn.io project,
# and copy it. This script takes it from the clipboard, never prints it,
# and clears the clipboard afterwards.
# Usage: bash ops/seo/posthog_setup.sh <project-id> [api-host]
set -euo pipefail

PROJECT_ID="${1:?usage: posthog_setup.sh <project-id> [api-host]}"
HOST="${2:-https://us.posthog.com}"
DIR="$HOME/.config/serbyn-seo"
FILE="$DIR/posthog.env"

KEY="$(pbpaste | tr -d '[:space:]')"
case "$KEY" in
  phx_*) ;;
  *) echo "Clipboard does not hold a phx_ key. Copy the key and rerun." >&2; exit 1 ;;
esac

mkdir -p "$DIR" && chmod 700 "$DIR"
umask 077
printf 'POSTHOG_PROJECT_ID=%s\nPOSTHOG_API_HOST=%s\nPOSTHOG_PERSONAL_API_KEY=%s\n' \
  "$PROJECT_ID" "$HOST" "$KEY" >"$FILE"
chmod 600 "$FILE"
printf '' | pbcopy
echo "Saved to $FILE (chmod 600). Clipboard cleared."
