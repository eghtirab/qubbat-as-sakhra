#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/src"
../node_modules/.bin/esbuild build.mjs --bundle --format=esm --outfile=build.js
python3 run.py make
../node_modules/.bin/esbuild viewer.mjs --bundle --minify --outfile=v.js
python3 package_viewer.py
cd ..
npm test
