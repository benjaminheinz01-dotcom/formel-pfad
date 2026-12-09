// Thema „Alltag“ – Beispiele aus Haushalt, Einkauf, Urlaub, Kurs. Gleiche Lektions-IDs und Aufgabenreihenfolge wie alle Themen (Fortschritt wird geteilt).
var THEMEN = THEMEN || {};
THEMEN.alltag = (function () {
// lektionen.js – der INHALT des Trainers. Neue Lektionen einfach hier ergänzen.
//
// Aufbau einer Lektion:
//   einheit   – Abschnitt auf dem Lernpfad
//   theorie   – Lernkarte vor der Lektion: warum, syntax, argumente, beispiel, fehler, praxis
//   aufgaben  – Liste von Aufgaben:
//     text       – Auftrag
//     tabelle    – Zeilen ab A1 ('' = leere Zelle; "TT.MM.JJJJ" wird als Datum erkannt)
//     ziel       – Zielzelle ('G2') oder Spalte zum Ausfüllen nach unten ('E2:E11')
//     loesung    – Musterformel; das erwartete Ergebnis berechnet die Engine selbst
//     muss       – Funktionen, die benutzt werden müssen (sonst könnte man das Ergebnis abtippen)
//     tipp, erklaerung
//
// WICHTIG für die Wiederholung: Jede Aufgabe wird über „Lektions-id + Position“ gespeichert.
// Neue Aufgaben deshalb am ENDE einer Lektion anfügen, sonst verrutscht der Lernstand.
//
// Zielgruppe: alle, die Excel im Alltag, im Studium oder im Job brauchen – Beispiele aus dem Alltag.

// Erfundener Abendkurs mit 10 Teilnehmenden (keine echten Personen)
const KURS_KOPF = ['Name', 'Punkte', 'Geschlecht', 'Gruppe', 'Lernzeit (min)', 'Abgaben'];
const KURS = [
  ['Anna', 72, 'w', 'A', 95, 8],
  ['Ben', 45, 'm', 'B', 120, 6],
  ['Clara', 81, 'w', 'C', 150, 14],
  ['David', 34, 'm', 'A', 70, 4],
  ['Emma', 67, 'w', 'B', 110, 9],
  ['Felix', 58, 'm', 'C', 165, 12],
  ['Greta', 77, 'w', 'A', 85, 10],
  ['Hannes', 29, 'm', 'B', 130, 5],
  ['Ilyas', 63, 'm', 'A', 90, 7],
  ['Jana', 88, 'w', 'C', 140, 16],
];
// Spalten: Punkte im Abschlusstest (von 100) · Gruppe A/B/C · Lernzeit pro Woche · Anzahl abgegebener Übungen
// Kurstabelle + eine Ergebnisspalte G mit Überschrift
function kurs(ueberschrift, anpassen) {
  const t = [[...KURS_KOPF, ueberschrift], ...KURS.map(z => [...z])];
  if (anpassen) anpassen(t);
  return t;
}
// Nur die ersten 4 Spalten + neue Spalte E
function kursKurz(ueberschrift) {
  return [[...KURS_KOPF.slice(0, 4), ueberschrift], ...KURS.map(z => z.slice(0, 4))];
}

const LEKTIONEN = [
  // ================= EINHEIT 1: GRUNDLAGEN =================
  {
    id: 'formeln', einheit: 'Grundlagen', titel: 'Erste Formeln', symbol: '✏️',
    theorie: {
      warum: 'Eine Formel macht aus Excel einen Taschenrechner, der <b>mitdenkt</b>: Statt Zahlen abzutippen, verweist du auf Zellen. Ändert sich ein Wert, etwa ein Preis oder eine Stundenzahl, rechnet Excel alles automatisch neu.',
      syntax: '=A2-B2',
      argumente: [
        ['=', 'Jede Formel beginnt mit einem Gleichheitszeichen. Ohne = hält Excel deine Eingabe für Text.'],
        ['A2', 'Ein <b>Zellbezug</b>: Spalte A, Zeile 2. Excel holt sich den Wert, der dort steht.'],
        ['+ − * / ^', 'Plus, minus, mal, geteilt, hoch. Es gilt Punkt vor Strich, ^ kommt noch davor. Klammern ( ) gehen immer zuerst.'],
      ],
      beispiel: { formel: '=A2/B2^2', text: 'BMI: Gewicht in A2 geteilt durch Größe in B2 zum Quadrat. Excel rechnet zuerst B2^2, dann die Division.' },
      fehler: [
        'Das <b>=</b> vergessen → Excel zeigt die Formel als Text an.',
        'Zahlen abtippen (<code>=64+23</code>) statt Bezüge zu nutzen → das Ergebnis aktualisiert sich nicht, wenn sich die Werte ändern.',
        '<code>=A2+B2/2</code> statt <code>=(A2+B2)/2</code> → Punkt vor Strich, Excel teilt nur B2 durch 2.',
      ],
      praxis: 'Haushaltsbuch, Nebenkosten aufteilen, Preise vergleichen, Arbeitszeit abrechnen: Überall, wo du sonst den Taschenrechner nimmst, ist eine Formel besser, weil sie nachvollziehbar bleibt.',
    },
    aufgaben: [
      {
        text: 'Ganz einfach anfangen: Du warst im Supermarkt und in der Drogerie. Berechne in <b>C2</b> die Gesamtausgaben.',
        tabelle: [['Supermarkt (€)', 'Drogerie (€)', 'Gesamt (€)'], [64, 23, '']],
        ziel: 'C2', loesung: '=A2+B2',
        tipp: 'Tippe <code>=</code>, klicke auf A2, tippe <code>+</code>, klicke auf B2. Dann Enter.',
        erklaerung: 'Deine erste Formel! Sie besteht aus drei Teilen: dem <b>=</b> (jetzt kommt eine Rechnung), den <b>Zellbezügen</b> A2 und B2 (nimm, was dort steht) und dem <b>Operator</b> + (was damit passieren soll). Statt die Bezüge zu tippen, kannst du in Excel einfach auf die Zellen klicken, genau wie hier.',
      },
      {
        text: 'Ein Paar Schuhe ist im Angebot. Berechne in <b>C2</b>, wie viel du sparst (alter Preis minus neuer Preis).',
        tabelle: [['alter Preis (€)', 'Angebot (€)', 'Ersparnis (€)'], [120, 89, '']],
        ziel: 'C2', loesung: '=A2-B2',
        tipp: 'Tippe <code>=</code>, klicke auf A2, tippe <code>-</code>, klicke auf B2.',
        erklaerung: 'Du hast nicht „120 minus 89“ gerechnet, sondern „<b>was in A2 steht</b> minus <b>was in B2 steht</b>“. Ändert sich der Angebotspreis, passt sich C2 sofort an. Probier es in echtem Excel aus: Wert ändern, Ergebnis springt mit.',
      },
      {
        text: 'Minijob-Abrechnung: Berechne in <b>C2</b> den Verdienst (Stunden mal Stundenlohn).',
        tabelle: [['Stunden', 'Stundenlohn (€)', 'Verdienst (€)'], [38.5, 14, '']],
        ziel: 'C2', loesung: '=A2*B2',
        tipp: '„Mal“ schreibt man in Excel mit einem Sternchen: <code>*</code>.',
        erklaerung: 'In Excel gibt es kein × und kein ·, sondern <code>*</code> für mal und <code>/</code> für geteilt. 38,5 × 14 = 539 €. Achtung beim deutschen Excel: Kommazahlen schreibst du mit <b>Komma</b> (38,5) in die Zelle. In Formeln trennt das Komma aber nichts, dafür gibt es später das Semikolon.',
      },
      {
        text: 'Du hast zwei Tests geschrieben. Berechne in <b>C2</b> den Durchschnitt der beiden Punktzahlen.',
        tabelle: [['Test 1 (Punkte)', 'Test 2 (Punkte)', 'Durchschnitt'], [78, 64, '']],
        ziel: 'C2', loesung: '=(A2+B2)/2',
        tipp: 'Erst addieren, dann durch 2 teilen. Damit Excel zuerst addiert, brauchst du <b>Klammern</b>: <code>=(A2+B2)/2</code>.',
        erklaerung: 'Ohne Klammern rechnet Excel <b>Punkt vor Strich</b>: <code>=A2+B2/2</code> wäre 78 + 32 = 110, ein klassischer Fehler, der keine Fehlermeldung erzeugt! Mit Klammern: (78 + 64) ÷ 2 = 71. Merksatz: <b>Im Zweifel Klammern setzen</b>, das schadet nie.',
      },
      {
        text: 'Berechne in <b>C2</b> den BMI: Gewicht geteilt durch Größe zum Quadrat.',
        tabelle: [['Gewicht (kg)', 'Größe (m)', 'BMI'], [82, 1.8, '']],
        ziel: 'C2', loesung: '=A2/B2^2',
        tipp: '„Hoch“ schreibt man mit <code>^</code>. Also <code>B2^2</code>.',
        erklaerung: 'Excel rechnet in dieser Reihenfolge: <b>Klammern → ^ → * und / → + und −</b>. Deshalb wird <code>B2^2</code> zuerst ausgerechnet (3,24) und dann 82 durch 3,24 geteilt. Wenn du unsicher bist, setz Klammern: <code>=A2/(B2^2)</code> ist gleich und besser lesbar.',
      },
      {
        text: 'Jetzt für die ganze Familie: Schreib die BMI-Formel in <b>C2</b>. Sie wird automatisch bis C6 nach unten kopiert (wie beim Ziehen am Ausfüllkästchen).',
        tabelle: [['Gewicht (kg)', 'Größe (m)', 'BMI'], [82, 1.8, ''], [64, 1.68, ''], [95, 1.85, ''], [58, 1.62, ''], [110, 1.79, '']],
        ziel: 'C2:C6', loesung: '=A2/B2^2',
        tipp: 'Die gleiche Formel wie eben. Achte darauf, dass sie sich auf Zeile 2 bezieht.',
        erklaerung: 'Das ist der eigentliche Zaubertrick von Excel: Beim Kopieren nach unten <b>wandern die Bezüge mit</b>. In C3 steht automatisch <code>=A3/B3^2</code>, in C4 <code>=A4/B4^2</code> usw. Das nennt man <b>relative Bezüge</b>. In Excel: Zelle markieren und das kleine Quadrat unten rechts nach unten ziehen, oder doppelklicken.',
      },
      {
        text: 'Wie stark sind die Preise gestiegen? Berechne in <b>C2</b> die <b>prozentuale Veränderung</b> (neu minus alt, geteilt durch alt). Wird bis C4 kopiert.',
        tabelle: [['Preis 2025 (€)', 'Preis 2026 (€)', 'Änderung'], [1.29, 1.49, ''], [3.5, 3.99, ''], [12.9, 11.9, '']],
        ziel: 'C2:C4', loesung: '=(B2-A2)/A2',
        tipp: 'Die Differenz muss in Klammern: <code>=(B2-A2)/A2</code>.',
        erklaerung: 'Zeile 2: (1,49 − 1,29) ÷ 1,29 ≈ 0,155, also <b>+15,5 %</b>. Zeile 4 ist negativ (−7,8 %): Dieser Artikel wurde billiger. In Excel stellst du das mit dem Prozentformat dar (<b>Cmd+Shift+5</b>). Hier kommt alles zusammen: Klammern, Punkt vor Strich und relative Bezüge beim Kopieren.',
      },
      {
        text: 'Monatsbilanz: Einnahmen minus Ausgaben. Berechne sie in <b>C2</b> (wird bis C4 kopiert).',
        tabelle: [['Einnahmen (€)', 'Ausgaben (€)', 'Bilanz (€)'], [2500, 1800, ''], [1900, 2200, ''], [3100, 2600, '']],
        ziel: 'C2:C4', loesung: '=A2-B2',
        tipp: '<code>=A2-B2</code>',
        erklaerung: '+700, −300, +500 €. Ein Minus (zweiter Monat) zeigt Excel einfach mit Vorzeichen an. In Excel könntest du negative Werte mit „Bedingter Formatierung“ automatisch rot färben.',
      },
      {
        text: 'Kosten teilen: Rechnung geteilt durch Anzahl Personen. Ergebnis in <b>C2</b>.',
        tabelle: [['Rechnung (€)', 'Personen', 'pro Person (€)'], [1000, 8, ''], [500, 6, '']],
        ziel: 'C2:C3', loesung: '=A2/B2',
        tipp: 'Geteilt schreibt man mit <code>/</code>.',
        erklaerung: '125 € und 83,33 € pro Person. Krumme Ergebnisse zeigt Excel mit vielen Nachkommastellen. Wie man rundet, lernst du in der Lektion „Runden“.',
      },
      {
        text: 'Vereinsfeier: 80 Gäste zahlen je 15 € Eintritt, 450 € sind schon eingegangen. Wie viel steht <b>noch aus</b>? Ergebnis in <b>D2</b>.',
        tabelle: [['Gäste', 'Eintritt (€)', 'schon bezahlt (€)', 'offen (€)'], [80, 15, 450, '']],
        ziel: 'D2', loesung: '=A2*B2-C2',
        tipp: 'Punkt vor Strich hilft hier: <code>=A2*B2-C2</code> rechnet zuerst die Multiplikation.',
        erklaerung: '80 × 15 = 1200 €, minus 450 = <b>750 €</b>. Klammern sind hier nicht nötig, weil Excel ohnehin zuerst multipliziert. <code>=(A2*B2)-C2</code> wäre aber genauso richtig und manchmal lesbarer.',
      },
      {
        text: 'Retourenquote im Onlineshop: Rücksendungen geteilt durch Bestellungen. Ergebnis in <b>C2</b>.',
        tabelle: [['Rücksendungen', 'Bestellungen', 'Quote'], [12, 150, '']],
        ziel: 'C2', loesung: '=A2/B2',
        tipp: 'Anteil = Teil ÷ Ganzes.',
        erklaerung: '12 ÷ 150 = <b>0,08</b> = 8 %. Excel rechnet Anteile immer als Dezimalzahl, das Prozentzeichen ist nur Formatierung (<b>Cmd+Shift+5</b>).',
      },
    ],
  },
  {
    id: 'funktionen', einheit: 'Grundlagen', titel: 'Grundfunktionen', symbol: '➕',
    theorie: {
      warum: 'Funktionen sind fertige Rechenwerkzeuge für <b>ganze Bereiche</b>. Statt <code>=E2+E3+E4+…+E11</code> schreibst du einfach <code>=SUMME(E2:E11)</code>. Das ist kürzer, weniger fehleranfällig und funktioniert auch bei 1000 Zeilen.',
      syntax: '=FUNKTION(Bereich)',
      argumente: [
        ['FUNKTION', 'Der Name, z. B. SUMME, MITTELWERT, MIN, MAX, ANZAHL. Englisches Excel: SUM, AVERAGE, MIN, MAX, COUNT.'],
        ['( )', 'In die Klammern kommen die <b>Argumente</b>, also womit gerechnet wird.'],
        ['E2:E11', 'Ein <b>Bereich</b>: alle Zellen von E2 bis E11. Der Doppelpunkt heißt „bis“.'],
      ],
      beispiel: { formel: '=MITTELWERT(B2:B11)', text: 'Durchschnittliche Punktzahl aller 10 Kursteilnehmenden: Excel addiert die 10 Werte und teilt durch 10.' },
      fehler: [
        'Bereich zu kurz gewählt (z. B. <code>B2:B10</code> statt <code>B2:B11</code>) → eine Person fehlt, und Excel warnt nicht!',
        'Überschrift mit im Bereich (<code>B1:B11</code>) → bei SUMME egal (Text wird ignoriert), aber bei ANZAHL2 zählt sie mit.',
        'Fehlende Werte als 0 eintragen → verfälscht den Mittelwert. Leer lassen oder „k.A.“ schreiben.',
      ],
      praxis: 'Monatsausgaben summieren, Durchschnittsnote berechnen, höchsten Stromverbrauch finden, Teilnehmende zählen: Diese fünf Funktionen brauchst du in fast jeder Tabelle.',
    },
    aufgaben: [
      {
        text: 'Wie viele Minuten haben alle zusammen pro Woche gelernt? Berechne in <b>G2</b> die Summe der Lernzeit.',
        tabelle: kurs('Lernzeit gesamt'), ziel: 'G2', loesung: '=SUMME(E2:E11)', muss: ['SUMME'],
        tipp: '<code>=SUMME(E2:E11)</code>. Die Lernzeit steht in Spalte E. Klick auf E2, dann Shift+Klick auf E11.',
        erklaerung: '1155 Minuten. SUMME addiert alle Zahlen im Bereich und <b>überspringt</b> Text und leere Zellen. In Excel geht SUMME besonders schnell: Zelle unter der Spalte markieren und <b>Cmd+Shift+T</b> drücken (Windows: Alt+=).',
      },
      {
        text: 'Wie viele Punkte wurden im Test im Durchschnitt erreicht? Berechne in <b>G2</b> den Mittelwert.',
        tabelle: kurs('Ø Punkte'), ziel: 'G2', loesung: '=MITTELWERT(B2:B11)', muss: ['MITTELWERT'],
        tipp: '<code>=MITTELWERT(B2:B11)</code>',
        erklaerung: '61,4 Punkte. MITTELWERT = Summe geteilt durch Anzahl. Wichtig: Leere Zellen zählt Excel <b>nicht</b> mit. Das ist richtig so, eine 0 würde den Schnitt verfälschen.',
      },
      {
        text: 'Wer hat die <b>meisten</b> Übungen abgegeben? Zeige in <b>G2</b> die höchste Anzahl.',
        tabelle: kurs('Max. Abgaben'), ziel: 'G2', loesung: '=MAX(F2:F11)', muss: ['MAX'],
        tipp: '<code>=MAX(F2:F11)</code>',
        erklaerung: '16 Abgaben. MAX und MIN sind auch gute <b>Plausibilitätschecks</b>: Steht bei MAX plötzlich 160, ist wahrscheinlich ein Tippfehler in der Tabelle.',
      },
      {
        text: 'Bei manchen fehlt die Lernzeit. Für wie viele Personen ist sie <b>eingetragen</b> (als Zahl)? Ergebnis in <b>G2</b>.',
        tabelle: kurs('eingetragen', t => { t[4][4] = ''; t[7][4] = 'k.A.'; }), ziel: 'G2', loesung: '=ANZAHL(E2:E11)', muss: ['ANZAHL'],
        tipp: 'ANZAHL zählt nur Zellen mit <b>Zahlen</b>.',
        erklaerung: '8 von 10. Bei David ist die Zelle leer, bei Greta steht „k.A.“ (Text). Beides zählt ANZAHL nicht. So siehst du sofort, wie viele Werte fehlen.',
      },
      {
        text: 'Was war die <b>niedrigste</b> Punktzahl? Ergebnis in <b>G2</b>.',
        tabelle: kurs('niedrigste'), ziel: 'G2', loesung: '=MIN(B2:B11)', muss: ['MIN'],
        tipp: '<code>=MIN(B2:B11)</code>',
        erklaerung: '29 Punkte (Hannes). Zusammen mit MAX beschreibst du so die Spannweite deiner Daten: „Punkte 29–88“.',
      },
      {
        text: 'Wie groß ist die <b>Spannweite</b> der Punkte (höchste minus niedrigste)? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Spannweite Punkte'), ziel: 'G2', loesung: '=MAX(B2:B11)-MIN(B2:B11)', muss: ['MAX', 'MIN'],
        tipp: 'Zwei Funktionen in einer Formel: <code>=MAX(B2:B11)-MIN(B2:B11)</code>.',
        erklaerung: '88 − 29 = <b>59</b> Punkte. Funktionen lassen sich wie Zahlen verrechnen. Excel berechnet erst beide Funktionen, dann die Differenz.',
      },
      {
        text: 'Wie viele Personen stehen auf der Liste? Zähle die <b>Namen</b> in Spalte A. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Anzahl Personen'), ziel: 'G2', loesung: '=ANZAHL2(A2:A11)', muss: ['ANZAHL2'],
        tipp: 'Namen sind Text, ANZAHL würde 0 ergeben. <code>ANZAHL2</code> zählt alle nicht leeren Zellen.',
        erklaerung: '10 Personen. Merke: <b>ANZAHL</b> = nur Zahlen, <b>ANZAHL2</b> = alles, was nicht leer ist. Dein „n“ zählst du am besten über eine Spalte, die immer ausgefüllt ist, wie hier die Namen.',
      },
      {
        text: 'Wie viele Übungen wurden <b>insgesamt</b> abgegeben? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Abgaben gesamt'), ziel: 'G2', loesung: '=SUMME(F2:F11)', muss: ['SUMME'],
        tipp: 'Abgaben stehen in Spalte F.',
        erklaerung: '<b>91</b> Abgaben. Solche Summen sind die Grundlage für Anteile, z. B. „Wer hat wie viel Prozent aller Abgaben gemacht?“',
      },
      {
        text: 'Wie lange wurde pro Woche <b>im Durchschnitt</b> gelernt? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Ø Lernzeit'), ziel: 'G2', loesung: '=MITTELWERT(E2:E11)', muss: ['MITTELWERT'],
        tipp: '<code>=MITTELWERT(E2:E11)</code>',
        erklaerung: '<b>115,5</b> Minuten. Zur Kontrolle: SUMME (1155) geteilt durch ANZAHL (10) ergibt dasselbe.',
      },
      {
        text: 'Wie groß ist die <b>Spannweite</b> der Lernzeit? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Spannweite Lernzeit'), ziel: 'G2', loesung: '=MAX(E2:E11)-MIN(E2:E11)', muss: ['MAX', 'MIN'],
        tipp: 'Zwei Funktionen mit Minus dazwischen.',
        erklaerung: '165 − 70 = <b>95</b> Minuten. Oft gibt man „Min–Max“ an, also „70–165 min“.',
      },
      {
        text: 'Was ist die <b>kleinste</b> Anzahl an Abgaben? Ergebnis in <b>G2</b>.',
        tabelle: kurs('wenigste Abgaben'), ziel: 'G2', loesung: '=MIN(F2:F11)', muss: ['MIN'],
        tipp: '<code>=MIN(F2:F11)</code>',
        erklaerung: '<b>4</b> Abgaben (David, der auch die wenigste Lernzeit hat).',
      },
    ],
  },
  {
    id: 'bezuege', einheit: 'Grundlagen', titel: 'Bezüge fixieren', symbol: '📌',
    theorie: {
      warum: 'Beim Kopieren einer Formel wandern Bezüge mit. Meistens ist das praktisch. Manchmal soll aber eine Zelle <b>fest</b> bleiben, z. B. eine Gesamtsumme, ein Steuersatz oder ein Wechselkurs. Dafür gibt es das Dollarzeichen.',
      syntax: '=B2/$B$5',
      argumente: [
        ['B2', '<b>Relativ</b>: wandert beim Kopieren mit (B3, B4, …).'],
        ['$B$5', '<b>Absolut</b>: bleibt immer B5, egal wohin du kopierst.'],
        ['$B5 / B$5', '<b>Gemischt</b>: nur die Spalte bzw. nur die Zeile ist fixiert (für Fortgeschrittene).'],
      ],
      beispiel: { formel: '=B2/$B$5', text: 'Anteil jeder Zeile an der Gesamtsumme in B5. Kopiert nach unten wird daraus B3/$B$5, B4/$B$5 …' },
      fehler: [
        'Dollar vergessen → beim Kopieren rutscht der Bezug mit: <code>B3/B6</code> zeigt auf eine leere Zelle → <code>#DIV/0!</code>.',
        'Zu viele Dollar → <code>=$B$2/$B$5</code> ergibt in jeder Zeile dasselbe, weil auch B2 festhängt.',
        'In Excel auf dem Mac setzt <b>Cmd+T</b> die Dollarzeichen per Tastendruck (Windows: F4). Mehrmals drücken wechselt zwischen den Varianten.',
      ],
      praxis: 'Mehrwertsteuer, Wechselkurse, Stundenlohn, Sparziele, Anteile an einer Summe: Immer wenn viele Zeilen auf denselben Wert zugreifen, gehört dieser Wert in eine eigene Zelle mit <code>$</code>.',
    },
    aufgaben: [
      {
        text: 'Abstimmung fürs Teamessen: Berechne in <b>C2</b> den Anteil jeder Option an allen Stimmen (B5). Die Formel wird bis C4 kopiert.',
        tabelle: [['Essen', 'Stimmen', 'Anteil'], ['Pizza', 42, ''], ['Burger', 31, ''], ['Sushi', 17, ''], ['Gesamt', 90, '']],
        ziel: 'C2:C4', loesung: '=B2/$B$5',
        tipp: 'Die Gesamtzahl steht immer in B5, also fixieren: <code>$B$5</code>.',
        erklaerung: 'Pizza 0,47 · Burger 0,34 · Sushi 0,19. Ohne <code>$</code> stünde in C3 <code>=B3/B6</code>, und B6 ist leer → <code>#DIV/0!</code>. Mit <code>$B$5</code> zeigen alle Zeilen auf dieselbe Gesamtsumme.',
      },
      {
        text: 'Rechne die Lernzeit in <b>Stunden</b> um. Die 60 steht in <b>E2</b> und soll fest bleiben. Ergebnis in <b>B2</b>.',
        tabelle: [['Lernzeit (min)', 'in Stunden', '', '', 'Minuten pro Stunde'], [95, '', '', '', 60], [120, '', '', '', ''], [150, '', '', '', ''], [70, '', '', '', ''], [165, '', '', '', '']],
        ziel: 'B2:B6', loesung: '=A2/$E$2',
        tipp: '<code>=A2/$E$2</code>',
        erklaerung: '95 min = 1,58 h, 165 min = 2,75 h. Natürlich könntest du auch <code>/60</code> schreiben. Steht der Umrechnungswert aber in einer Zelle, ist sofort sichtbar, womit gerechnet wurde.',
      },
      {
        text: 'Abrechnung für drei Aushilfen: Stunden mal Stundenlohn. Der Stundenlohn steht in <b>D2</b>. Ergebnis in <b>B2</b>.',
        tabelle: [['Stunden', 'Lohn (€)', '', 'Stundenlohn (€)'], [70, '', '', 15], [82, '', '', ''], [55, '', '', '']],
        ziel: 'B2:B4', loesung: '=A2*$D$2',
        tipp: 'Der Stundenlohn ist für alle gleich, also <code>$D$2</code>.',
        erklaerung: '1050 €, 1230 €, 825 €. Steigt der Stundenlohn, änderst du nur D2, und alle Löhne passen sich an. Genau dafür lohnt sich ein eigener Wert mit Dollarzeichen.',
      },
      {
        text: 'Wie weit liegt jede Person vom Durchschnitt (E2) entfernt? Punkte minus Durchschnitt, Ergebnis in <b>C2</b>.',
        tabelle: [['Name', 'Punkte', 'Abweichung vom Ø', '', 'Ø Punkte'], ['Anna', 72, '', '', 59.8], ['Ben', 45, '', '', ''], ['Clara', 81, '', '', ''], ['David', 34, '', '', ''], ['Emma', 67, '', '', '']],
        ziel: 'C2:C6', loesung: '=B2-$E$2',
        tipp: '<code>=B2-$E$2</code>',
        erklaerung: 'Anna +12,2 · Ben −14,8 · Clara +21,2 · David −25,8 · Emma +7,2. Zusammen ergeben die Abweichungen genau 0. Das ist eine Eigenschaft des Mittelwerts und ein guter Selbsttest.',
      },
      {
        text: 'Welcher Anteil der gesamten Lernzeit entfällt auf jede Person? Ergebnis in <b>G2</b>, wird bis G11 kopiert.',
        tabelle: kurs('Anteil Lernzeit'), ziel: 'G2:G11', loesung: '=E2/SUMME($E$2:$E$11)', muss: ['SUMME'],
        tipp: 'Auch Bereiche in Funktionen kann man fixieren: <code>SUMME($E$2:$E$11)</code>.',
        erklaerung: 'Felix hat mit 165 von 1155 Minuten den größten Anteil (≈ 14 %). Ohne Dollarzeichen würde der Summenbereich beim Kopieren nach unten rutschen und immer weniger Personen enthalten.',
      },
      {
        text: 'Rechne Euro-Preise in <b>Dollar</b> um. Der Wechselkurs steht in <b>D2</b>. Ergebnis in <b>B2</b>.',
        tabelle: [['Preis (€)', 'Preis ($)', '', 'Kurs'], [82, '', '', 1.08], [64], [95]],
        ziel: 'B2:B4', loesung: '=A2*$D$2',
        tipp: 'Der Kurs bekommt Dollarzeichen: <code>$D$2</code>.',
        erklaerung: '88,56 · 69,12 · 102,60 $. Ohne <code>$</code> würde Excel in B3 nach D3 schauen. Die Zelle ist leer, also käme 0 heraus. Ändert sich der Kurs, passt du nur D2 an.',
      },
      {
        text: 'Wie viel Prozent deines Schrittziels (steht in <b>D2</b>) hast du erreicht? Ergebnis in <b>B2</b>.',
        tabelle: [['Schritte', '% vom Ziel', '', 'Tagesziel'], [8500, '', '', 10000], [12300], [10000]],
        ziel: 'B2:B4', loesung: '=A2/$D$2',
        tipp: '<code>=A2/$D$2</code>',
        erklaerung: '0,85 · 1,23 · 1, also 85 %, 123 % und genau 100 %. Willst du dein Ziel ändern, reicht eine neue Zahl in D2.',
      },
      {
        text: 'Welchen Anteil an allen Abgaben hat jede Person? Ergebnis in <b>G2</b>, wird bis G11 kopiert.',
        tabelle: kurs('Anteil Abgaben'), ziel: 'G2:G11', loesung: '=F2/SUMME($F$2:$F$11)', muss: ['SUMME'],
        tipp: 'Der Nenner (die Summe) muss fest bleiben: <code>SUMME($F$2:$F$11)</code>.',
        erklaerung: 'Jana hat mit 16 von 91 Abgaben den größten Anteil (≈ 17,6 %). Alle Anteile zusammen ergeben genau 1, also 100 %. Das ist ein guter Selbsttest.',
      },
    ],
  },
  {
    id: 'runden', einheit: 'Grundlagen', titel: 'Runden', symbol: '🎯',
    theorie: {
      warum: 'Excel rechnet intern mit 15 Stellen. Du willst aber „83,33 €“ sehen und nicht „83,3333333“. Mit den Rundungsfunktionen bestimmst du selbst, wie genau ein Ergebnis ist und ob auf- oder abgerundet wird.',
      syntax: '=RUNDEN(Zahl;Stellen)',
      argumente: [
        ['Zahl', 'Der Wert oder die Rechnung, die gerundet werden soll. Kann auch eine ganze Formel sein: <code>RUNDEN(A2/B2^2;1)</code>.'],
        ['Stellen', 'Wie viele Nachkommastellen: <b>0</b> = ganze Zahl, <b>1</b> = eine Stelle, <b>−1</b> = auf Zehner.'],
        ['ABRUNDEN / AUFRUNDEN', 'Gleicher Aufbau, aber immer Richtung null bzw. immer weg von null, egal was hinter dem Komma steht.'],
      ],
      beispiel: { formel: '=AUFRUNDEN(A2/B2;0)', text: '140 m² Wand ÷ 50 m² pro Farbeimer = 2,8 → du brauchst <b>3</b> Eimer. Bei 2,2 würde normales Runden 2 ergeben, und dann reicht die Farbe nicht.' },
      fehler: [
        'Zahlenformat statt RUNDEN: Das Format (Cmd+1) ändert nur die <b>Anzeige</b>. Excel rechnet im Hintergrund mit allen Stellen weiter. Summen gerundeter Anzeigen können deshalb „falsch“ aussehen.',
        'Ein Semikolon fehlt: <code>=RUNDEN(A2)</code> → im deutschen Excel ist das zweite Argument Pflicht.',
        'Zu früh runden: Erst am Ende runden, sonst summieren sich Rundungsfehler.',
      ],
      praxis: 'Preise auf Cent, Durchschnittsnoten auf eine Stelle, benötigte Packungen oder Eimer (AUFRUNDEN), volle Jahre oder Wochen (ABRUNDEN): Runden brauchst du ständig.',
    },
    aufgaben: [
      {
        text: 'Der BMI wurde mit vielen Nachkommastellen berechnet. Runde ihn in <b>B2</b> auf eine <b>ganze Zahl</b>.',
        tabelle: [['BMI roh', 'BMI gerundet'], [25.30864, '']],
        ziel: 'B2', loesung: '=RUNDEN(A2;0)', muss: ['RUNDEN'],
        tipp: '<code>=RUNDEN(A2;0)</code>. Die 0 heißt „keine Nachkommastelle“.',
        erklaerung: '25,30864 → <b>25</b>. Ab ,5 wird aufgerundet, darunter abgerundet (kaufmännisch). Das zweite Argument nach dem <b>Semikolon</b> sagt Excel, wie viele Stellen bleiben sollen.',
      },
      {
        text: 'Jetzt mit <b>einer Nachkommastelle</b>: Runde den BMI in <b>B2</b>.',
        tabelle: [['BMI roh', 'BMI (1 Stelle)'], [25.30864, '']],
        ziel: 'B2', loesung: '=RUNDEN(A2;1)', muss: ['RUNDEN'],
        tipp: 'Nur die Zahl hinter dem Semikolon ändert sich.',
        erklaerung: '25,30864 → <b>25,3</b>. Die zweite Stelle (0) entscheidet: kleiner als 5, also bleibt die 3.',
      },
      {
        text: 'Die Fahrzeit soll grob angegeben werden: <b>auf Zehner</b> gerundet. Ergebnis in <b>B2</b>.',
        tabelle: [['Fahrzeit (min)', 'gerundet'], [117, '']],
        ziel: 'B2', loesung: '=RUNDEN(A2;-1)', muss: ['RUNDEN'],
        tipp: 'Negative Stellen runden <b>vor</b> dem Komma: −1 = Zehner, −2 = Hunderter.',
        erklaerung: '117 → <b>120</b>. Mit negativen Stellen rundest du links vom Komma. Praktisch für Angaben wie „etwa zwei Stunden“ oder runde Budgetzahlen.',
      },
      {
        text: 'Das Alter wurde als Dezimalzahl berechnet. In <b>B2</b> sollen die <b>vollendeten Lebensjahre</b> stehen (immer abrunden).',
        tabelle: [['Alter (Jahre, dezimal)', 'volle Jahre'], [67.92, '']],
        ziel: 'B2', loesung: '=ABRUNDEN(A2;0)', muss: ['ABRUNDEN'],
        tipp: 'Normales RUNDEN würde 68 ergeben, die Person ist aber erst 67. <code>=ABRUNDEN(A2;0)</code>',
        erklaerung: '67,92 → <b>67</b>. ABRUNDEN schneidet einfach ab, egal wie nah an der nächsten Zahl. Beim Alter ist das korrekt: Der 68. Geburtstag ist noch nicht erreicht.',
      },
      {
        text: 'Wie viele <b>Farbeimer</b> brauchst du? Wandfläche geteilt durch Fläche pro Eimer, <b>immer aufgerundet</b>. Ergebnis in <b>C2</b>.',
        tabelle: [['Wandfläche (m²)', 'm² pro Eimer', 'Eimer'], [140, 50, '']],
        ziel: 'C2', loesung: '=AUFRUNDEN(A2/B2;0)', muss: ['AUFRUNDEN'],
        tipp: 'Die Rechnung kommt direkt in die Funktion: <code>=AUFRUNDEN(A2/B2;0)</code>',
        erklaerung: '140 ÷ 50 = 2,8 → <b>3</b> Eimer. Wichtig ist das Prinzip <b>verschachteln</b>: Excel rechnet erst die innere Division, dann rundet es. Bei 110 m² (2,2) würde RUNDEN 2 ergeben, AUFRUNDEN aber richtig 3.',
      },
      {
        text: 'Zum Abschluss für die ganze Familie: Berechne in <b>C2</b> den BMI <b>auf eine Stelle gerundet</b>. Die Formel wird bis C5 kopiert.',
        tabelle: [['Gewicht (kg)', 'Größe (m)', 'BMI'], [82, 1.8, ''], [64, 1.68, ''], [95, 1.85, ''], [58, 1.62, '']],
        ziel: 'C2:C5', loesung: '=RUNDEN(A2/B2^2;1)', muss: ['RUNDEN'],
        tipp: 'Die BMI-Formel aus Lektion 1 in RUNDEN einpacken: <code>=RUNDEN(A2/B2^2;1)</code>',
        erklaerung: 'Ergebnisse: 25,3 · 22,7 · 27,8 · 22,1. Du hast zwei Dinge kombiniert, die du schon kannst: eine Rechnung und eine Funktion drumherum. So entstehen fast alle „großen“ Excel-Formeln, Schritt für Schritt von innen nach außen.',
      },
      {
        text: 'Wie viele <b>volle Wochen</b> dauert der Urlaub? Tage geteilt durch 7, <b>abgerundet</b>. Ergebnis in <b>B2</b>.',
        tabelle: [['Urlaub (Tage)', 'volle Wochen'], [17, ''], [6, ''], [21, '']],
        ziel: 'B2:B4', loesung: '=ABRUNDEN(A2/7;0)', muss: ['ABRUNDEN'],
        tipp: '<code>=ABRUNDEN(A2/7;0)</code>. Hier darf die 7 als feste Zahl in der Formel stehen, eine Woche hat immer 7 Tage.',
        erklaerung: '17 ÷ 7 = 2,43 → <b>2</b> volle Wochen, 6 Tage → 0, 21 Tage → 3. Feste Konstanten (7 Tage, 60 Minuten) dürfen in die Formel. Werte, die sich ändern können, gehören dagegen in eine Zelle.',
      },
      {
        text: 'Du willst 25 Trainingseinheiten schaffen, pro Woche gehen 6. Wie viele <b>Wochen</b> dauert das? Ergebnis in <b>C2</b>.',
        tabelle: [['Einheiten gesamt', 'pro Woche', 'Wochen'], [25, 6, ''], [12, 3, ''], [20, 6, '']],
        ziel: 'C2:C4', loesung: '=AUFRUNDEN(A2/B2;0)', muss: ['AUFRUNDEN'],
        tipp: 'Angefangene Wochen zählen mit → aufrunden.',
        erklaerung: '25 ÷ 6 = 4,17 → <b>5</b> Wochen (in der 5. Woche findet die letzte Einheit statt). 12 ÷ 3 = genau 4 → bleibt 4. AUFRUNDEN ändert ganze Zahlen nicht.',
      },
      {
        text: 'Ø Lernzeit als <b>ganze Minuten</b>: Runde den Mittelwert in <b>G2</b>.',
        tabelle: kurs('Ø Lernzeit gerundet'), ziel: 'G2', loesung: '=RUNDEN(MITTELWERT(E2:E11);0)', muss: ['RUNDEN', 'MITTELWERT'],
        tipp: 'MITTELWERT in RUNDEN einpacken.',
        erklaerung: '115,5 → <b>116</b>. Genau auf ,5 rundet Excel kaufmännisch <b>auf</b>. (Manche Programme runden ,5 zur nächsten geraden Zahl. Deshalb können Werte minimal abweichen.)',
      },
      {
        text: 'Wie viele <b>volle Stunden</b> hat jede Person pro Woche gelernt? Ergebnis in <b>G2</b>.',
        tabelle: kurs('volle Stunden'), ziel: 'G2:G11', loesung: '=ABRUNDEN(E2/60;0)', muss: ['ABRUNDEN'],
        tipp: 'Minuten ÷ 60, dann abrunden.',
        erklaerung: '95 min → 1 h, 120 min → 2 h, 165 min → 2 h. ABRUNDEN schneidet die angefangene Stunde ab. Mit RUNDEN wäre 95 min = 1,58 → 2 h.',
      },
    ],
  },

  // ================= EINHEIT 2: LOGIK & BEDINGUNGEN =================
  {
    id: 'wenn', einheit: 'Logik & Bedingungen', titel: 'Wenn-Dann', symbol: '🔀',
    theorie: {
      warum: 'Mit WENN trifft Excel <b>Entscheidungen</b>: bestanden oder nicht, Bonus ja oder nein, Budget überschritten oder im Rahmen. Statt jede Zeile selbst zu prüfen, schreibst du die Regel einmal und kopierst sie nach unten.',
      syntax: '=WENN(Bedingung;Dann;Sonst)',
      argumente: [
        ['Bedingung', 'Eine Frage mit Ja/Nein-Antwort, z. B. <code>B2>=65</code> oder <code>C2="w"</code>. Vergleiche: = &lt;&gt; &lt; &gt; &lt;= &gt;=.'],
        ['Dann', 'Was herauskommt, wenn die Bedingung stimmt. Text in Anführungszeichen: <code>"ja"</code>.'],
        ['Sonst', 'Was herauskommt, wenn nicht.'],
        ['UND / ODER / NICHT', 'Verknüpfen mehrere Bedingungen: <code>UND(B2>=65;D2="C")</code> = beide müssen stimmen, ODER = eine reicht, NICHT dreht um.'],
      ],
      beispiel: { formel: '=WENN(B2>=65;"bestanden";"nicht bestanden")', text: 'Ab 65 Punkten steht „bestanden“ in der Zelle, sonst „nicht bestanden“.' },
      fehler: [
        'Anführungszeichen vergessen: <code>=WENN(B2>=65;ja;nein)</code> → <code>#NAME?</code>, weil Excel ja und nein für Funktionsnamen hält.',
        '<code>></code> statt <code>>=</code>: Wer genau 65 Punkte hat, fällt dann durch. Grenzen immer bewusst wählen!',
        'Zahlen in Anführungszeichen: <code>"1"</code> ist Text, mit dem man nicht rechnen kann. Für Zahlen keine Anführungszeichen.',
      ],
      praxis: 'Ampeln im Haushaltsbuch („über Budget“), Bonusregeln, Bestanden-Listen, Mahnstufen, Versandkostenfrei ab 50 €: WENN ist die meistgenutzte Funktion nach SUMME.',
    },
    aufgaben: [
      {
        text: 'Bestanden ist, wer <b>mindestens 65 Punkte</b> hat. Schreibe in <b>E2</b> „ja“ oder „nein“.',
        tabelle: kursKurz('bestanden?'), ziel: 'E2:E11', loesung: '=WENN(B2>=65;"ja";"nein")', muss: ['WENN'],
        tipp: '<code>=WENN(B2>=65;"ja";"nein")</code>. Die Argumente trennst du mit <b>Semikolon</b>.',
        erklaerung: 'Anna, Clara, Emma, Greta und Jana haben bestanden. Excel prüft für jede Zeile: Ist der Wert in B ≥ 65? Wenn ja, kommt das zweite Argument, sonst das dritte. Mit <code>>=</code> zählt auch genau 65 als bestanden.',
      },
      {
        text: 'Wer <b>mehr als 10</b> Übungen abgegeben hat, bekommt einen Bonus. „ja“ oder „nein“ in <b>G2</b>.',
        tabelle: kurs('Bonus?'), ziel: 'G2:G11', loesung: '=WENN(F2>10;"ja";"nein")', muss: ['WENN'],
        tipp: '„Mehr als“ heißt <code>></code>.',
        erklaerung: 'Clara (14), Felix (12) und Jana (16) bekommen den Bonus. Greta mit genau 10 nicht, denn „mehr als 10“ schließt die 10 aus. Bei Regeln aus dem echten Leben genau lesen: „mehr als“ ist &gt;, „mindestens“ ist &gt;=.',
      },
      {
        text: 'Für eine Auswertung soll das Geschlecht als Zahl stehen: <b>1</b> für „w“, <b>0</b> für „m“. Ergebnis in <b>E2</b>.',
        tabelle: kursKurz('weiblich (1/0)'), ziel: 'E2:E11', loesung: '=WENN(C2="w";1;0)', muss: ['WENN'],
        tipp: 'Text vergleichen geht mit Anführungszeichen: <code>C2="w"</code>. Die 1 und 0 ohne Anführungszeichen, es sind Zahlen.',
        erklaerung: 'Mit 1/0 kannst du rechnen: Die SUMME der Spalte ergibt die Anzahl Frauen (5), der MITTELWERT den Frauenanteil (0,5). Solche „Dummy-Variablen“ brauchen viele Statistikprogramme.',
      },
      {
        text: 'Das Zertifikat „Profi“ bekommt, wer <b>mindestens 65 Punkte</b> hat <b>und</b> in <b>Gruppe C</b> ist. Sonst „Standard“. Ergebnis in <b>E2</b>.',
        tabelle: kursKurz('Zertifikat'), ziel: 'E2:E11', loesung: '=WENN(UND(B2>=65;D2="C");"Profi";"Standard")', muss: ['WENN', 'UND'],
        tipp: 'UND kommt in die Bedingung: <code>=WENN(UND(B2>=65;D2="C");"Profi";"Standard")</code>.',
        erklaerung: 'Nur Clara (81, C) und Jana (88, C). Felix ist zwar in Gruppe C, hat aber nur 58 Punkte. Anna hat 72 Punkte, ist aber in Gruppe A. Bei <b>UND</b> müssen <b>alle</b> Bedingungen stimmen.',
      },
      {
        text: 'Als „fleißig“ gilt, wer <b>über 140 min</b> lernt <b>oder</b> <b>über 12</b> Übungen abgegeben hat. Sonst „–“. Ergebnis in <b>G2</b>.',
        tabelle: kurs('fleißig?'), ziel: 'G2:G11', loesung: '=WENN(ODER(E2>140;F2>12);"fleißig";"–")', muss: ['WENN', 'ODER'],
        tipp: 'Bei ODER reicht <b>eine</b> erfüllte Bedingung: <code>ODER(E2>140;F2>12)</code>.',
        erklaerung: 'Clara (150 min und 14 Abgaben), Felix (165 min) und Jana (16 Abgaben). Bei Felix stimmt nur die erste Bedingung, bei Jana nur die zweite. Bei ODER reicht das.',
      },
      {
        text: 'Lag die Lernzeit <b>über dem Durchschnitt</b>? „über Ø“ oder „unter Ø“ in <b>G2</b>.',
        tabelle: kurs('vs. Durchschnitt'), ziel: 'G2:G11', loesung: '=WENN(E2>MITTELWERT($E$2:$E$11);"über Ø";"unter Ø")', muss: ['WENN', 'MITTELWERT'],
        tipp: 'Die Bedingung vergleicht mit <code>MITTELWERT($E$2:$E$11)</code>, mit Dollarzeichen, sonst verrutscht der Bereich.',
        erklaerung: 'Der Durchschnitt ist 115,5 min. 120, 150, 165, 130 und 140 liegen darüber. Funktionen dürfen auch <b>innerhalb</b> einer Bedingung stehen, das macht WENN sehr flexibel.',
      },
      {
        text: 'Nachhilfe bekommt, wer <b>unter 50 Punkte</b> hat <b>und</b> <b>weniger als 6</b> Übungen abgegeben hat. „Nachhilfe“ oder „–“ in <b>G2</b>.',
        tabelle: kurs('Nachhilfe?'), ziel: 'G2:G11', loesung: '=WENN(UND(B2<50;F2<6);"Nachhilfe";"–")', muss: ['WENN', 'UND'],
        tipp: '<code>UND(B2&lt;50;F2&lt;6)</code> als Bedingung.',
        erklaerung: 'David (34 Punkte, 4 Abgaben) und Hannes (29 Punkte, 5 Abgaben). Ben hat zwar nur 45 Punkte, aber 6 Abgaben, und „weniger als 6“ schließt die 6 aus.',
      },
      {
        text: 'Gruppe A trifft sich in Raum 1, alle anderen in Raum 2. Nutze NICHT. Ergebnis in <b>E2</b>.',
        tabelle: kursKurz('Raum'), ziel: 'E2:E11', loesung: '=WENN(NICHT(D2="A");"Raum 2";"Raum 1")', muss: ['WENN', 'NICHT'],
        tipp: '<code>NICHT(D2="A")</code> dreht die Bedingung um.',
        erklaerung: 'NICHT macht aus WAHR ein FALSCH und umgekehrt. Kürzer ginge es mit <code>D2&lt;&gt;"A"</code>. Beide Wege sind richtig, NICHT ist bei langen Bedingungen aber oft lesbarer.',
      },
    ],
  },
  {
    id: 'wennstufen', einheit: 'Logik & Bedingungen', titel: 'Mehrere Stufen', symbol: '🪜',
    theorie: {
      warum: 'Oft gibt es mehr als zwei Antworten: Notenstufen, Preisklassen, Kundenbewertungen, BMI-Kategorien. Dafür steckst du entweder ein WENN in ein anderes (<b>verschachteln</b>) oder nutzt <b>WENNS</b>, das mehrere Bedingungen der Reihe nach prüft.',
      syntax: '=WENNS(Bedingung1;Wert1;Bedingung2;Wert2;…)',
      argumente: [
        ['Bedingung1; Wert1', 'Ist Bedingung 1 erfüllt, kommt Wert 1 heraus, und Excel hört <b>sofort auf</b> zu prüfen.'],
        ['Bedingung2; Wert2 …', 'Nur wenn die vorherigen nicht passten, wird die nächste geprüft. Bis zu 127 Paare.'],
        ['WAHR; Wert', 'Ein „Sonst“ für alles Übrige: WAHR ist immer erfüllt. Ohne passendes Paar meldet WENNS <code>#NV</code>.'],
        ['WENN(…;…;WENN(…))', 'Die ältere Variante: Ein zweites WENN steht im „Sonst“-Teil des ersten. Funktioniert in jeder Excel-Version.'],
      ],
      beispiel: { formel: '=WENNS(A2<18,5;"Untergewicht";A2<25;"Normal";WAHR;"Übergewicht")', text: 'Ein BMI von 22 ist nicht &lt; 18,5, aber &lt; 25 → „Normal“. Die Reihenfolge ist entscheidend: Prüfe von klein nach groß.' },
      fehler: [
        'Falsche Reihenfolge: <code>=WENNS(A2<30;"Übergewicht";A2<25;"Normal")</code> → ein BMI von 20 ist schon &lt; 30 und landet bei „Übergewicht“.',
        'Klammern zählen: Bei verschachteltem WENN braucht jedes WENN eine eigene schließende Klammer am Ende: <code>…"viel"))</code>.',
        'Lücken an den Grenzen: <code>&lt; 65</code> und <code>&gt; 65</code> vergessen genau 65. Nutze <code>&lt;=</code> oder <code>&gt;=</code>.',
      ],
      praxis: 'Notenschlüssel, Rabattstufen („ab 100 € 5 %, ab 200 € 10 %“), Ampeln mit drei Farben, Text in Zahlen umcodieren (A=1, B=2, C=3) für Diagramme oder Statistik.',
    },
    aufgaben: [
      {
        text: 'Ergebnis in Stufen: unter 50 „nicht bestanden“, unter 80 „bestanden“, sonst „mit Auszeichnung“. Nutze ein <b>verschachteltes WENN</b> in <b>E2</b>.',
        tabelle: kursKurz('Ergebnis'), ziel: 'E2:E11', loesung: '=WENN(B2<50;"nicht bestanden";WENN(B2<80;"bestanden";"mit Auszeichnung"))', muss: ['WENN'],
        tipp: 'Das zweite WENN kommt in den Sonst-Teil: <code>=WENN(B2&lt;50;"nicht bestanden";WENN(B2&lt;80;"bestanden";"mit Auszeichnung"))</code>. Am Ende zwei Klammern.',
        erklaerung: 'Excel liest von außen nach innen: Ist B2 &lt; 50? Wenn nein, wird das <b>innere WENN</b> geprüft: Ist B2 &lt; 80? Drei Ergebnisse aus zwei Fragen. Clara (81) und Jana (88) bekommen die Auszeichnung, Ben, David und Hannes haben nicht bestanden.',
      },
      {
        text: 'Gleiche Idee für die Lernzeit: bis 90 min „wenig“, bis 130 min „mittel“, sonst „viel“. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Lernpensum'), ziel: 'G2:G11', loesung: '=WENN(E2<=90;"wenig";WENN(E2<=130;"mittel";"viel"))', muss: ['WENN'],
        tipp: '„Bis 90“ heißt <code>&lt;=90</code>, die 90 gehört noch dazu.',
        erklaerung: 'Mit <code>&lt;=</code> landen Grenzwerte wie genau 90 Minuten im richtigen Topf. Ilyas (90 min) → „wenig“, Ben (120 min) → „mittel“, Clara (150 min) → „viel“.',
      },
      {
        text: 'Jetzt mit <b>WENNS</b>: BMI-Kategorie nach WHO in <b>B2</b>. Unter 18,5 „Untergewicht“, unter 25 „Normal“, unter 30 „Übergewicht“, sonst „Adipositas“.',
        tabelle: [['BMI', 'WHO-Kategorie'], [17.6, ''], [22.4, ''], [27.1, ''], [31.8, ''], [25, '']],
        ziel: 'B2:B6', loesung: '=WENNS(A2<18,5;"Untergewicht";A2<25;"Normal";A2<30;"Übergewicht";WAHR;"Adipositas")', muss: ['WENNS'],
        tipp: 'Paare aus Bedingung und Ergebnis, von klein nach groß. Zum Schluss <code>WAHR;"Adipositas"</code> als „sonst“.',
        erklaerung: 'WENNS ist lesbarer als vier verschachtelte WENN. Achte auf die letzte Zeile: BMI <b>genau 25</b> ist nicht &lt; 25 → „Übergewicht“, genau wie in der WHO-Definition. Kommazahlen in Formeln schreibst du im deutschen Excel mit Komma: <code>18,5</code>.',
      },
      {
        text: 'Kundenbewertungen von 0 bis 10: 0 „keine“, 1–3 „schlecht“, 4–6 „okay“, 7–10 „gut“. Ergebnis in <b>B2</b>.',
        tabelle: [['Bewertung', 'Einstufung'], [0, ''], [2, ''], [5, ''], [7, ''], [10, ''], [3, '']],
        ziel: 'B2:B7', loesung: '=WENNS(A2=0;"keine";A2<=3;"schlecht";A2<=6;"okay";WAHR;"gut")', muss: ['WENNS'],
        tipp: 'Erste Bedingung <code>A2=0</code>, dann <code>A2&lt;=3</code>, dann <code>A2&lt;=6</code>, zum Schluss <code>WAHR</code>.',
        erklaerung: 'Weil WENNS beim ersten Treffer aufhört, brauchst du keine Untergrenzen: Bei 2 ist <code>A2=0</code> falsch, <code>A2&lt;=3</code> wahr → „schlecht“. Eine 3 landet ebenfalls bei „schlecht“, eine 7 erst bei WAHR → „gut“.',
      },
      {
        text: 'Für ein Diagramm: Codiere die Gruppe als Zahl (A = 1, B = 2, C = 3). Ergebnis in <b>E2</b>.',
        tabelle: kursKurz('Gruppen-Nr.'), ziel: 'E2:E11', loesung: '=WENNS(D2="A";1;D2="B";2;D2="C";3)', muss: ['WENNS'],
        tipp: '<code>=WENNS(D2="A";1;D2="B";2;D2="C";3)</code>. Text in Anführungszeichen, Zahlen ohne.',
        erklaerung: 'Viele Programme rechnen lieber mit Zahlen als mit Buchstaben. Hier ist <b>kein</b> WAHR am Ende sinnvoll: Steht ein Tippfehler in Spalte D (z. B. „D“), zeigt Excel <code>#NV</code>. So fallen fehlerhafte Daten sofort auf.',
      },
      {
        text: 'Abgaben einordnen: bis 7 „wenige“, bis 12 „mittel“, sonst „viele“. Nutze WENNS. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Abgaben-Stufe'), ziel: 'G2:G11', loesung: '=WENNS(F2<=7;"wenige";F2<=12;"mittel";WAHR;"viele")', muss: ['WENNS'],
        tipp: '<code>F2&lt;=7</code>, dann <code>F2&lt;=12</code>, zum Schluss <code>WAHR</code>.',
        erklaerung: 'Wenige: Ben, David, Hannes, Ilyas · viele: Clara und Jana · der Rest mittel. Felix mit genau 12 landet bei „mittel“, weil <code>&lt;=</code> die Grenze einschließt.',
      },
      {
        text: 'Akkustand deines Handys: ab 60 % „gut“, ab 30 % „mittel“, ab 10 % „niedrig“, darunter „kritisch“. Ergebnis in <b>B2</b>.',
        tabelle: [['Akku (%)', 'Status'], [85, ''], [42, ''], [18, ''], [7, ''], [60, '']],
        ziel: 'B2:B6', loesung: '=WENNS(A2>=60;"gut";A2>=30;"mittel";A2>=10;"niedrig";WAHR;"kritisch")', muss: ['WENNS'],
        tipp: 'Diesmal von <b>oben nach unten</b> prüfen: <code>A2&gt;=60</code> zuerst.',
        erklaerung: 'gut, mittel, niedrig, kritisch, gut. Wichtig ist die Richtung: Bei <code>&gt;=</code> fängst du beim höchsten Wert an, bei <code>&lt;</code> beim niedrigsten. Falsch herum würde alles in der ersten Gruppe landen.',
      },
    ],
  },
  {
    id: 'zaehlenwenn', einheit: 'Logik & Bedingungen', titel: 'Zählen mit Bedingung', symbol: '🎯',
    theorie: {
      warum: 'Wie viele haben bestanden? Wie viel habe ich für Lebensmittel ausgegeben? Wie lange lernt Gruppe C im Schnitt? Mit ZÄHLENWENN, SUMMEWENN und MITTELWERTWENN beantwortest du solche Fragen in einer einzigen Zelle, ohne Filtern und Abzählen.',
      syntax: '=ZÄHLENWENN(Bereich;Kriterium)',
      argumente: [
        ['Bereich', 'Wo wird geprüft? Z. B. <code>C2:C11</code>.'],
        ['Kriterium', 'Was muss passen? In Anführungszeichen: <code>"w"</code>, <code>">=70"</code>, <code>"&lt;&gt;C"</code> (ungleich C), <code>"*a"</code> (endet auf a).'],
        ['SUMMEWENN(Bereich;Kriterium;Summenbereich)', 'Addiert die Werte aus dem Summenbereich, deren Zeile das Kriterium erfüllt.'],
        ['MITTELWERTWENN(…)', 'Gleicher Aufbau, aber Durchschnitt statt Summe.'],
      ],
      beispiel: { formel: '=SUMMEWENN(B2:B30;"Lebensmittel";C2:C30)', text: 'Haushaltsbuch: Summe aller Beträge in Spalte C, bei denen in Spalte B „Lebensmittel“ steht.' },
      fehler: [
        'Vergleich ohne Anführungszeichen: <code>=ZÄHLENWENN(B2:B11;>=70)</code> → Fehler. Richtig: <code>">=70"</code>.',
        'Bereiche unterschiedlich lang bei SUMMEWENN → Werte werden falsch zugeordnet.',
        'Leerzeichen im Text („w “ statt „w“) → wird nicht gezählt. Groß/klein ist dagegen egal.',
      ],
      praxis: 'Ausgaben nach Kategorie, Umsatz pro Filiale, Anzahl offener Rechnungen, Durchschnittsnote pro Klasse: Das ist der Kern jeder Auswertung.',
    },
    aufgaben: [
      {
        text: 'Wie viele <b>Frauen</b> sind im Kurs? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Anzahl Frauen'), ziel: 'G2', loesung: '=ZÄHLENWENN(C2:C11;"w")', muss: ['ZÄHLENWENN'],
        tipp: '<code>=ZÄHLENWENN(C2:C11;"w")</code>',
        erklaerung: '<b>5</b> Frauen. ZÄHLENWENN geht jede Zelle im Bereich durch und zählt nur die, auf die das Kriterium passt. Groß/klein ist egal: „W“ würde auch gezählt.',
      },
      {
        text: 'Wie viele Personen sind in <b>Gruppe A</b>? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Gruppe A'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"A")', muss: ['ZÄHLENWENN'],
        tipp: 'Die Gruppe steht in Spalte D.',
        erklaerung: '<b>4</b> Personen (Anna, David, Greta, Ilyas). Gleiches Prinzip, andere Spalte.',
      },
      {
        text: 'Wie viele haben <b>mindestens 70 Punkte</b>? Ergebnis in <b>G2</b>.',
        tabelle: kurs('≥ 70 Punkte'), ziel: 'G2', loesung: '=ZÄHLENWENN(B2:B11;">=70")', muss: ['ZÄHLENWENN'],
        tipp: 'Der Vergleich kommt mit in die Anführungszeichen: <code>">=70"</code>.',
        erklaerung: '<b>4</b> (72, 81, 77, 88). Vergleichsoperator und Zahl stehen zusammen in Anführungszeichen. Das ist anders als bei WENN, wo du <code>B2>=70</code> ohne Anführungszeichen schreibst.',
      },
      {
        text: 'Wie viele sind <b>nicht</b> in Gruppe C? Ergebnis in <b>G2</b>.',
        tabelle: kurs('nicht Gruppe C'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"<>C")', muss: ['ZÄHLENWENN'],
        tipp: '„Ungleich“ schreibt man <code>&lt;&gt;</code>: <code>"&lt;&gt;C"</code>.',
        erklaerung: '<b>7</b>. Zur Kontrolle: 10 Personen minus 3 in Gruppe C = 7.',
      },
      {
        text: 'Wie lange lernt <b>Gruppe C</b> im Durchschnitt? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Ø Lernzeit Gruppe C'), ziel: 'G2', loesung: '=MITTELWERTWENN(D2:D11;"C";E2:E11)', muss: ['MITTELWERTWENN'],
        tipp: 'Erst wo geprüft wird (D), dann das Kriterium, dann wovon der Mittelwert (E).',
        erklaerung: '(150 + 165 + 140) ÷ 3 ≈ <b>151,7</b> Minuten, deutlich mehr als der Gesamtdurchschnitt von 115,5. So vergleichst du Untergruppen.',
      },
      {
        text: 'Wie viele Übungen geben die <b>Männer</b> im Durchschnitt ab? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Ø Abgaben Männer'), ziel: 'G2', loesung: '=MITTELWERTWENN(C2:C11;"m";F2:F11)', muss: ['MITTELWERTWENN'],
        tipp: 'Prüfbereich C, Kriterium "m", Mittelwertbereich F.',
        erklaerung: '(6 + 4 + 12 + 5 + 7) ÷ 5 = <b>6,8</b> Abgaben.',
      },
      {
        text: 'Wie viele Minuten lernen die <b>Frauen</b> zusammen? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Lernzeit Frauen'), ziel: 'G2', loesung: '=SUMMEWENN(C2:C11;"w";E2:E11)', muss: ['SUMMEWENN'],
        tipp: '<code>=SUMMEWENN(C2:C11;"w";E2:E11)</code>',
        erklaerung: '95 + 150 + 110 + 85 + 140 = <b>580</b> Minuten. Genau so rechnest du im Haushaltsbuch „Summe aller Ausgaben der Kategorie Lebensmittel“.',
      },
      {
        text: 'Wie viele haben <b>mehr als 10</b> Übungen abgegeben? Ergebnis in <b>G2</b>.',
        tabelle: kurs('> 10 Abgaben'), ziel: 'G2', loesung: '=ZÄHLENWENN(F2:F11;">10")', muss: ['ZÄHLENWENN'],
        tipp: 'Das Kriterium steht in Anführungszeichen: <code>">10"</code>.',
        erklaerung: '<b>3</b> Personen (14, 12 und 16). Greta mit genau 10 zählt nicht, denn <code>&gt;</code> heißt „echt größer“.',
      },
      {
        text: 'Platzhalter: Wie viele Namen <b>enden auf „a“</b>? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Namen auf …a'), ziel: 'G2', loesung: '=ZÄHLENWENN(A2:A11;"*a")', muss: ['ZÄHLENWENN'],
        tipp: 'Das Sternchen <code>*</code> steht für „beliebige Zeichen“: <code>"*a"</code>.',
        erklaerung: '<b>5</b>: Anna, Clara, Emma, Greta, Jana. Mit <code>*</code> findest du auch Teile von Texten: <code>"*Rewe*"</code> zählt alle Einträge, in denen irgendwo „Rewe“ vorkommt.',
      },
      {
        text: 'Wie viele Übungen hat <b>Gruppe C</b> insgesamt abgegeben? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Abgaben Gruppe C'), ziel: 'G2', loesung: '=SUMMEWENN(D2:D11;"C";F2:F11)', muss: ['SUMMEWENN'],
        tipp: 'Prüfbereich D, Kriterium "C", Summenbereich F.',
        erklaerung: '14 + 12 + 16 = <b>42</b> Abgaben, also fast die Hälfte aller 91 Abgaben, obwohl Gruppe C nur 30 % der Teilnehmenden ausmacht.',
      },
    ],
  },
  {
    id: 'mehrbedingungen', einheit: 'Logik & Bedingungen', titel: 'Mehrere Bedingungen', symbol: '🧮',
    theorie: {
      warum: 'ZÄHLENWENN kann nur <b>eine</b> Bedingung. Für „Frauen <b>und</b> über 75 Punkte“ oder „Ausgaben für Lebensmittel <b>im März</b>“ brauchst du die Varianten mit <b>S</b> am Ende: ZÄHLENWENNS, SUMMEWENNS, MITTELWERTWENNS.',
      syntax: '=ZÄHLENWENNS(Bereich1;Kriterium1;Bereich2;Kriterium2;…)',
      argumente: [
        ['Bereich1; Kriterium1', 'Wie bei ZÄHLENWENN: Wo wird geprüft, was muss passen? Z. B. <code>C2:C11;"w"</code>.'],
        ['Bereich2; Kriterium2 …', 'Weitere Paare. Gezählt wird nur, wo <b>alle</b> Bedingungen gleichzeitig stimmen (UND).'],
        ['SUMMEWENNS / MITTELWERTWENNS', 'Achtung: Hier kommt der <b>Bereich, der gerechnet wird, zuerst</b>: <code>=MITTELWERTWENNS(F2:F11;C2:C11;"w";…)</code>.'],
      ],
      beispiel: { formel: '=ZÄHLENWENNS(B2:B11;">=60";B2:B11;"<80")', text: 'Zwei Bedingungen auf <b>derselben</b> Spalte ergeben einen Bereich: alle mit 60 bis 79 Punkten.' },
      fehler: [
        'Reihenfolge verwechselt: Bei SUMMEWENN steht der Summenbereich hinten, bei <b>SUMMEWENNS vorne</b>. Häufigste Fehlerquelle!',
        'Unterschiedlich große Bereiche (<code>C2:C11</code> und <code>D2:D10</code>) → <code>#WERT!</code>.',
        'ODER erwartet: ZÄHLENWENNS verknüpft immer mit UND. „Gruppe A <b>oder</b> B“ = zwei ZÄHLENWENN addieren.',
      ],
      praxis: 'Umsatz pro Filiale <b>und</b> Monat, Ausgaben pro Kategorie <b>und</b> Person, offene Rechnungen über 100 € <b>und</b> älter als 30 Tage: Kreuztabellen ohne Pivot.',
    },
    aufgaben: [
      {
        text: 'Wie viele <b>Frauen mit mindestens 75 Punkten</b> gibt es? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Frauen ≥ 75'), ziel: 'G2', loesung: '=ZÄHLENWENNS(C2:C11;"w";B2:B11;">=75")', muss: ['ZÄHLENWENNS'],
        tipp: 'Erstes Paar: <code>C2:C11;"w"</code>, zweites Paar: <code>B2:B11;">=75"</code>.',
        erklaerung: 'Ergebnis: <b>3</b> (Clara, Greta, Jana). Anna ist zwar eine Frau, hat aber 72 Punkte. Beide Bedingungen müssen stimmen. Das S in ZÄHLENWENN<b>S</b> steht für die Mehrzahl: Bedingung<b>en</b>.',
      },
      {
        text: 'Wie viele <b>Männer in Gruppe A</b> gibt es? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Männer Gruppe A'), ziel: 'G2', loesung: '=ZÄHLENWENNS(C2:C11;"m";D2:D11;"A")', muss: ['ZÄHLENWENNS'],
        tipp: 'Geschlecht in Spalte C, Gruppe in Spalte D.',
        erklaerung: '<b>2</b> (David, Ilyas). So füllst du eine Kreuztabelle (Geschlecht × Gruppe): Für jede Zelle eine ZÄHLENWENNS-Formel.',
      },
      {
        text: 'Wie viele haben zwischen <b>60 und 79</b> Punkte? Ergebnis in <b>G2</b>.',
        tabelle: kurs('60–79 Punkte'), ziel: 'G2', loesung: '=ZÄHLENWENNS(B2:B11;">=60";B2:B11;"<80")', muss: ['ZÄHLENWENNS'],
        tipp: 'Zweimal dieselbe Spalte: <code>B2:B11;">=60"</code> und <code>B2:B11;"&lt;80"</code>.',
        erklaerung: '<b>4</b> (72, 67, 77, 63). Eine Spanne braucht <b>zwei</b> Bedingungen: Untergrenze und Obergrenze. Mit <code>&lt;80</code> statt <code>&lt;=79</code> gehen auch Kommawerte wie 79,5 nicht verloren.',
      },
      {
        text: 'Wie viele Lernminuten entfallen auf <b>Männer in Gruppe B</b>? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Lernzeit m/B'), ziel: 'G2', loesung: '=SUMMEWENNS(E2:E11;C2:C11;"m";D2:D11;"B")', muss: ['SUMMEWENNS'],
        tipp: 'Bei SUMMEWENNS kommt der <b>Summenbereich zuerst</b>: <code>=SUMMEWENNS(E2:E11;C2:C11;"m";D2:D11;"B")</code>',
        erklaerung: 'Ben (120) + Hannes (130) = <b>250</b> Minuten. Merke: Bei den S-Funktionen steht immer vorne, <b>womit gerechnet</b> wird, danach beliebig viele Paare aus Bereich und Bedingung.',
      },
      {
        text: 'Wie viele Übungen geben <b>Frauen in Gruppe A</b> im Durchschnitt ab? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Ø Abgaben w/A'), ziel: 'G2', loesung: '=MITTELWERTWENNS(F2:F11;C2:C11;"w";D2:D11;"A")', muss: ['MITTELWERTWENNS'],
        tipp: 'Erst der Mittelwertbereich (Abgaben, Spalte F), dann die Paare.',
        erklaerung: 'Anna (8) und Greta (10) → <b>9</b> Abgaben. Gleiche Logik wie SUMMEWENNS, nur mit Durchschnitt.',
      },
      {
        text: 'Durchschnittliche Lernzeit aller, die <b>bestanden</b> haben (ab 65 Punkten) und <b>nicht</b> in Gruppe A sind. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Ø Lernzeit ≥65, nicht A'), ziel: 'G2', loesung: '=MITTELWERTWENNS(E2:E11;B2:B11;">=65";D2:D11;"<>A")', muss: ['MITTELWERTWENNS'],
        tipp: '„Nicht A“ schreibt man <code>"&lt;&gt;A"</code>.',
        erklaerung: 'Clara (150), Emma (110) und Jana (140) → 400 ÷ 3 ≈ <b>133,3</b> Minuten. Du hast jetzt Vergleichsoperator, Ungleich-Kriterium und mehrere Bedingungen in einer Formel kombiniert.',
      },
      {
        text: 'Wie viele lernen <b>mindestens 100 min</b> <b>und</b> haben <b>mindestens 10</b> Übungen abgegeben? Ergebnis in <b>G2</b>.',
        tabelle: kurs('viel gelernt & abgegeben'), ziel: 'G2', loesung: '=ZÄHLENWENNS(E2:E11;">=100";F2:F11;">=10")', muss: ['ZÄHLENWENNS'],
        tipp: 'Zwei Paare: Spalte E mit ">=100", Spalte F mit ">=10".',
        erklaerung: '<b>3</b> (Clara, Felix, Jana), alle aus Gruppe C. Greta hat zwar 10 Abgaben, lernt aber nur 85 Minuten.',
      },
      {
        text: 'Wie viele Übungen haben <b>Frauen ab 70 Punkten</b> zusammen abgegeben? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Abgaben w ≥ 70'), ziel: 'G2', loesung: '=SUMMEWENNS(F2:F11;C2:C11;"w";B2:B11;">=70")', muss: ['SUMMEWENNS'],
        tipp: 'Summenbereich F zuerst, dann die Paare.',
        erklaerung: 'Anna (8) + Clara (14) + Greta (10) + Jana (16) = <b>48</b>. Emma (67 Punkte) fällt durch die Punktegrenze.',
      },
      {
        text: 'Durchschnittliche Punkte der <b>Männer in Gruppe A</b>? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Ø Punkte m/A'), ziel: 'G2', loesung: '=MITTELWERTWENNS(B2:B11;D2:D11;"A";C2:C11;"m")', muss: ['MITTELWERTWENNS'],
        tipp: 'Mittelwertbereich sind die Punkte (B).',
        erklaerung: 'David (34) und Ilyas (63) → <b>48,5</b> Punkte. Die Reihenfolge der Bedingungspaare ist egal, nur der Mittelwertbereich muss vorne stehen.',
      },
    ],
  },

  // ================= EINHEIT 3: DATEN AUFBEREITEN =================
  {
    id: 'texte', einheit: 'Daten aufbereiten', titel: 'Text zerlegen', symbol: '✂️',
    theorie: {
      warum: 'Daten kommen selten sauber an: Artikelnummern mit mehreren Infos in einer Zelle, Namen mit Leerzeichen, Bestellnummern aus einem Online-Shop. Mit Textfunktionen schneidest du Teile heraus, räumst auf und setzt Texte neu zusammen.',
      syntax: '=TEIL(Text;Start;Anzahl)',
      argumente: [
        ['LINKS(Text;n) / RECHTS(Text;n)', 'Die ersten bzw. letzten n Zeichen. <code>LINKS("31-A2";2)</code> → „31“.'],
        ['TEIL(Text;Start;Anzahl)', 'Zeichen aus der Mitte. <code>TEIL("31-A2";4;1)</code> → „A“ (ab Zeichen 4, ein Zeichen).'],
        ['LÄNGE / GLÄTTEN', 'LÄNGE zählt Zeichen, GLÄTTEN entfernt überflüssige Leerzeichen.'],
        ['GROSS / KLEIN', 'Wandelt in Groß- bzw. Kleinbuchstaben um.'],
        ['&amp;', 'Klebt Texte zusammen: <code>=A2&amp;" "&amp;B2</code> → „Anna 72“.'],
      ],
      beispiel: { formel: '=LINKS(A2;5)', text: 'Aus „20095 Hamburg“ wird die Postleitzahl „20095“.' },
      fehler: [
        'Leerzeichen zählen mit: Bei „ Anna“ liefert <code>LINKS(A2;1)</code> ein Leerzeichen. Erst GLÄTTEN, dann zerlegen.',
        'Ergebnis von LINKS/RECHTS/TEIL ist immer <b>Text</b>, auch „31“. Zum Rechnen mit <code>*1</code> in eine Zahl umwandeln.',
        'Beim Zusammenkleben das Leerzeichen vergessen: <code>=A2&amp;B2</code> → „AnnaMüller“.',
      ],
      praxis: 'Postleitzahl aus Adresse, Vorname und Nachname trennen, Artikel- oder Bestellnummern zerlegen, E-Mail-Adressen zusammenbauen, Exporte aus Online-Banking aufräumen.',
    },
    aufgaben: [
      {
        text: 'Lagerplätze haben das Format <b>Gang-RegalFach</b>, z. B. „31-A2“. Hole den <b>Gang</b> (die ersten 2 Zeichen) in <b>B2</b>.',
        tabelle: [['Lagerplatz', 'Gang'], ['31-A2', ''], ['42-B3', ''], ['22-C1', ''], ['31-B1', '']],
        ziel: 'B2:B5', loesung: '=LINKS(A2;2)', muss: ['LINKS'],
        tipp: '<code>=LINKS(A2;2)</code>',
        erklaerung: '31, 42, 22, 31. LINKS zählt von links und nimmt so viele Zeichen, wie du angibst. Das klappt, weil alle Codes gleich aufgebaut sind.',
      },
      {
        text: 'Jetzt das <b>Regal</b>: der Buchstabe an <b>Position 4</b>. Ergebnis in <b>B2</b>.',
        tabelle: [['Lagerplatz', 'Regal'], ['31-A2', ''], ['42-B3', ''], ['22-C1', ''], ['31-B1', '']],
        ziel: 'B2:B5', loesung: '=TEIL(A2;4;1)', muss: ['TEIL'],
        tipp: '<code>=TEIL(A2;4;1)</code>: ab Zeichen 4, genau 1 Zeichen.',
        erklaerung: 'A, B, C, B. Zähl mit: 3 (1), 1 (2), - (3), A (4). Auch der Bindestrich ist ein Zeichen.',
      },
      {
        text: 'Und das <b>Fach</b>: das letzte Zeichen. Ergebnis in <b>B2</b>.',
        tabelle: [['Lagerplatz', 'Fach'], ['31-A2', ''], ['42-B3', ''], ['22-C1', ''], ['31-B1', '']],
        ziel: 'B2:B5', loesung: '=RECHTS(A2;1)', muss: ['RECHTS'],
        tipp: '<code>=RECHTS(A2;1)</code>',
        erklaerung: '2, 3, 1, 1. RECHTS zählt von hinten. Praktisch, wenn der Anfang unterschiedlich lang ist, das Ende aber nicht.',
      },
      {
        text: 'In der Einkaufsliste stecken überflüssige Leerzeichen. Räume sie in <b>B2</b> auf.',
        tabelle: [['Produkt (roh)', 'bereinigt'], ['  Kaffeebohnen', ''], ['Hafermilch  ', ''], ['Vollkorn   Brot', ''], ['Bananen', '']],
        ziel: 'B2:B5', loesung: '=GLÄTTEN(A2)', muss: ['GLÄTTEN'],
        tipp: '<code>=GLÄTTEN(A2)</code>',
        erklaerung: 'GLÄTTEN entfernt Leerzeichen am Anfang und Ende und macht aus mehreren Leerzeichen in der Mitte eines. Unsichtbare Leerzeichen sind ein Klassiker, warum ZÄHLENWENN oder SVERWEIS „nichts findet“.',
      },
      {
        text: 'Erzeuge ein Kürzel aus <b>Name und Gruppe</b>, getrennt durch Bindestrich (z. B. „Anna-A“). Ergebnis in <b>E2</b>.',
        tabelle: kursKurz('Kürzel'), ziel: 'E2:E11', loesung: '=A2&"-"&D2', muss: [],
        tipp: 'Texte klebst du mit <code>&amp;</code> zusammen, den Bindestrich in Anführungszeichen: <code>=A2&amp;"-"&amp;D2</code>.',
        erklaerung: 'Das <code>&amp;</code> ist der „Kleber“ für Texte. Feste Zeichen wie Bindestrich oder Leerzeichen kommen in Anführungszeichen dazwischen.',
      },
      {
        text: 'Bestellnummern müssen genau <b>13 Zeichen</b> lang sein. Schreibe „ok“ oder „prüfen“ in <b>B2</b>.',
        tabelle: [['Bestellnummer', 'Prüfung'], ['BST-2026-0153', ''], ['BST-2026-153', ''], ['BST-2026-0871', ''], ['BST-2026-00412', '']],
        ziel: 'B2:B5', loesung: '=WENN(LÄNGE(A2)=13;"ok";"prüfen")', muss: ['WENN', 'LÄNGE'],
        tipp: '<code>LÄNGE(A2)</code> zählt die Zeichen. Das kommt in die WENN-Bedingung.',
        erklaerung: 'ok, prüfen, ok, prüfen. Eine Nummer ist zu kurz (eine Null fehlt), eine zu lang. So findest du Tippfehler in langen Listen, bevor sie Ärger machen.',
      },
      {
        text: 'T-Shirt-Größen wurden uneinheitlich eingetippt. Mach daraus saubere Großbuchstaben ohne Leerzeichen. Ergebnis in <b>B2</b>.',
        tabelle: [['Größe (roh)', 'bereinigt'], [' s', ''], ['S ', ''], ['m', ''], ['  M ', '']],
        ziel: 'B2:B5', loesung: '=GROSS(GLÄTTEN(A2))', muss: ['GROSS', 'GLÄTTEN'],
        tipp: 'Zwei Funktionen ineinander: <code>=GROSS(GLÄTTEN(A2))</code>.',
        erklaerung: 'S, S, M, M. Erst entfernt GLÄTTEN die Leerzeichen, dann macht GROSS Großbuchstaben. Funktionen ineinander werden <b>von innen nach außen</b> ausgeführt.',
      },
      {
        text: 'Erzeuge einen Kurzcode aus <b>Gang und Regal</b> (z. B. „31A“). Ergebnis in <b>B2</b>.',
        tabelle: [['Lagerplatz', 'Kurzcode'], ['31-A2', ''], ['42-B3', ''], ['22-C1', ''], ['31-B1', '']],
        ziel: 'B2:B5', loesung: '=LINKS(A2;2)&TEIL(A2;4;1)', muss: ['LINKS', 'TEIL'],
        tipp: 'Zwei Teile mit <code>&amp;</code> verbinden: <code>=LINKS(A2;2)&amp;TEIL(A2;4;1)</code>.',
        erklaerung: '31A, 42B, 22C, 31B. Zerlegen und neu zusammensetzen in einer Formel: Das brauchst du ständig, wenn ein Programm Daten in einem anderen Format erwartet.',
      },
      {
        text: 'Hole die <b>laufende Nummer</b> (die letzten 4 Zeichen) aus der Bestellnummer. Ergebnis in <b>B2</b>.',
        tabelle: [['Bestellnummer', 'laufende Nr.'], ['BST-2026-0153', ''], ['BST-2026-0871', ''], ['BST-2025-1204', '']],
        ziel: 'B2:B4', loesung: '=RECHTS(A2;4)', muss: ['RECHTS'],
        tipp: '<code>=RECHTS(A2;4)</code>',
        erklaerung: '0153, 0871, 1204. Die führende Null bleibt erhalten, weil das Ergebnis Text ist. Als Zahl wäre aus 0153 einfach 153 geworden.',
      },
      {
        text: 'Hole das <b>Jahr</b> aus der Bestellnummer: 4 Zeichen ab <b>Position 5</b>. Ergebnis in <b>B2</b>.',
        tabelle: [['Bestellnummer', 'Jahr'], ['BST-2026-0153', ''], ['BST-2026-0871', ''], ['BST-2025-1204', '']],
        ziel: 'B2:B4', loesung: '=TEIL(A2;5;4)', muss: ['TEIL'],
        tipp: '„BST-“ sind 4 Zeichen, das Jahr beginnt also bei Zeichen 5: <code>=TEIL(A2;5;4)</code>.',
        erklaerung: '2026, 2026, 2025. Mit TEIL holst du jedes Stück aus der Mitte, solange du weißt, wo es beginnt und wie lang es ist.',
      },
      {
        text: 'Baue eine Beschriftung wie „Anna (72 Pkt.)“ für ein Diagramm. Ergebnis in <b>E2</b>.',
        tabelle: kursKurz('Beschriftung'), ziel: 'E2:E11', loesung: '=A2&" ("&B2&" Pkt.)"', muss: [],
        tipp: '<code>=A2&amp;" ("&amp;B2&amp;" Pkt.)"</code>. Leerzeichen und Klammern gehören in die Anführungszeichen.',
        erklaerung: 'Zahlen werden beim Zusammenkleben automatisch zu Text. So entstehen lesbare Beschriftungen, Serienbrief-Zeilen oder Dateinamen.',
      },
    ],
  },
  {
    id: 'datum', einheit: 'Daten aufbereiten', titel: 'Mit Datum rechnen', symbol: '📅',
    theorie: {
      warum: 'Wie viele Nächte bleibt der Gast? Wie alt ist jemand? Ist die Rückgabefrist schon vorbei? Das Geheimnis: Für Excel ist ein Datum <b>eine Zahl</b> (Tage seit dem 30.12.1899). Der 01.01.2026 ist intern 46023. Deshalb kannst du Daten einfach voneinander abziehen.',
      syntax: '=DATEDIF(Start;Ende;"Y")',
      argumente: [
        ['Ende − Start', 'Einfache Subtraktion ergibt die Anzahl Tage dazwischen.'],
        ['TAGE(Ende;Start)', 'Das Gleiche als Funktion. Achtung: <b>Ende zuerst</b>.'],
        ['DATEDIF(Start;Ende;"Y")', 'Volle Jahre (z. B. Alter). "M" = volle Monate, "D" = Tage.'],
        ['JAHR / MONAT / TAG', 'Holen einen Teil aus dem Datum: <code>MONAT("14.02.2026")</code> → 2.'],
        ['DATUM(Jahr;Monat;Tag)', 'Baut ein Datum, z. B. für Vergleiche: <code>">="&amp;DATUM(2026;3;1)</code>.'],
      ],
      beispiel: { formel: '=DATEDIF(B2;HEUTE();"Y")', text: 'Das aktuelle Alter aus dem Geburtsdatum in B2, rechnet sich jeden Tag selbst neu.' },
      fehler: [
        'Alter mit <code>(Heute−Geburt)/365</code> rechnen → Schaltjahre machen es ungenau. DATEDIF zählt korrekt volle Jahre.',
        'Datum als Text eingegeben (z. B. „14.2.26 “ mit Leerzeichen) → Excel rechnet nicht damit. Rechtsbündig = Zahl/Datum, linksbündig = Text.',
        'Bei TAGE die Reihenfolge vertauscht → negative Tage.',
      ],
      praxis: 'Urlaubstage zählen, Fristen überwachen (Rückgabe, Kündigung, Garantie), Alter berechnen, Ausgaben pro Monat auswerten, Geburtstagsliste sortieren.',
    },
    aufgaben: [
      {
        text: 'Ferienwohnung: Wie viele <b>Nächte</b> bleibt jeder Gast? Ergebnis in <b>D2</b>.',
        tabelle: [['Gast', 'Anreise', 'Abreise', 'Nächte'], ['Anna', '03.02.2026', '11.02.2026', ''], ['Ben', '10.02.2026', '16.02.2026', ''], ['Clara', '14.02.2026', '28.02.2026', ''], ['David', '20.02.2026', '24.02.2026', ''], ['Emma', '01.03.2026', '10.03.2026', ''], ['Felix', '05.03.2026', '17.03.2026', '']],
        ziel: 'D2:D7', loesung: '=C2-B2',
        tipp: 'Abreise minus Anreise: <code>=C2-B2</code>.',
        erklaerung: '8, 6, 14, 4, 9 und 12 Nächte. Weil Daten intern Zahlen sind, ergibt die Differenz direkt die Anzahl Tage.',
      },
      {
        text: 'Gleiche Rechnung, diesmal mit der Funktion <b>TAGE</b>. Ergebnis in <b>D2</b>.',
        tabelle: [['Gast', 'Anreise', 'Abreise', 'Nächte'], ['Anna', '03.02.2026', '11.02.2026', ''], ['Ben', '10.02.2026', '16.02.2026', ''], ['Clara', '14.02.2026', '28.02.2026', ''], ['David', '20.02.2026', '24.02.2026', ''], ['Emma', '01.03.2026', '10.03.2026', ''], ['Felix', '05.03.2026', '17.03.2026', '']],
        ziel: 'D2:D7', loesung: '=TAGE(C2;B2)', muss: ['TAGE'],
        tipp: 'Bei TAGE kommt das <b>Ende zuerst</b>: <code>=TAGE(C2;B2)</code>.',
        erklaerung: 'Gleiches Ergebnis. TAGE macht in langen Formeln deutlicher, was gemeint ist. Vertauschst du die Argumente, werden die Tage negativ.',
      },
      {
        text: 'In welchem <b>Monat</b> reisen die Gäste an? Ergebnis in <b>D2</b>.',
        tabelle: [['Gast', 'Anreise', 'Abreise', 'Monat'], ['Anna', '03.02.2026', '11.02.2026', ''], ['Ben', '10.02.2026', '16.02.2026', ''], ['Clara', '14.02.2026', '28.02.2026', ''], ['David', '20.02.2026', '24.02.2026', ''], ['Emma', '01.03.2026', '10.03.2026', ''], ['Felix', '05.03.2026', '17.03.2026', '']],
        ziel: 'D2:D7', loesung: '=MONAT(B2)', muss: ['MONAT'],
        tipp: '<code>=MONAT(B2)</code>',
        erklaerung: '2, 2, 2, 2, 3, 3. Mit einer Monatsspalte kannst du danach z. B. per ZÄHLENWENN die Buchungen pro Monat auszählen.',
      },
      {
        text: 'Wie alt waren die Gäste bei der Anreise, in <b>vollen Jahren</b>? Ergebnis in <b>D2</b>.',
        tabelle: [['Gast', 'Geburtsdatum', 'Anreise', 'Alter (Jahre)'], ['Anna', '12.04.1954', '03.02.2026', ''], ['Ben', '23.09.1980', '10.02.2026', ''], ['Clara', '05.01.1945', '14.02.2026', ''], ['David', '30.11.1991', '20.02.2026', ''], ['Emma', '17.07.1958', '01.03.2026', ''], ['Felix', '08.03.1967', '05.03.2026', '']],
        ziel: 'D2:D7', loesung: '=DATEDIF(B2;C2;"Y")', muss: ['DATEDIF'],
        tipp: '<code>=DATEDIF(B2;C2;"Y")</code>. "Y" steht für Jahre (years).',
        erklaerung: '71, 45, 81, 34, 67, 58. Achte auf Felix: Er wird erst am 08.03. 59, bei der Anreise am 05.03. ist er noch 58. DATEDIF zählt nur <b>volle</b> Jahre, genau wie beim Geburtstag.',
      },
      {
        text: 'Wie viele Anreisen gab es im <b>Februar 2026</b>? Ergebnis in <b>F2</b>.',
        tabelle: [['Gast', 'Anreise', 'Abreise', '', '', 'Anreisen Februar'], ['Anna', '03.02.2026', '11.02.2026', '', '', ''], ['Ben', '10.02.2026', '16.02.2026'], ['Clara', '14.02.2026', '28.02.2026'], ['David', '20.02.2026', '24.02.2026'], ['Emma', '01.03.2026', '10.03.2026'], ['Felix', '05.03.2026', '17.03.2026']],
        ziel: 'F2', loesung: '=ZÄHLENWENNS(B2:B7;">="&DATUM(2026;2;1);B2:B7;"<"&DATUM(2026;3;1))', muss: ['ZÄHLENWENNS', 'DATUM'],
        tipp: 'Zwei Grenzen: ab 01.02. und vor 01.03. <code>">="&amp;DATUM(2026;2;1)</code> klebt den Vergleich an das Datum.',
        erklaerung: '<b>4</b> Anreisen. Mit „vor dem 1. März“ als Obergrenze musst du nicht wissen, ob der Februar 28 oder 29 Tage hat.',
      },
      {
        text: 'Wie viele Tage nach dem Kauf wurde <b>reklamiert</b>? Ergebnis in <b>D2</b>.',
        tabelle: [['Produkt', 'Kaufdatum', 'Reklamation', 'Tage bis Reklamation'], ['Kopfhörer', '15.02.2026', '02.03.2026', ''], ['Kaffeemaschine', '06.03.2026', '27.03.2026', ''], ['Laufschuhe', '20.01.2026', '07.04.2026', '']],
        ziel: 'D2:D4', loesung: '=TAGE(C2;B2)', muss: ['TAGE'],
        tipp: '<code>=TAGE(C2;B2)</code>, das spätere Datum zuerst.',
        erklaerung: '15, 21 und 77 Tage. Excel rechnet Monatswechsel automatisch richtig, auch über den kurzen Februar hinweg.',
      },
      {
        text: 'Für die Geburtstagsliste: Hole das <b>Geburtsjahr</b>. Ergebnis in <b>C2</b>.',
        tabelle: [['Name', 'Geburtsdatum', 'Geburtsjahr'], ['Anna', '12.04.1954', ''], ['Ben', '23.09.1980', ''], ['Clara', '05.01.1945', ''], ['David', '30.11.1991', '']],
        ziel: 'C2:C5', loesung: '=JAHR(B2)', muss: ['JAHR'],
        tipp: '<code>=JAHR(B2)</code>',
        erklaerung: '1954, 1980, 1945, 1991. JAHR, MONAT und TAG zerlegen ein Datum in seine Teile, ähnlich wie LINKS und TEIL bei Text.',
      },
      {
        text: 'Fitnessstudio: Wie viele <b>volle Monate</b> lief der Vertrag bis zur Kündigung? Ergebnis in <b>D2</b>.',
        tabelle: [['Mitglied', 'Vertragsbeginn', 'Kündigung zum', 'Laufzeit (Monate)'], ['Anna', '04.02.2026', '10.08.2026', ''], ['Ben', '11.02.2026', '05.02.2027', ''], ['Clara', '15.02.2026', '15.11.2026', '']],
        ziel: 'D2:D4', loesung: '=DATEDIF(B2;C2;"M")', muss: ['DATEDIF'],
        tipp: '"M" steht für volle Monate: <code>=DATEDIF(B2;C2;"M")</code>.',
        erklaerung: '6, 11 und 9 Monate. Bei Ben fehlen bis zum vollen Jahr ein paar Tage, also sind es 11 und nicht 12 Monate.',
      },
      {
        text: 'Rückgabe ist innerhalb von <b>30 Tagen</b> möglich. Schreibe „möglich“ oder „zu spät“ in <b>D2</b>.',
        tabelle: [['Produkt', 'Kaufdatum', 'Reklamation', 'Rückgabe'], ['Kopfhörer', '15.02.2026', '02.03.2026', ''], ['Kaffeemaschine', '06.03.2026', '27.03.2026', ''], ['Laufschuhe', '20.01.2026', '07.04.2026', '']],
        ziel: 'D2:D4', loesung: '=WENN(TAGE(C2;B2)<=30;"möglich";"zu spät")', muss: ['WENN', 'TAGE'],
        tipp: 'TAGE kommt in die WENN-Bedingung: <code>TAGE(C2;B2)&lt;=30</code>.',
        erklaerung: 'möglich, möglich, zu spät. Datum rechnen und Entscheidung in einer Formel: So überwachst du Fristen automatisch.',
      },
      {
        text: 'Wie viele Gäste reisen <b>ab dem 1. März 2026</b> an? Ergebnis in <b>F2</b>.',
        tabelle: [['Gast', 'Anreise', 'Abreise', '', '', 'ab März'], ['Anna', '03.02.2026', '11.02.2026', '', '', ''], ['Ben', '10.02.2026', '16.02.2026'], ['Clara', '14.02.2026', '28.02.2026'], ['David', '20.02.2026', '24.02.2026'], ['Emma', '01.03.2026', '10.03.2026'], ['Felix', '05.03.2026', '17.03.2026']],
        ziel: 'F2', loesung: '=ZÄHLENWENN(B2:B7;">="&DATUM(2026;3;1))', muss: ['ZÄHLENWENN', 'DATUM'],
        tipp: '<code>=ZÄHLENWENN(B2:B7;">="&amp;DATUM(2026;3;1))</code>',
        erklaerung: '<b>2</b> (Emma und Felix). Emma reist genau am 01.03. an und wird dank <code>&gt;=</code> mitgezählt.',
      },
      {
        text: 'An welchem <b>Tag des Monats</b> reisen die Gäste an? Ergebnis in <b>D2</b>.',
        tabelle: [['Gast', 'Anreise', 'Abreise', 'Tag'], ['Anna', '03.02.2026', '11.02.2026', ''], ['Ben', '10.02.2026', '16.02.2026', ''], ['Clara', '14.02.2026', '28.02.2026', '']],
        ziel: 'D2:D4', loesung: '=TAG(B2)', muss: ['TAG'],
        tipp: '<code>=TAG(B2)</code>',
        erklaerung: '3, 10, 14. TAG gibt nur die Tageszahl zurück, nicht den Wochentag. Dafür gäbe es WOCHENTAG.',
      },
    ],
  },
  {
    id: 'fehlend', einheit: 'Daten aufbereiten', titel: 'Fehlende Werte', symbol: '🕳️',
    theorie: {
      warum: 'Echte Listen haben Lücken: Ein Zählerstand wurde nicht abgelesen, jemand schreibt „k.A.“ statt einer Zahl. Wer das übersieht, rechnet falsch oder bekommt Fehlermeldungen. Excel hilft dir, Lücken zu <b>finden</b>, zu <b>zählen</b> und <b>abzufangen</b>.',
      syntax: '=WENNFEHLER(Formel;Ersatz)',
      argumente: [
        ['ANZAHL(Bereich)', 'Zählt nur Zellen mit <b>Zahlen</b>.'],
        ['ANZAHL2(Bereich)', 'Zählt alle <b>nicht leeren</b> Zellen, auch Text wie „k.A.“.'],
        ['ANZAHLLEEREZELLEN(Bereich)', 'Zählt leere Zellen.'],
        ['WENNFEHLER(Formel;Ersatz)', 'Liefert das Ergebnis der Formel oder, bei einem Fehler wie <code>#WERT!</code> oder <code>#DIV/0!</code>, den Ersatz.'],
      ],
      beispiel: { formel: '=WENNFEHLER(B2/C2;"–")', text: 'Ist C2 leer oder Text, erscheint „–“ statt <code>#DIV/0!</code>.' },
      fehler: [
        'Leere Zellen als 0 eintragen: Eine 0 ist ein echter Wert und verfälscht den Mittelwert. Fehlendes bleibt leer.',
        'WENNFEHLER zu früh einsetzen: Es versteckt <b>alle</b> Fehler, auch echte Tippfehler in der Formel. Erst prüfen, dann abfangen.',
        'MITTELWERT ignoriert leere Zellen und Text, zählt aber Nullen mit. Das ist meistens gewollt, aber man sollte es wissen.',
      ],
      praxis: 'Umfragen mit unbeantworteten Fragen, Zählerstände, Haushaltsbücher mit Lücken, Exporte aus Apps: Vor jeder Auswertung erst zählen, was fehlt.',
    },
    aufgaben: [
      {
        text: 'Stromverbrauch von 10 Wohnungen. Bei wie vielen fehlt der <b>Sommer-Wert</b> (leere Zelle)? Ergebnis in <b>E2</b>.',
        tabelle: [['Wohnung', 'Winter (kWh/Tag)', 'Sommer (kWh/Tag)', '', 'fehlend'], ['Whg. 1', 13.2, 10.9, '', ''], ['Whg. 2', 14.1, ''], ['Whg. 3', 11.8, 9.4], ['Whg. 4', 15, 13.6], ['Whg. 5', 12.4, ''], ['Whg. 6', 13.9, 11.2], ['Whg. 7', 12, 'k.A.'], ['Whg. 8', 14.6, 12.9], ['Whg. 9', 13.3, 11.8], ['Whg. 10', 11.5, 8.9]],
        ziel: 'E2', loesung: '=ANZAHLLEEREZELLEN(C2:C11)', muss: ['ANZAHLLEEREZELLEN'],
        tipp: '<code>=ANZAHLLEEREZELLEN(C2:C11)</code>',
        erklaerung: '<b>2</b> leere Zellen (Whg. 2 und 5). Das „k.A.“ bei Wohnung 7 ist nicht leer, das ist Text. Dafür brauchst du gleich eine andere Funktion.',
      },
      {
        text: 'Wie viele <b>gültige Zahlen</b> gibt es in der Sommer-Spalte? Ergebnis in <b>E2</b>.',
        tabelle: [['Wohnung', 'Winter (kWh/Tag)', 'Sommer (kWh/Tag)', '', 'gültig'], ['Whg. 1', 13.2, 10.9, '', ''], ['Whg. 2', 14.1, ''], ['Whg. 3', 11.8, 9.4], ['Whg. 4', 15, 13.6], ['Whg. 5', 12.4, ''], ['Whg. 6', 13.9, 11.2], ['Whg. 7', 12, 'k.A.'], ['Whg. 8', 14.6, 12.9], ['Whg. 9', 13.3, 11.8], ['Whg. 10', 11.5, 8.9]],
        ziel: 'E2', loesung: '=ANZAHL(C2:C11)', muss: ['ANZAHL'],
        tipp: 'ANZAHL zählt nur Zahlen.',
        erklaerung: '<b>7</b>. 10 Wohnungen minus 2 leer minus 1 „k.A.“. Mit diesen 7 Werten rechnet z. B. MITTELWERT.',
      },
      {
        text: 'Wie <b>vollständig</b> ist die Sommer-Spalte? Teile die gültigen Werte durch die Anzahl Wohnungen. Ergebnis in <b>E2</b>.',
        tabelle: [['Wohnung', 'Winter (kWh/Tag)', 'Sommer (kWh/Tag)', '', 'Vollständigkeit'], ['Whg. 1', 13.2, 10.9, '', ''], ['Whg. 2', 14.1, ''], ['Whg. 3', 11.8, 9.4], ['Whg. 4', 15, 13.6], ['Whg. 5', 12.4, ''], ['Whg. 6', 13.9, 11.2], ['Whg. 7', 12, 'k.A.'], ['Whg. 8', 14.6, 12.9], ['Whg. 9', 13.3, 11.8], ['Whg. 10', 11.5, 8.9]],
        ziel: 'E2', loesung: '=ANZAHL(C2:C11)/ANZAHL2(A2:A11)', muss: ['ANZAHL', 'ANZAHL2'],
        tipp: 'Gültige Werte <code>ANZAHL(C2:C11)</code> geteilt durch alle Wohnungen <code>ANZAHL2(A2:A11)</code>.',
        erklaerung: '7 ÷ 10 = <b>0,7</b>, also 70 % vollständig. ANZAHL2 zählt die Wohnungsnamen, weil das Text ist und ANZAHL dort 0 liefern würde.',
      },
      {
        text: 'Markiere fehlende Sommer-Werte: Ist die Zelle leer, schreibe „fehlt“, sonst übernimm den Wert. Ergebnis in <b>D2</b>.',
        tabelle: [['Wohnung', 'Winter (kWh/Tag)', 'Sommer (kWh/Tag)', 'Kontrolle'], ['Whg. 1', 13.2, 10.9, ''], ['Whg. 2', 14.1, '', ''], ['Whg. 3', 11.8, 9.4, ''], ['Whg. 4', 15, 13.6, ''], ['Whg. 5', 12.4, '', '']],
        ziel: 'D2:D6', loesung: '=WENN(C2="";"fehlt";C2)', muss: ['WENN'],
        tipp: 'Leer prüfst du mit <code>C2=""</code>, zwei Anführungszeichen ohne etwas dazwischen.',
        erklaerung: '10,9 · fehlt · 9,4 · 13,6 · fehlt. So fallen Lücken beim Durchsehen sofort auf.',
      },
      {
        text: 'Wie viel kWh pro Tag spart jede Wohnung im Sommer (Winter − Sommer)? Fange Fehler mit „fehlt“ ab. Ergebnis in <b>D2</b>.',
        tabelle: [['Wohnung', 'Winter (kWh/Tag)', 'Sommer (kWh/Tag)', 'Ersparnis'], ['Whg. 1', 13.2, 10.9, ''], ['Whg. 5', 12.4, '', ''], ['Whg. 7', 12, 'k.A.', ''], ['Whg. 8', 14.6, 12.9, '']],
        ziel: 'D2:D5', loesung: '=WENNFEHLER(B2-C2;"fehlt")', muss: ['WENNFEHLER'],
        tipp: '<code>=WENNFEHLER(B2-C2;"fehlt")</code>',
        erklaerung: '2,3 · 12,4 · fehlt · 1,7. Achtung bei Wohnung 5: Die leere Zelle zählt als 0, also kommt <b>12,4</b> heraus, ein falsches Ergebnis ohne Fehlermeldung! Nur „k.A.“ erzeugt <code>#WERT!</code>, das WENNFEHLER abfängt. Leere Zellen also vorher prüfen.',
      },
      {
        text: 'Spendenaktionen: Wie viel € kamen <b>pro Person</b> zusammen? Fange Fehler mit „fehlt“ ab. Ergebnis in <b>D2</b>.',
        tabelle: [['Aktion', 'Spenden (€)', 'Teilnehmende', '€ pro Person'], ['Flohmarkt', 450, 95, ''], ['Kuchenbasar', 600, '', ''], ['Spendenlauf', 900, 150, ''], ['Tombola', 200, 'k.A.', '']],
        ziel: 'D2:D5', loesung: '=WENNFEHLER(B2/C2;"fehlt")', muss: ['WENNFEHLER'],
        tipp: '<code>=WENNFEHLER(B2/C2;"fehlt")</code>',
        erklaerung: 'ca. 4,74 € · fehlt · 6 € · fehlt. Beim <b>Teilen</b> ist eine leere Zelle ein Fehler (<code>#DIV/0!</code>, durch 0 teilen geht nicht), den WENNFEHLER sauber abfängt.',
      },
      {
        text: 'Wie viele Einträge in der Sommer-Spalte sind <b>Text statt Zahl</b>? Ergebnis in <b>E2</b>.',
        tabelle: [['Wohnung', 'Winter (kWh/Tag)', 'Sommer (kWh/Tag)', '', 'Text-Einträge'], ['Whg. 1', 13.2, 10.9, '', ''], ['Whg. 2', 14.1, ''], ['Whg. 3', 11.8, 9.4], ['Whg. 4', 15, 13.6], ['Whg. 5', 12.4, ''], ['Whg. 6', 13.9, 11.2], ['Whg. 7', 12, 'k.A.'], ['Whg. 8', 14.6, 12.9], ['Whg. 9', 13.3, 11.8], ['Whg. 10', 11.5, 8.9]],
        ziel: 'E2', loesung: '=ANZAHL2(C2:C11)-ANZAHL(C2:C11)', muss: ['ANZAHL2', 'ANZAHL'],
        tipp: 'Alle nicht leeren (ANZAHL2) minus alle Zahlen (ANZAHL).',
        erklaerung: '8 − 7 = <b>1</b> („k.A.“). Ein schneller Check, ob sich irgendwo Text in eine Zahlenspalte geschlichen hat, z. B. „ca. 12“ oder „12 kWh“.',
      },
      {
        text: 'Durchschnittlicher Sommer-Verbrauch, auf <b>1 Nachkommastelle</b> gerundet. Ergebnis in <b>E2</b>.',
        tabelle: [['Wohnung', 'Winter (kWh/Tag)', 'Sommer (kWh/Tag)', '', 'Ø Sommer'], ['Whg. 1', 13.2, 10.9, '', ''], ['Whg. 2', 14.1, ''], ['Whg. 3', 11.8, 9.4], ['Whg. 4', 15, 13.6], ['Whg. 5', 12.4, ''], ['Whg. 6', 13.9, 11.2], ['Whg. 7', 12, 'k.A.'], ['Whg. 8', 14.6, 12.9], ['Whg. 9', 13.3, 11.8], ['Whg. 10', 11.5, 8.9]],
        ziel: 'E2', loesung: '=RUNDEN(MITTELWERT(C2:C11);1)', muss: ['RUNDEN', 'MITTELWERT'],
        tipp: '<code>=RUNDEN(MITTELWERT(C2:C11);1)</code>',
        erklaerung: '<b>11,2</b> kWh. MITTELWERT überspringt leere Zellen und Text automatisch und rechnet mit den 7 gültigen Werten. Hätte jemand 0 statt leer eingetragen, wäre der Schnitt viel zu niedrig.',
      },
      {
        text: 'Sind beide Werte (Winter und Sommer) vorhanden? „vollständig“ oder „unvollständig“ in <b>D2</b>.',
        tabelle: [['Wohnung', 'Winter (kWh/Tag)', 'Sommer (kWh/Tag)', 'Status'], ['Whg. 1', 13.2, 10.9, ''], ['Whg. 2', 14.1, '', ''], ['Whg. 3', '', 9.4, ''], ['Whg. 7', 12, 'k.A.', ''], ['Whg. 8', 14.6, 12.9, '']],
        ziel: 'D2:D6', loesung: '=WENN(ANZAHL(B2:C2)<2;"unvollständig";"vollständig")', muss: ['WENN', 'ANZAHL'],
        tipp: '<code>ANZAHL(B2:C2)</code> zählt die Zahlen in der Zeile. Weniger als 2 heißt: Es fehlt etwas.',
        erklaerung: 'Nur Wohnung 1 und 8 sind vollständig. ANZAHL erwischt leere Zellen <b>und</b> Text auf einmal, robuster als zwei einzelne Prüfungen.',
      },
    ],
  },

  // ================= EINHEIT 4: PROFI-WERKZEUGE =================
  {
    id: 'sverweis', einheit: 'Profi-Werkzeuge', titel: 'Nachschlagen', symbol: '🔎',
    theorie: {
      warum: 'Du hast eine Liste mit Namen und willst zu jedem Namen einen Wert aus einer anderen Tabelle holen, etwa den Preis zur Artikelnummer oder den Kurstermin zur Gruppe. Statt zu suchen und abzutippen, schlägt SVERWEIS (oder das neuere XVERWEIS) für dich nach, wie ein Telefonbuch.',
      syntax: '=SVERWEIS(Suchwert;Tabelle;Spalte;FALSCH)',
      argumente: [
        ['Suchwert', 'Was gesucht wird, z. B. ein Name oder eine Artikelnummer.'],
        ['Tabelle', 'Der Nachschlagebereich. Gesucht wird immer in seiner <b>ersten</b> Spalte.'],
        ['Spalte', 'Aus der wievielten Spalte der Tabelle das Ergebnis kommt (1 = erste).'],
        ['FALSCH / WAHR', 'FALSCH = genaue Übereinstimmung (fast immer richtig). WAHR = ungefähre Suche für Stufen wie Preis- oder Altersklassen.'],
        ['XVERWEIS(Suchwert;Suchspalte;Ergebnisspalte)', 'Moderner und einfacher: Such- und Ergebnisspalte gibst du direkt an.'],
      ],
      beispiel: { formel: '=SVERWEIS("Milch";A2:C50;3;FALSCH)', text: 'Sucht „Milch“ in Spalte A und liefert den Preis aus der 3. Spalte.' },
      fehler: [
        '<code>FALSCH</code> vergessen → Excel sucht ungefähr und liefert womöglich einen <b>falschen</b> Treffer ohne Fehlermeldung.',
        'Tabellenbereich ohne $: Beim Kopieren verrutscht er → <code>#NV</code>. Immer <code>$A$2:$B$4</code>.',
        'Der Suchwert steht nicht in der ersten Spalte → SVERWEIS findet nichts. Dann INDEX/VERGLEICH oder XVERWEIS nehmen.',
      ],
      praxis: 'Preise zu Artikelnummern, Postleitzahl → Ort, Mitarbeiter → Abteilung, Note → Notenstufe, Tarif → Monatsbeitrag.',
    },
    aufgaben: [
      {
        text: 'Hole zu jeder Person den <b>Kurstermin</b> ihrer Gruppe aus der kleinen Tabelle links. Ergebnis in <b>F2</b>.',
        tabelle: [['Gruppe', 'Kurstermin', '', 'Name', 'Gruppe', 'Termin'], ['A', 'Montag 18 Uhr', '', 'Anna', 'B', ''], ['B', 'Mittwoch 18 Uhr', '', 'Ben', 'A', ''], ['C', 'Samstag 10 Uhr', '', 'Clara', 'C', '']],
        ziel: 'F2:F4', loesung: '=SVERWEIS(E2;$A$2:$B$4;2;FALSCH)', muss: ['SVERWEIS'],
        tipp: '<code>=SVERWEIS(E2;$A$2:$B$4;2;FALSCH)</code>. Die Dollarzeichen halten die Tabelle fest.',
        erklaerung: 'Mittwoch, Montag, Samstag. SVERWEIS sucht den Wert aus E2 in der ersten Spalte der Tabelle und gibt den Wert aus Spalte 2 derselben Zeile zurück.',
      },
      {
        text: 'Wie viele Punkte hat <b>David</b>? Nutze SVERWEIS. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Punkte David'), ziel: 'G2', loesung: '=SVERWEIS("David";A2:F11;2;FALSCH)', muss: ['SVERWEIS'],
        tipp: '<code>=SVERWEIS("David";A2:F11;2;FALSCH)</code>. Die Punkte stehen in Spalte 2 des Bereichs.',
        erklaerung: '<b>34</b>. Bei 10 Zeilen findest du das auch mit bloßem Auge, bei 10.000 nicht mehr.',
      },
      {
        text: 'In welcher <b>Gruppe</b> ist <b>Hannes</b>? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Gruppe Hannes'), ziel: 'G2', loesung: '=SVERWEIS("Hannes";A2:F11;4;FALSCH)', muss: ['SVERWEIS'],
        tipp: 'Die Gruppe ist die 4. Spalte des Bereichs A:F.',
        erklaerung: '<b>B</b>. Die Spaltennummer zählt ab dem <b>Anfang des Bereichs</b>, nicht ab Spalte A des Blattes. Beginnt der Bereich bei C, ist C die Spalte 1.',
      },
      {
        text: 'Wie viele Übungen hat <b>Felix</b> abgegeben? Nutze <b>XVERWEIS</b>. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Abgaben Felix'), ziel: 'G2', loesung: '=XVERWEIS("Felix";A2:A11;F2:F11)', muss: ['XVERWEIS'],
        tipp: '<code>=XVERWEIS("Felix";A2:A11;F2:F11)</code>: suchen in A, Ergebnis aus F.',
        erklaerung: '<b>12</b>. Bei XVERWEIS musst du keine Spalten zählen und die Ergebnisspalte darf sogar <b>links</b> von der Suchspalte liegen.',
      },
      {
        text: 'Wie viele Punkte hat <b>Ilyas</b>? Nutze XVERWEIS. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Punkte Ilyas'), ziel: 'G2', loesung: '=XVERWEIS("Ilyas";A2:A11;B2:B11)', muss: ['XVERWEIS'],
        tipp: 'Suchspalte A, Ergebnisspalte B.',
        erklaerung: '<b>63</b>. XVERWEIS gibt es ab Excel 2021 bzw. Microsoft 365. In älteren Versionen nimmst du SVERWEIS oder INDEX/VERGLEICH.',
      },
      {
        text: 'Kino: Ordne jedem Alter die <b>Ticketart</b> zu (ab 0 Kind, ab 18 Erwachsen, ab 65 Senior). Nutze die <b>ungefähre Suche</b>. Ergebnis in <b>B2</b>.',
        tabelle: [['Alter', 'Ticket', '', 'ab Alter', 'Ticket'], [34, '', '', 0, 'Kind'], [72, '', '', 18, 'Erwachsen'], [12, '', '', 65, 'Senior'], [65, '']],
        ziel: 'B2:B5', loesung: '=SVERWEIS(A2;$D$2:$E$4;2;WAHR)', muss: ['SVERWEIS'],
        tipp: 'Mit <code>WAHR</code> am Ende sucht SVERWEIS den größten Wert, der noch ≤ dem Suchwert ist.',
        erklaerung: 'Erwachsen, Senior, Kind, Senior. Für Stufen ist WAHR praktisch. Die erste Spalte muss dafür <b>aufsteigend sortiert</b> sein. Genau 65 landet bei „Senior“.',
      },
      {
        text: 'Wie viele Übungen hat <b>Jana</b> abgegeben? Nutze SVERWEIS. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Abgaben Jana'), ziel: 'G2', loesung: '=SVERWEIS("Jana";A2:F11;6;FALSCH)', muss: ['SVERWEIS'],
        tipp: 'Abgaben sind die 6. Spalte des Bereichs.',
        erklaerung: '<b>16</b>, die meisten im Kurs.',
      },
      {
        text: 'Wie lange lernt <b>Ben</b>? Nutze XVERWEIS. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Lernzeit Ben'), ziel: 'G2', loesung: '=XVERWEIS("Ben";A2:A11;E2:E11)', muss: ['XVERWEIS'],
        tipp: 'Suchspalte A, Ergebnisspalte E.',
        erklaerung: '<b>120</b> Minuten.',
      },
    ],
  },
  {
    id: 'indexvergleich', einheit: 'Profi-Werkzeuge', titel: 'INDEX & VERGLEICH', symbol: '🧭',
    theorie: {
      warum: 'INDEX und VERGLEICH sind das Profi-Duo zum Nachschlagen. VERGLEICH sagt dir, <b>an welcher Stelle</b> etwas steht, INDEX holt den Wert <b>von einer Stelle</b>. Zusammen schlagen sie in jede Richtung nach und beantworten Fragen wie „Wer hat die meisten Punkte?“.',
      syntax: '=INDEX(Ergebnisspalte;VERGLEICH(Suchwert;Suchspalte;0))',
      argumente: [
        ['VERGLEICH(Suchwert;Bereich;0)', 'Liefert die <b>Position</b> des Suchwerts. 0 = genaue Übereinstimmung.'],
        ['INDEX(Bereich;n)', 'Liefert den <b>n-ten Wert</b> aus dem Bereich.'],
        ['Kombination', 'VERGLEICH findet die Zeile, INDEX holt daraus den Wert aus einer beliebigen Spalte.'],
        ['WENNFEHLER', 'Fängt <code>#NV</code> ab, wenn der Suchwert nicht existiert.'],
      ],
      beispiel: { formel: '=INDEX(A2:A11;VERGLEICH(MAX(B2:B11);B2:B11;0))', text: 'Wer hat die meisten Punkte? MAX findet den Wert, VERGLEICH die Zeile, INDEX den Namen.' },
      fehler: [
        'Die 0 bei VERGLEICH vergessen → ungefähre Suche, falsches Ergebnis.',
        'Bereiche unterschiedlicher Höhe (<code>A2:A11</code> und <code>B2:B12</code>) → Werte verrutschen um eine Zeile.',
        'Mehrere gleiche Werte: VERGLEICH findet immer nur den <b>ersten</b> Treffer.',
      ],
      praxis: 'Bestseller im Sortiment finden, günstigsten Anbieter in einer Preisliste, Monat mit den höchsten Ausgaben, beste Verkäuferin des Quartals.',
    },
    aufgaben: [
      {
        text: 'An welcher <b>Position</b> steht <b>Emma</b> in der Liste? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Position Emma'), ziel: 'G2', loesung: '=VERGLEICH("Emma";A2:A11;0)', muss: ['VERGLEICH'],
        tipp: '<code>=VERGLEICH("Emma";A2:A11;0)</code>',
        erklaerung: '<b>5</b>. Emma steht an 5. Stelle des Bereichs A2:A11 (in Zeile 6 des Blattes, weil der Bereich erst in Zeile 2 beginnt).',
      },
      {
        text: 'Wie lautet der <b>3. Wert</b> der Punkte-Spalte? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Punkte Nr. 3'), ziel: 'G2', loesung: '=INDEX(B2:B11;3)', muss: ['INDEX'],
        tipp: '<code>=INDEX(B2:B11;3)</code>',
        erklaerung: '<b>81</b> (Clara). INDEX zählt die Position innerhalb des Bereichs, genau wie VERGLEICH.',
      },
      {
        text: 'Kombiniere beide: Wie viele Übungen hat <b>Greta</b> abgegeben? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Abgaben Greta'), ziel: 'G2', loesung: '=INDEX(F2:F11;VERGLEICH("Greta";A2:A11;0))', muss: ['INDEX', 'VERGLEICH'],
        tipp: 'VERGLEICH liefert die Position, INDEX holt damit den Wert: <code>=INDEX(F2:F11;VERGLEICH("Greta";A2:A11;0))</code>.',
        erklaerung: '<b>10</b>. VERGLEICH findet Greta an Position 7, INDEX holt den 7. Wert aus Spalte F. Das ist das Gleiche wie ein SVERWEIS, nur flexibler.',
      },
      {
        text: 'Wie viele <b>Punkte</b> hat die Person mit der <b>längsten Lernzeit</b>? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Punkte bei max. Lernzeit'), ziel: 'G2', loesung: '=INDEX(B2:B11;VERGLEICH(MAX(E2:E11);E2:E11;0))', muss: ['INDEX', 'VERGLEICH', 'MAX'],
        tipp: 'Suchwert ist <code>MAX(E2:E11)</code>: <code>=INDEX(B2:B11;VERGLEICH(MAX(E2:E11);E2:E11;0))</code>.',
        erklaerung: '<b>58</b>. Felix lernt am längsten (165 min), hat aber nur 58 Punkte. Viel Lernzeit garantiert also keine hohe Punktzahl. Drei Funktionen ineinander, von innen nach außen gelesen.',
      },
      {
        text: 'Suche die Punkte von <b>Karl</b>. Karl ist nicht im Kurs, also soll „nicht gefunden“ erscheinen. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Punkte Karl'), ziel: 'G2', loesung: '=WENNFEHLER(SVERWEIS("Karl";A2:F11;2;FALSCH);"nicht gefunden")', muss: ['WENNFEHLER', 'SVERWEIS'],
        tipp: 'Packe den SVERWEIS in WENNFEHLER: <code>=WENNFEHLER(SVERWEIS(…);"nicht gefunden")</code>.',
        erklaerung: 'Ohne WENNFEHLER stünde <code>#NV</code> da („nicht vorhanden“). Mit WENNFEHLER bekommt die Person, die die Tabelle liest, eine verständliche Meldung.',
      },
      {
        text: 'In welcher <b>Gruppe</b> ist <b>Hannes</b>? Nutze INDEX und VERGLEICH. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Gruppe Hannes'), ziel: 'G2', loesung: '=INDEX(D2:D11;VERGLEICH("Hannes";A2:A11;0))', muss: ['INDEX', 'VERGLEICH'],
        tipp: 'Ergebnisspalte D, Suchspalte A.',
        erklaerung: '<b>B</b>. Gleiche Antwort wie mit SVERWEIS, aber du musst keine Spalten zählen.',
      },
      {
        text: 'Wer hat die <b>wenigsten</b> Übungen abgegeben? Gib den Namen aus. Ergebnis in <b>G2</b>.',
        tabelle: kurs('wenigste Abgaben'), ziel: 'G2', loesung: '=INDEX(A2:A11;VERGLEICH(MIN(F2:F11);F2:F11;0))', muss: ['INDEX', 'VERGLEICH', 'MIN'],
        tipp: 'Wie beim Maximum, nur mit <code>MIN(F2:F11)</code>.',
        erklaerung: '<b>David</b> mit 4 Abgaben. Hier liegt die Ergebnisspalte (A, Namen) <b>links</b> von der Suchspalte (F). Das kann SVERWEIS nicht.',
      },
      {
        text: 'An welcher Position steht die Lernzeit <b>165</b>? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Position 165 min'), ziel: 'G2', loesung: '=VERGLEICH(165;E2:E11;0)', muss: ['VERGLEICH'],
        tipp: 'Zahlen suchst du ohne Anführungszeichen: <code>=VERGLEICH(165;E2:E11;0)</code>.',
        erklaerung: '<b>6</b> (Felix). VERGLEICH funktioniert mit Text und Zahlen.',
      },
      {
        text: 'Wer hat die <b>meisten Punkte</b>? Gib den Namen aus. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Bestnote'), ziel: 'G2', loesung: '=INDEX(A2:A11;VERGLEICH(MAX(B2:B11);B2:B11;0))', muss: ['INDEX', 'VERGLEICH', 'MAX'],
        tipp: '<code>=INDEX(A2:A11;VERGLEICH(MAX(B2:B11);B2:B11;0))</code>',
        erklaerung: '<b>Jana</b> mit 88 Punkten. Dieses Muster („Wer hat den höchsten Wert?“) brauchst du in jeder Rangliste.',
      },
    ],
  },
  {
    id: 'statistik', einheit: 'Profi-Werkzeuge', titel: 'Statistik-Grundlagen', symbol: '📈',
    theorie: {
      warum: 'Der Durchschnitt allein erzählt oft nur die halbe Geschichte. Ein Beispiel: Verdienen neun Leute 3.000 € und eine Person 100.000 €, liegt der Durchschnitt bei 12.700 €, obwohl fast niemand so viel verdient. Der <b>Median</b> (3.000 €) beschreibt die typische Person besser. Dazu kommen <b>Streuung</b> und <b>Anteile</b>.',
      syntax: '=MEDIAN(Bereich)',
      argumente: [
        ['MEDIAN', 'Der mittlere Wert, wenn alle sortiert sind. Unempfindlich gegen Ausreißer.'],
        ['STABW.S', 'Standardabweichung: Wie weit liegen die Werte im Schnitt vom Mittelwert weg? Das .S steht für Stichprobe.'],
        ['Anteil', '<code>=ZÄHLENWENN(…)/ANZAHL2(…)</code> ergibt einen Anteil zwischen 0 und 1. Als Prozent formatiert: 0,5 → 50 %.'],
        ['RUNDEN(…;1)', 'Für Berichte reichen meist 1 Nachkommastelle.'],
      ],
      beispiel: { formel: '=RUNDEN(MITTELWERT(B2:B11);1)&" ± "&RUNDEN(STABW.S(B2:B11);1)', text: 'Ergibt „61,4 ± 19,9“: Mittelwert und Streuung in einer Zelle.' },
      fehler: [
        'Mittelwert bei Ausreißern: Ein einzelner Extremwert verzerrt ihn stark → Median angeben.',
        'STABW.N statt STABW.S: .N ist nur für die Gesamtheit aller Fälle gedacht. Für Stichproben (fast immer) STABW.S.',
        'Anteil durch falsche Basis teilen: Bei fehlenden Werten durch die Zahl der <b>gültigen</b> Angaben teilen.',
      ],
      praxis: 'Mittlere Miete in der Stadt, typische Lieferzeit, Gehaltsvergleiche, Notenspiegel, Anteil zufriedener Kunden in einer Umfrage.',
    },
    aufgaben: [
      {
        text: 'Was ist der <b>Median</b> der Abgaben? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Median Abgaben'), ziel: 'G2', loesung: '=MEDIAN(F2:F11)', muss: ['MEDIAN'],
        tipp: '<code>=MEDIAN(F2:F11)</code>',
        erklaerung: '<b>8,5</b>. Sortiert: 4, 5, 6, 7, <b>8, 9</b>, 10, 12, 14, 16. Bei einer geraden Anzahl ist der Median der Durchschnitt der beiden mittleren Werte.',
      },
      {
        text: 'Was ist der <b>Median</b> der Lernzeit? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Median Lernzeit'), ziel: 'G2', loesung: '=MEDIAN(E2:E11)', muss: ['MEDIAN'],
        tipp: '<code>=MEDIAN(E2:E11)</code>',
        erklaerung: '<b>115</b> Minuten, ganz nah am Mittelwert (115,5). Liegen Median und Mittelwert nah beieinander, gibt es kaum Ausreißer.',
      },
      {
        text: 'Durchschnittliche <b>Punkte</b>, auf <b>1 Nachkommastelle</b> gerundet. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Ø Punkte'), ziel: 'G2', loesung: '=RUNDEN(MITTELWERT(B2:B11);1)', muss: ['RUNDEN', 'MITTELWERT'],
        tipp: '<code>=RUNDEN(MITTELWERT(B2:B11);1)</code>',
        erklaerung: '<b>61,4</b> Punkte.',
      },
      {
        text: '<b>Standardabweichung</b> der Punkte, auf 1 Nachkommastelle. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Streuung Punkte'), ziel: 'G2', loesung: '=RUNDEN(STABW.S(B2:B11);1)', muss: ['RUNDEN', 'STABW.S'],
        tipp: '<code>=RUNDEN(STABW.S(B2:B11);1)</code>',
        erklaerung: '<b>19,9</b>. Die Punkte liegen im Schnitt etwa 20 Punkte vom Mittelwert 61,4 entfernt. Die Leistungen im Kurs sind also sehr unterschiedlich.',
      },
      {
        text: 'Wie groß ist der <b>Anteil der Frauen</b>? Ergebnis in <b>G2</b> (als Dezimalzahl).',
        tabelle: kurs('Anteil Frauen'), ziel: 'G2', loesung: '=ZÄHLENWENN(C2:C11;"w")/ANZAHL2(C2:C11)', muss: ['ZÄHLENWENN', 'ANZAHL2'],
        tipp: 'Frauen zählen und durch alle Einträge teilen: <code>=ZÄHLENWENN(C2:C11;"w")/ANZAHL2(C2:C11)</code>.',
        erklaerung: '<b>0,5</b>, also 50 %. Mit dem Prozent-Format (Start → %) zeigt Excel das direkt als 50 % an.',
      },
      {
        text: 'Wie groß ist der Anteil von <b>Gruppe C</b>? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Anteil Gruppe C'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"C")/ANZAHL2(D2:D11)', muss: ['ZÄHLENWENN', 'ANZAHL2'],
        tipp: 'Gleiches Muster, Spalte D.',
        erklaerung: '<b>0,3</b>, also 30 % (3 von 10).',
      },
      {
        text: 'Was ist der <b>Median</b> der Punkte? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Median Punkte'), ziel: 'G2', loesung: '=MEDIAN(B2:B11)', muss: ['MEDIAN'],
        tipp: '<code>=MEDIAN(B2:B11)</code>',
        erklaerung: '<b>65</b>. Der Median liegt über dem Mittelwert (61,4). Ein paar sehr niedrige Werte (29, 34) ziehen den Mittelwert nach unten, den Median kaum.',
      },
      {
        text: '<b>Standardabweichung</b> der Lernzeit, auf 1 Nachkommastelle. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Streuung Lernzeit'), ziel: 'G2', loesung: '=RUNDEN(STABW.S(E2:E11);1)', muss: ['RUNDEN', 'STABW.S'],
        tipp: '<code>=RUNDEN(STABW.S(E2:E11);1)</code>',
        erklaerung: '<b>30,9</b> Minuten.',
      },
      {
        text: 'Durchschnittliche <b>Abgaben</b>, auf 1 Nachkommastelle. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Ø Abgaben'), ziel: 'G2', loesung: '=RUNDEN(MITTELWERT(F2:F11);1)', muss: ['RUNDEN', 'MITTELWERT'],
        tipp: '<code>=RUNDEN(MITTELWERT(F2:F11);1)</code>',
        erklaerung: '<b>9,1</b> Abgaben, etwas über dem Median (8,5). Zwei fleißige Personen mit 14 und 16 ziehen den Schnitt nach oben.',
      },
      {
        text: 'Wie groß ist der Anteil von <b>Gruppe A</b>? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Anteil Gruppe A'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"A")/ANZAHL2(D2:D11)', muss: ['ZÄHLENWENN', 'ANZAHL2'],
        tipp: 'Gleiches Muster wie bei Gruppe C.',
        erklaerung: '<b>0,4</b>, also 40 %.',
      },
    ],
  },
  {
    id: 'verteilung', einheit: 'Profi-Werkzeuge', titel: 'Verteilung & Zusammenhang', symbol: '📊',
    theorie: {
      warum: 'Wie sind die Werte verteilt, und hängen zwei Dinge zusammen? <b>Quartile</b> teilen sortierte Daten in vier gleich große Teile, <b>KGRÖSSTE/KKLEINSTE</b> finden Platz 2, 3 … einer Rangliste, und <b>KORREL</b> misst, ob zwei Größen gemeinsam steigen, z. B. Abgaben und Punkte.',
      syntax: '=QUARTILE.INKL(Bereich;1)',
      argumente: [
        ['QUARTILE.INKL(Bereich;q)', 'q = 1: unteres Quartil (25 % liegen darunter), 2: Median, 3: oberes Quartil (75 %).'],
        ['QUANTIL.INKL(Bereich;p)', 'Beliebige Grenze: p = 0,9 → 90 % der Werte liegen darunter.'],
        ['KGRÖSSTE / KKLEINSTE(Bereich;k)', 'Der k-größte bzw. k-kleinste Wert.'],
        ['KORREL(Bereich1;Bereich2)', 'Korrelation r zwischen −1 und +1. Nahe +1: steigen gemeinsam, nahe 0: kein Zusammenhang.'],
      ],
      beispiel: { formel: '=QUARTILE.INKL(F2:F11;3)-QUARTILE.INKL(F2:F11;1)', text: 'Der <b>Interquartilsabstand</b> (IQR): In diesem Bereich liegt die mittlere Hälfte aller Werte.' },
      fehler: [
        'Korrelation ist keine Ursache: Eisverkauf und Sonnenbrand steigen gemeinsam, aber Eis verursacht keinen Sonnenbrand. Beides liegt am Sommer.',
        'QUARTILE.EXKL statt .INKL: liefert leicht andere Werte. Wichtig ist, immer dieselbe Variante zu nehmen.',
        'Bei sehr wenigen Werten sind Quartile und Korrelationen wackelig. Mit 10 Werten nur als grobe Orientierung lesen.',
      ],
      praxis: 'Preisspannen vergleichen („die mittleren 50 % der Wohnungen kosten zwischen … und …“), Top-3-Produkte, Zusammenhang zwischen Werbeausgaben und Umsatz.',
    },
    aufgaben: [
      {
        text: 'Wie hoch ist das <b>untere Quartil</b> (Q1) der Abgaben? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Q1 Abgaben'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;1)', muss: ['QUARTILE.INKL'],
        tipp: '<code>=QUARTILE.INKL(F2:F11;1)</code>',
        erklaerung: '<b>6,25</b>. Ein Viertel der Personen hat 6,25 Abgaben oder weniger. Excel interpoliert zwischen zwei Werten, deshalb die Kommazahl.',
      },
      {
        text: 'Und das <b>obere Quartil</b> (Q3)? Ergebnis in <b>G2</b>.',
        tabelle: kurs('Q3 Abgaben'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;3)', muss: ['QUARTILE.INKL'],
        tipp: 'Gleiche Funktion, q = 3.',
        erklaerung: '<b>11,5</b>. Drei Viertel liegen darunter, ein Viertel darüber.',
      },
      {
        text: 'Berechne den <b>Interquartilsabstand</b> (Q3 − Q1) der Abgaben. Ergebnis in <b>G2</b>.',
        tabelle: kurs('IQR Abgaben'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;3)-QUARTILE.INKL(F2:F11;1)', muss: ['QUARTILE.INKL'],
        tipp: 'Zwei QUARTILE.INKL voneinander abziehen.',
        erklaerung: '11,5 − 6,25 = <b>5,25</b>. Die mittlere Hälfte des Kurses liegt in einem Bereich von gut 5 Abgaben. Zusammen mit dem Median beschreibt das die Verteilung, ohne dass Ausreißer stören.',
      },
      {
        text: 'Wie lang ist die <b>zweitlängste</b> Lernzeit? Ergebnis in <b>G2</b>.',
        tabelle: kurs('2.-längste Lernzeit'), ziel: 'G2', loesung: '=KGRÖSSTE(E2:E11;2)', muss: ['KGRÖSSTE'],
        tipp: '<code>=KGRÖSSTE(E2:E11;2)</code>',
        erklaerung: '<b>150</b> Minuten (Clara). KGRÖSSTE(…;1) wäre dasselbe wie MAX.',
      },
      {
        text: 'Wie hoch ist die <b>drittniedrigste</b> Punktzahl? Ergebnis in <b>G2</b>.',
        tabelle: kurs('3.-niedrigste Punkte'), ziel: 'G2', loesung: '=KKLEINSTE(B2:B11;3)', muss: ['KKLEINSTE'],
        tipp: '<code>=KKLEINSTE(B2:B11;3)</code>',
        erklaerung: '<b>45</b>. Sortiert: 29, 34, <b>45</b>, … So baust du „Top 3“- oder „Flop 3“-Listen.',
      },
      {
        text: 'Unter welcher Punktzahl liegen <b>90 %</b> der Teilnehmenden? Ergebnis in <b>G2</b>.',
        tabelle: kurs('90-%-Grenze Punkte'), ziel: 'G2', loesung: '=QUANTIL.INKL(B2:B11;0,9)', muss: ['QUANTIL.INKL'],
        tipp: '<code>=QUANTIL.INKL(B2:B11;0,9)</code>. Im deutschen Excel mit Komma.',
        erklaerung: '<b>81,7</b>. Nur 10 % haben mehr Punkte. So legt man z. B. fest, ab wann jemand zu den „Top 10 %“ gehört.',
      },
      {
        text: 'Hängen <b>Punkte und Abgaben</b> zusammen? Berechne die Korrelation, auf 2 Nachkommastellen. Ergebnis in <b>G2</b>.',
        tabelle: kurs('r Punkte/Abgaben'), ziel: 'G2', loesung: '=RUNDEN(KORREL(B2:B11;F2:F11);2)', muss: ['KORREL', 'RUNDEN'],
        tipp: '<code>=RUNDEN(KORREL(B2:B11;F2:F11);2)</code>',
        erklaerung: '<b>0,84</b>, ein starker positiver Zusammenhang: Wer mehr Übungen abgibt, hat meist auch mehr Punkte. Ob das Üben die Ursache ist oder motivierte Leute einfach beides tun, sagt die Zahl allein nicht.',
      },
      {
        text: 'Und <b>Punkte und Lernzeit</b>? Korrelation auf 2 Nachkommastellen. Ergebnis in <b>G2</b>.',
        tabelle: kurs('r Punkte/Lernzeit'), ziel: 'G2', loesung: '=RUNDEN(KORREL(B2:B11;E2:E11);2)', muss: ['KORREL', 'RUNDEN'],
        tipp: 'Gleiches Muster, Spalte E.',
        erklaerung: '<b>0,20</b>, nur ein schwacher Zusammenhang. Lange lernen allein bringt hier wenig, wie Felix zeigt (165 min, 58 Punkte). Regelmäßiges Üben scheint wichtiger.',
      },
      {
        text: 'Wie lang ist die <b>drittlängste</b> Lernzeit? Ergebnis in <b>G2</b>.',
        tabelle: kurs('3.-längste Lernzeit'), ziel: 'G2', loesung: '=KGRÖSSTE(E2:E11;3)', muss: ['KGRÖSSTE'],
        tipp: '<code>=KGRÖSSTE(E2:E11;3)</code>',
        erklaerung: '<b>140</b> Minuten (Jana).',
      },
      {
        text: 'Berechne das <b>2. Quartil</b> der Abgaben. Ergebnis in <b>G2</b>.',
        tabelle: kurs('Q2 Abgaben'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;2)', muss: ['QUARTILE.INKL'],
        tipp: 'q = 2.',
        erklaerung: '<b>8,5</b>, genau der Median. Das 2. Quartil <b>ist</b> der Median, nur anders berechnet.',
      },
      {
        text: 'Unter welchem Wert liegen die <b>untersten 10 %</b> der Abgaben? Ergebnis in <b>G2</b>.',
        tabelle: kurs('10-%-Grenze Abgaben'), ziel: 'G2', loesung: '=QUANTIL.INKL(F2:F11;0,1)', muss: ['QUANTIL.INKL'],
        tipp: '<code>=QUANTIL.INKL(F2:F11;0,1)</code>',
        erklaerung: '<b>4,9</b>. Wer darunter liegt, gehört zu den 10 % mit den wenigsten Abgaben, ein guter Hinweis, wem man Unterstützung anbieten sollte.',
      },
    ],
  },
];
return LEKTIONEN;
})();
