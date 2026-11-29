#!/usr/bin/env bash
# Copies the screenshots of the last smoke run (e2e/out, see e2e/smoke.mjs / devenv bin/at-preview) to the places that show them:
# README (docs/screenshots) and the landing page (src/features/landing/assets, imported so the build gives them hashed
# names: browsers cache them for a year and every redeploy with a changed image gets a fresh URL). Then redraws the social card.
#
#   scripts/screenshots.sh
set -euo pipefail
cd "$(dirname "$0")/.."
out=e2e/out docs=docs/screenshots assets=src/features/landing/assets
[[ -f $out/desktop-03-dashboard.png ]] || { echo "no screenshots in $out: run the smoke run first" >&2; exit 1; }
cp $out/desktop-02-login.png $docs/login.png
cp $out/desktop-03-dashboard.png $docs/dashboard.png
cp $out/desktop-04-users.png $docs/users.png
cp $out/desktop-05-user-page.png $docs/user-page.png
cp $out/desktop-07-associate-profile.png $docs/associate-page.png
cp $out/desktop-03-dashboard-users.png $docs/statistics.png
cp $out/mobile-03-dashboard.png $docs/mobile-dashboard.png
cp $docs/dashboard.png $assets/dashboard.png
cp $docs/statistics.png $assets/statistics.png
cp $docs/associate-page.png $assets/associate-page.png
cp $out/desktop-05-user-page-top.png $assets/user-page.png   # the top of the page, above the Details card
python3 scripts/og-image.py
echo "screenshots refreshed"
