#!/bin/zsh
# Double-click this file to rebuild the website after editing src/data.mjs or adding files to /work.
cd "$(dirname "$0")"
export PATH="/usr/local/bin:$PATH"
node build.mjs && echo "\nDone. Open index.html to see your changes." || echo "\nSomething went wrong. See the message above."
read -k1 "?Press any key to close…"
