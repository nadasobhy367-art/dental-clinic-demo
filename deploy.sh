#!/usr/bin/env bash
# Deploy the clinic demo to GitHub Pages on nadasobhy367-art.
# Usage: GITHUB_TOKEN=xxx ./deploy.sh
set -euo pipefail
OWNER="nadasobhy367-art"
REPO="dental-clinic-demo"
API="https://api.github.com"
TOKEN="${GITHUB_TOKEN:?set GITHUB_TOKEN}"
AUTH=(-H "Authorization: Bearer $TOKEN" -H "Accept: application/vnd.github+json")

echo "1/5 ensure repo exists"
curl -sS -X POST "${AUTH[@]}" "$API/user/repos" \
  -d "{\"name\":\"$REPO\",\"description\":\"Arabic RTL dental clinic demo with WhatsApp booking (React + Vite + Tailwind)\",\"private\":false,\"has_issues\":false,\"has_wiki\":false}" \
  | jq -r 'if .full_name then "created " + .full_name else "exists/already: " + (.message // "ok") end'

echo "2/5 push main"
git remote remove origin 2>/dev/null || true
git remote add origin "https://x-access-token:$TOKEN@github.com/$OWNER/$REPO.git"
git push -f origin main

echo "3/5 build + push gh-pages"
npm run build
rm -rf /tmp/ghp && mkdir -p /tmp/ghp && cp -r dist/. /tmp/ghp/
touch /tmp/ghp/.nojekyll
( cd /tmp/ghp && git init -q && git checkout -q -b gh-pages \
  && git -c user.email="nadasobhy367@gmail.com" -c user.name="$OWNER" add -A \
  && git -c user.email="nadasobhy367@gmail.com" -c user.name="$OWNER" commit -qm "build" \
  && git push -f "https://x-access-token:$TOKEN@github.com/$OWNER/$REPO.git" gh-pages )

echo "4/5 enable Pages on gh-pages"
curl -sS -X POST "${AUTH[@]}" "$API/repos/$OWNER/$REPO/pages" \
  -d '{"source":{"branch":"gh-pages","path":"/"}}' | jq -c '{status: (.status // .message)}'
curl -sS -X PUT "${AUTH[@]}" "$API/repos/$OWNER/$REPO/pages" \
  -d '{"source":{"branch":"gh-pages","path":"/"}}' | jq -c '{status: (.status // .message), html_url: (.html_url // "-")}'

echo "5/5 done -> https://$OWNER.github.io/$REPO/"
