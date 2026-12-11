#!/usr/bin/env bash
set -euo pipefail
# The agent runs this with its own environment, so drop its credentials before anything else.
unset GAFFER_AGENT_API_KEY GAFFER_AGENT_BASE_URL GAFFER_AGENT_MODEL

cd "$(dirname "$0")/.."
mkdir -p /tmp/gaffer-check

# regenerate.sh also builds dist/ with tsc --strict, so its log holds any type errors.
version="$(node -p "require('./package.json').version")"
./regenerate.sh "$version" > /tmp/gaffer-check/regenerate.log 2>&1 || { tail -50 /tmp/gaffer-check/regenerate.log; exit 1; }
