#!/usr/bin/env bash
# Sets GitHub branch protection rules on main.
# Requires: gh CLI authenticated + GITHUB_REPO env var (e.g. "KelvinLighting/kelvin-v3")
#
# Required status checks match the ci.yml job names: lint, typecheck, test, build
# (Playwright E2E is optional until Vercel preview integration is active — see ENABLE_E2E var)

set -euo pipefail

REPO="${GITHUB_REPO:?Set GITHUB_REPO=owner/repo}"

echo "Setting branch protection on main for $REPO ..."

gh api \
  --method PUT \
  -H "Accept: application/vnd.github+json" \
  "/repos/$REPO/branches/main/protection" \
  --field required_status_checks='{"strict":true,"contexts":["Lint","Typecheck","Vitest","Build"]}' \
  --field enforce_admins=true \
  --field required_pull_request_reviews='{"required_approving_review_count":1,"dismiss_stale_reviews":true,"require_code_owner_reviews":false}' \
  --field restrictions=null \
  --field allow_force_pushes=false \
  --field allow_deletions=false

echo "Branch protection applied."
echo
echo "To verify: gh api /repos/$REPO/branches/main/protection | jq '.required_status_checks,.required_pull_request_reviews'"
