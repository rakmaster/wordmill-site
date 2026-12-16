#!/usr/bin/env sh
# Exports the marketing pages as a static site for hosts without a Rust server (e.g. Vercel).
#
# Run inside the app container with `laravel dev` stopped:
#   docker compose exec app sh scripts/export-static.sh https://wordmill.app
#
# Builds the frontend with server-side rendering, starts the app in production mode,
# saves each page's HTML, and copies public/ alongside it into ../site.
set -eu

SITE_URL="${1:?Usage: scripts/export-static.sh <site url, e.g. https://wordmill.app>}"
SITE_URL="${SITE_URL%/}"
# Production only answers requests for the APP_URL host...
SITE_HOST="${SITE_URL#*://}"
DEST="$(cd .. && pwd)/site"
PORT=8090
PAGES="/ /features /scrivener-alternative /how-to /how-to/writing /how-to/formatting /how-to/import-export /how-to/export-pdf /how-to/audio /how-to/versions /how-to/reporting"

if [ -f public/hot ]; then
    echo "Stop 'laravel dev' first: public/hot makes pages load assets from the Vite dev server." >&2
    exit 1
fi

echo "Building frontend assets and SSR bundle..."
VITE_STATIC_EXPORT=true npm run --silent build:ssr > /dev/null

echo "Building the app..."
cargo build --quiet --locked

OUT=$(mktemp -d "${DEST%/*}/.site-export.XXXXXX")
SSR_PID=
APP_PID=
cleanup() {
    if [ -n "$SSR_PID" ]; then kill "$SSR_PID" 2> /dev/null || true; fi
    if [ -n "$APP_PID" ]; then kill "$APP_PID" 2> /dev/null || true; fi
    if [ -d "$OUT" ]; then rm -rf "$OUT"; fi
}
trap cleanup EXIT INT TERM

node bootstrap/ssr/app.js > /tmp/export-ssr.log 2>&1 &
SSR_PID=$!

APP_NAME=Wordmill APP_ENV=production APP_DEBUG=false INERTIA_SSR=true APP_URL="$SITE_URL"\
    APP_KEY="base64:$(openssl rand -base64 32)" SESSION_DRIVER=memory \
    SERVER_HOST=127.0.0.1 SERVER_PORT=$PORT \
    cargo run --quiet --locked > /tmp/export-app.log 2>&1 &
APP_PID=$!

echo "Waiting for the app..."
i=0
until curl -fs "http://127.0.0.1:$PORT/up" > /dev/null; do
    i=$((i + 1))
    if [ "$i" -gt 60 ]; then
        echo "The app didn't start. See /tmp/export-app.log." >&2
        exit 1
    fi
    sleep 1
done

for page in $PAGES; do
    if [ "$page" = "/" ]; then file="index.html"; else file="${page#/}.html"; fi
    mkdir -p "$OUT/$(dirname "$file")"
    echo "  $page -> site/$file"
    curl -fs -H "Host: $SITE_HOST" "http://127.0.0.1:$PORT$page" -o "$OUT/$file"
done

echo "  404 -> site/404.html"
curl -s -H "Host: $SITE_HOST" "http://127.0.0.1:$PORT/__static-export-not-found" -o "$OUT/404.html"

# The export talks to the app over plain HTTP, so absolute URLs need the site's real scheme...
find "$OUT" -name '*.html' | while IFS= read -r file; do
    sed -e "s#http://$SITE_HOST#$SITE_URL#g" -e "s#http:\\\\/\\\\/$SITE_HOST#https:\\\\/\\\\/$SITE_HOST#g" "$file" > "$file.tmp"
    mv "$file.tmp" "$file"
done

tar -C public --exclude=hot -cf - . | tar -C "$OUT" -xf -

cp -R vercel/api "$OUT/api"

cat > "$OUT/vercel.json" << 'EOF'
{
    "cleanUrls": true,
    "headers": [
        {
            "source": "/build/assets/(.*)",
            "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
        }
    ]
}
EOF

rm -rf "$DEST"
mv "$OUT" "$DEST"
echo "Done: $(find "$DEST" -type f | wc -l | tr -d ' ') files in $DEST"
