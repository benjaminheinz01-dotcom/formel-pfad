// Thema „Business“ – Beispiele aus dem Job: Umsatz, Filialen, Rechnungen, Vertrieb, Produkte, Kosten, Margen, Zahlungsziele.
// Gleiche Lektions-IDs und Aufgabenreihenfolge wie alle Themen (Fortschritt wird geteilt).
// WICHTIG: Neue Aufgaben nur am ENDE einer Lektion anfügen – und in allen Themen gleichzeitig.
var THEMEN = THEMEN || {};
THEMEN.business = (function () {

// Erfundenes Vertriebsteam mit 10 Mitarbeitenden (keine echten Personen oder Firmen)
const TEAM_KOPF = ['Name', 'Umsatz (Tsd €)', 'Kanal', 'Region', 'Kundenkontakte', 'Abschlüsse'];
const TEAM = [
  ['Adler', 74, 'Filiale', 'Nord', 96, 9],
  ['Becker', 48, 'online', 'Süd', 118, 6],
  ['Conrad', 85, 'Filiale', 'West', 152, 15],
  ['Dietz', 36, 'online', 'Nord', 72, 4],
  ['Engel', 69, 'Filiale', 'Süd', 108, 10],
  ['Fuchs', 57, 'online', 'West', 160, 12],
  ['Graf', 79, 'Filiale', 'Nord', 88, 11],
  ['Hoffmann', 31, 'online', 'Süd', 134, 5],
  ['Iske', 62, 'online', 'Nord', 90, 7],
  ['Jansen', 91, 'Filiale', 'West', 144, 17],
];
// Spalten: Quartalsumsatz in Tausend € · Vertriebskanal · Verkaufsregion · Kundenkontakte im Quartal · abgeschlossene Aufträge
// Teamtabelle + eine Ergebnisspalte G mit Überschrift
function team(ueberschrift, anpassen) {
  const t = [[...TEAM_KOPF, ueberschrift], ...TEAM.map(z => [...z])];
  if (anpassen) anpassen(t);
  return t;
}
// Nur die ersten 4 Spalten + neue Spalte E
function teamKurz(ueberschrift) {
  return [[...TEAM_KOPF.slice(0, 4), ueberschrift], ...TEAM.map(z => z.slice(0, 4))];
}
// Rechnungsliste für die Datums-Lektion
const RECHNUNGEN = [
  ['RE-101', '05.01.2026', '19.01.2026'],
  ['RE-102', '12.01.2026', '20.02.2026'],
  ['RE-103', '03.02.2026', '10.02.2026'],
  ['RE-104', '16.02.2026', '18.03.2026'],
  ['RE-105', '02.03.2026', '31.03.2026'],
  ['RE-106', '20.03.2026', '15.05.2026'],
];
function rechnungen(ueberschrift) {
  return [['Rechnung', 'Rechnungsdatum', 'Zahlungseingang', ueberschrift], ...RECHNUNGEN.map(z => [...z, ''])];
}
// Filialumsätze mit Lücken für die Lektion „Fehlende Werte“
const FILIALEN = [
  ['Hamburg', 480, 528],
  ['München', 620, 651],
  ['Köln', 350, ''],
  ['Berlin', 590, 612],
  ['Frankfurt', 410, 'k.A.'],
  ['Stuttgart', 380, 395],
  ['Düsseldorf', 300, ''],
  ['Leipzig', 220, 248],
  ['Hannover', 260, 271],
  ['Bremen', 190, 205],
];
const FILIAL_KOPF = ['Filiale', 'Umsatz 2025 (Tsd €)', 'Umsatz 2026 (Tsd €)'];
function filialen(ueberschrift) {
  return [[...FILIAL_KOPF, '', ueberschrift], ...FILIALEN.map(z => [...z, '', ''])];
}

const LEKTIONEN = [
  // ================= EINHEIT 1: GRUNDLAGEN =================
  {
    id: 'formeln', einheit: 'Grundlagen', titel: 'Erste Formeln', symbol: '✏️',
    theorie: {
      warum: 'Eine Formel macht aus Excel einen Taschenrechner, der <b>mitdenkt</b>: Statt Zahlen abzutippen, verweist du auf Zellen. Ändert sich ein Preis, eine Menge oder ein Kostenblock, rechnet Excel Gewinn, Summe und Quote sofort neu.',
      syntax: '=A2-B2',
      argumente: [
        ['=', 'Jede Formel beginnt mit einem Gleichheitszeichen. Ohne = hält Excel deine Eingabe für Text.'],
        ['A2', 'Ein <b>Zellbezug</b>: Spalte A, Zeile 2. Excel holt sich den Wert, der dort steht.'],
        ['+ − * / ^', 'Plus, minus, mal, geteilt, hoch. Es gilt Punkt vor Strich, ^ kommt noch davor. Klammern ( ) gehen immer zuerst.'],
      ],
      beispiel: { formel: '=A2*(1+B2)^2', text: 'Kapital in A2, Zinssatz in B2: So viel ist das Geld nach zwei Jahren wert. Excel rechnet zuerst die Klammer, dann hoch 2, dann mal.' },
      fehler: [
        'Das <b>=</b> vergessen → Excel zeigt die Formel als Text an.',
        'Zahlen abtippen (<code>=840+35</code>) statt Bezüge zu nutzen → das Ergebnis aktualisiert sich nicht, wenn sich ein Preis ändert.',
        '<code>=A2+B2/2</code> statt <code>=(A2+B2)/2</code> → Punkt vor Strich, Excel teilt nur B2 durch 2.',
      ],
      praxis: 'Angebote kalkulieren, Gewinn ausrechnen, Wachstum gegenüber dem Vorjahr, Kosten pro Stück: Überall, wo du sonst den Taschenrechner nimmst, ist eine Formel besser, weil Kolleginnen und Kollegen sie nachvollziehen können.',
    },
    aufgaben: [
      {
        text: 'Ganz einfach anfangen: Auf einer Rechnung stehen Warenwert und Versand. Berechne in <b>C2</b> den Gesamtbetrag.',
        tabelle: [['Warenwert (€)', 'Versand (€)', 'Gesamt (€)'], [840, 35, '']],
        ziel: 'C2', loesung: '=A2+B2',
        tipp: 'Tippe <code>=</code>, klicke auf A2, tippe <code>+</code>, klicke auf B2. Dann Enter.',
        erklaerung: 'Deine erste Formel: 840 + 35 = <b>875 €</b>. Sie besteht aus drei Teilen: dem <b>=</b> (jetzt kommt eine Rechnung), den <b>Zellbezügen</b> A2 und B2 (nimm, was dort steht) und dem <b>Operator</b> + (was damit passieren soll). Statt die Bezüge zu tippen, kannst du in Excel einfach auf die Zellen klicken, genau wie hier.',
      },
      {
        text: 'Wie viel Gewinn ist im Monat übrig? Berechne in <b>C2</b> Umsatz minus Kosten.',
        tabelle: [['Umsatz (€)', 'Kosten (€)', 'Gewinn (€)'], [12500, 9800, '']],
        ziel: 'C2', loesung: '=A2-B2',
        tipp: 'Tippe <code>=</code>, klicke auf A2, tippe <code>-</code>, klicke auf B2.',
        erklaerung: 'Du hast nicht „12500 minus 9800“ gerechnet, sondern „<b>was in A2 steht</b> minus <b>was in B2 steht</b>“. Ergebnis: <b>2700 €</b>. Steigen die Kosten, passt sich C2 sofort an. Genau so sind Kalkulationen im Job aufgebaut.',
      },
      {
        text: 'Eine Bestellung: Berechne in <b>C2</b> den Warenwert (Menge mal Stückpreis).',
        tabelle: [['Menge (Stück)', 'Stückpreis (€)', 'Warenwert (€)'], [120, 4.5, '']],
        ziel: 'C2', loesung: '=A2*B2',
        tipp: '„Mal“ schreibt man in Excel mit einem Sternchen: <code>*</code>.',
        erklaerung: 'In Excel gibt es kein × und kein ·, sondern <code>*</code> für mal und <code>/</code> für geteilt. 120 × 4,50 = <b>540 €</b>. Achtung beim deutschen Excel: Kommazahlen schreibst du mit <b>Komma</b> (4,5) in die Zelle. In Formeln trennt das Komma aber nichts, dafür gibt es später das Semikolon.',
      },
      {
        text: 'Wie hoch war der Umsatz im Schnitt der ersten beiden Quartale? Berechne in <b>C2</b> den Durchschnitt.',
        tabelle: [['Umsatz Q1 (Tsd €)', 'Umsatz Q2 (Tsd €)', 'Durchschnitt'], [86, 74, '']],
        ziel: 'C2', loesung: '=(A2+B2)/2',
        tipp: 'Erst addieren, dann durch 2 teilen. Damit Excel zuerst addiert, brauchst du <b>Klammern</b>: <code>=(A2+B2)/2</code>.',
        erklaerung: 'Ohne Klammern rechnet Excel <b>Punkt vor Strich</b>: <code>=A2+B2/2</code> wäre 86 + 37 = 123, ein klassischer Fehler, der keine Fehlermeldung erzeugt! Mit Klammern: (86 + 74) ÷ 2 = <b>80</b> Tsd €. Merksatz: <b>Im Zweifel Klammern setzen</b>, das schadet nie.',
      },
      {
        text: 'Festgeld: Wie viel ist das Kapital nach <b>2 Jahren</b> wert? Rechne Kapital mal (1 + Zinssatz) hoch 2. Ergebnis in <b>C2</b>.',
        tabelle: [['Startkapital (€)', 'Zinssatz', 'nach 2 Jahren (€)'], [10000, 0.05, '']],
        ziel: 'C2', loesung: '=A2*(1+B2)^2',
        tipp: '„Hoch“ schreibt man mit <code>^</code>: <code>=A2*(1+B2)^2</code>.',
        erklaerung: 'Excel rechnet in dieser Reihenfolge: <b>Klammern → ^ → * und / → + und −</b>. Zuerst 1 + 0,05 = 1,05, dann 1,05² = 1,1025, dann mal 10000 = <b>11025 €</b>. Das ist der Zinseszins: Im zweiten Jahr gibt es auch Zinsen auf die Zinsen des ersten Jahres.',
      },
      {
        text: 'Jetzt für alle Anlagen: Schreib die Formel in <b>C2</b>. Sie wird automatisch bis C6 nach unten kopiert (wie beim Ziehen am Ausfüllkästchen).',
        tabelle: [['Startkapital (€)', 'Zinssatz', 'nach 2 Jahren (€)'], [10000, 0.05, ''], [5000, 0.03, ''], [20000, 0.04, ''], [2500, 0.06, ''], [8000, 0.02, '']],
        ziel: 'C2:C6', loesung: '=A2*(1+B2)^2',
        tipp: 'Die gleiche Formel wie eben. Achte darauf, dass sie sich auf Zeile 2 bezieht.',
        erklaerung: 'Das ist der eigentliche Zaubertrick von Excel: Beim Kopieren nach unten <b>wandern die Bezüge mit</b>. In C3 steht automatisch <code>=A3*(1+B3)^2</code> = 5304,5 €, in C4 <code>=A4*(1+B4)^2</code> = 21632 € usw. Das nennt man <b>relative Bezüge</b>. In Excel: Zelle markieren und das kleine Quadrat unten rechts nach unten ziehen, oder doppelklicken.',
      },
      {
        text: 'Wie haben sich die Filialen entwickelt? Berechne in <b>C2</b> das <b>Umsatzwachstum</b> (neu minus alt, geteilt durch alt). Wird bis C4 kopiert.',
        tabelle: [['Umsatz 2025 (Tsd €)', 'Umsatz 2026 (Tsd €)', 'Wachstum'], [480, 528, ''], [620, 651, ''], [350, 322, '']],
        ziel: 'C2:C4', loesung: '=(B2-A2)/A2',
        tipp: 'Die Differenz muss in Klammern: <code>=(B2-A2)/A2</code>.',
        erklaerung: 'Zeile 2: (528 − 480) ÷ 480 = 0,1, also <b>+10 %</b>. Zeile 3: +5 %. Zeile 4 ist negativ (−8 %): Diese Filiale hat Umsatz verloren. In Excel stellst du das mit dem Prozentformat dar (<b>Cmd+Shift+5</b>). Hier kommt alles zusammen: Klammern, Punkt vor Strich und relative Bezüge beim Kopieren.',
      },
      {
        text: 'Deckungsbeitrag je Produkt: Erlös minus variable Kosten. Berechne ihn in <b>C2</b> (wird bis C4 kopiert).',
        tabelle: [['Erlös (€)', 'variable Kosten (€)', 'Deckungsbeitrag (€)'], [45000, 31000, ''], [28000, 30500, ''], [62000, 47000, '']],
        ziel: 'C2:C4', loesung: '=A2-B2',
        tipp: '<code>=A2-B2</code>',
        erklaerung: '+14000, −2500, +15000 €. Das zweite Produkt deckt nicht einmal seine eigenen Kosten, ein Fall für die nächste Besprechung. In Excel könntest du negative Werte mit „Bedingter Formatierung“ automatisch rot färben.',
      },
      {
        text: 'Stückkosten: Produktionskosten geteilt durch Stückzahl. Ergebnis in <b>C2</b>.',
        tabelle: [['Kosten (€)', 'Stückzahl', 'pro Stück (€)'], [18000, 1200, ''], [5000, 600, '']],
        ziel: 'C2:C3', loesung: '=A2/B2',
        tipp: 'Geteilt schreibt man mit <code>/</code>.',
        erklaerung: '15 € und 8,33 € pro Stück. Krumme Ergebnisse zeigt Excel mit vielen Nachkommastellen. Wie man auf Cent rundet, lernst du in der Lektion „Runden“.',
      },
      {
        text: 'Ein Kunde bestellt 250 Stück zu je 12 € und hat 1000 € angezahlt. Wie viel ist <b>noch offen</b>? Ergebnis in <b>D2</b>.',
        tabelle: [['Stück', 'Preis (€)', 'Anzahlung (€)', 'offen (€)'], [250, 12, 1000, '']],
        ziel: 'D2', loesung: '=A2*B2-C2',
        tipp: 'Punkt vor Strich hilft hier: <code>=A2*B2-C2</code> rechnet zuerst die Multiplikation.',
        erklaerung: '250 × 12 = 3000 €, minus 1000 = <b>2000 €</b>. Klammern sind hier nicht nötig, weil Excel ohnehin zuerst multipliziert. <code>=(A2*B2)-C2</code> wäre aber genauso richtig und manchmal lesbarer.',
      },
      {
        text: 'Conversion-Rate im Onlineshop: Käufe geteilt durch Besuche. Ergebnis in <b>C2</b>.',
        tabelle: [['Käufe', 'Shop-Besuche', 'Conversion-Rate'], [36, 1200, '']],
        ziel: 'C2', loesung: '=A2/B2',
        tipp: 'Anteil = Teil ÷ Ganzes.',
        erklaerung: '36 ÷ 1200 = <b>0,03</b> = 3 %. Excel rechnet Anteile immer als Dezimalzahl, das Prozentzeichen ist nur Formatierung (<b>Cmd+Shift+5</b>).',
      },
    ],
  },
  {
    id: 'funktionen', einheit: 'Grundlagen', titel: 'Grundfunktionen', symbol: '➕',
    theorie: {
      warum: 'Funktionen sind fertige Rechenwerkzeuge für <b>ganze Bereiche</b>. Statt <code>=B2+B3+B4+…+B11</code> schreibst du einfach <code>=SUMME(B2:B11)</code>. Das ist kürzer, weniger fehleranfällig und funktioniert auch bei 10 000 Rechnungszeilen.',
      syntax: '=FUNKTION(Bereich)',
      argumente: [
        ['FUNKTION', 'Der Name, z. B. SUMME, MITTELWERT, MIN, MAX, ANZAHL. Englisches Excel: SUM, AVERAGE, MIN, MAX, COUNT.'],
        ['( )', 'In die Klammern kommen die <b>Argumente</b>, also womit gerechnet wird.'],
        ['B2:B11', 'Ein <b>Bereich</b>: alle Zellen von B2 bis B11. Der Doppelpunkt heißt „bis“.'],
      ],
      beispiel: { formel: '=MITTELWERT(B2:B11)', text: 'Durchschnittlicher Quartalsumsatz aller 10 im Vertriebsteam: Excel addiert die 10 Werte und teilt durch 10.' },
      fehler: [
        'Bereich zu kurz gewählt (z. B. <code>B2:B10</code> statt <code>B2:B11</code>) → eine Person fehlt im Bericht, und Excel warnt nicht!',
        'Überschrift mit im Bereich (<code>B1:B11</code>) → bei SUMME egal (Text wird ignoriert), aber bei ANZAHL2 zählt sie mit.',
        'Fehlende Werte als 0 eintragen → drückt den Durchschnitt. Leer lassen oder „k.A.“ schreiben.',
      ],
      praxis: 'Monatsumsatz summieren, durchschnittlichen Auftragswert berechnen, größten Kunden finden, Rechnungen zählen: Diese fünf Funktionen stecken in fast jedem Bericht.',
    },
    aufgaben: [
      {
        text: 'Wie viele Kundenkontakte hatte das Team im Quartal insgesamt? Berechne in <b>G2</b> die Summe.',
        tabelle: team('Kontakte gesamt'), ziel: 'G2', loesung: '=SUMME(E2:E11)', muss: ['SUMME'],
        tipp: '<code>=SUMME(E2:E11)</code>. Die Kontakte stehen in Spalte E. Klick auf E2, dann Shift+Klick auf E11.',
        erklaerung: '<b>1162</b> Kontakte. SUMME addiert alle Zahlen im Bereich und <b>überspringt</b> Text und leere Zellen. In Excel geht SUMME besonders schnell: Zelle unter der Spalte markieren und <b>Cmd+Shift+T</b> drücken (Windows: Alt+=).',
      },
      {
        text: 'Wie hoch ist der <b>durchschnittliche Umsatz</b> pro Person? Berechne in <b>G2</b> den Mittelwert.',
        tabelle: team('Ø Umsatz'), ziel: 'G2', loesung: '=MITTELWERT(B2:B11)', muss: ['MITTELWERT'],
        tipp: '<code>=MITTELWERT(B2:B11)</code>',
        erklaerung: '<b>63,2</b> Tsd €. MITTELWERT = Summe geteilt durch Anzahl. Wichtig: Leere Zellen zählt Excel <b>nicht</b> mit. Das ist richtig so, eine 0 würde den Schnitt verfälschen.',
      },
      {
        text: 'Wer hat die <b>meisten</b> Aufträge abgeschlossen? Zeige in <b>G2</b> die höchste Anzahl.',
        tabelle: team('Max. Abschlüsse'), ziel: 'G2', loesung: '=MAX(F2:F11)', muss: ['MAX'],
        tipp: '<code>=MAX(F2:F11)</code>',
        erklaerung: '<b>17</b> Abschlüsse. MAX und MIN sind auch gute <b>Plausibilitätschecks</b>: Steht bei MAX plötzlich 170, ist wahrscheinlich ein Tippfehler im Export.',
      },
      {
        text: 'Im CRM fehlen bei manchen die Kundenkontakte. Für wie viele Personen ist der Wert <b>eingetragen</b> (als Zahl)? Ergebnis in <b>G2</b>.',
        tabelle: team('eingetragen', t => { t[4][4] = ''; t[7][4] = 'k.A.'; }), ziel: 'G2', loesung: '=ANZAHL(E2:E11)', muss: ['ANZAHL'],
        tipp: 'ANZAHL zählt nur Zellen mit <b>Zahlen</b>.',
        erklaerung: '<b>8</b> von 10. Bei Dietz ist die Zelle leer, bei Graf steht „k.A.“ (Text). Beides zählt ANZAHL nicht. So siehst du sofort, wie viele Werte fehlen.',
      },
      {
        text: 'Was war der <b>niedrigste</b> Umsatz? Ergebnis in <b>G2</b>.',
        tabelle: team('niedrigster'), ziel: 'G2', loesung: '=MIN(B2:B11)', muss: ['MIN'],
        tipp: '<code>=MIN(B2:B11)</code>',
        erklaerung: '<b>31</b> Tsd € (Hoffmann). Zusammen mit MAX beschreibst du so die Spannweite: „Umsatz 31–91 Tsd €“.',
      },
      {
        text: 'Wie groß ist die <b>Spannweite</b> der Umsätze (höchster minus niedrigster)? Ergebnis in <b>G2</b>.',
        tabelle: team('Spannweite Umsatz'), ziel: 'G2', loesung: '=MAX(B2:B11)-MIN(B2:B11)', muss: ['MAX', 'MIN'],
        tipp: 'Zwei Funktionen in einer Formel: <code>=MAX(B2:B11)-MIN(B2:B11)</code>.',
        erklaerung: '91 − 31 = <b>60</b> Tsd €. Funktionen lassen sich wie Zahlen verrechnen. Excel berechnet erst beide Funktionen, dann die Differenz.',
      },
      {
        text: 'Wie viele Personen sind im Team? Zähle die <b>Namen</b> in Spalte A. Ergebnis in <b>G2</b>.',
        tabelle: team('Teamgröße'), ziel: 'G2', loesung: '=ANZAHL2(A2:A11)', muss: ['ANZAHL2'],
        tipp: 'Namen sind Text, ANZAHL würde 0 ergeben. <code>ANZAHL2</code> zählt alle nicht leeren Zellen.',
        erklaerung: '<b>10</b> Personen. Merke: <b>ANZAHL</b> = nur Zahlen, <b>ANZAHL2</b> = alles, was nicht leer ist. Zeilen zählst du am besten über eine Spalte, die immer ausgefüllt ist, wie hier die Namen.',
      },
      {
        text: 'Wie viele Aufträge wurden <b>insgesamt</b> abgeschlossen? Ergebnis in <b>G2</b>.',
        tabelle: team('Abschlüsse gesamt'), ziel: 'G2', loesung: '=SUMME(F2:F11)', muss: ['SUMME'],
        tipp: 'Abschlüsse stehen in Spalte F.',
        erklaerung: '<b>96</b> Abschlüsse. Solche Summen sind die Grundlage für Anteile, z. B. „Wer hat wie viel Prozent aller Aufträge geholt?“',
      },
      {
        text: 'Wie viele Kundenkontakte hatte jede Person <b>im Durchschnitt</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('Ø Kontakte'), ziel: 'G2', loesung: '=MITTELWERT(E2:E11)', muss: ['MITTELWERT'],
        tipp: '<code>=MITTELWERT(E2:E11)</code>',
        erklaerung: '<b>116,2</b> Kontakte. Zur Kontrolle: SUMME (1162) geteilt durch ANZAHL (10) ergibt dasselbe.',
      },
      {
        text: 'Wie groß ist die <b>Spannweite</b> der Kundenkontakte? Ergebnis in <b>G2</b>.',
        tabelle: team('Spannweite Kontakte'), ziel: 'G2', loesung: '=MAX(E2:E11)-MIN(E2:E11)', muss: ['MAX', 'MIN'],
        tipp: 'Zwei Funktionen mit Minus dazwischen.',
        erklaerung: '160 − 72 = <b>88</b> Kontakte. Oft gibt man „Min–Max“ an, also „72–160 Kontakte“.',
      },
      {
        text: 'Was ist die <b>kleinste</b> Anzahl an Abschlüssen? Ergebnis in <b>G2</b>.',
        tabelle: team('wenigste Abschlüsse'), ziel: 'G2', loesung: '=MIN(F2:F11)', muss: ['MIN'],
        tipp: '<code>=MIN(F2:F11)</code>',
        erklaerung: '<b>4</b> Abschlüsse (Dietz, der auch die wenigsten Kundenkontakte hat).',
      },
    ],
  },
  {
    id: 'bezuege', einheit: 'Grundlagen', titel: 'Bezüge fixieren', symbol: '📌',
    theorie: {
      warum: 'Beim Kopieren einer Formel wandern Bezüge mit. Meistens ist das praktisch. Manchmal soll aber eine Zelle <b>fest</b> bleiben, z. B. der Gesamtumsatz, der Mehrwertsteuersatz, ein Provisionssatz oder ein Wechselkurs. Dafür gibt es das Dollarzeichen.',
      syntax: '=B2/$B$5',
      argumente: [
        ['B2', '<b>Relativ</b>: wandert beim Kopieren mit (B3, B4, …).'],
        ['$B$5', '<b>Absolut</b>: bleibt immer B5, egal wohin du kopierst.'],
        ['$B5 / B$5', '<b>Gemischt</b>: nur die Spalte bzw. nur die Zeile ist fixiert (für Fortgeschrittene).'],
      ],
      beispiel: { formel: '=B2/$B$5', text: 'Anteil jeder Filiale am Gesamtumsatz in B5. Kopiert nach unten wird daraus B3/$B$5, B4/$B$5 …' },
      fehler: [
        'Dollar vergessen → beim Kopieren rutscht der Bezug mit: <code>B3/B6</code> zeigt auf eine leere Zelle → <code>#DIV/0!</code>.',
        'Zu viele Dollar → <code>=$B$2/$B$5</code> ergibt in jeder Zeile dasselbe, weil auch B2 festhängt.',
        'In Excel auf dem Mac setzt <b>Cmd+T</b> die Dollarzeichen per Tastendruck (Windows: F4). Mehrmals drücken wechselt zwischen den Varianten.',
      ],
      praxis: 'Mehrwertsteuer, Provision, Wechselkurse, Zielvorgaben, Anteile am Gesamtumsatz: Immer wenn viele Zeilen auf denselben Wert zugreifen, gehört dieser Wert in eine eigene Zelle mit <code>$</code>. Ändert sich der Satz, passt du nur eine Zelle an.',
    },
    aufgaben: [
      {
        text: 'Welchen Anteil am Gesamtumsatz (B5) hat jede Filiale? Ergebnis in <b>C2</b>, die Formel wird bis C4 kopiert.',
        tabelle: [['Filiale', 'Umsatz (Tsd €)', 'Anteil'], ['Hamburg', 240, ''], ['München', 180, ''], ['Köln', 80, ''], ['Gesamt', 500, '']],
        ziel: 'C2:C4', loesung: '=B2/$B$5',
        tipp: 'Der Gesamtumsatz steht immer in B5, also fixieren: <code>$B$5</code>.',
        erklaerung: 'Hamburg 0,48 · München 0,36 · Köln 0,16. Ohne <code>$</code> stünde in C3 <code>=B3/B6</code>, und B6 ist leer → <code>#DIV/0!</code>. Mit <code>$B$5</code> zeigen alle Zeilen auf dieselbe Gesamtsumme.',
      },
      {
        text: 'Rechne Bruttopreise in <b>Nettopreise</b> um: geteilt durch den Faktor 1,19 in <b>E2</b>. Der Faktor soll fest bleiben. Ergebnis in <b>B2</b>.',
        tabelle: [['Bruttopreis (€)', 'Nettopreis (€)', '', '', 'MwSt-Faktor'], [119, '', '', '', 1.19], [59.5, '', '', '', ''], [238, '', '', '', ''], [35.7, '', '', '', ''], [1190, '', '', '', '']],
        ziel: 'B2:B6', loesung: '=A2/$E$2',
        tipp: '<code>=A2/$E$2</code>',
        erklaerung: '119 € brutto = 100 € netto, 1190 € = 1000 €. Natürlich könntest du auch <code>/1,19</code> schreiben. Steht der Faktor aber in einer Zelle, ist sofort sichtbar, womit gerechnet wurde, und für den ermäßigten Satz (1,07) änderst du nur E2.',
      },
      {
        text: 'Provision für drei Verkäufer: Umsatz mal Provisionssatz. Der Satz steht in <b>D2</b>. Ergebnis in <b>B2</b>.',
        tabelle: [['Umsatz (€)', 'Provision (€)', '', 'Provisionssatz'], [42000, '', '', 0.03], [38500, '', '', ''], [51000, '', '', '']],
        ziel: 'B2:B4', loesung: '=A2*$D$2',
        tipp: 'Der Satz ist für alle gleich, also <code>$D$2</code>.',
        erklaerung: '1260 €, 1155 €, 1530 €. Steigt der Provisionssatz, änderst du nur D2, und alle Provisionen passen sich an. Genau dafür lohnt sich ein eigener Wert mit Dollarzeichen.',
      },
      {
        text: 'Wie weit liegt jede Person vom Durchschnittsumsatz (E2) entfernt? Umsatz minus Durchschnitt, Ergebnis in <b>C2</b>.',
        tabelle: [['Name', 'Umsatz (Tsd €)', 'Abweichung vom Ø', '', 'Ø Umsatz'], ['Adler', 74, '', '', 62.4], ['Becker', 48, '', '', ''], ['Conrad', 85, '', '', ''], ['Dietz', 36, '', '', ''], ['Engel', 69, '', '', '']],
        ziel: 'C2:C6', loesung: '=B2-$E$2',
        tipp: '<code>=B2-$E$2</code>',
        erklaerung: 'Adler +11,6 · Becker −14,4 · Conrad +22,6 · Dietz −26,4 · Engel +6,6. Zusammen ergeben die Abweichungen genau 0. Das ist eine Eigenschaft des Mittelwerts und ein guter Selbsttest.',
      },
      {
        text: 'Welcher Anteil aller Kundenkontakte entfällt auf jede Person? Ergebnis in <b>G2</b>, wird bis G11 kopiert.',
        tabelle: team('Anteil Kontakte'), ziel: 'G2:G11', loesung: '=E2/SUMME($E$2:$E$11)', muss: ['SUMME'],
        tipp: 'Auch Bereiche in Funktionen kann man fixieren: <code>SUMME($E$2:$E$11)</code>.',
        erklaerung: 'Fuchs hat mit 160 von 1162 Kontakten den größten Anteil (≈ 13,8 %). Ohne Dollarzeichen würde der Summenbereich beim Kopieren nach unten rutschen und immer weniger Personen enthalten.',
      },
      {
        text: 'Ein Kunde in der Schweiz: Rechne Euro-Preise in <b>Franken</b> um. Der Kurs steht in <b>D2</b>. Ergebnis in <b>B2</b>.',
        tabelle: [['Preis (€)', 'Preis (CHF)', '', 'Kurs'], [1200, '', '', 0.94], [850], [2300]],
        ziel: 'B2:B4', loesung: '=A2*$D$2',
        tipp: 'Der Kurs bekommt Dollarzeichen: <code>$D$2</code>.',
        erklaerung: '1128 · 799 · 2162 CHF. Ohne <code>$</code> würde Excel in B3 nach D3 schauen. Die Zelle ist leer, also käme 0 heraus. Ändert sich der Kurs, passt du nur D2 an.',
      },
      {
        text: 'Wie viel Prozent des Monatsziels (steht in <b>D2</b>) hat jede Filiale erreicht? Ergebnis in <b>B2</b>.',
        tabelle: [['Monatsumsatz (€)', '% vom Ziel', '', 'Monatsziel (€)'], [42500, '', '', 50000], [61500], [50000]],
        ziel: 'B2:B4', loesung: '=A2/$D$2',
        tipp: '<code>=A2/$D$2</code>',
        erklaerung: '0,85 · 1,23 · 1, also 85 %, 123 % und genau 100 %. Wird das Ziel angehoben, reicht eine neue Zahl in D2.',
      },
      {
        text: 'Welchen Anteil an allen Abschlüssen hat jede Person? Ergebnis in <b>G2</b>, wird bis G11 kopiert.',
        tabelle: team('Anteil Abschlüsse'), ziel: 'G2:G11', loesung: '=F2/SUMME($F$2:$F$11)', muss: ['SUMME'],
        tipp: 'Der Nenner (die Summe) muss fest bleiben: <code>SUMME($F$2:$F$11)</code>.',
        erklaerung: 'Jansen hat mit 17 von 96 Abschlüssen den größten Anteil (≈ 17,7 %). Alle Anteile zusammen ergeben genau 1, also 100 %. Das ist ein guter Selbsttest.',
      },
    ],
  },
  {
    id: 'runden', einheit: 'Grundlagen', titel: 'Runden', symbol: '🎯',
    theorie: {
      warum: 'Excel rechnet intern mit 15 Stellen. Auf einer Rechnung willst du aber „16,81 €“ sehen und nicht „16,8067227“. Mit den Rundungsfunktionen bestimmst du selbst, wie genau ein Ergebnis ist und ob auf- oder abgerundet wird.',
      syntax: '=RUNDEN(Zahl;Stellen)',
      argumente: [
        ['Zahl', 'Der Wert oder die Rechnung, die gerundet werden soll. Kann auch eine ganze Formel sein: <code>RUNDEN(A2*(1+B2);2)</code>.'],
        ['Stellen', 'Wie viele Nachkommastellen: <b>2</b> = Cent, <b>0</b> = ganze Zahl, <b>−3</b> = auf Tausender.'],
        ['ABRUNDEN / AUFRUNDEN', 'Gleicher Aufbau, aber immer Richtung null bzw. immer weg von null, egal was hinter dem Komma steht.'],
      ],
      beispiel: { formel: '=AUFRUNDEN(A2/B2;0)', text: '140 Artikel ÷ 24 pro Karton = 5,83 → du brauchst <b>6</b> Kartons. Bei 5,2 würde normales Runden 5 ergeben, und dann passt nicht alles hinein.' },
      fehler: [
        'Zahlenformat statt RUNDEN: Das Format (Cmd+1) ändert nur die <b>Anzeige</b>. Excel rechnet im Hintergrund mit allen Stellen weiter. Rechnungssummen können dann um einen Cent „falsch“ aussehen.',
        'Ein Semikolon fehlt: <code>=RUNDEN(A2)</code> → im deutschen Excel ist das zweite Argument Pflicht.',
        'Zu früh runden: Erst am Ende runden, sonst summieren sich Rundungsfehler.',
      ],
      praxis: 'Preise auf Cent, Kennzahlen auf eine Stelle, Umsätze auf Tausender für die Präsentation, benötigte Kartons oder Lieferungen (AUFRUNDEN), volle Jahre Betriebszugehörigkeit (ABRUNDEN): Runden brauchst du ständig.',
    },
    aufgaben: [
      {
        text: 'Der durchschnittliche Bestellwert hat viele Nachkommastellen. Runde ihn in <b>B2</b> auf eine <b>ganze Zahl</b>.',
        tabelle: [['Ø Bestellwert (€) roh', 'gerundet'], [48.6372, '']],
        ziel: 'B2', loesung: '=RUNDEN(A2;0)', muss: ['RUNDEN'],
        tipp: '<code>=RUNDEN(A2;0)</code>. Die 0 heißt „keine Nachkommastelle“.',
        erklaerung: '48,6372 → <b>49</b>. Ab ,5 wird aufgerundet, darunter abgerundet (kaufmännisch). Das zweite Argument nach dem <b>Semikolon</b> sagt Excel, wie viele Stellen bleiben sollen.',
      },
      {
        text: 'Ein Nettopreis soll auf eine Rechnung: Runde ihn in <b>B2</b> auf <b>Cent</b> (2 Nachkommastellen).',
        tabelle: [['Nettopreis (€) roh', 'auf Cent'], [16.80672, '']],
        ziel: 'B2', loesung: '=RUNDEN(A2;2)', muss: ['RUNDEN'],
        tipp: 'Nur die Zahl hinter dem Semikolon ändert sich: 2 Stellen = Cent.',
        erklaerung: '16,80672 → <b>16,81</b>. Die dritte Stelle (6) entscheidet: 5 oder mehr, also wird die 0 zur 1. Auf Rechnungen immer auf Cent runden, sonst stimmen Summen und Einzelposten nicht überein.',
      },
      {
        text: 'Für die Präsentation soll der Jahresumsatz <b>auf Tausender</b> gerundet werden. Ergebnis in <b>B2</b>.',
        tabelle: [['Jahresumsatz (€)', 'gerundet'], [1247680, '']],
        ziel: 'B2', loesung: '=RUNDEN(A2;-3)', muss: ['RUNDEN'],
        tipp: 'Negative Stellen runden <b>vor</b> dem Komma: −1 = Zehner, −2 = Hunderter, −3 = Tausender.',
        erklaerung: '1247680 → <b>1248000</b>. Mit negativen Stellen rundest du links vom Komma. Praktisch für Folien: „rund 1,25 Mio. €“ liest sich besser als jede einzelne Stelle.',
      },
      {
        text: 'Der Lagerbestand wurde in Paletten umgerechnet. In <b>B2</b> sollen nur die <b>vollen Paletten</b> stehen (immer abrunden).',
        tabelle: [['Bestand (Paletten, dezimal)', 'volle Paletten'], [7.85, '']],
        ziel: 'B2', loesung: '=ABRUNDEN(A2;0)', muss: ['ABRUNDEN'],
        tipp: 'Normales RUNDEN würde 8 ergeben, es sind aber nur 7 volle Paletten da. <code>=ABRUNDEN(A2;0)</code>',
        erklaerung: '7,85 → <b>7</b>. ABRUNDEN schneidet einfach ab, egal wie nah an der nächsten Zahl. Die angebrochene Palette kannst du nicht als ganze verkaufen.',
      },
      {
        text: 'Wie viele <b>Kartons</b> brauchst du? Artikel geteilt durch Artikel pro Karton, <b>immer aufgerundet</b>. Ergebnis in <b>C2</b>.',
        tabelle: [['Artikel', 'pro Karton', 'Kartons'], [140, 24, '']],
        ziel: 'C2', loesung: '=AUFRUNDEN(A2/B2;0)', muss: ['AUFRUNDEN'],
        tipp: 'Die Rechnung kommt direkt in die Funktion: <code>=AUFRUNDEN(A2/B2;0)</code>',
        erklaerung: '140 ÷ 24 = 5,83 → <b>6</b> Kartons. Wichtig ist das Prinzip <b>verschachteln</b>: Excel rechnet erst die innere Division, dann rundet es. Bei 125 Artikeln (5,2) würde RUNDEN 5 ergeben, AUFRUNDEN aber richtig 6.',
      },
      {
        text: 'Bruttopreise für die Preisliste: Netto mal (1 + Steuersatz), <b>auf Cent gerundet</b>. Ergebnis in <b>C2</b>, wird bis C5 kopiert.',
        tabelle: [['Netto (€)', 'MwSt-Satz', 'Brutto (€)'], [12.99, 0.19, ''], [4.49, 0.07, ''], [89.9, 0.19, ''], [2.79, 0.07, '']],
        ziel: 'C2:C5', loesung: '=RUNDEN(A2*(1+B2);2)', muss: ['RUNDEN'],
        tipp: 'Die Rechnung in RUNDEN einpacken: <code>=RUNDEN(A2*(1+B2);2)</code>',
        erklaerung: 'Ergebnisse: 15,46 · 4,8 · 106,98 · 2,99 €. Du hast zwei Dinge kombiniert, die du schon kannst: eine Rechnung und eine Funktion drumherum. So entstehen fast alle „großen“ Excel-Formeln, Schritt für Schritt von innen nach außen.',
      },
      {
        text: 'Wie viele <b>volle Jahre</b> sind die Mitarbeitenden schon im Betrieb? Monate geteilt durch 12, <b>abgerundet</b>. Ergebnis in <b>B2</b>.',
        tabelle: [['im Betrieb (Monate)', 'volle Jahre'], [29, ''], [11, ''], [36, '']],
        ziel: 'B2:B4', loesung: '=ABRUNDEN(A2/12;0)', muss: ['ABRUNDEN'],
        tipp: '<code>=ABRUNDEN(A2/12;0)</code>. Hier darf die 12 als feste Zahl in der Formel stehen, ein Jahr hat immer 12 Monate.',
        erklaerung: '29 ÷ 12 = 2,42 → <b>2</b> volle Jahre, 11 Monate → 0, 36 Monate → 3. Feste Konstanten (12 Monate, 7 Tage) dürfen in die Formel. Werte, die sich ändern können, wie Steuersätze, gehören dagegen in eine Zelle.',
      },
      {
        text: 'Wie viele <b>LKW-Fahrten</b> braucht die Lieferung? Paletten geteilt durch Paletten pro LKW. Ergebnis in <b>C2</b>.',
        tabelle: [['Paletten', 'pro LKW', 'Fahrten'], [25, 6, ''], [12, 3, ''], [20, 6, '']],
        ziel: 'C2:C4', loesung: '=AUFRUNDEN(A2/B2;0)', muss: ['AUFRUNDEN'],
        tipp: 'Auch eine halb volle Fahrt ist eine Fahrt → aufrunden.',
        erklaerung: '25 ÷ 6 = 4,17 → <b>5</b> Fahrten (die 5. fährt mit einer einzigen Palette). 12 ÷ 3 = genau 4 → bleibt 4. AUFRUNDEN ändert ganze Zahlen nicht.',
      },
      {
        text: 'Ø Kundenkontakte als <b>ganze Zahl</b>: Runde den Mittelwert in <b>G2</b>.',
        tabelle: team('Ø Kontakte gerundet'), ziel: 'G2', loesung: '=RUNDEN(MITTELWERT(E2:E11);0)', muss: ['RUNDEN', 'MITTELWERT'],
        tipp: 'MITTELWERT in RUNDEN einpacken.',
        erklaerung: '116,2 → <b>116</b>. Genau auf ,5 würde Excel kaufmännisch <b>auf</b>runden. (Manche Programme runden ,5 zur nächsten geraden Zahl. Deshalb können Werte minimal abweichen.)',
      },
      {
        text: 'Die Kontakte gelten für ein Quartal mit 12 Arbeitswochen. Wie viele <b>volle Kontakte pro Woche</b> sind das? Ergebnis in <b>G2</b>.',
        tabelle: team('Kontakte pro Woche'), ziel: 'G2:G11', loesung: '=ABRUNDEN(E2/12;0)', muss: ['ABRUNDEN'],
        tipp: 'Kontakte ÷ 12, dann abrunden.',
        erklaerung: '96 → 8, 118 → 9, 160 → 13 volle Kontakte pro Woche. ABRUNDEN schneidet den angefangenen Kontakt ab. Mit RUNDEN wären 118 ÷ 12 = 9,83 → 10.',
      },
    ],
  },

  // ================= EINHEIT 2: LOGIK & BEDINGUNGEN =================
  {
    id: 'wenn', einheit: 'Logik & Bedingungen', titel: 'Wenn-Dann', symbol: '🔀',
    theorie: {
      warum: 'Mit WENN trifft Excel <b>Entscheidungen</b>: Ziel erreicht oder nicht, Bonus ja oder nein, Budget überschritten oder im Rahmen. Statt jede Zeile selbst zu prüfen, schreibst du die Regel einmal und kopierst sie nach unten.',
      syntax: '=WENN(Bedingung;Dann;Sonst)',
      argumente: [
        ['Bedingung', 'Eine Frage mit Ja/Nein-Antwort, z. B. <code>B2>=60</code> oder <code>C2="online"</code>. Vergleiche: = &lt;&gt; &lt; &gt; &lt;= &gt;=.'],
        ['Dann', 'Was herauskommt, wenn die Bedingung stimmt. Text in Anführungszeichen: <code>"ja"</code>.'],
        ['Sonst', 'Was herauskommt, wenn nicht.'],
        ['UND / ODER / NICHT', 'Verknüpfen mehrere Bedingungen: <code>UND(B2>=70;D2="West")</code> = beide müssen stimmen, ODER = eine reicht, NICHT dreht um.'],
      ],
      beispiel: { formel: '=WENN(B2>=60;"Ziel erreicht";"unter Ziel")', text: 'Ab 60 Tsd € Quartalsumsatz steht „Ziel erreicht“ in der Zelle, sonst „unter Ziel“.' },
      fehler: [
        'Anführungszeichen vergessen: <code>=WENN(B2>=60;ja;nein)</code> → <code>#NAME?</code>, weil Excel ja und nein für Funktionsnamen hält.',
        '<code>></code> statt <code>>=</code>: Wer genau 60 Tsd € Umsatz hat, verfehlt dann das Ziel. Grenzen immer bewusst wählen und mit der Vereinbarung abgleichen!',
        'Zahlen in Anführungszeichen: <code>"1"</code> ist Text, mit dem man nicht rechnen kann. Für Zahlen keine Anführungszeichen.',
      ],
      praxis: 'Zielerreichung, Bonusregeln, Versandkostenfrei ab 50 €, Budgetampeln, Freigaben ab einer Betragsgrenze: WENN ist die meistgenutzte Funktion nach SUMME.',
    },
    aufgaben: [
      {
        text: 'Das Quartalsziel ist erreicht, wer <b>mindestens 60 Tsd €</b> Umsatz hat. Schreibe in <b>E2</b> „ja“ oder „nein“.',
        tabelle: teamKurz('Ziel erreicht?'), ziel: 'E2:E11', loesung: '=WENN(B2>=60;"ja";"nein")', muss: ['WENN'],
        tipp: '<code>=WENN(B2>=60;"ja";"nein")</code>. Die Argumente trennst du mit <b>Semikolon</b>.',
        erklaerung: 'Adler, Conrad, Engel, Graf, Iske und Jansen haben das Ziel erreicht. Excel prüft für jede Zeile: Ist der Wert in B ≥ 60? Wenn ja, kommt das zweite Argument, sonst das dritte. Mit <code>>=</code> würde auch genau 60 zählen.',
      },
      {
        text: 'Wer <b>mehr als 10</b> Aufträge abgeschlossen hat, bekommt einen Bonus. „ja“ oder „nein“ in <b>G2</b>.',
        tabelle: team('Bonus?'), ziel: 'G2:G11', loesung: '=WENN(F2>10;"ja";"nein")', muss: ['WENN'],
        tipp: '„Mehr als“ heißt <code>></code>.',
        erklaerung: 'Conrad (15), Fuchs (12), Graf (11) und Jansen (17) bekommen den Bonus. Engel mit genau 10 nicht, denn „mehr als 10“ schließt die 10 aus. Bei Bonusvereinbarungen genau lesen: „mehr als“ ist &gt;, „mindestens“ ist &gt;=.',
      },
      {
        text: 'Für eine Auswertung soll der Kanal als Zahl stehen: <b>1</b> für „online“, <b>0</b> für „Filiale“. Ergebnis in <b>E2</b>.',
        tabelle: teamKurz('online (1/0)'), ziel: 'E2:E11', loesung: '=WENN(C2="online";1;0)', muss: ['WENN'],
        tipp: 'Text vergleichen geht mit Anführungszeichen: <code>C2="online"</code>. Die 1 und 0 ohne Anführungszeichen, es sind Zahlen.',
        erklaerung: 'Mit 1/0 kannst du rechnen: Die SUMME der Spalte ergibt die Anzahl im Onlinevertrieb (5), der MITTELWERT den Online-Anteil (0,5). Solche „Dummy-Variablen“ brauchen viele Auswertungs- und BI-Programme.',
      },
      {
        text: 'Die Auszeichnung „Top“ bekommt, wer <b>mindestens 70 Tsd €</b> Umsatz hat <b>und</b> in Region <b>West</b> arbeitet. Sonst „Standard“. Ergebnis in <b>E2</b>.',
        tabelle: teamKurz('Auszeichnung'), ziel: 'E2:E11', loesung: '=WENN(UND(B2>=70;D2="West");"Top";"Standard")', muss: ['WENN', 'UND'],
        tipp: 'UND kommt in die Bedingung: <code>=WENN(UND(B2>=70;D2="West");"Top";"Standard")</code>.',
        erklaerung: 'Nur Conrad (85, West) und Jansen (91, West). Fuchs ist zwar in West, hat aber nur 57 Tsd €. Graf hat 79 Tsd €, ist aber in Nord. Bei <b>UND</b> müssen <b>alle</b> Bedingungen stimmen.',
      },
      {
        text: 'Als „aktiv“ gilt, wer <b>über 150</b> Kundenkontakte <b>oder</b> <b>über 12</b> Abschlüsse hat. Sonst „–“. Ergebnis in <b>G2</b>.',
        tabelle: team('aktiv?'), ziel: 'G2:G11', loesung: '=WENN(ODER(E2>150;F2>12);"aktiv";"–")', muss: ['WENN', 'ODER'],
        tipp: 'Bei ODER reicht <b>eine</b> erfüllte Bedingung: <code>ODER(E2>150;F2>12)</code>.',
        erklaerung: 'Conrad (152 Kontakte und 15 Abschlüsse), Fuchs (160 Kontakte) und Jansen (17 Abschlüsse). Bei Fuchs stimmt nur die erste Bedingung, bei Jansen nur die zweite. Bei ODER reicht das.',
      },
      {
        text: 'Lagen die Kundenkontakte <b>über dem Durchschnitt</b>? „über Ø“ oder „unter Ø“ in <b>G2</b>.',
        tabelle: team('vs. Durchschnitt'), ziel: 'G2:G11', loesung: '=WENN(E2>MITTELWERT($E$2:$E$11);"über Ø";"unter Ø")', muss: ['WENN', 'MITTELWERT'],
        tipp: 'Die Bedingung vergleicht mit <code>MITTELWERT($E$2:$E$11)</code>, mit Dollarzeichen, sonst verrutscht der Bereich.',
        erklaerung: 'Der Durchschnitt ist 116,2 Kontakte. 118, 152, 160, 134 und 144 liegen darüber. Funktionen dürfen auch <b>innerhalb</b> einer Bedingung stehen, das macht WENN sehr flexibel.',
      },
      {
        text: 'Ein Vertriebscoaching bekommt, wer <b>unter 50 Tsd €</b> Umsatz <b>und</b> <b>weniger als 6</b> Abschlüsse hat. „Coaching“ oder „–“ in <b>G2</b>.',
        tabelle: team('Coaching?'), ziel: 'G2:G11', loesung: '=WENN(UND(B2<50;F2<6);"Coaching";"–")', muss: ['WENN', 'UND'],
        tipp: '<code>UND(B2&lt;50;F2&lt;6)</code> als Bedingung.',
        erklaerung: 'Dietz (36 Tsd €, 4 Abschlüsse) und Hoffmann (31 Tsd €, 5 Abschlüsse). Becker hat zwar nur 48 Tsd €, aber 6 Abschlüsse, und „weniger als 6“ schließt die 6 aus.',
      },
      {
        text: 'Region Nord gehört zu Team 1, alle anderen zu Team 2. Nutze NICHT. Ergebnis in <b>E2</b>.',
        tabelle: teamKurz('Team'), ziel: 'E2:E11', loesung: '=WENN(NICHT(D2="Nord");"Team 2";"Team 1")', muss: ['WENN', 'NICHT'],
        tipp: '<code>NICHT(D2="Nord")</code> dreht die Bedingung um.',
        erklaerung: 'NICHT macht aus WAHR ein FALSCH und umgekehrt. Adler, Dietz, Graf und Iske (Nord) landen in Team 1. Kürzer ginge es mit <code>D2&lt;&gt;"Nord"</code>. Beide Wege sind richtig, NICHT ist bei langen Bedingungen aber oft lesbarer.',
      },
    ],
  },
  {
    id: 'wennstufen', einheit: 'Logik & Bedingungen', titel: 'Mehrere Stufen', symbol: '🪜',
    theorie: {
      warum: 'Oft gibt es mehr als zwei Antworten: Rabattstufen, Mahnstufen, A-, B- und C-Kunden, Auftragsgrößen. Dafür steckst du entweder ein WENN in ein anderes (<b>verschachteln</b>) oder nutzt <b>WENNS</b>, das mehrere Bedingungen der Reihe nach prüft.',
      syntax: '=WENNS(Bedingung1;Wert1;Bedingung2;Wert2;…)',
      argumente: [
        ['Bedingung1; Wert1', 'Ist Bedingung 1 erfüllt, kommt Wert 1 heraus, und Excel hört <b>sofort auf</b> zu prüfen.'],
        ['Bedingung2; Wert2 …', 'Nur wenn die vorherigen nicht passten, wird die nächste geprüft. Bis zu 127 Paare.'],
        ['WAHR; Wert', 'Ein „Sonst“ für alles Übrige: WAHR ist immer erfüllt. Ohne passendes Paar meldet WENNS <code>#NV</code>.'],
        ['WENN(…;…;WENN(…))', 'Die ältere Variante: Ein zweites WENN steht im „Sonst“-Teil des ersten. Funktioniert in jeder Excel-Version.'],
      ],
      beispiel: { formel: '=WENNS(A2>=100;"A-Kunde";A2>=50;"B-Kunde";WAHR;"C-Kunde")', text: 'Ein Kunde mit 65 Tsd € Jahresumsatz ist nicht ≥ 100, aber ≥ 50 → „B-Kunde“. Die Reihenfolge ist entscheidend: Prüfe von groß nach klein (oder konsequent von klein nach groß).' },
      fehler: [
        'Falsche Reihenfolge: <code>=WENNS(A2>=50;"B-Kunde";A2>=100;"A-Kunde")</code> → ein Kunde mit 120 ist schon ≥ 50 und landet bei „B-Kunde“.',
        'Klammern zählen: Bei verschachteltem WENN braucht jedes WENN eine eigene schließende Klammer am Ende: <code>…"Top"))</code>.',
        'Lücken an den Grenzen: <code>&lt; 50</code> und <code>&gt; 50</code> vergessen genau 50. Nutze <code>&lt;=</code> oder <code>&gt;=</code>.',
      ],
      praxis: 'ABC-Analyse der Kunden, Rabattstaffeln („ab 500 € 3 %, ab 1000 € 5 %“), Mahnstufen nach Tagen, Ampeln mit drei Farben, Text in Zahlen umcodieren (Nord=1, Süd=2, West=3) für Diagramme.',
    },
    aufgaben: [
      {
        text: 'Zielerreichung in Stufen: unter 50 „unter Ziel“, unter 80 „im Ziel“, sonst „Top“. Nutze ein <b>verschachteltes WENN</b> in <b>E2</b>.',
        tabelle: teamKurz('Bewertung'), ziel: 'E2:E11', loesung: '=WENN(B2<50;"unter Ziel";WENN(B2<80;"im Ziel";"Top"))', muss: ['WENN'],
        tipp: 'Das zweite WENN kommt in den Sonst-Teil: <code>=WENN(B2&lt;50;"unter Ziel";WENN(B2&lt;80;"im Ziel";"Top"))</code>. Am Ende zwei Klammern.',
        erklaerung: 'Excel liest von außen nach innen: Ist B2 &lt; 50? Wenn nein, wird das <b>innere WENN</b> geprüft: Ist B2 &lt; 80? Drei Ergebnisse aus zwei Fragen. Conrad (85) und Jansen (91) sind „Top“, Becker, Dietz und Hoffmann „unter Ziel“. Graf mit 79 liegt knapp „im Ziel“.',
      },
      {
        text: 'Gleiche Idee für die Kundenkontakte: bis 90 „wenig“, bis 130 „mittel“, sonst „viel“. Ergebnis in <b>G2</b>.',
        tabelle: team('Kontaktniveau'), ziel: 'G2:G11', loesung: '=WENN(E2<=90;"wenig";WENN(E2<=130;"mittel";"viel"))', muss: ['WENN'],
        tipp: '„Bis 90“ heißt <code>&lt;=90</code>, die 90 gehört noch dazu.',
        erklaerung: 'Mit <code>&lt;=</code> landen Grenzwerte wie genau 90 im richtigen Topf. Iske (90) → „wenig“, Becker (118) → „mittel“, Hoffmann (134) → „viel“.',
      },
      {
        text: 'Jetzt mit <b>WENNS</b>: Auftragsgröße in <b>B2</b>. Unter 500 € „klein“, unter 2000 € „mittel“, unter 10000 € „groß“, sonst „Großauftrag“.',
        tabelle: [['Auftragswert (€)', 'Größe'], [320, ''], [1450, ''], [2000, ''], [8700, ''], [15000, '']],
        ziel: 'B2:B6', loesung: '=WENNS(A2<500;"klein";A2<2000;"mittel";A2<10000;"groß";WAHR;"Großauftrag")', muss: ['WENNS'],
        tipp: 'Paare aus Bedingung und Ergebnis, von klein nach groß. Zum Schluss <code>WAHR;"Großauftrag"</code> als „sonst“.',
        erklaerung: 'WENNS ist lesbarer als vier verschachtelte WENN. Achte auf die dritte Zeile: <b>genau 2000 €</b> ist nicht &lt; 2000 → „groß“. Grenzen also immer mit der Vorgabe abgleichen: Gehört 2000 € noch zu „mittel“, brauchst du <code>&lt;=</code>.',
      },
      {
        text: 'Mahnwesen: Je nach Tagen über dem Zahlungsziel gilt 0 oder weniger „fristgerecht“, bis 14 „Erinnerung“, bis 30 „1. Mahnung“, darüber „2. Mahnung“. Ergebnis in <b>B2</b>.',
        tabelle: [['Tage überfällig', 'Mahnstufe'], [0, ''], [5, ''], [14, ''], [21, ''], [45, ''], [-3, '']],
        ziel: 'B2:B7', loesung: '=WENNS(A2<=0;"fristgerecht";A2<=14;"Erinnerung";A2<=30;"1. Mahnung";WAHR;"2. Mahnung")', muss: ['WENNS'],
        tipp: 'Erste Bedingung <code>A2&lt;=0</code>, dann <code>A2&lt;=14</code>, dann <code>A2&lt;=30</code>, zum Schluss <code>WAHR</code>.',
        erklaerung: 'Weil WENNS beim ersten Treffer aufhört, brauchst du keine Untergrenzen: Bei 5 ist <code>A2&lt;=0</code> falsch, <code>A2&lt;=14</code> wahr → „Erinnerung“. Genau 14 Tage sind ebenfalls noch „Erinnerung“, 45 Tage erst bei WAHR → „2. Mahnung“. −3 heißt: drei Tage vor Fälligkeit bezahlt → „fristgerecht“.',
      },
      {
        text: 'Für ein Diagramm: Codiere die Region als Zahl (Nord = 1, Süd = 2, West = 3). Ergebnis in <b>E2</b>.',
        tabelle: teamKurz('Region-Nr.'), ziel: 'E2:E11', loesung: '=WENNS(D2="Nord";1;D2="Süd";2;D2="West";3)', muss: ['WENNS'],
        tipp: '<code>=WENNS(D2="Nord";1;D2="Süd";2;D2="West";3)</code>. Text in Anführungszeichen, Zahlen ohne.',
        erklaerung: 'Hier gibt es kein WAHR am Ende: Taucht eine unbekannte Region auf (z. B. „Ost“), meldet Excel <code>#NV</code>. Das ist sogar nützlich, denn so fallen Tippfehler in den Daten sofort auf.',
      },
      {
        text: 'Abschlüsse einordnen: bis 7 „wenige“, bis 12 „mittel“, sonst „viele“. Nutze WENNS. Ergebnis in <b>G2</b>.',
        tabelle: team('Abschluss-Stufe'), ziel: 'G2:G11', loesung: '=WENNS(F2<=7;"wenige";F2<=12;"mittel";WAHR;"viele")', muss: ['WENNS'],
        tipp: 'Drei Stufen: <code>F2&lt;=7</code>, <code>F2&lt;=12</code>, dann <code>WAHR</code>.',
        erklaerung: 'Iske (7) landet noch bei „wenige“, Fuchs (12) noch bei „mittel“. Nur Conrad (15) und Jansen (17) sind „viele“. Grenzwerte mit <code>&lt;=</code> gehören zur unteren Stufe.',
      },
      {
        text: 'ABC-Analyse der Kunden nach Jahresumsatz (Tsd €): ab 100 „A-Kunde“, ab 50 „B-Kunde“, ab 10 „C-Kunde“, darunter „inaktiv“. Ergebnis in <b>B2</b>.',
        tabelle: [['Jahresumsatz (Tsd €)', 'Klasse'], [120, ''], [65, ''], [50, ''], [12, ''], [4, '']],
        ziel: 'B2:B6', loesung: '=WENNS(A2>=100;"A-Kunde";A2>=50;"B-Kunde";A2>=10;"C-Kunde";WAHR;"inaktiv")', muss: ['WENNS'],
        tipp: 'Diesmal von <b>oben nach unten</b> prüfen: zuerst <code>A2&gt;=100</code>, dann <code>A2&gt;=50</code> …',
        erklaerung: '120 → A, 65 → B, genau 50 → B, 12 → C, 4 → inaktiv. Bei „ab“-Grenzen prüfst du von der höchsten Stufe abwärts. Wichtig ist nur, dass die Reihenfolge zur Richtung der Vergleiche passt.',
      },
    ],
  },
  {
    id: 'zaehlenwenn', einheit: 'Logik & Bedingungen', titel: 'Zählen mit Bedingung', symbol: '🎯',
    theorie: {
      warum: 'Wie viele Kunden kommen aus Region Nord? Wie hoch ist der Umsatz im Onlinekanal? Mit ZÄHLENWENN, SUMMEWENN und MITTELWERTWENN wertest du <b>Teilgruppen</b> aus, ohne die Tabelle zu filtern oder zu sortieren.',
      syntax: '=ZÄHLENWENN(Bereich;Kriterium)',
      argumente: [
        ['Bereich', 'Wo gesucht wird, z. B. die Spalte mit der Region.'],
        ['Kriterium', 'Was gezählt wird: <code>"Nord"</code>, <code>"&gt;=70"</code>, <code>"&lt;&gt;West"</code> (ungleich) oder mit Platzhalter <code>"*er"</code> (endet auf „er“).'],
        ['SUMMEWENN / MITTELWERTWENN', 'Haben ein drittes Argument: den Bereich, der summiert bzw. gemittelt wird. <code>=SUMMEWENN(C2:C11;"online";B2:B11)</code>'],
      ],
      beispiel: { formel: '=SUMMEWENN(D2:D11;"West";B2:B11)', text: 'Summiert den Umsatz (Spalte B) aller Zeilen, in denen in Spalte D „West“ steht.' },
      fehler: [
        'Vergleich ohne Anführungszeichen: <code>=ZÄHLENWENN(B2:B11;&gt;=70)</code> → Fehler. Richtig: <code>"&gt;=70"</code>.',
        'Bereiche unterschiedlich lang: <code>SUMMEWENN(C2:C11;"online";B2:B10)</code> → Excel ordnet die Zeilen falsch zu.',
        'Tippfehler in den Daten: „Nord “ mit Leerzeichen oder „nord“ zählt ZÄHLENWENN unterschiedlich. Vorher mit GLÄTTEN aufräumen.',
      ],
      praxis: 'Umsatz pro Region, Anzahl offener Rechnungen, durchschnittlicher Auftragswert pro Kanal, Kunden mit mehr als X Bestellungen: das tägliche Brot im Controlling.',
    },
    aufgaben: [
      {
        text: 'Wie viele Personen verkaufen <b>online</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('Anzahl online'), ziel: 'G2', loesung: '=ZÄHLENWENN(C2:C11;"online")', muss: ['ZÄHLENWENN'],
        tipp: '<code>=ZÄHLENWENN(C2:C11;"online")</code>',
        erklaerung: '<b>5</b> Personen. ZÄHLENWENN geht jede Zelle im Bereich durch und zählt die, die zum Kriterium passen. Groß- und Kleinschreibung ist dabei egal.',
      },
      {
        text: 'Wie viele Personen arbeiten in Region <b>Nord</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('Region Nord'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"Nord")', muss: ['ZÄHLENWENN'],
        tipp: 'Die Region steht in Spalte D.',
        erklaerung: '<b>4</b> Personen (Adler, Dietz, Graf, Iske). Mit einer kleinen Tabelle „Nord, Süd, West“ und ZÄHLENWENN daneben baust du eine Häufigkeitstabelle für jede Kategorie.',
      },
      {
        text: 'Wie viele haben <b>mindestens 70 Tsd €</b> Umsatz? Ergebnis in <b>G2</b>.',
        tabelle: team('≥ 70 Tsd €'), ziel: 'G2', loesung: '=ZÄHLENWENN(B2:B11;">=70")', muss: ['ZÄHLENWENN'],
        tipp: 'Vergleiche kommen in Anführungszeichen: <code>"&gt;=70"</code>.',
        erklaerung: '<b>4</b> (74, 85, 79, 91). Das Kriterium ist ein Text, der mit einem Vergleichszeichen beginnt. Excel liest daraus: „größer oder gleich 70“.',
      },
      {
        text: 'Wie viele arbeiten <b>nicht</b> in Region West? Ergebnis in <b>G2</b>.',
        tabelle: team('nicht West'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"<>West")', muss: ['ZÄHLENWENN'],
        tipp: '„Ungleich“ heißt in Excel <code>&lt;&gt;</code>: <code>"&lt;&gt;West"</code>.',
        erklaerung: '<b>7</b> von 10. <code>&lt;&gt;</code> ist das Gegenteil von =. Zur Kontrolle: 10 − ZÄHLENWENN(…;"West") = 10 − 3 = 7.',
      },
      {
        text: 'Wie viele Kundenkontakte hat Region West <b>im Durchschnitt</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('Ø Kontakte West'), ziel: 'G2', loesung: '=MITTELWERTWENN(D2:D11;"West";E2:E11)', muss: ['MITTELWERTWENN'],
        tipp: 'Erst der Bereich mit der Bedingung (D), dann das Kriterium, dann der Bereich mit den Zahlen (E).',
        erklaerung: '(152 + 160 + 144) ÷ 3 = <b>152</b> Kontakte. Das Gesamtteam liegt bei 116,2. Region West telefoniert also deutlich mehr.',
      },
      {
        text: 'Wie viele Abschlüsse hat der <b>Onlinevertrieb</b> im Durchschnitt? Ergebnis in <b>G2</b>.',
        tabelle: team('Ø Abschlüsse online'), ziel: 'G2', loesung: '=MITTELWERTWENN(C2:C11;"online";F2:F11)', muss: ['MITTELWERTWENN'],
        tipp: '<code>=MITTELWERTWENN(C2:C11;"online";F2:F11)</code>',
        erklaerung: '(6 + 4 + 12 + 5 + 7) ÷ 5 = <b>6,8</b> Abschlüsse. Der Filialvertrieb kommt auf 12,4. So vergleichst du Gruppen in einer einzigen Zelle.',
      },
      {
        text: 'Wie viele Kundenkontakte hatten die <b>Filialen</b> zusammen? Ergebnis in <b>G2</b>.',
        tabelle: team('Kontakte Filiale'), ziel: 'G2', loesung: '=SUMMEWENN(C2:C11;"Filiale";E2:E11)', muss: ['SUMMEWENN'],
        tipp: 'Aufbau wie MITTELWERTWENN: Bedingungsbereich; Kriterium; Summenbereich.',
        erklaerung: '96 + 152 + 108 + 88 + 144 = <b>588</b> Kontakte. SUMMEWENN ist das Herzstück vieler Berichte: Umsatz pro Monat, Kosten pro Abteilung, Stunden pro Projekt.',
      },
      {
        text: 'Wie viele haben <b>mehr als 10</b> Aufträge abgeschlossen? Ergebnis in <b>G2</b>.',
        tabelle: team('> 10 Abschlüsse'), ziel: 'G2', loesung: '=ZÄHLENWENN(F2:F11;">10")', muss: ['ZÄHLENWENN'],
        tipp: '<code>"&gt;10"</code> in Anführungszeichen.',
        erklaerung: '<b>4</b> (Conrad, Fuchs, Graf, Jansen). Das ist dieselbe Zahl wie die Bonus-Spalte aus der WENN-Lektion, nur ohne Hilfsspalte.',
      },
      {
        text: 'Platzhalter: Wie viele Namen enden auf „<b>er</b>“? Ergebnis in <b>G2</b>.',
        tabelle: team('Namen auf …er'), ziel: 'G2', loesung: '=ZÄHLENWENN(A2:A11;"*er")', muss: ['ZÄHLENWENN'],
        tipp: 'Das Sternchen <code>*</code> steht für beliebig viele Zeichen: <code>"*er"</code>.',
        erklaerung: '<b>2</b> (Adler, Becker). <code>*</code> = beliebig viele Zeichen, <code>?</code> = genau ein Zeichen. Praktisch für Artikelnummern: <code>"A-*"</code> zählt alle, die mit „A-“ beginnen.',
      },
      {
        text: 'Wie viele Aufträge hat Region <b>West</b> insgesamt abgeschlossen? Ergebnis in <b>G2</b>.',
        tabelle: team('Abschlüsse West'), ziel: 'G2', loesung: '=SUMMEWENN(D2:D11;"West";F2:F11)', muss: ['SUMMEWENN'],
        tipp: 'Bedingung in Spalte D, summiert wird Spalte F.',
        erklaerung: '15 + 12 + 17 = <b>44</b> von 96 Abschlüssen, also fast die Hälfte, obwohl West nur 3 von 10 Personen stellt.',
      },
    ],
  },
  {
    id: 'mehrbedingungen', einheit: 'Logik & Bedingungen', titel: 'Mehrere Bedingungen', symbol: '🧮',
    theorie: {
      warum: 'Oft reicht eine Bedingung nicht: Umsatz im Onlinekanal <b>und</b> in Region Süd, Rechnungen über 1000 € <b>und</b> älter als 30 Tage. Die Funktionen mit S am Ende prüfen beliebig viele Bedingungen gleichzeitig.',
      syntax: '=SUMMEWENNS(Summenbereich;Bereich1;Kriterium1;Bereich2;Kriterium2;…)',
      argumente: [
        ['ZÄHLENWENNS', 'Paare aus Bereich und Kriterium: <code>=ZÄHLENWENNS(C2:C11;"online";D2:D11;"Nord")</code>.'],
        ['SUMMEWENNS / MITTELWERTWENNS', 'Achtung: Hier steht der Bereich mit den Zahlen <b>zuerst</b>, danach kommen die Paare.'],
        ['Kriterien', 'Wie bei ZÄHLENWENN: <code>"Nord"</code>, <code>"&gt;=60"</code>, <code>"&lt;&gt;West"</code>. Zwei Kriterien auf dieselbe Spalte ergeben einen Bereich „von … bis“.'],
      ],
      beispiel: { formel: '=SUMMEWENNS(B2:B11;C2:C11;"online";D2:D11;"Süd")', text: 'Umsatz aller, die online verkaufen <b>und</b> in Region Süd arbeiten.' },
      fehler: [
        'Reihenfolge vertauscht: Bei SUMMEWENN steht der Summenbereich <b>hinten</b>, bei SUMMEWENNS <b>vorne</b>. Klassische Verwechslung!',
        'Alle Bereiche müssen gleich lang sein, sonst meldet Excel <code>#WERT!</code>.',
        'ODER-Logik geht so nicht: ZÄHLENWENNS verknüpft immer mit UND. Für „Nord oder Süd“ zwei ZÄHLENWENN addieren.',
      ],
      praxis: 'Pivot-ähnliche Auswertungen ohne Pivot-Tabelle: Umsatz pro Region und Monat, offene Posten pro Kunde und Mahnstufe, Durchschnittspreis pro Produktgruppe und Kanal.',
    },
    aufgaben: [
      {
        text: 'Wie viele Personen im <b>Filialvertrieb</b> haben <b>mindestens 75 Tsd €</b> Umsatz? Ergebnis in <b>G2</b>.',
        tabelle: team('Filiale ≥ 75'), ziel: 'G2', loesung: '=ZÄHLENWENNS(C2:C11;"Filiale";B2:B11;">=75")', muss: ['ZÄHLENWENNS'],
        tipp: 'Zwei Paare: <code>C2:C11;"Filiale"</code> und <code>B2:B11;"&gt;=75"</code>.',
        erklaerung: '<b>3</b> (Conrad 85, Graf 79, Jansen 91). Adler (74) verfehlt die Grenze knapp. Beide Bedingungen müssen in derselben Zeile erfüllt sein.',
      },
      {
        text: 'Wie viele verkaufen <b>online</b> in Region <b>Nord</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('online & Nord'), ziel: 'G2', loesung: '=ZÄHLENWENNS(C2:C11;"online";D2:D11;"Nord")', muss: ['ZÄHLENWENNS'],
        tipp: '<code>=ZÄHLENWENNS(C2:C11;"online";D2:D11;"Nord")</code>',
        erklaerung: '<b>2</b> (Dietz und Iske). So baust du eine Kreuztabelle: Kanal in den Zeilen, Region in den Spalten, in jeder Zelle ein ZÄHLENWENNS.',
      },
      {
        text: 'Wie viele haben zwischen <b>60 und 79</b> Tsd € Umsatz? Ergebnis in <b>G2</b>.',
        tabelle: team('60–79 Tsd €'), ziel: 'G2', loesung: '=ZÄHLENWENNS(B2:B11;">=60";B2:B11;"<80")', muss: ['ZÄHLENWENNS'],
        tipp: 'Zweimal dieselbe Spalte: <code>B2:B11;"&gt;=60"</code> und <code>B2:B11;"&lt;80"</code>.',
        erklaerung: '<b>4</b> (74, 69, 79, 62). Zwei Bedingungen auf dieselbe Spalte ergeben ein Intervall. So erstellst du Umsatzklassen für ein Histogramm.',
      },
      {
        text: 'Wie viele Kundenkontakte hatten die <b>Online</b>-Verkäufer in Region <b>Süd</b> zusammen? Ergebnis in <b>G2</b>.',
        tabelle: team('Kontakte online/Süd'), ziel: 'G2', loesung: '=SUMMEWENNS(E2:E11;C2:C11;"online";D2:D11;"Süd")', muss: ['SUMMEWENNS'],
        tipp: 'Summenbereich zuerst: <code>=SUMMEWENNS(E2:E11;C2:C11;"online";D2:D11;"Süd")</code>.',
        erklaerung: 'Becker (118) + Hoffmann (134) = <b>252</b> Kontakte. Engel ist zwar in Süd, aber im Filialvertrieb.',
      },
      {
        text: 'Wie viele Abschlüsse haben <b>Filial</b>-Verkäufer in Region <b>Nord</b> im Durchschnitt? Ergebnis in <b>G2</b>.',
        tabelle: team('Ø Abschlüsse Filiale/Nord'), ziel: 'G2', loesung: '=MITTELWERTWENNS(F2:F11;C2:C11;"Filiale";D2:D11;"Nord")', muss: ['MITTELWERTWENNS'],
        tipp: 'Mittelwertbereich zuerst, dann die Paare.',
        erklaerung: '(9 + 11) ÷ 2 = <b>10</b> Abschlüsse (Adler und Graf). Bei kleinen Gruppen Vorsicht: Ein Mittelwert aus zwei Personen ist wenig aussagekräftig.',
      },
      {
        text: 'Durchschnittliche Kundenkontakte aller, die das Ziel erreicht haben (ab 60 Tsd €) und <b>nicht</b> in Region Nord sind. Ergebnis in <b>G2</b>.',
        tabelle: team('Ø Kontakte ≥60, nicht Nord'), ziel: 'G2', loesung: '=MITTELWERTWENNS(E2:E11;B2:B11;">=60";D2:D11;"<>Nord")', muss: ['MITTELWERTWENNS'],
        tipp: 'Zweites Kriterium: <code>"&lt;&gt;Nord"</code>.',
        erklaerung: 'Conrad (152), Engel (108) und Jansen (144): 404 ÷ 3 ≈ <b>134,67</b> Kontakte. Vergleichs- und Ungleich-Kriterien lassen sich frei kombinieren.',
      },
      {
        text: 'Wie viele haben <b>mindestens 100 Kontakte</b> und <b>mindestens 10 Abschlüsse</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('viele Kontakte & Abschlüsse'), ziel: 'G2', loesung: '=ZÄHLENWENNS(E2:E11;">=100";F2:F11;">=10")', muss: ['ZÄHLENWENNS'],
        tipp: 'Zwei Zahlenkriterien auf zwei Spalten.',
        erklaerung: '<b>4</b> (Conrad, Engel, Fuchs, Jansen). Becker und Hoffmann haben zwar viele Kontakte, schließen aber wenig ab. Ein Hinweis, wo Coaching hilft.',
      },
      {
        text: 'Wie viele Aufträge haben <b>Filial</b>-Verkäufer mit <b>mindestens 70 Tsd €</b> zusammen abgeschlossen? Ergebnis in <b>G2</b>.',
        tabelle: team('Abschlüsse Filiale ≥ 70'), ziel: 'G2', loesung: '=SUMMEWENNS(F2:F11;C2:C11;"Filiale";B2:B11;">=70")', muss: ['SUMMEWENNS'],
        tipp: 'Summiert wird Spalte F, Bedingungen in C und B.',
        erklaerung: 'Adler (9) + Conrad (15) + Graf (11) + Jansen (17) = <b>52</b>. Engel (69 Tsd €) fällt knapp heraus.',
      },
      {
        text: 'Durchschnittlicher Umsatz der <b>Online</b>-Verkäufer in Region <b>Nord</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('Ø Umsatz online/Nord'), ziel: 'G2', loesung: '=MITTELWERTWENNS(B2:B11;D2:D11;"Nord";C2:C11;"online")', muss: ['MITTELWERTWENNS'],
        tipp: 'Mittelwertbereich B zuerst.',
        erklaerung: '(36 + 62) ÷ 2 = <b>49</b> Tsd €. Die Reihenfolge der Bedingungspaare ist egal, Hauptsache der Mittelwertbereich steht vorne.',
      },
    ],
  },

  // ================= EINHEIT 3: DATEN AUFBEREITEN =================
  {
    id: 'texte', einheit: 'Daten aufbereiten', titel: 'Text zerlegen', symbol: '✂️',
    theorie: {
      warum: 'Exporte aus Warenwirtschaft, CRM oder Buchhaltung sind selten sauber: Kostenstellen stecken in einem Code, Kundennamen haben Leerzeichen zu viel, Ländercodes sind mal groß, mal klein. Mit Textfunktionen zerlegst und bereinigst du solche Daten, ohne alles von Hand zu tippen.',
      syntax: '=TEIL(Text;Start;Anzahl)',
      argumente: [
        ['LINKS(Text;n) / RECHTS(Text;n)', 'Die ersten bzw. letzten n Zeichen.'],
        ['TEIL(Text;Start;Anzahl)', 'Zeichen aus der Mitte, ab Position Start.'],
        ['GLÄTTEN / GROSS / LÄNGE', 'Leerzeichen entfernen, in Großbuchstaben umwandeln, Zeichen zählen.'],
        ['&', 'Verbindet Texte: <code>=A2&"-"&D2</code> → „Adler-Nord“.'],
      ],
      beispiel: { formel: '=TEIL(A2;4;4)', text: 'Aus der Rechnungsnummer „RE-2026-0042“ holt TEIL ab Position 4 genau 4 Zeichen: „2026“.' },
      fehler: [
        'Ergebnis ist Text: „0042“ aus RECHTS ist keine Zahl. Zum Rechnen <code>=RECHTS(A2;4)*1</code> oder WERT() verwenden.',
        'Unsichtbare Leerzeichen: „Nord “ ≠ „Nord“. Vor dem Vergleichen oder Nachschlagen GLÄTTEN anwenden.',
        'Positionen falsch gezählt: Der Bindestrich ist auch ein Zeichen. Im Zweifel mit LÄNGE nachzählen.',
      ],
      praxis: 'Kostenstellen und Artikelnummern zerlegen, Kundenlisten bereinigen, Rechnungsnummern prüfen, Beschriftungen für Diagramme bauen, Daten aus zwei Systemen zusammenführen.',
    },
    aufgaben: [
      {
        text: 'Kostenstellen haben das Format Standort-AbteilungEtage, z. B. „HH-B4“. Hole den <b>Standort</b> (die ersten 2 Zeichen) in B2.',
        tabelle: [['Kostenstelle', 'Standort'], ['HH-B4', ''], ['MU-A1', ''], ['KO-C2', ''], ['BE-A3', '']],
        ziel: 'B2:B5', loesung: '=LINKS(A2;2)', muss: ['LINKS'],
        tipp: '<code>=LINKS(A2;2)</code>',
        erklaerung: 'HH, MU, KO, BE. LINKS schneidet die gewünschte Anzahl Zeichen vom Anfang ab. Das funktioniert, weil alle Codes gleich aufgebaut sind. Einheitliche Formate sind deshalb Gold wert.',
      },
      {
        text: 'Jetzt die <b>Abteilung</b>: der Buchstabe an Position 4. Ergebnis in <b>B2</b>.',
        tabelle: [['Kostenstelle', 'Abteilung'], ['HH-B4', ''], ['MU-A1', ''], ['KO-C2', ''], ['BE-A3', '']],
        ziel: 'B2:B5', loesung: '=TEIL(A2;4;1)', muss: ['TEIL'],
        tipp: '<code>=TEIL(A2;4;1)</code>: ab Position 4, genau 1 Zeichen.',
        erklaerung: 'B, A, C, A. Position 3 ist der Bindestrich, er zählt mit. TEIL braucht drei Angaben: Text, Startposition und Anzahl.',
      },
      {
        text: 'Und die <b>Etage</b>: das letzte Zeichen. Ergebnis in <b>B2</b>.',
        tabelle: [['Kostenstelle', 'Etage'], ['HH-B4', ''], ['MU-A1', ''], ['KO-C2', ''], ['BE-A3', '']],
        ziel: 'B2:B5', loesung: '=RECHTS(A2;1)', muss: ['RECHTS'],
        tipp: '<code>=RECHTS(A2;1)</code>',
        erklaerung: '4, 1, 2, 3. Achtung: Das Ergebnis ist <b>Text</b>, keine Zahl. Zum Rechnen müsstest du es umwandeln, z. B. mit <code>*1</code>.',
      },
      {
        text: 'In der Kundenliste aus dem CRM stecken überflüssige Leerzeichen. Räume sie in <b>B2</b> auf.',
        tabelle: [['Kunde (roh)', 'bereinigt'], ['  Müller GmbH', ''], ['Schmidt  &  Co', ''], ['Lehmann AG  ', ''], [' Nord  Logistik ', '']],
        ziel: 'B2:B5', loesung: '=GLÄTTEN(A2)', muss: ['GLÄTTEN'],
        tipp: '<code>=GLÄTTEN(A2)</code>',
        erklaerung: 'GLÄTTEN entfernt Leerzeichen am Anfang und Ende und macht aus mehreren Leerzeichen in der Mitte eines. „Schmidt  &  Co“ wird zu „Schmidt & Co“. Ohne Bereinigung findet SVERWEIS den Kunden später nicht.',
      },
      {
        text: 'Erzeuge ein Kürzel aus Name und Region, getrennt durch Bindestrich (z. B. „Adler-Nord“). Ergebnis in <b>E2</b>.',
        tabelle: teamKurz('Kürzel'), ziel: 'E2:E11', loesung: '=A2&"-"&D2',
        tipp: 'Mit <code>&</code> klebst du Texte zusammen: <code>=A2&"-"&D2</code>.',
        erklaerung: 'Das <code>&</code> verbindet beliebig viele Teile. Fester Text wie der Bindestrich kommt in Anführungszeichen. Solche Schlüssel brauchst du, um zwei Listen miteinander zu verknüpfen.',
      },
      {
        text: 'Rechnungsnummern müssen genau <b>12 Zeichen</b> lang sein. Schreibe „ok“ oder „prüfen“ in <b>B2</b>.',
        tabelle: [['Rechnungsnummer', 'Prüfung'], ['RE-2026-0042', ''], ['RE-2026-042', ''], ['RE-2026-00815', ''], ['RE-2026-0107', '']],
        ziel: 'B2:B5', loesung: '=WENN(LÄNGE(A2)=12;"ok";"prüfen")', muss: ['WENN', 'LÄNGE'],
        tipp: 'LÄNGE zählt die Zeichen, WENN entscheidet: <code>=WENN(LÄNGE(A2)=12;"ok";"prüfen")</code>.',
        erklaerung: 'Zeile 3 hat eine Ziffer zu wenig (11 Zeichen), Zeile 4 eine zu viel (13). So findest du Tippfehler in langen Listen in Sekunden.',
      },
      {
        text: 'Ländercodes wurden uneinheitlich eingetippt. Mach daraus saubere Großbuchstaben ohne Leerzeichen. Ergebnis in <b>B2</b>.',
        tabelle: [['Land (roh)', 'bereinigt'], [' de', ''], ['at ', ''], ['Ch', ''], [' fr ', '']],
        ziel: 'B2:B5', loesung: '=GROSS(GLÄTTEN(A2))', muss: ['GROSS', 'GLÄTTEN'],
        tipp: 'Zwei Funktionen ineinander: <code>=GROSS(GLÄTTEN(A2))</code>.',
        erklaerung: 'DE, AT, CH, FR. Erst entfernt GLÄTTEN die Leerzeichen, dann macht GROSS alles groß. Jetzt zählt ZÄHLENWENN „DE“ zuverlässig.',
      },
      {
        text: 'Erzeuge einen Kurzcode aus Standort und Abteilung (z. B. „HHB“). Ergebnis in <b>B2</b>.',
        tabelle: [['Kostenstelle', 'Kurzcode'], ['HH-B4', ''], ['MU-A1', ''], ['KO-C2', ''], ['BE-A3', '']],
        ziel: 'B2:B5', loesung: '=LINKS(A2;2)&TEIL(A2;4;1)', muss: ['LINKS', 'TEIL'],
        tipp: 'LINKS und TEIL mit <code>&</code> verbinden.',
        erklaerung: 'HHB, MUA, KOC, BEA. Textfunktionen lassen sich beliebig kombinieren, das Ergebnis ist wieder Text.',
      },
      {
        text: 'Hole die <b>laufende Nummer</b> (die letzten 4 Zeichen) aus der Rechnungsnummer. Ergebnis in <b>B2</b>.',
        tabelle: [['Rechnungsnummer', 'laufende Nr.'], ['RE-2026-0042', ''], ['RE-2025-1187', ''], ['RE-2026-0107', '']],
        ziel: 'B2:B4', loesung: '=RECHTS(A2;4)', muss: ['RECHTS'],
        tipp: '<code>=RECHTS(A2;4)</code>',
        erklaerung: '0042, 1187, 0107. Führende Nullen bleiben erhalten, weil das Ergebnis Text ist. Als Zahl würde aus 0042 einfach 42.',
      },
      {
        text: 'Hole das <b>Jahr</b> aus der Rechnungsnummer: 4 Zeichen ab Position 4. Ergebnis in <b>B2</b>.',
        tabelle: [['Rechnungsnummer', 'Jahr'], ['RE-2026-0042', ''], ['RE-2025-1187', ''], ['RE-2026-0107', '']],
        ziel: 'B2:B4', loesung: '=TEIL(A2;4;4)', muss: ['TEIL'],
        tipp: '„RE-“ sind 3 Zeichen, das Jahr beginnt also an Position 4.',
        erklaerung: '2026, 2025, 2026. Mit ZÄHLENWENN auf diese Hilfsspalte zählst du dann die Rechnungen pro Jahr.',
      },
      {
        text: 'Baue eine Beschriftung wie „Adler (74 Tsd €)“ für ein Diagramm. Ergebnis in <b>E2</b>.',
        tabelle: teamKurz('Beschriftung'), ziel: 'E2:E11', loesung: '=A2&" ("&B2&" Tsd €)"',
        tipp: 'Leerzeichen und Klammern gehören in die Anführungszeichen: <code>=A2&" ("&B2&" Tsd €)"</code>.',
        erklaerung: 'Zahlen werden beim Verbinden automatisch zu Text. Aufpassen musst du nur bei den Leerzeichen: Ohne das Leerzeichen vor der Klammer stünde da „Adler(74 Tsd €)“.',
      },
    ],
  },
  {
    id: 'datum', einheit: 'Daten aufbereiten', titel: 'Mit Datum rechnen', symbol: '📅',
    theorie: {
      warum: 'Für Excel ist ein Datum eine <b>Zahl</b>: die Tage seit dem 1.1.1900. Deshalb kannst du mit Daten rechnen: Zahlungsziele, Lieferzeiten, Vertragslaufzeiten, Betriebszugehörigkeit. Die Anzeige als „05.01.2026“ ist nur Formatierung.',
      syntax: '=DATEDIF(Start;Ende;"Y")',
      argumente: [
        ['Ende − Start', 'Einfache Subtraktion ergibt die Tage dazwischen. <code>TAGE(Ende;Start)</code> macht dasselbe (Achtung: Ende zuerst).'],
        ['DATEDIF(Start;Ende;Einheit)', '"Y" = volle Jahre, "M" = volle Monate, "D" = Tage.'],
        ['TAG / MONAT / JAHR', 'Holen den Tag, Monat oder das Jahr aus einem Datum.'],
        ['DATUM(Jahr;Monat;Tag)', 'Baut ein Datum, z. B. für Kriterien: <code>"&gt;="&DATUM(2026;3;1)</code>.'],
      ],
      beispiel: { formel: '=C2-B2', text: 'Zahlungseingang minus Rechnungsdatum = Tage, bis der Kunde bezahlt hat.' },
      fehler: [
        'Datum als Text: Steht links ausgerichtet „05.01.2026“ in der Zelle, erkennt Excel kein Datum. Dann klappt keine Rechnung.',
        'TAGE mit vertauschter Reihenfolge → negatives Ergebnis.',
        'DATEDIF ist im Funktionsassistenten unsichtbar, funktioniert aber. Du musst den Namen selbst tippen.',
      ],
      praxis: 'Zahlungsdauer und Skontofristen prüfen, Lieferzeiten messen, Vertragslaufzeiten und Kündigungsfristen, Betriebszugehörigkeit, Umsätze nach Monat oder Quartal gruppieren.',
    },
    aufgaben: [
      {
        text: 'Zahlungsdauer: Wie viele Tage hat es gedauert, bis jede Rechnung bezahlt wurde? Ergebnis in <b>D2</b>.',
        tabelle: rechnungen('Tage'), ziel: 'D2:D7', loesung: '=C2-B2',
        tipp: 'Einfach Zahlungseingang minus Rechnungsdatum: <code>=C2-B2</code>.',
        erklaerung: '14, 39, 7, 30, 29 und 56 Tage. Weil ein Datum intern eine Zahl ist, reicht eine Subtraktion. Bei 30 Tagen Zahlungsziel sind RE-102 und RE-106 zu spät bezahlt worden.',
      },
      {
        text: 'Gleiche Rechnung, diesmal mit der Funktion <b>TAGE</b>. Ergebnis in <b>D2</b>.',
        tabelle: rechnungen('Tage'), ziel: 'D2:D7', loesung: '=TAGE(C2;B2)', muss: ['TAGE'],
        tipp: 'Achtung Reihenfolge: <code>=TAGE(Ende;Start)</code>, also <code>=TAGE(C2;B2)</code>.',
        erklaerung: 'Gleiches Ergebnis wie die Subtraktion. TAGE macht die Absicht in der Formel lesbarer. Vertauschst du die Reihenfolge, kommen negative Zahlen heraus.',
      },
      {
        text: 'In welchem <b>Monat</b> wurden die Rechnungen gestellt? Ergebnis in <b>D2</b>.',
        tabelle: rechnungen('Monat'), ziel: 'D2:D7', loesung: '=MONAT(B2)', muss: ['MONAT'],
        tipp: '<code>=MONAT(B2)</code>',
        erklaerung: '1, 1, 2, 2, 3, 3. Mit einer solchen Hilfsspalte kannst du per SUMMEWENN den Umsatz pro Monat ausrechnen.',
      },
      {
        text: 'Wie viele <b>volle Jahre</b> sind die Mitarbeitenden zum Stichtag im Betrieb? Ergebnis in <b>D2</b>.',
        tabelle: [['Mitarbeiter', 'Eintritt', 'Stichtag', 'Jahre im Betrieb'], ['Adler', '01.04.2015', '31.12.2026', ''], ['Becker', '15.09.2020', '31.12.2026', ''], ['Conrad', '01.01.2009', '31.12.2026', ''], ['Dietz', '01.02.2024', '31.12.2026', ''], ['Engel', '15.12.2018', '31.12.2026', ''], ['Fuchs', '01.07.2026', '31.12.2026', '']],
        ziel: 'D2:D7', loesung: '=DATEDIF(B2;C2;"Y")', muss: ['DATEDIF'],
        tipp: '<code>=DATEDIF(B2;C2;"Y")</code>: "Y" steht für Jahre (englisch years).',
        erklaerung: '11, 6, 17, 2, 8 und 0 Jahre. DATEDIF zählt nur <b>vollendete</b> Jahre, genau wie bei Jubiläen. Fuchs ist erst seit einem halben Jahr dabei → 0.',
      },
      {
        text: 'Wie viele Rechnungen wurden im <b>Februar 2026</b> gestellt? Ergebnis in <b>F2</b>.',
        tabelle: [['Rechnung', 'Rechnungsdatum', 'Zahlungseingang', '', '', 'Rechnungen Februar'], ...RECHNUNGEN.map(z => [...z, '', '', ''])],
        ziel: 'F2', loesung: '=ZÄHLENWENNS(B2:B7;">="&DATUM(2026;2;1);B2:B7;"<"&DATUM(2026;3;1))', muss: ['ZÄHLENWENNS', 'DATUM'],
        tipp: 'Zwei Kriterien: ab 1.2. und vor 1.3. <code>"&gt;="&DATUM(2026;2;1)</code> und <code>"&lt;"&DATUM(2026;3;1)</code>.',
        erklaerung: '<b>2</b> (RE-103 und RE-104). Das Vergleichszeichen ist Text, das Datum eine Zahl. Mit <code>&</code> klebst du beides zu einem Kriterium zusammen.',
      },
      {
        text: 'Wie viele Tage lagen zwischen <b>Bestellung und Lieferung</b>? Ergebnis in <b>D2</b>.',
        tabelle: [['Auftrag', 'Bestellt', 'Geliefert', 'Lieferzeit (Tage)'], ['A-1', '02.03.2026', '09.03.2026', ''], ['A-2', '10.03.2026', '02.04.2026', ''], ['A-3', '28.03.2026', '01.04.2026', '']],
        ziel: 'D2:D4', loesung: '=TAGE(C2;B2)', muss: ['TAGE'],
        tipp: '<code>=TAGE(C2;B2)</code>',
        erklaerung: '7, 23 und 4 Tage. Excel rechnet sauber über Monatsgrenzen hinweg. Bei A-2 hättest du von Hand leicht falsch gezählt.',
      },
      {
        text: 'Seit welchem <b>Jahr</b> sind die Firmen Kunden? Ergebnis in <b>C2</b>.',
        tabelle: [['Kunde', 'Kunde seit', 'Jahr'], ['Müller GmbH', '14.05.2011', ''], ['Schmidt & Co', '01.10.2019', ''], ['Lehmann AG', '23.02.2023', ''], ['Nord Logistik', '07.07.2015', '']],
        ziel: 'C2:C5', loesung: '=JAHR(B2)', muss: ['JAHR'],
        tipp: '<code>=JAHR(B2)</code>',
        erklaerung: '2011, 2019, 2023, 2015. Mit dem Jahr kannst du Kunden nach „Bestandskunde seit …“ gruppieren oder Treue-Rabatte vergeben.',
      },
      {
        text: 'Wartungsverträge: Wie viele <b>volle Monate</b> lief jeder Vertrag? Ergebnis in <b>D2</b>.',
        tabelle: [['Vertrag', 'Beginn', 'Ende', 'Laufzeit (Monate)'], ['V-1', '01.01.2025', '31.12.2026', ''], ['V-2', '15.03.2024', '14.09.2026', ''], ['V-3', '01.06.2026', '01.12.2026', '']],
        ziel: 'D2:D4', loesung: '=DATEDIF(B2;C2;"M")', muss: ['DATEDIF'],
        tipp: '"M" steht für volle Monate: <code>=DATEDIF(B2;C2;"M")</code>.',
        erklaerung: '23, 29 und 6 Monate. V-1 läuft bis 31.12.2026, also einen Tag weniger als 24 Monate → 23 volle Monate. DATEDIF ist da streng, das ist bei Vertragsfristen genau richtig.',
      },
      {
        text: 'Wer innerhalb von <b>14 Tagen</b> zahlt, darf 2 % Skonto abziehen. Schreibe „Skonto“ oder „kein Skonto“ in <b>D2</b>.',
        tabelle: [['Rechnung', 'Rechnungsdatum', 'Bezahlt am', 'Skonto?'], ['RE-201', '02.03.2026', '16.03.2026', ''], ['RE-202', '05.03.2026', '25.03.2026', ''], ['RE-203', '10.03.2026', '12.03.2026', '']],
        ziel: 'D2:D4', loesung: '=WENN(TAGE(C2;B2)<=14;"Skonto";"kein Skonto")', muss: ['WENN', 'TAGE'],
        tipp: 'TAGE in die Bedingung: <code>=WENN(TAGE(C2;B2)&lt;=14;"Skonto";"kein Skonto")</code>.',
        erklaerung: 'RE-201 (genau 14 Tage) und RE-203 (2 Tage) bekommen Skonto, RE-202 (20 Tage) nicht. „Innerhalb von 14 Tagen“ schließt den 14. Tag ein, deshalb <code>&lt;=</code>.',
      },
      {
        text: 'Wie viele Rechnungen wurden <b>ab dem 1. März 2026</b> gestellt? Ergebnis in <b>F2</b>.',
        tabelle: [['Rechnung', 'Rechnungsdatum', 'Zahlungseingang', '', '', 'ab März'], ...RECHNUNGEN.map(z => [...z, '', '', ''])],
        ziel: 'F2', loesung: '=ZÄHLENWENN(B2:B7;">="&DATUM(2026;3;1))', muss: ['ZÄHLENWENN', 'DATUM'],
        tipp: '<code>"&gt;="&DATUM(2026;3;1)</code> als Kriterium.',
        erklaerung: '<b>2</b> (RE-105 und RE-106). Statt DATUM könnte das Stichtagsdatum auch in einer eigenen Zelle stehen: <code>"&gt;="&H1</code>. Dann änderst du den Stichtag, ohne die Formel anzufassen.',
      },
      {
        text: 'An welchem <b>Tag des Monats</b> wurden die Rechnungen gestellt? Ergebnis in <b>D2</b>.',
        tabelle: [['Rechnung', 'Rechnungsdatum', 'Zahlungseingang', 'Tag'], ...RECHNUNGEN.slice(0, 3).map(z => [...z, ''])],
        ziel: 'D2:D4', loesung: '=TAG(B2)', muss: ['TAG'],
        tipp: '<code>=TAG(B2)</code>',
        erklaerung: '5, 12 und 3. TAG, MONAT und JAHR zerlegen ein Datum in seine Bestandteile. Mit DATUM setzt du es wieder zusammen, z. B. für „Fälligkeit am 15. des Folgemonats“.',
      },
    ],
  },
  {
    id: 'fehlend', einheit: 'Daten aufbereiten', titel: 'Fehlende Werte', symbol: '🕳️',
    theorie: {
      warum: 'Echte Geschäftsdaten haben Lücken: Eine Filiale hat noch nicht gemeldet, ein Export enthält „k.A.“, eine neue Filiale hat noch keine Mitarbeitenden. Wer Lücken übersieht, rechnet falsch. Excel hilft, sie zu finden und sauber abzufangen.',
      syntax: '=WENNFEHLER(Wert;Ersatz)',
      argumente: [
        ['ANZAHLLEEREZELLEN(Bereich)', 'Zählt leere Zellen, also fehlende Meldungen.'],
        ['ANZAHL / ANZAHL2', 'ANZAHL zählt Zahlen, ANZAHL2 alles Nicht-Leere. Die Differenz sind Text-Einträge wie „k.A.“.'],
        ['WENNFEHLER(Wert;Ersatz)', 'Liefert den Ersatz, wenn der Wert ein Fehler wie <code>#DIV/0!</code> oder <code>#WERT!</code> ist.'],
      ],
      beispiel: { formel: '=WENNFEHLER(B2/C2;"fehlt")', text: 'Umsatz pro Kopf: Steht in C2 eine 0 oder nichts, kommt „fehlt“ statt <code>#DIV/0!</code> heraus.' },
      fehler: [
        'Fehlende Werte als 0 eintragen → der Durchschnittsumsatz sinkt künstlich. Leer lassen!',
        'WENNFEHLER zu großzügig: Es versteckt <b>jeden</b> Fehler, auch echte Formelfehler. Nur dort einsetzen, wo du den Fehler erwartest.',
        'Leer ist nicht gleich leer: Eine Zelle mit Leerzeichen sieht leer aus, zählt aber nicht als leer.',
      ],
      praxis: 'Vollständigkeit von Monatsmeldungen prüfen, Kennzahlen ohne Fehlermeldungen im Bericht, Datenqualität vor dem Management-Report: Hier zeigt sich, wer sauber arbeitet.',
    },
    aufgaben: [
      {
        text: 'Umsätze von 10 Filialen. Bei wie vielen fehlt die Meldung für 2026 (leere Zelle)? Ergebnis in <b>E2</b>.',
        tabelle: filialen('fehlend'), ziel: 'E2', loesung: '=ANZAHLLEEREZELLEN(C2:C11)', muss: ['ANZAHLLEEREZELLEN'],
        tipp: '<code>=ANZAHLLEEREZELLEN(C2:C11)</code>',
        erklaerung: '<b>2</b> (Köln und Düsseldorf). Frankfurt hat „k.A.“ eingetragen. Das ist Text und zählt nicht als leer.',
      },
      {
        text: 'Wie viele gültige Zahlen gibt es in der Spalte 2026? Ergebnis in <b>E2</b>.',
        tabelle: filialen('gültig'), ziel: 'E2', loesung: '=ANZAHL(C2:C11)', muss: ['ANZAHL'],
        tipp: 'ANZAHL zählt nur Zahlen.',
        erklaerung: '<b>7</b>. Zwei leere Zellen und ein „k.A.“ fallen heraus. Mit genau diesen 7 Werten rechnet MITTELWERT später.',
      },
      {
        text: 'Wie vollständig sind die Meldungen? Teile die gültigen Werte durch die Anzahl Filialen. Ergebnis in <b>E2</b>.',
        tabelle: filialen('Vollständigkeit'), ziel: 'E2', loesung: '=ANZAHL(C2:C11)/ANZAHL2(A2:A11)', muss: ['ANZAHL', 'ANZAHL2'],
        tipp: 'ANZAHL für die Zahlen, ANZAHL2 für die Filialnamen.',
        erklaerung: '7 ÷ 10 = <b>0,7</b>, also 70 % vollständig. Diese Quote gehört in jeden Bericht, damit niemand die Zahlen für komplett hält.',
      },
      {
        text: 'Markiere fehlende Meldungen: Ist die Zelle leer, schreibe „fehlt“, sonst übernimm den Wert. Ergebnis in <b>D2</b>.',
        tabelle: [['Filiale', 'Umsatz 2025 (Tsd €)', 'Umsatz 2026 (Tsd €)', 'Kontrolle'], ...FILIALEN.slice(0, 5).map(z => [...z, ''])],
        ziel: 'D2:D6', loesung: '=WENN(C2="";"fehlt";C2)', muss: ['WENN'],
        tipp: 'Leer prüfst du mit <code>C2=""</code> (zwei Anführungszeichen ohne Inhalt).',
        erklaerung: 'Köln → „fehlt“. Frankfurt zeigt weiter „k.A.“, denn die Zelle ist nicht leer, sondern enthält Text. Willst du beides erwischen, prüfst du mit <code>ANZAHL(C2)=0</code>.',
      },
      {
        text: 'Wie stark ist der Umsatz gewachsen (2026 − 2025)? Fange Fehler mit „fehlt“ ab. Ergebnis in <b>D2</b>.',
        tabelle: [['Filiale', 'Umsatz 2025 (Tsd €)', 'Umsatz 2026 (Tsd €)', 'Zuwachs'], ['Hamburg', 480, 528, ''], ['München', 620, 651, ''], ['Frankfurt', 410, 'k.A.', ''], ['Berlin', 590, 612, '']],
        ziel: 'D2:D5', loesung: '=WENNFEHLER(C2-B2;"fehlt")', muss: ['WENNFEHLER'],
        tipp: '<code>=WENNFEHLER(C2-B2;"fehlt")</code>',
        erklaerung: '48, 31, „fehlt“, 22. „k.A.“ minus 410 ergibt <code>#WERT!</code>, WENNFEHLER fängt das ab. Vorsicht: Eine <b>leere</b> Zelle wäre kein Fehler, sondern 0, und dann stünde dort −410!',
      },
      {
        text: 'Umsatz pro Kopf: Umsatz geteilt durch Mitarbeitende. Fange Fehler mit „fehlt“ ab. Ergebnis in <b>D2</b>.',
        tabelle: [['Filiale', 'Umsatz (Tsd €)', 'Mitarbeitende', 'Tsd € pro Kopf'], ['Hamburg', 528, 12, ''], ['München', 651, 14, ''], ['Kiel (neu)', 0, 0, ''], ['Leipzig', 248, 8, '']],
        ziel: 'D2:D5', loesung: '=WENNFEHLER(B2/C2;"fehlt")', muss: ['WENNFEHLER'],
        tipp: 'Geteilt durch 0 ergibt <code>#DIV/0!</code>, also einpacken: <code>=WENNFEHLER(B2/C2;"fehlt")</code>.',
        erklaerung: '44 · 46,5 · „fehlt“ · 31. Die neue Filiale in Kiel hat noch niemanden eingestellt, deshalb Division durch 0. Im Bericht sieht „fehlt“ deutlich besser aus als eine Fehlermeldung.',
      },
      {
        text: 'Wie viele Einträge in der Spalte 2026 sind <b>Text statt Zahl</b>? Ergebnis in <b>E2</b>.',
        tabelle: filialen('Text-Einträge'), ziel: 'E2', loesung: '=ANZAHL2(C2:C11)-ANZAHL(C2:C11)', muss: ['ANZAHL2', 'ANZAHL'],
        tipp: 'Alles Nicht-Leere minus alle Zahlen.',
        erklaerung: '8 − 7 = <b>1</b> (Frankfurt mit „k.A.“). In großen Exporten verstecken sich so Werte wie „n/a“, „-“ oder „0,0“ als Text. Diese Formel findet sie.',
      },
      {
        text: 'Durchschnittlicher Umsatz 2026, auf <b>1 Nachkommastelle</b> gerundet. Ergebnis in <b>E2</b>.',
        tabelle: filialen('Ø 2026'), ziel: 'E2', loesung: '=RUNDEN(MITTELWERT(C2:C11);1)', muss: ['RUNDEN', 'MITTELWERT'],
        tipp: '<code>=RUNDEN(MITTELWERT(C2:C11);1)</code>',
        erklaerung: '2910 ÷ 7 ≈ <b>415,7</b> Tsd €. MITTELWERT ignoriert Lücken und Text, es teilt durch 7, nicht durch 10. Hättest du die Lücken mit 0 gefüllt, wäre der Schnitt auf 291 gefallen.',
      },
      {
        text: 'Sind beide Jahre gemeldet? „vollständig“ oder „unvollständig“ in <b>D2</b>.',
        tabelle: [['Filiale', 'Umsatz 2025 (Tsd €)', 'Umsatz 2026 (Tsd €)', 'Status'], ...FILIALEN.slice(0, 5).map(z => [...z, ''])],
        ziel: 'D2:D6', loesung: '=WENN(ANZAHL(B2:C2)<2;"unvollständig";"vollständig")', muss: ['WENN', 'ANZAHL'],
        tipp: 'ANZAHL über beide Spalten der Zeile: <code>ANZAHL(B2:C2)</code> muss 2 sein.',
        erklaerung: 'Köln und Frankfurt sind unvollständig. ANZAHL über eine Zeile zählt, wie viele Zahlen vorhanden sind. So filterst du für einen Vorjahresvergleich nur die Filialen, bei denen beide Werte vorliegen.',
      },
    ],
  },

  // ================= EINHEIT 4: PROFI-WERKZEUGE =================
  {
    id: 'sverweis', einheit: 'Profi-Werkzeuge', titel: 'Nachschlagen', symbol: '🔎',
    theorie: {
      warum: 'Preise stehen in der Artikelliste, Bestellungen in einer anderen Tabelle. Mit SVERWEIS und XVERWEIS holst du zu jeder Bestellung automatisch den passenden Preis, Kunden oder Ansprechpartner, statt ihn von Hand herauszusuchen.',
      syntax: '=SVERWEIS(Suchwert;Tabelle;Spalte;FALSCH)',
      argumente: [
        ['Suchwert', 'Was gesucht wird, z. B. eine Artikelnummer.'],
        ['Tabelle', 'Der Bereich. Der Suchwert muss in der <b>ersten Spalte</b> stehen.'],
        ['Spalte', 'Die wievielte Spalte des Bereichs zurückgegeben wird (1 = erste).'],
        ['FALSCH / WAHR', 'FALSCH = genaue Suche. WAHR = ungefähre Suche für Staffeln (erste Spalte aufsteigend sortiert).'],
        ['XVERWEIS(Suchwert;Suchspalte;Ergebnisspalte)', 'Moderner Nachfolger: Spalten frei wählbar, genaue Suche ist Standard.'],
      ],
      beispiel: { formel: '=SVERWEIS("Dietz";A2:F11;2;FALSCH)', text: 'Sucht „Dietz“ in Spalte A und gibt den Wert aus der 2. Spalte (Umsatz) zurück.' },
      fehler: [
        'FALSCH vergessen → Excel sucht ungefähr und liefert bei unsortierten Daten einen falschen Treffer, ohne Fehlermeldung!',
        'Suchwert nicht in der ersten Spalte → <code>#NV</code>. Dann XVERWEIS oder INDEX/VERGLEICH nehmen.',
        'Tabelle ohne <code>$</code> beim Kopieren → der Bereich rutscht nach unten und findet die oberen Einträge nicht mehr.',
      ],
      praxis: 'Preise zu Artikelnummern, Kundendaten zu Rechnungen, Rabattstaffeln, Provisionssätze, Kostenstellen zu Abteilungen: Nachschlagen ist die Brücke zwischen Tabellen.',
    },
    aufgaben: [
      {
        text: 'Hole zu jeder Bestellung den <b>Preis</b> des Artikels aus der Preisliste links. Ergebnis in <b>F2</b>.',
        tabelle: [['Artikel', 'Preis (€)', '', 'Bestellung', 'Artikel', 'Preis (€)'], ['A-100', 12.5, '', 'B-1', 'A-300', ''], ['A-200', 8.9, '', 'B-2', 'A-100', ''], ['A-300', 24, '', 'B-3', 'A-300', '']],
        ziel: 'F2:F4', loesung: '=SVERWEIS(E2;$A$2:$B$4;2;FALSCH)', muss: ['SVERWEIS'],
        tipp: '<code>=SVERWEIS(E2;$A$2:$B$4;2;FALSCH)</code>. Die Preisliste fixieren!',
        erklaerung: '24 €, 12,50 €, 24 €. Ändert sich ein Preis in der Liste, passen sich alle Bestellungen an. Der Bereich braucht <code>$</code>, sonst verrutscht er beim Kopieren.',
      },
      {
        text: 'Wie viel Umsatz hat <b>Dietz</b> gemacht? Nutze SVERWEIS. Ergebnis in <b>G2</b>.',
        tabelle: team('Umsatz Dietz'), ziel: 'G2', loesung: '=SVERWEIS("Dietz";A2:F11;2;FALSCH)', muss: ['SVERWEIS'],
        tipp: 'Spalte 2 ist der Umsatz: <code>=SVERWEIS("Dietz";A2:F11;2;FALSCH)</code>.',
        erklaerung: '<b>36</b> Tsd €. Excel geht Spalte A von oben durch, bis es „Dietz“ findet, und gibt den Wert aus der 2. Spalte derselben Zeile zurück.',
      },
      {
        text: 'In welcher Region arbeitet <b>Hoffmann</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('Region Hoffmann'), ziel: 'G2', loesung: '=SVERWEIS("Hoffmann";A2:F11;4;FALSCH)', muss: ['SVERWEIS'],
        tipp: 'Die Region ist die 4. Spalte.',
        erklaerung: '<b>Süd</b>. SVERWEIS liefert auch Text. Zähle die Spalten immer ab der ersten Spalte des Bereichs, nicht ab Spalte A des Blatts.',
      },
      {
        text: 'Wie viele Aufträge hat <b>Fuchs</b> abgeschlossen? Nutze XVERWEIS. Ergebnis in <b>G2</b>.',
        tabelle: team('Abschlüsse Fuchs'), ziel: 'G2', loesung: '=XVERWEIS("Fuchs";A2:A11;F2:F11)', muss: ['XVERWEIS'],
        tipp: '<code>=XVERWEIS("Fuchs";A2:A11;F2:F11)</code>: Suchspalte, dann Ergebnisspalte.',
        erklaerung: '<b>12</b>. Bei XVERWEIS musst du keine Spalten zählen und kein FALSCH angeben. Das macht ihn robuster, wenn später Spalten eingefügt werden.',
      },
      {
        text: 'Wie viel Umsatz hat <b>Iske</b> gemacht? Nutze XVERWEIS. Ergebnis in <b>G2</b>.',
        tabelle: team('Umsatz Iske'), ziel: 'G2', loesung: '=XVERWEIS("Iske";A2:A11;B2:B11)', muss: ['XVERWEIS'],
        tipp: 'Ergebnisspalte ist B.',
        erklaerung: '<b>62</b> Tsd €. Suchspalte und Ergebnisspalte müssen gleich lang sein, sonst meldet Excel <code>#WERT!</code>.',
      },
      {
        text: 'Rabattstaffel: Ordne jedem Bestellwert den Rabatt zu (ab 0 € 0 %, ab 500 € 3 %, ab 1000 € 5 %). Nutze die <b>ungefähre Suche</b>. Ergebnis in <b>B2</b>.',
        tabelle: [['Bestellwert (€)', 'Rabatt', '', 'ab Bestellwert (€)', 'Rabatt'], [250, '', '', 0, 0], [500, '', '', 500, 0.03], [980, '', '', 1000, 0.05], [1500, '', '', '', '']],
        ziel: 'B2:B5', loesung: '=SVERWEIS(A2;$D$2:$E$4;2;WAHR)', muss: ['SVERWEIS'],
        tipp: 'Letztes Argument <code>WAHR</code>: Excel nimmt die größte Grenze, die noch ≤ Bestellwert ist.',
        erklaerung: '250 € → 0, 500 € → 0,03, 980 € → 0,03, 1500 € → 0,05. Die ungefähre Suche ist perfekt für Staffeln: Rabatte, Provisionsstufen, Versandkosten. Voraussetzung: Die Grenzen sind <b>aufsteigend sortiert</b>.',
      },
      {
        text: 'Wie viele Aufträge hat <b>Jansen</b> abgeschlossen? Nutze SVERWEIS. Ergebnis in <b>G2</b>.',
        tabelle: team('Abschlüsse Jansen'), ziel: 'G2', loesung: '=SVERWEIS("Jansen";A2:F11;6;FALSCH)', muss: ['SVERWEIS'],
        tipp: 'Abschlüsse sind die 6. Spalte.',
        erklaerung: '<b>17</b> Aufträge, der Spitzenwert im Team. Statt den Namen fest einzutippen, kannst du ihn auch in eine Zelle schreiben und darauf verweisen. Dann wird daraus ein kleines Suchfeld.',
      },
      {
        text: 'Wie viele Kundenkontakte hatte <b>Becker</b>? Nutze XVERWEIS. Ergebnis in <b>G2</b>.',
        tabelle: team('Kontakte Becker'), ziel: 'G2', loesung: '=XVERWEIS("Becker";A2:A11;E2:E11)', muss: ['XVERWEIS'],
        tipp: '<code>=XVERWEIS("Becker";A2:A11;E2:E11)</code>',
        erklaerung: '<b>118</b> Kontakte bei nur 6 Abschlüssen. Gute Kennzahl für das nächste Gespräch: die Abschlussquote (6 ÷ 118 ≈ 5 %).',
      },
    ],
  },
  {
    id: 'indexvergleich', einheit: 'Profi-Werkzeuge', titel: 'INDEX & VERGLEICH', symbol: '🧭',
    theorie: {
      warum: 'INDEX und VERGLEICH sind das flexible Duo hinter vielen Profi-Tabellen: VERGLEICH findet die <b>Position</b> eines Werts, INDEX holt den Wert an einer Position. Zusammen schlagen sie in jede Richtung nach, auch nach links, und funktionieren in jeder Excel-Version.',
      syntax: '=INDEX(Ergebnisspalte;VERGLEICH(Suchwert;Suchspalte;0))',
      argumente: [
        ['VERGLEICH(Suchwert;Bereich;0)', 'Gibt zurück, an welcher Stelle der Suchwert steht. 0 = genaue Suche.'],
        ['INDEX(Bereich;Zeile)', 'Holt den Wert an dieser Stelle des Bereichs.'],
        ['WENNFEHLER', 'Fängt <code>#NV</code> ab, wenn der Suchwert nicht existiert.'],
      ],
      beispiel: { formel: '=INDEX(A2:A11;VERGLEICH(MAX(B2:B11);B2:B11;0))', text: 'Wer hat den höchsten Umsatz? MAX findet den Wert, VERGLEICH seine Position, INDEX den Namen dazu.' },
      fehler: [
        'Die 0 in VERGLEICH vergessen → ungefähre Suche, falsche Treffer bei unsortierten Listen.',
        'Bereiche unterschiedlich lang oder verschoben (<code>A2:A11</code> vs. <code>B1:B10</code>) → INDEX liefert den Wert aus der falschen Zeile.',
        'Bei gleichen Werten (zwei Personen mit Höchstumsatz) liefert VERGLEICH nur den <b>ersten</b> Treffer.',
      ],
      praxis: 'Bester Verkäufer des Monats, Produkt mit der höchsten Marge, Kunde mit der ältesten offenen Rechnung, Nachschlagen nach links: INDEX/VERGLEICH ist dein Werkzeug, wenn SVERWEIS an Grenzen stößt.',
    },
    aufgaben: [
      {
        text: 'An welcher Position steht <b>Engel</b> in der Liste? Ergebnis in <b>G2</b>.',
        tabelle: team('Position Engel'), ziel: 'G2', loesung: '=VERGLEICH("Engel";A2:A11;0)', muss: ['VERGLEICH'],
        tipp: '<code>=VERGLEICH("Engel";A2:A11;0)</code>',
        erklaerung: '<b>5</b>. Engel ist der 5. Eintrag im Bereich A2:A11, nicht Zeile 5 des Blatts (das wäre Zeile 6). VERGLEICH zählt immer ab dem Anfang des Bereichs.',
      },
      {
        text: 'Wie lautet der <b>3. Wert</b> der Umsatzspalte? Ergebnis in <b>G2</b>.',
        tabelle: team('Umsatz Nr. 3'), ziel: 'G2', loesung: '=INDEX(B2:B11;3)', muss: ['INDEX'],
        tipp: '<code>=INDEX(B2:B11;3)</code>',
        erklaerung: '<b>85</b> Tsd € (Conrad). INDEX ist das Gegenstück zu VERGLEICH: Position rein, Wert raus.',
      },
      {
        text: 'Kombiniere beide: Wie viele Aufträge hat <b>Graf</b> abgeschlossen? Ergebnis in <b>G2</b>.',
        tabelle: team('Abschlüsse Graf'), ziel: 'G2', loesung: '=INDEX(F2:F11;VERGLEICH("Graf";A2:A11;0))', muss: ['INDEX', 'VERGLEICH'],
        tipp: 'VERGLEICH liefert die Position, INDEX den Wert: <code>=INDEX(F2:F11;VERGLEICH("Graf";A2:A11;0))</code>.',
        erklaerung: '<b>11</b>. VERGLEICH findet Graf an Position 7, INDEX holt den 7. Wert aus Spalte F. Das gleiche Ergebnis wie SVERWEIS, aber ohne Spalten zu zählen.',
      },
      {
        text: 'Wie viel Umsatz hat die Person mit den <b>meisten Kundenkontakten</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('Umsatz bei max. Kontakten'), ziel: 'G2', loesung: '=INDEX(B2:B11;VERGLEICH(MAX(E2:E11);E2:E11;0))', muss: ['INDEX', 'VERGLEICH', 'MAX'],
        tipp: 'Suchwert ist <code>MAX(E2:E11)</code>.',
        erklaerung: 'Die meisten Kontakte hat Fuchs (160), sein Umsatz: <b>57</b> Tsd €. Viele Kontakte bedeuten also nicht automatisch viel Umsatz.',
      },
      {
        text: 'Suche den Umsatz von <b>Klein</b>. Klein ist nicht im Team, also soll „nicht gefunden“ erscheinen. Ergebnis in <b>G2</b>.',
        tabelle: team('Umsatz Klein'), ziel: 'G2', loesung: '=WENNFEHLER(SVERWEIS("Klein";A2:F11;2;FALSCH);"nicht gefunden")', muss: ['WENNFEHLER', 'SVERWEIS'],
        tipp: 'SVERWEIS in WENNFEHLER einpacken.',
        erklaerung: 'Ohne WENNFEHLER stünde <code>#NV</code> in der Zelle („nicht verfügbar“). Mit WENNFEHLER bekommt der Bericht eine verständliche Meldung.',
      },
      {
        text: 'In welcher Region arbeitet <b>Hoffmann</b>? Nutze INDEX und VERGLEICH. Ergebnis in <b>G2</b>.',
        tabelle: team('Region Hoffmann'), ziel: 'G2', loesung: '=INDEX(D2:D11;VERGLEICH("Hoffmann";A2:A11;0))', muss: ['INDEX', 'VERGLEICH'],
        tipp: 'Ergebnisspalte D.',
        erklaerung: '<b>Süd</b>. Fügst du später eine Spalte ein, passt Excel D2:D11 automatisch an. Ein fest eingetragenes „4“ bei SVERWEIS würde dagegen auf die falsche Spalte zeigen.',
      },
      {
        text: 'Wer hat die <b>wenigsten</b> Aufträge abgeschlossen? Gib den Namen aus. Ergebnis in <b>G2</b>.',
        tabelle: team('wenigste Abschlüsse'), ziel: 'G2', loesung: '=INDEX(A2:A11;VERGLEICH(MIN(F2:F11);F2:F11;0))', muss: ['INDEX', 'VERGLEICH', 'MIN'],
        tipp: 'Wie eben, aber mit MIN und Ergebnisspalte A.',
        erklaerung: '<b>Dietz</b> mit 4 Abschlüssen. Hier schlägt INDEX/VERGLEICH nach <b>links</b> nach (der Name steht links von den Abschlüssen). Das kann SVERWEIS nicht.',
      },
      {
        text: 'An welcher Position steht der Wert <b>160</b> in der Spalte Kundenkontakte? Ergebnis in <b>G2</b>.',
        tabelle: team('Position 160'), ziel: 'G2', loesung: '=VERGLEICH(160;E2:E11;0)', muss: ['VERGLEICH'],
        tipp: 'Zahlen ohne Anführungszeichen: <code>=VERGLEICH(160;E2:E11;0)</code>.',
        erklaerung: '<b>6</b> (Fuchs). VERGLEICH funktioniert mit Text und Zahlen.',
      },
      {
        text: 'Wer hat den <b>höchsten Umsatz</b>? Gib den Namen aus. Ergebnis in <b>G2</b>.',
        tabelle: team('Top-Verkäufer'), ziel: 'G2', loesung: '=INDEX(A2:A11;VERGLEICH(MAX(B2:B11);B2:B11;0))', muss: ['INDEX', 'VERGLEICH', 'MAX'],
        tipp: 'MAX über die Umsatzspalte, VERGLEICH, dann INDEX über die Namen.',
        erklaerung: '<b>Jansen</b> mit 91 Tsd €. Diese Formel ist ein Klassiker für Dashboards: „Verkäufer des Monats“ aktualisiert sich automatisch mit den Daten.',
      },
    ],
  },
  {
    id: 'statistik', einheit: 'Profi-Werkzeuge', titel: 'Statistik-Grundlagen', symbol: '📈',
    theorie: {
      warum: 'Ein Durchschnitt allein kann täuschen: Ein einziger Großauftrag hebt den Mittelwert, ohne dass das ganze Team besser verkauft. <b>Median</b> und <b>Standardabweichung</b> zeigen, wie die Werte wirklich verteilt sind.',
      syntax: '=MEDIAN(Bereich)',
      argumente: [
        ['MEDIAN', 'Der mittlere Wert der sortierten Daten. Ausreißer verschieben ihn kaum.'],
        ['STABW.S', 'Standardabweichung: wie stark die Werte typischerweise um den Mittelwert streuen (Stichprobe).'],
        ['Anteile', '<code>ZÄHLENWENN(…)/ANZAHL2(…)</code> ergibt den Anteil einer Gruppe als Dezimalzahl.'],
      ],
      beispiel: { formel: '=RUNDEN(STABW.S(B2:B11);1)', text: 'Streuung der Umsätze, auf eine Stelle gerundet. Klein = das Team ist ähnlich stark, groß = große Unterschiede.' },
      fehler: [
        'Nur den Mittelwert berichten, obwohl es Ausreißer gibt → dann zusätzlich den Median angeben.',
        'STABW.N statt STABW.S: .N ist für die vollständige Grundgesamtheit, .S für Stichproben. Im Zweifel .S.',
        'Anteile als Prozent tippen: Excel rechnet mit 0,4, das %-Format macht daraus 40 %.',
      ],
      praxis: 'Typischer Auftragswert (Median statt Ausreißer-Mittelwert), Schwankung der Monatsumsätze, Anteil Onlinekunden, Kennzahlen für Management-Berichte.',
    },
    aufgaben: [
      {
        text: 'Was ist der <b>Median</b> der Abschlüsse? Ergebnis in <b>G2</b>.',
        tabelle: team('Median Abschlüsse'), ziel: 'G2', loesung: '=MEDIAN(F2:F11)', muss: ['MEDIAN'],
        tipp: '<code>=MEDIAN(F2:F11)</code>',
        erklaerung: 'Sortiert: 4, 5, 6, 7, <b>9, 10</b>, 11, 12, 15, 17. Bei 10 Werten liegt die Mitte zwischen dem 5. und 6. Wert: (9 + 10) ÷ 2 = <b>9,5</b>. Der Mittelwert ist 9,6, also fast gleich: keine starken Ausreißer.',
      },
      {
        text: 'Was ist der Median der <b>Kundenkontakte</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('Median Kontakte'), ziel: 'G2', loesung: '=MEDIAN(E2:E11)', muss: ['MEDIAN'],
        tipp: '<code>=MEDIAN(E2:E11)</code>',
        erklaerung: '(108 + 118) ÷ 2 = <b>113</b>. Der Mittelwert liegt mit 116,2 etwas höher, weil ein paar Personen sehr viele Kontakte haben.',
      },
      {
        text: 'Durchschnittlicher Umsatz, auf <b>1 Nachkommastelle</b> gerundet. Ergebnis in <b>G2</b>.',
        tabelle: team('Ø Umsatz'), ziel: 'G2', loesung: '=RUNDEN(MITTELWERT(B2:B11);1)', muss: ['RUNDEN', 'MITTELWERT'],
        tipp: 'MITTELWERT in RUNDEN einpacken.',
        erklaerung: '<b>63,2</b> Tsd €. Im Bericht schreibt man typischerweise „63,2 ± 20,3“, also Mittelwert und Standardabweichung. Die kommt in der nächsten Aufgabe.',
      },
      {
        text: 'Standardabweichung der Umsätze, auf <b>1 Nachkommastelle</b>. Ergebnis in <b>G2</b>.',
        tabelle: team('Streuung Umsatz'), ziel: 'G2', loesung: '=RUNDEN(STABW.S(B2:B11);1)', muss: ['RUNDEN', 'STABW.S'],
        tipp: '<code>=RUNDEN(STABW.S(B2:B11);1)</code>',
        erklaerung: '<b>20,3</b> Tsd €. Faustregel: Rund zwei Drittel der Werte liegen innerhalb von Mittelwert ± Standardabweichung, hier also etwa zwischen 43 und 83 Tsd €.',
      },
      {
        text: 'Wie groß ist der <b>Anteil</b> des Onlinevertriebs? Ergebnis in <b>G2</b> (als Dezimalzahl).',
        tabelle: team('Anteil online'), ziel: 'G2', loesung: '=ZÄHLENWENN(C2:C11;"online")/ANZAHL2(C2:C11)', muss: ['ZÄHLENWENN', 'ANZAHL2'],
        tipp: 'Teil durch Ganzes: <code>=ZÄHLENWENN(C2:C11;"online")/ANZAHL2(C2:C11)</code>.',
        erklaerung: '5 ÷ 10 = <b>0,5</b>, also 50 %. Mit ANZAHL2 statt einer festen 10 passt sich der Nenner an, wenn neue Personen dazukommen.',
      },
      {
        text: 'Wie groß ist der Anteil von Region <b>West</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('Anteil West'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"West")/ANZAHL2(D2:D11)', muss: ['ZÄHLENWENN', 'ANZAHL2'],
        tipp: 'Gleicher Aufbau, Spalte D.',
        erklaerung: '3 ÷ 10 = <b>0,3</b> = 30 % der Personen, aber 44 von 96 Abschlüssen. Personalanteil und Ergebnisanteil zu vergleichen ist eine typische Controlling-Frage.',
      },
      {
        text: 'Was ist der Median der <b>Umsätze</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('Median Umsatz'), ziel: 'G2', loesung: '=MEDIAN(B2:B11)', muss: ['MEDIAN'],
        tipp: '<code>=MEDIAN(B2:B11)</code>',
        erklaerung: '(62 + 69) ÷ 2 = <b>65,5</b> Tsd €. Hier liegt der Median über dem Mittelwert (63,2): Ein paar schwache Umsätze ziehen den Durchschnitt nach unten.',
      },
      {
        text: 'Standardabweichung der <b>Kundenkontakte</b>, auf 1 Nachkommastelle. Ergebnis in <b>G2</b>.',
        tabelle: team('Streuung Kontakte'), ziel: 'G2', loesung: '=RUNDEN(STABW.S(E2:E11);1)', muss: ['RUNDEN', 'STABW.S'],
        tipp: '<code>=RUNDEN(STABW.S(E2:E11);1)</code>',
        erklaerung: '<b>30,2</b> Kontakte. Also 116,2 ± 30,2. Die Arbeitsweisen im Team unterscheiden sich deutlich.',
      },
      {
        text: 'Durchschnittliche Abschlüsse, auf 1 Nachkommastelle. Ergebnis in <b>G2</b>.',
        tabelle: team('Ø Abschlüsse'), ziel: 'G2', loesung: '=RUNDEN(MITTELWERT(F2:F11);1)', muss: ['RUNDEN', 'MITTELWERT'],
        tipp: 'MITTELWERT über Spalte F, dann runden.',
        erklaerung: '96 ÷ 10 = <b>9,6</b> Abschlüsse. Fast identisch mit dem Median (9,5): Die Verteilung ist recht symmetrisch.',
      },
      {
        text: 'Wie groß ist der Anteil von Region <b>Nord</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('Anteil Nord'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"Nord")/ANZAHL2(D2:D11)', muss: ['ZÄHLENWENN', 'ANZAHL2'],
        tipp: 'Gleicher Aufbau wie eben.',
        erklaerung: '4 ÷ 10 = <b>0,4</b> = 40 %. Nord, Süd und West zusammen ergeben 0,4 + 0,3 + 0,3 = 1. Ein guter Selbsttest.',
      },
    ],
  },
  {
    id: 'verteilung', einheit: 'Profi-Werkzeuge', titel: 'Verteilung & Zusammenhang', symbol: '📊',
    theorie: {
      warum: 'Wo liegen die mittleren 50 % der Verkäufer? Wie hoch ist der zweitbeste Umsatz? Hängen Kundenkontakte und Umsatz zusammen? Quartile, Rangfunktionen und die Korrelation beantworten solche Fragen, die ein Mittelwert nicht beantworten kann.',
      syntax: '=QUARTILE.INKL(Bereich;Quart)',
      argumente: [
        ['QUARTILE.INKL(Bereich;1/2/3)', 'Q1: 25 % liegen darunter, Q2 = Median, Q3: 75 % liegen darunter. Q3 − Q1 = Interquartilsabstand.'],
        ['QUANTIL.INKL(Bereich;p)', 'Beliebige Grenze, z. B. 0,9 für die oberen 10 %.'],
        ['KGRÖSSTE / KKLEINSTE(Bereich;k)', 'Der k-größte bzw. k-kleinste Wert: Platz 2, Platz 3 …'],
        ['KORREL(Bereich1;Bereich2)', 'Korrelation r zwischen −1 und +1: Wie stark hängen zwei Spalten zusammen?'],
      ],
      beispiel: { formel: '=KORREL(B2:B11;F2:F11)', text: 'Je näher r an +1, desto eher gilt: mehr Abschlüsse, mehr Umsatz. Bei r ≈ 0 gibt es keinen linearen Zusammenhang.' },
      fehler: [
        'Korrelation ist keine Ursache: Viele Kontakte und viel Umsatz können beide an der Region liegen.',
        'QUARTILE.INKL und .EXKL rechnen leicht unterschiedlich. Im Bericht angeben, welche Variante genutzt wurde.',
        'KGRÖSSTE mit k = 1 ist einfach MAX. Bei gleichen Werten zählt jeder Wert einzeln.',
      ],
      praxis: 'Leistungsbänder im Vertrieb (Quartile), Top-3-Kunden (KGRÖSSTE), Preisgrenzen der teuersten 10 % (QUANTIL), Zusammenhang von Werbebudget und Umsatz (KORREL).',
    },
    aufgaben: [
      {
        text: 'Wie hoch ist das <b>untere Quartil</b> (Q1) der Abschlüsse? Ergebnis in <b>G2</b>.',
        tabelle: team('Q1 Abschlüsse'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;1)', muss: ['QUARTILE.INKL'],
        tipp: '<code>=QUARTILE.INKL(F2:F11;1)</code>',
        erklaerung: '<b>6,25</b>. Ein Viertel des Teams schließt weniger ab. Excel liegt mit dem Quartil zwischen zwei Werten (6 und 7) und rechnet anteilig dazwischen.',
      },
      {
        text: 'Und das <b>obere Quartil</b> (Q3)? Ergebnis in <b>G2</b>.',
        tabelle: team('Q3 Abschlüsse'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;3)', muss: ['QUARTILE.INKL'],
        tipp: 'Das zweite Argument ist jetzt 3.',
        erklaerung: '<b>11,75</b>. Die mittleren 50 % des Teams schließen also zwischen 6,25 und 11,75 Aufträge ab.',
      },
      {
        text: 'Berechne den <b>Interquartilsabstand</b> (Q3 − Q1) der Abschlüsse. Ergebnis in <b>G2</b>.',
        tabelle: team('IQR Abschlüsse'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;3)-QUARTILE.INKL(F2:F11;1)', muss: ['QUARTILE.INKL'],
        tipp: 'Zwei QUARTILE.INKL voneinander abziehen.',
        erklaerung: '11,75 − 6,25 = <b>5,5</b>. Der IQR ist ein robustes Streuungsmaß: Ein einzelner Ausreißer nach oben ändert ihn kaum, die Standardabweichung dagegen stark.',
      },
      {
        text: 'Wie viele Kontakte hat die Person auf <b>Platz 2</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('2. meiste Kontakte'), ziel: 'G2', loesung: '=KGRÖSSTE(E2:E11;2)', muss: ['KGRÖSSTE'],
        tipp: '<code>=KGRÖSSTE(E2:E11;2)</code>',
        erklaerung: '<b>152</b> (Conrad), nach Fuchs mit 160. Mit KGRÖSSTE(…;1), (…;2), (…;3) baust du schnell eine Top-3-Liste.',
      },
      {
        text: 'Wie hoch ist der <b>drittniedrigste</b> Umsatz? Ergebnis in <b>G2</b>.',
        tabelle: team('3.-niedrigster Umsatz'), ziel: 'G2', loesung: '=KKLEINSTE(B2:B11;3)', muss: ['KKLEINSTE'],
        tipp: '<code>=KKLEINSTE(B2:B11;3)</code>',
        erklaerung: '<b>48</b> Tsd € (Becker). Sortiert: 31, 36, 48 … KKLEINSTE zählt von unten.',
      },
      {
        text: 'Welchen Umsatz erreichen nur die besten 10 %? Berechne die <b>90-%-Grenze</b>. Ergebnis in <b>G2</b>.',
        tabelle: team('90-%-Grenze Umsatz'), ziel: 'G2', loesung: '=QUANTIL.INKL(B2:B11;0,9)', muss: ['QUANTIL.INKL'],
        tipp: '0,9 steht für 90 %: <code>=QUANTIL.INKL(B2:B11;0,9)</code>.',
        erklaerung: '<b>85,6</b> Tsd €. 90 % des Teams liegen darunter. So legst du z. B. eine Grenze für einen Spitzenbonus fest.',
      },
      {
        text: 'Hängen Umsatz und Abschlüsse zusammen? Berechne die <b>Korrelation</b>, auf 2 Nachkommastellen. Ergebnis in <b>G2</b>.',
        tabelle: team('r Umsatz/Abschlüsse'), ziel: 'G2', loesung: '=RUNDEN(KORREL(B2:B11;F2:F11);2)', muss: ['KORREL', 'RUNDEN'],
        tipp: '<code>=RUNDEN(KORREL(B2:B11;F2:F11);2)</code>',
        erklaerung: 'r = <b>0,88</b>, ein starker positiver Zusammenhang: Wer mehr abschließt, macht mehr Umsatz. Wenig überraschend, aber ein guter Plausibilitätscheck der Daten.',
      },
      {
        text: 'Und Umsatz und <b>Kundenkontakte</b>? Korrelation auf 2 Nachkommastellen. Ergebnis in <b>G2</b>.',
        tabelle: team('r Umsatz/Kontakte'), ziel: 'G2', loesung: '=RUNDEN(KORREL(B2:B11;E2:E11);2)', muss: ['KORREL', 'RUNDEN'],
        tipp: 'Zweiter Bereich ist jetzt Spalte E.',
        erklaerung: 'r = <b>0,22</b>, nur ein schwacher Zusammenhang. Mehr Kontakte allein bringen kaum mehr Umsatz. Entscheidend ist, wie gut die Gespräche laufen. Eine wertvolle Erkenntnis für die Vertriebsleitung.',
      },
      {
        text: 'Wie viele Kontakte hat die Person auf <b>Platz 3</b>? Ergebnis in <b>G2</b>.',
        tabelle: team('3. meiste Kontakte'), ziel: 'G2', loesung: '=KGRÖSSTE(E2:E11;3)', muss: ['KGRÖSSTE'],
        tipp: '<code>=KGRÖSSTE(E2:E11;3)</code>',
        erklaerung: '<b>144</b> (Jansen). Top 3 nach Kontakten: Fuchs 160, Conrad 152, Jansen 144.',
      },
      {
        text: 'Berechne das <b>2. Quartil</b> der Abschlüsse. Ergebnis in <b>G2</b>.',
        tabelle: team('Q2 Abschlüsse'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;2)', muss: ['QUARTILE.INKL'],
        tipp: 'Zweites Argument 2.',
        erklaerung: '<b>9,5</b>, genau der Median aus der letzten Lektion. Das 2. Quartil <b>ist</b> der Median, nur anders berechnet.',
      },
      {
        text: 'Unter welchem Wert liegen die <b>schwächsten 10 %</b> der Abschlüsse? Ergebnis in <b>G2</b>.',
        tabelle: team('10-%-Grenze Abschlüsse'), ziel: 'G2', loesung: '=QUANTIL.INKL(F2:F11;0,1)', muss: ['QUANTIL.INKL'],
        tipp: '0,1 für 10 %.',
        erklaerung: '<b>4,9</b> Abschlüsse. Nur Dietz (4) liegt darunter. Solche Grenzen helfen, früh zu erkennen, wer Unterstützung braucht.',
      },
    ],
  },
];

return LEKTIONEN;
})();
