// ============================================================
// lektionen.js – Themen-Auswahl + Funktions-Register
// Die Aufgaben selbst stehen in lektionen-<thema>.js (eine Datei pro Beispiel-Thema).
// Alle Themen haben dieselben Lektions-IDs und dieselbe Aufgabenreihenfolge,
// deshalb gilt der Lernfortschritt (Karten-ID = lektion#nummer) für jedes Thema.
// Neues Thema: Datei lektionen-xyz.js anlegen (THEMEN.xyz = …), in THEMA_LISTE eintragen,
// in index.html, link-bauen.sh einbinden.
// Einheit 5 „Berichte & Diagramme“ (Lektion 16–18) steht für alle Themen gemeinsam in lektionen-berichte.js (neues Thema: dort auch einen DATEN-Eintrag anlegen).
// ============================================================
var THEMEN = THEMEN || {};
const THEMA_LISTE = [
  { id: 'alltag', name: 'Alltag', symbol: '🏠', kurz: 'Haushalt, Einkauf, Urlaub, Kurs',
    held: 'Kurze Lektionen mit Beispielen aus dem Alltag: Haushaltsbuch, Einkauf, Urlaub, Kursliste. Von der ersten Formel bis zur eigenen Auswertung.',
    praxisTitel: '💡 Im Alltag' },
  { id: 'medizin', name: 'Medizin', symbol: '🩺', kurz: 'Studiendaten aus der Klinik',
    held: 'Kurze Lektionen mit echten Studiendaten aus der Unfallchirurgie, von der ersten Formel bis zur Tabelle 1 deiner Doktorarbeit.',
    praxisTitel: '🩺 Für Studium & Forschung' },
  { id: 'business', name: 'Business', symbol: '💼', kurz: 'Umsatz, Rechnungen, Vertrieb',
    held: 'Kurze Lektionen mit Beispielen aus dem Job: Umsatz pro Filiale, Rechnungen, Vertriebsteam, Margen und Zahlungsziele. Von der ersten Formel bis zum eigenen Bericht.',
    praxisTitel: '💼 Im Job' },
].filter(t => THEMEN[t.id]);

const THEMA_SCHLUESSEL = 'formelpfad-thema';
let BEISPIEL = THEMA_LISTE.find(t => t.id === localStorage.getItem(THEMA_SCHLUESSEL)) || THEMA_LISTE[0];
var LEKTIONEN = THEMEN[BEISPIEL.id];

// Thema wechseln: Lektionen austauschen und merken (Fortschritt bleibt erhalten)
function beispielThemaSetzen(id) {
  const t = THEMA_LISTE.find(x => x.id === id);
  if (!t) return;
  BEISPIEL = t;
  LEKTIONEN = THEMEN[t.id];
  localStorage.setItem(THEMA_SCHLUESSEL, t.id);
}

