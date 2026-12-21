#!/usr/bin/env bash
# Screenshot the built site in a headless browser, inside Docker.
#
#   ./scripts/node.sh npm run build
#   ./scripts/screenshots.sh                 # every static page
#   ./scripts/screenshots.sh /about /blog    # chosen routes
#
# Saves light and dark, phone (390 px) and desktop (1280 px) PNGs to
# screenshots/. See scripts/screenshots.mjs.
#
# The image's Playwright version must match the playwright-core version in
# package.json (tests/screenshots.test.ts checks this). The container has no
# network: the preview server and the browser both run inside it.
set -euo pipefail
cd "$(dirname "$0")/.."

IMAGE="mcr.microsoft.com/playwright:v1.66.1-noble@sha256:6e51ecafc37cbc4a35e851b5610767561f89e7f0de7d2e91032b74a24f854199"

exec docker run --rm --init --network none --ipc=host \
  --user "$(id -u):$(id -g)" -e HOME=/tmp \
  -v "$PWD":/app -w /app \
  "$IMAGE" node scripts/screenshots.mjs "$@"
