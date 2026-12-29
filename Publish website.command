#!/bin/zsh
# Rebuilds the site and uploads it to https://dr-airduct-cleaning.netlify.app
cd "$(dirname "$0")"
export PATH=/usr/local/bin:/opt/homebrew/bin:$PATH
node build.mjs || exit 1
npx -y netlify-cli deploy --prod --dir site-to-upload --site 711695d4-dc8d-42b5-8a97-5dee79efd6fb --no-build
echo ""
echo "Done. Live at https://dr-airduct-cleaning.netlify.app"
read -k1 "?Press any key to close."
