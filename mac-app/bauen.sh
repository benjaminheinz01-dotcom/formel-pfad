#!/bin/zsh
# bauen.sh – baut "Formel-Pfad.app" und legt sie auf den Schreibtisch.
# Nach Änderungen an der App (z. B. neue Lektionen) einfach erneut ausführen:
#   zsh "$HOME/Documents/Obsidian Gedächtniss/Coding/Excel-Trainer/mac-app/bauen.sh"
set -e

HIER="${0:A:h}"                       # Ordner dieses Skripts
QUELLE="${HIER:h}"                    # Excel-Trainer-Ordner (eine Ebene höher)
ZIEL="$HOME/Desktop/Formel-Pfad.app"
TEMP="$(mktemp -d)"
APP="$TEMP/Formel-Pfad.app"           # erst im Temp-Ordner bauen – auf dem Schreibtisch hängt Finder sofort Zusatzdaten an
LOGO="logo-a-zelli"                   # gewähltes Logo (Varianten: logo-a-zelli, logo-b-monogramm, logo-c-pfad)

echo "1/5 App-Gerüst aus fenster.js erzeugen …"
osacompile -l JavaScript -s -o "$APP" "$HIER/fenster.js"   # -s = App bleibt nach dem Start offen

echo "2/5 Web-Dateien in die App kopieren …"
mkdir -p "$APP/Contents/Resources/web"
cp "$QUELLE"/index.html "$QUELLE"/style.css "$QUELLE"/*.js "$APP/Contents/Resources/web/"

echo "3/5 Symbol erzeugen ($LOGO) …"
qlmanage -t -s 1024 -o "$TEMP" "$HIER/$LOGO.svg" >/dev/null 2>&1
SET="$TEMP/symbol.iconset"; mkdir -p "$SET"
for g in 16 32 128 256 512; do
  sips -z $g $g "$TEMP/$LOGO.svg.png" --out "$SET/icon_${g}x${g}.png" >/dev/null
  sips -z $((g*2)) $((g*2)) "$TEMP/$LOGO.svg.png" --out "$SET/icon_${g}x${g}@2x.png" >/dev/null
done
iconutil -c icns "$SET" -o "$APP/Contents/Resources/applet.icns"
# Neuere macOS-Versionen nehmen das Symbol aus Assets.car (Standard-Skriptsymbol), wenn vorhanden.
# Deshalb Assets.car löschen und den Verweis darauf entfernen → macOS nutzt unsere applet.icns.
rm -f "$APP/Contents/Resources/Assets.car"
/usr/libexec/PlistBuddy -c "Delete :CFBundleIconName" "$APP/Contents/Info.plist" 2>/dev/null || true

echo "4/5 Name, Kennung und Signatur …"
PLIST="$APP/Contents/Info.plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleName Formel-Pfad" "$PLIST"
/usr/libexec/PlistBuddy -c "Add :CFBundleIdentifier string de.benjamin.formelpfad" "$PLIST" 2>/dev/null \
  || /usr/libexec/PlistBuddy -c "Set :CFBundleIdentifier de.benjamin.formelpfad" "$PLIST"
xattr -cr "$APP"                      # Zusatz-Infos entfernen, sonst scheitert die Signatur
codesign --force --deep --sign - "$APP"   # lokal neu signieren (nach den Änderungen nötig)

echo "5/5 Auf den Schreibtisch legen …"
osascript -e 'tell application "Formel-Pfad" to quit' >/dev/null 2>&1 || true   # laufende App vorher beenden
rm -rf "$ZIEL"
mv "$APP" "$ZIEL"
touch "$ZIEL"                         # Finder/Dock sollen das neue Symbol anzeigen
# App bei macOS neu registrieren, damit Finder und Dock das Symbol neu einlesen
/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister -f "$ZIEL" >/dev/null 2>&1 || true
rm -rf "$TEMP"

echo "Fertig: $ZIEL"
