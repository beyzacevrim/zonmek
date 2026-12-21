#!/usr/bin/env bash
# cPanel (Güzel Hosting) için GÜNCELLEME paketi üretir: ~/Downloads/zonmek-guncelleme-<tarih>.zip
# İçinde yalnızca kod var; .env (şifreler) ve uploads/ (panelden yüklenen görseller) YOKTUR,
# bu yüzden sunucuda /home/<cpanel-kullanicisi> altına "üzerine yaz" ile açılınca hiçbir veri ezilmez.
# Sonra: gcPanel > Setup Node.js App > (bağımlılık değiştiyse Run NPM Install) > RESTART.
set -euo pipefail
W="$(cd "$(dirname "$0")/../.." && pwd)"
OUT="$HOME/Downloads/zonmek-guncelleme-$(date +%Y-%m-%d-%H%M).zip"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
D="$TMP/zonmek"; mkdir -p "$D"

(cd "$W/zonmek-api" && npm test --silent >/dev/null) || { echo "Testler geçmedi, paket üretilmedi."; exit 1; }
(cd "$W/zonmek-client" && npm run build --silent >/dev/null)

cp -R "$W/zonmek-api/app.cjs" "$W/zonmek-api/src" "$W/zonmek-api/package-lock.json" "$D/"
cp -R "$W/zonmek-client/dist" "$D/client"
node -e 'const p=require(process.argv[1]);delete p.devDependencies;p.scripts={start:"node app.cjs"};p.main="app.cjs";require("fs").writeFileSync(process.argv[2],JSON.stringify(p,null,2)+"\n")' \
  "$W/zonmek-api/package.json" "$D/package.json"

(cd "$TMP" && zip -qr "$OUT" zonmek -x "*.DS_Store")
if unzip -l "$OUT" | grep -qE "zonmek/(\.env|uploads/)"; then echo "HATA: pakette .env veya uploads var"; rm -f "$OUT"; exit 1; fi
echo "Hazır: $OUT ($(du -h "$OUT" | cut -f1))"
