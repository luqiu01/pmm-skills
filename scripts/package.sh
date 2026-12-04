#!/usr/bin/env bash
# Zip each skill on its own, for uploading to Claude as a custom skill.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist && mkdir dist
for d in plugins/pmm-skills/skills/*/; do
  name=$(basename "$d")
  (cd plugins/pmm-skills/skills && zip -qr "../../../dist/$name.zip" "$name")
  echo "dist/$name.zip"
done
