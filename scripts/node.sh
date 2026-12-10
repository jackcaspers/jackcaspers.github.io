#!/usr/bin/env bash
# Run Node/npm commands inside Docker, so Node doesn't need to be installed.
#
#   ./scripts/node.sh npm install
#   ./scripts/node.sh npm run dev -- --host 0.0.0.0     -> http://localhost:5173
#   ./scripts/node.sh npm run build
#   ./scripts/node.sh npm run preview -- --host 0.0.0.0 -> http://localhost:4173
#
# Ports are published on 127.0.0.1 only (Docker bypasses UFW), so the dev
# server is reachable from this machine and nowhere else.
set -euo pipefail
cd "$(dirname "$0")/.."

tty_flags=()
if [ -t 0 ] && [ -t 1 ]; then tty_flags=(-it); fi

# Publish only the port the command needs, so a dev server and a preview
# server can run side by side.
port_flags=()
case " $* " in
  *" dev "*) port_flags=(-p 127.0.0.1:5173:5173) ;;
  *" preview "*) port_flags=(-p 127.0.0.1:4173:4173) ;;
esac

exec docker run --rm --init "${tty_flags[@]}" "${port_flags[@]}" \
  --user "$(id -u):$(id -g)" \
  -e HOME=/tmp -e npm_config_cache=/tmp/.npm -e npm_config_update_notifier=false \
  -v "$PWD":/app -w /app \
  node:26-slim "$@"
