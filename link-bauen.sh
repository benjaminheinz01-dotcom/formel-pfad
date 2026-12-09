#!/bin/zsh
# link-bauen.sh – packt die Web-App in EINE HTML-Datei, damit Claude sie als Link (Artifact) veröffentlichen kann.
# Aufruf: zsh link-bauen.sh <Zieldatei.html>
# Unterschiede zur normalen Version:
#  - CSS und JS stehen direkt in der Datei (Artifacts dürfen keine eigenen Nebendateien als Skript laden)
#  - vollständiges HTML-Dokument mit <!DOCTYPE html> (verlangt der Artifact-Server seit 2026-12)
#  - localStorage ist abgesichert: Wenn der Browser Speichern verbietet, läuft die App trotzdem (ohne Fortschritt zu merken)
set -e
HIER="${0:A:h}"
ZIEL="$1"

{
  echo '<!DOCTYPE html>'
  echo '<html lang="de"><head><meta charset="utf-8">'
  echo '<meta name="viewport" content="width=device-width, initial-scale=1">'
  echo '<title>Formel-Pfad</title>'
  echo '<style>'
  cat "$HIER/style.css"
  echo '</style></head><body>'
  # Hintergrund und App-Container aus index.html übernehmen
  perl -0ne 'print $1 if /<body>\s*(.*?)\s*<script/s' "$HIER/index.html"
  echo
  echo '<script>'
  # Sicherer Speicher: gleiche Befehle wie localStorage, aber mit Fehlerschutz
  cat <<'JS'
const speicher = (() => {
  const notfall = {};
  const lager = (() => { try { const s = window.localStorage; s.getItem('test'); return s; } catch (e) { return null; } })();
  return {
    getItem(k)    { try { return lager ? lager.getItem(k) : (k in notfall ? notfall[k] : null); } catch (e) { return null; } },
    setItem(k, v) { try { lager ? lager.setItem(k, v) : (notfall[k] = String(v)); } catch (e) {} },
    removeItem(k) { try { lager ? lager.removeItem(k) : delete notfall[k]; } catch (e) {} }
  };
})();
JS
  for f in engine.js lektionen-alltag.js lektionen-medizin.js lektionen-business.js lektionen-berichte.js lektionen.js app.js; do
    perl -pe 's/\blocalStorage\./speicher./g' "$HIER/$f"
    echo
  done
  echo '</script></body></html>'
} > "$ZIEL"

echo "Fertig: $ZIEL"
