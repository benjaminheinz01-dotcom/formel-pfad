# Formel-Pfad

Excel-Formeln lernen, eine Formel nach der anderen – kleine Aufgaben an echten Tabellen,
sofortige Rückmeldung und Wiederholung nach Lernkurve. Läuft komplett im Browser, ohne Server.

**Live:** https://formel-pfad.de/app/

## Was die App kann
- **Eigene Formel-Engine** (`engine.js`): Tokenizer → Parser → Auswertung, deutsches Excel
  (`SUMME`, `WENN`, `;` als Trenner), englische Funktionsnamen gehen auch. Über 100 Funktionen,
  Datumswerte, ganze Spalten (`E:E`), `$`-Bezüge beim Ausfüllen nach unten.
- **18 Lektionen in 5 Einheiten, 167 Aufgaben** – von ersten Formeln über `WENN`, `SVERWEIS`,
  `INDEX`/`VERGLEICH` und Statistik bis zu Dashboards und Diagrammen.
- **Drei Beispiel-Themen** mit identischer Aufgabenstruktur: Alltag, Medizin (Unfallchirurgie-Kohorte), Business.
- **Prüfung am Ergebnis**, nicht am Text: Die Formel wird ausgerechnet und mit der Musterlösung verglichen;
  Zellbezüge und bestimmte Funktionen werden erzwungen (kein Abtippen). Hilfreiche Fehlermeldungen
  (Komma statt Semikolon, vergessenes `$`, `#DIV/0!` …) und ein Rechenweg mit eingesetzten Werten.
- **Spaced Repetition** (Leitner-System, Intervalle 1/3/7/14/30 Tage), XP, Tagesserie, Herzen.
- **Funktions-Register** mit Suche und gezieltem Üben einzelner Funktionen.
- **Diagramm-Aufgaben** mit Live-SVG-Vorschau, Dashboard-Kacheln, bedingte Hervorhebung.
- Dark Mode, Maskottchen „Zelli“.

## Aufbau
| Datei | Inhalt |
|---|---|
| `engine.js` | Formel-Engine |
| `lektionen-alltag.js`, `-medizin.js`, `-business.js` | Aufgaben je Thema |
| `lektionen-berichte.js` | Einheit 5 (Dashboards & Diagramme), für alle Themen |
| `lektionen.js` | Themen-Auswahl und Funktions-Register |
| `app.js` | Oberfläche, Lernpfad, Wiederholung, Prüfung |
| `style.css` | Design |
| `mac-app/` | Bauskript für eine eigenständige Mac-App (JXA + WKWebView, ohne Xcode) |
| `link-bauen.sh` | packt alles in eine einzelne HTML-Datei |

## Starten
`index.html` über einen kleinen lokalen Webserver öffnen, z. B. `python3 -m http.server` im Ordner,
dann http://localhost:8000.

## Entstehung
Gebaut von Benjamin Heinz zusammen mit Claude Code (Anthropic), Dezember 2026 –
als Lernprojekt, um Programmieren mit KI-Werkzeugen zu lernen.

## Lizenz
Alle Rechte vorbehalten – der Code ist zum Anschauen öffentlich, aber nicht zur Weiterverwendung freigegeben. Details in [LICENSE](LICENSE).
