#!/usr/bin/env bash
set -euo pipefail

echo "==> lint"
pnpm lint

echo "==> typecheck"
pnpm typecheck

echo "==> test:run"
pnpm test:run

echo "==> build"
pnpm build

echo "==> All checks passed."
