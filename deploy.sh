#!/usr/bin/env bash
set -e
git init
git branch -M main
git add .
git commit -m "Initial commit - MARONE Car Rental"
if [ -z "$1" ]; then
  echo "Usage: ./deploy.sh https://github.com/<user>/marone-car-rental.git"
  exit 1
fi
git remote add origin "$1"
git push -u origin main
echo "Now enable GitHub Pages in Settings → Pages (Branch: main / root)."