// ============================================================
// FUNKTIONS-REGISTER: Nachschlagen und gezielt üben
// ============================================================
// name: Funktion (wie in der Formel) · en: englischer Name · kat: Kategorie · kurz: was sie tut · syntax
// lektionen: nur bei Konzepten ohne Funktionsnamen nötig – sonst findet die App die passenden Aufgaben selbst.
const REGISTER = [
  // Grundlagen
  { name: '+ − * / ^', titel: 'Grundrechenarten', kat: 'Grundlagen', kurz: 'Plus, minus, mal, geteilt, hoch – mit Punkt vor Strich und Klammern.', syntax: '=(A2+B2)/2', lektionen: ['formeln'] },
  { name: '$', titel: 'Bezüge fixieren', kat: 'Grundlagen', kurz: 'Hält einen Bezug beim Kopieren fest, z. B. auf eine Summe oder einen Grenzwert.', syntax: '=A2/$B$5', lektionen: ['bezuege'] },
  { name: '&', titel: 'Text verbinden', kat: 'Text', kurz: 'Klebt Texte und Zellinhalte zusammen.', syntax: '=A2&"-"&B2', lektionen: ['texte'] },
  { name: 'SUMME', en: 'SUM', kat: 'Grundlagen', kurz: 'Addiert alle Zahlen eines Bereichs.', syntax: '=SUMME(E2:E11)' },
  { name: 'MITTELWERT', en: 'AVERAGE', kat: 'Statistik', kurz: 'Durchschnitt (arithmetisches Mittel) der Zahlen.', syntax: '=MITTELWERT(B2:B11)' },
  { name: 'MIN', en: 'MIN', kat: 'Grundlagen', kurz: 'Kleinster Wert.', syntax: '=MIN(B2:B11)' },
  { name: 'MAX', en: 'MAX', kat: 'Grundlagen', kurz: 'Größter Wert.', syntax: '=MAX(F2:F11)' },
  { name: 'ANZAHL', en: 'COUNT', kat: 'Zählen', kurz: 'Zählt Zellen mit Zahlen.', syntax: '=ANZAHL(E2:E11)' },
  { name: 'ANZAHL2', en: 'COUNTA', kat: 'Zählen', kurz: 'Zählt alle nicht leeren Zellen (auch Text).', syntax: '=ANZAHL2(A2:A11)' },
  { name: 'ANZAHLLEEREZELLEN', en: 'COUNTBLANK', kat: 'Zählen', kurz: 'Zählt leere Zellen – also fehlende Werte.', syntax: '=ANZAHLLEEREZELLEN(C2:C11)' },
  { name: 'RUNDEN', en: 'ROUND', kat: 'Runden', kurz: 'Rundet kaufmännisch auf die gewünschte Stellenzahl.', syntax: '=RUNDEN(A2;1)' },
  { name: 'ABRUNDEN', en: 'ROUNDDOWN', kat: 'Runden', kurz: 'Rundet immer ab, z. B. vollendete Lebensjahre.', syntax: '=ABRUNDEN(A2;0)' },
  { name: 'AUFRUNDEN', en: 'ROUNDUP', kat: 'Runden', kurz: 'Rundet immer auf, z. B. benötigte Farbeimer.', syntax: '=AUFRUNDEN(A2/B2;0)' },
  // Logik
  { name: 'WENN', en: 'IF', kat: 'Logik', kurz: 'Wenn Bedingung erfüllt, dann dies, sonst das.', syntax: '=WENN(B2>=65;"ja";"nein")' },
  { name: 'UND', en: 'AND', kat: 'Logik', kurz: 'Wahr, wenn alle Bedingungen stimmen.', syntax: '=WENN(UND(B2>=65;D2="C");…)' },
  { name: 'ODER', en: 'OR', kat: 'Logik', kurz: 'Wahr, wenn mindestens eine Bedingung stimmt.', syntax: '=WENN(ODER(E2>140;F2>12);…)' },
  { name: 'NICHT', en: 'NOT', kat: 'Logik', kurz: 'Kehrt eine Bedingung um: aus WAHR wird FALSCH.', syntax: '=WENN(NICHT(D2="A");"Raum 2";"Raum 1")' },
  { name: 'WENNS', en: 'IFS', kat: 'Logik', kurz: 'Prüft mehrere Bedingungen der Reihe nach – für Kategorien.', syntax: '=WENNS(A2<18,5;"Unter";A2<25;"Normal";WAHR;"Über")' },
  { name: 'WENNFEHLER', en: 'IFERROR', kat: 'Logik', kurz: 'Ersetzt Fehler wie #DIV/0! oder #NV durch einen eigenen Wert.', syntax: '=WENNFEHLER(B2/C2;"fehlt")' },
  // Zählen mit Bedingung
  { name: 'ZÄHLENWENN', en: 'COUNTIF', kat: 'Zählen', kurz: 'Zählt Zellen, die eine Bedingung erfüllen.', syntax: '=ZÄHLENWENN(C2:C11;"w")' },
  { name: 'ZÄHLENWENNS', en: 'COUNTIFS', kat: 'Zählen', kurz: 'Zählt Zeilen, die mehrere Bedingungen gleichzeitig erfüllen.', syntax: '=ZÄHLENWENNS(C2:C11;"w";B2:B11;">=75")' },
  { name: 'SUMMEWENN', en: 'SUMIF', kat: 'Zählen', kurz: 'Summiert nur Werte, deren Zeile eine Bedingung erfüllt.', syntax: '=SUMMEWENN(C2:C11;"w";E2:E11)' },
  { name: 'SUMMEWENNS', en: 'SUMIFS', kat: 'Zählen', kurz: 'Summe mit mehreren Bedingungen.', syntax: '=SUMMEWENNS(E2:E11;C2:C11;"m";D2:D11;"B")' },
  { name: 'MITTELWERTWENN', en: 'AVERAGEIF', kat: 'Statistik', kurz: 'Mittelwert einer Untergruppe.', syntax: '=MITTELWERTWENN(D2:D11;"C";E2:E11)' },
  { name: 'MITTELWERTWENNS', en: 'AVERAGEIFS', kat: 'Statistik', kurz: 'Mittelwert einer Untergruppe mit mehreren Bedingungen.', syntax: '=MITTELWERTWENNS(F2:F11;C2:C11;"w";D2:D11;"A")' },
  // Nachschlagen
  { name: 'SVERWEIS', en: 'VLOOKUP', kat: 'Nachschlagen', kurz: 'Sucht in der ersten Spalte und gibt einen Wert weiter rechts zurück.', syntax: '=SVERWEIS("David";A2:F11;2;FALSCH)' },
  { name: 'XVERWEIS', en: 'XLOOKUP', kat: 'Nachschlagen', kurz: 'Moderner Nachfolger: Suchspalte und Ergebnisspalte frei wählbar.', syntax: '=XVERWEIS("Felix";A2:A11;F2:F11)' },
  { name: 'VERGLEICH', en: 'MATCH', kat: 'Nachschlagen', kurz: 'Gibt die Position eines Werts in einer Liste zurück.', syntax: '=VERGLEICH("Emma";A2:A11;0)' },
  { name: 'INDEX', en: 'INDEX', kat: 'Nachschlagen', kurz: 'Holt den Wert an einer bestimmten Position.', syntax: '=INDEX(F2:F11;VERGLEICH("Greta";A2:A11;0))' },
  // Statistik
  { name: 'MEDIAN', en: 'MEDIAN', kat: 'Statistik', kurz: 'Mittlerer Wert der sortierten Daten – robust gegen Ausreißer.', syntax: '=MEDIAN(F2:F11)' },
  { name: 'STABW.S', en: 'STDEV.S', kat: 'Statistik', kurz: 'Standardabweichung einer Stichprobe.', syntax: '=STABW.S(B2:B11)' },
  { name: 'QUARTILE.INKL', en: 'QUARTILE.INC', kat: 'Statistik', kurz: '1. oder 3. Quartil – teilt sortierte Werte in Viertel.', syntax: '=QUARTILE.INKL(F2:F11;1)' },
  { name: 'QUANTIL.INKL', en: 'PERCENTILE.INC', kat: 'Statistik', kurz: 'Beliebiges Perzentil, z. B. 0,9 für 90 %.', syntax: '=QUANTIL.INKL(B2:B11;0,9)' },
  { name: 'KGRÖSSTE', en: 'LARGE', kat: 'Statistik', kurz: 'Der k-größte Wert.', syntax: '=KGRÖSSTE(E2:E11;2)' },
  { name: 'KKLEINSTE', en: 'SMALL', kat: 'Statistik', kurz: 'Der k-kleinste Wert.', syntax: '=KKLEINSTE(B2:B11;3)' },
  { name: 'KORREL', en: 'CORREL', kat: 'Statistik', kurz: 'Korrelationskoeffizient r (Pearson) zweier Spalten.', syntax: '=KORREL(B2:B11;F2:F11)' },
  // Text
  { name: 'LINKS', en: 'LEFT', kat: 'Text', kurz: 'Die ersten n Zeichen eines Texts.', syntax: '=LINKS(A2;2)' },
  { name: 'RECHTS', en: 'RIGHT', kat: 'Text', kurz: 'Die letzten n Zeichen eines Texts.', syntax: '=RECHTS(A2;1)' },
  { name: 'TEIL', en: 'MID', kat: 'Text', kurz: 'Zeichen aus der Mitte eines Texts.', syntax: '=TEIL(A2;4;1)' },
  { name: 'LÄNGE', en: 'LEN', kat: 'Text', kurz: 'Anzahl der Zeichen – gut zum Prüfen von Codes.', syntax: '=LÄNGE(A2)' },
  { name: 'GLÄTTEN', en: 'TRIM', kat: 'Text', kurz: 'Entfernt überflüssige Leerzeichen.', syntax: '=GLÄTTEN(A2)' },
  { name: 'GROSS', en: 'UPPER', kat: 'Text', kurz: 'Schreibt alles in Großbuchstaben (KLEIN: alles klein).', syntax: '=GROSS(A2)' },
  // Datum
  { name: 'TAGE', en: 'DAYS', kat: 'Datum', kurz: 'Tage zwischen zwei Daten (Ende zuerst).', syntax: '=TAGE(C2;B2)' },
  { name: 'DATEDIF', en: 'DATEDIF', kat: 'Datum', kurz: 'Volle Jahre, Monate oder Tage zwischen zwei Daten – fürs Alter.', syntax: '=DATEDIF(B2;C2;"Y")' },
  { name: 'MONAT', en: 'MONTH', kat: 'Datum', kurz: 'Monat (1–12) aus einem Datum.', syntax: '=MONAT(B2)' },
  { name: 'TAG', en: 'DAY', kat: 'Datum', kurz: 'Tag im Monat (1–31) aus einem Datum.', syntax: '=TAG(B2)' },
  { name: 'JAHR', en: 'YEAR', kat: 'Datum', kurz: 'Jahr aus einem Datum, z. B. Geburtsjahr.', syntax: '=JAHR(B2)' },
  { name: 'DATUM', en: 'DATE', kat: 'Datum', kurz: 'Baut ein Datum aus Jahr, Monat und Tag.', syntax: '=DATUM(2026;2;1)' },
  // Berichte & Diagramme
  { name: 'Kennzahlen', titel: 'Dashboard-Kennzahlen', kat: 'Berichte', kurz: 'Summe je Monat, Anteil, Veränderung zum Vormonat, Zielerreichung – die Kacheln eines Dashboards.', syntax: '=(B3-B2)/B2', lektionen: ['dashboard'] },
  { name: 'Ampel & Regel', titel: 'Bedingte Formatierung', kat: 'Berichte', kurz: 'Ampel-Spalten mit WENNS und Regeln (WAHR/FALSCH), die Zeilen automatisch einfärben.', syntax: '=C2<$G$1', lektionen: ['ampeln'] },
  { name: 'Diagramm', titel: 'Das passende Diagramm', kat: 'Diagramme', kurz: 'Säulen, Balken, Linie, Kreis oder Punkt (XY) – welcher Typ für welche Frage, und welcher Datenbereich.', syntax: 'Bereich markieren → Einfügen › Diagramm', lektionen: ['diagramme'] },
];
