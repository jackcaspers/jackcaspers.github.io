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

IMAGE="mcr.microsoft.com/playwright:v1.66.0-noble@sha256:34fd38488e4367bb217f88795119f8f07eb2822ee8684d7f24d3430945319bbe"

exec docker run --rm --init --network none --ipc=host \
  --user "$(id -u):$(id -g)" -e HOME=/tmp \
  -v "$PWD":/app -w /app \
  "$IMAGE" node scripts/screenshots.mjs "$@"
