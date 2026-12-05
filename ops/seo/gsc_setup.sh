#!/usr/bin/env bash
# One-time: create a read-only service account for Search Console.
# Usage: bash ops/seo/gsc_setup.sh [gcp-project-id]
# Writes the key to ~/.config/serbyn-seo/gsc-key.json (chmod 600), never prints it.
set -euo pipefail

PROJECT="${1:-$(gcloud config get-value project 2>/dev/null)}"
SA_NAME="serbyn-seo-reader"
SA="${SA_NAME}@${PROJECT}.iam.gserviceaccount.com"
DIR="$HOME/.config/serbyn-seo"
KEY="$DIR/gsc-key.json"

echo "Project: $PROJECT"
gcloud services enable searchconsole.googleapis.com --project "$PROJECT"
gcloud iam service-accounts describe "$SA" --project "$PROJECT" >/dev/null 2>&1 ||
  gcloud iam service-accounts create "$SA_NAME" --project "$PROJECT" \
    --display-name "serbyn.io SEO reader (GSC read-only)"

mkdir -p "$DIR" && chmod 700 "$DIR"
if [ ! -f "$KEY" ]; then
  umask 077
  gcloud iam service-accounts keys create "$KEY" --iam-account "$SA" --project "$PROJECT"
fi
chmod 600 "$KEY"

echo
echo "Done. Key file: $KEY (chmod 600)"
echo "Next: in Search Console > Settings > Users and permissions > Add user"
echo "  email:      $SA"
echo "  permission: Restricted"
