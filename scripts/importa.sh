#!/usr/bin/env bash
# Scarica l'archivio di Open Food Facts senza salvarlo su disco (sono molti GB)
# e passa a importa.js solo le righe che parlano dell'Italia.
set -euo pipefail
cd "$(dirname "$0")/.."
ARCHIVIO="https://static.openfoodfacts.org/data/openfoodfacts-products.jsonl.gz"
curl -fsSL -A "SpesaIntelligente/0.1 (https://github.com/tittalogna-96/spesa-intelligente)" "$ARCHIVIO" \
  | gzip -dc | LC_ALL=C grep -F '"en:italy"' | node scripts/importa.js
