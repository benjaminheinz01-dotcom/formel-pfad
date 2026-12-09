// Thema „Medizin“ – Studiendaten aus der Unfallchirurgie (ursprüngliche Version). Gleiche Lektions-IDs und Reihenfolge wie alle Themen.
var THEMEN = THEMEN || {};
THEMEN.medizin = (function () {
// lektionen.js – der INHALT des Trainers. Neue Lektionen einfach hier ergänzen.
//
// Aufbau einer Lektion:
//   einheit   – Abschnitt auf dem Lernpfad
//   theorie   – Lernkarte vor der Lektion: warum, syntax, argumente, beispiel, fehler, praxis
//   aufgaben  – Liste von Aufgaben:
//     text       – Auftrag
//     tabelle    – Zeilen ab A1 ('' = leere Zelle)
//     ziel       – Zielzelle ('G2') oder Spalte zum Ausfüllen nach unten ('E2:E11')
//     loesung    – Musterformel; das erwartete Ergebnis berechnet die Engine selbst
//     muss       – Funktionen, die benutzt werden müssen (sonst könnte man das Ergebnis abtippen)
//     tipp, erklaerung
//
// WICHTIG für die Wiederholung: Jede Aufgabe wird über „Lektions-id + Position“ gespeichert.
// Neue Aufgaben deshalb am ENDE einer Lektion anfügen, sonst verrutscht der Lernstand.

// Erfundene Studienkohorte (Unfallchirurgie) – keine echten Patientendaten
const PATIENTEN_KOPF = ['Patient', 'Alter', 'Geschlecht', 'AO-Typ', 'OP-Dauer (min)', 'Liegedauer (Tage)'];
const PATIENTEN = [
  ['P01', 72, 'w', 'A', 95, 8],
  ['P02', 45, 'm', 'B', 120, 6],
  ['P03', 81, 'w', 'C', 150, 14],
  ['P04', 34, 'm', 'A', 70, 4],
  ['P05', 67, 'w', 'B', 110, 9],
  ['P06', 58, 'm', 'C', 165, 12],
  ['P07', 77, 'w', 'A', 85, 10],
  ['P08', 29, 'm', 'B', 130, 5],
  ['P09', 63, 'm', 'A', 90, 7],
  ['P10', 88, 'w', 'C', 140, 16],
];
// Patiententabelle + eine Ergebnisspalte G mit Überschrift
function patienten(ueberschrift, anpassen) {
  const t = [[...PATIENTEN_KOPF, ueberschrift], ...PATIENTEN.map(z => [...z])];
  if (anpassen) anpassen(t);
  return t;
}
// Nur die ersten 4 Spalten + neue Spalte E
function patientenKurz(ueberschrift) {
  return [[...PATIENTEN_KOPF.slice(0, 4), ueberschrift], ...PATIENTEN.map(z => z.slice(0, 4))];
}

const LEKTIONEN = [
  // ================= EINHEIT 1 =================
  {
    id: 'formeln', einheit: 'Grundlagen', titel: 'Erste Formeln', symbol: '✏️',
    theorie: {
      warum: 'Eine Formel macht aus Excel einen Taschenrechner, der <b>mitdenkt</b>: Statt Zahlen abzutippen, verweist du auf Zellen. Ändert sich ein Wert, rechnet Excel alles automatisch neu – bei 200 Studienpatienten unverzichtbar.',
      syntax: '=A2-B2',
      argumente: [
        ['=', 'Jede Formel beginnt mit einem Gleichheitszeichen. Ohne = hält Excel deine Eingabe für Text.'],
        ['A2', 'Ein <b>Zellbezug</b>: Spalte A, Zeile 2. Excel holt sich den Wert, der dort steht.'],
        ['+ − * / ^', 'Plus, minus, mal, geteilt, hoch. Es gilt Punkt vor Strich, ^ kommt noch davor. Klammern ( ) gehen immer zuerst.'],
      ],
      beispiel: { formel: '=A2/B2^2', text: 'BMI: Gewicht in A2 geteilt durch Größe in B2 zum Quadrat. Excel rechnet zuerst B2^2, dann die Division.' },
      fehler: [
        'Das <b>=</b> vergessen → Excel zeigt die Formel als Text an.',
        'Zahlen abtippen (<code>=82/1,8^2</code>) statt Bezüge zu nutzen → das Ergebnis aktualisiert sich nicht, wenn sich Daten ändern.',
        '<code>=A2/B2*B2</code> statt <code>=A2/B2^2</code> → von links nach rechts gerechnet ergibt das wieder A2.',
      ],
      praxis: 'In deiner Studientabelle berechnest du so abgeleitete Variablen: BMI, Differenz prä-/postoperativ, OP-Dauer aus Schnitt- und Nahtzeit.',
    },
    aufgaben: [
      {
        text: 'Ganz einfach anfangen: Ein Patient bekommt zwei Infusionen. Berechne in <b>C2</b> die Gesamtmenge.',
        tabelle: [['Infusion 1 (ml)', 'Infusion 2 (ml)', 'Gesamt (ml)'], [500, 250, '']],
        ziel: 'C2', loesung: '=A2+B2',
        tipp: 'Tippe <code>=</code>, klicke auf A2, tippe <code>+</code>, klicke auf B2. Dann Enter.',
        erklaerung: 'Deine erste Formel! Sie besteht aus drei Teilen: dem <b>=</b> (jetzt kommt eine Rechnung), den <b>Zellbezügen</b> A2 und B2 (nimm, was dort steht) und dem <b>Operator</b> + (was damit passieren soll). Statt die Bezüge zu tippen, kannst du in Excel einfach auf die Zellen klicken – genau wie hier.',
      },
      {
        text: 'Schmerz auf der Skala 0–10 vor und nach der OP. Berechne in <b>C2</b> die Verbesserung (vorher minus nachher).',
        tabelle: [['Schmerz vorher', 'Schmerz nachher', 'Verbesserung'], [7, 3, '']],
        ziel: 'C2', loesung: '=A2-B2',
        tipp: 'Tippe <code>=</code>, klicke auf A2, tippe <code>-</code>, klicke auf B2.',
        erklaerung: 'Du hast nicht „7 minus 3“ gerechnet, sondern „<b>was in A2 steht</b> minus <b>was in B2 steht</b>“. Ändert sich der Schmerzwert, passt sich C2 sofort an. Probier es in echtem Excel aus: Wert ändern, Ergebnis springt mit.',
      },
      {
        text: 'Gewichtsadaptierte Dosierung: Berechne in <b>C2</b> die Gesamtdosis (Gewicht mal Dosis pro kg).',
        tabelle: [['Gewicht (kg)', 'Dosis (mg/kg)', 'Gesamtdosis (mg)'], [70, 1.5, '']],
        ziel: 'C2', loesung: '=A2*B2',
        tipp: '„Mal“ schreibt man in Excel mit einem Sternchen: <code>*</code>.',
        erklaerung: 'In Excel gibt es kein × und kein ·, sondern <code>*</code> für mal und <code>/</code> für geteilt. 70 × 1,5 = 105 mg. Achtung beim deutschen Excel: Kommazahlen schreibst du mit <b>Komma</b> (1,5) in die Zelle – in Formeln trennt das Komma aber nichts, dafür gibt es später das Semikolon.',
      },
      {
        text: 'Der Blutdruck wurde zweimal gemessen. Berechne in <b>C2</b> den Mittelwert der beiden Messungen.',
        tabelle: [['RR syst. 1 (mmHg)', 'RR syst. 2 (mmHg)', 'Mittel'], [142, 128, '']],
        ziel: 'C2', loesung: '=(A2+B2)/2',
        tipp: 'Erst addieren, dann durch 2 teilen. Damit Excel zuerst addiert, brauchst du <b>Klammern</b>: <code>=(A2+B2)/2</code>.',
        erklaerung: 'Ohne Klammern rechnet Excel <b>Punkt vor Strich</b>: <code>=A2+B2/2</code> wäre 142 + 64 = 206 – ein klassischer Fehler, der keine Fehlermeldung erzeugt! Mit Klammern: (142 + 128) ÷ 2 = 135. Merksatz: <b>Im Zweifel Klammern setzen</b>, das schadet nie.',
      },
      {
        text: 'Berechne in <b>C2</b> den BMI: Gewicht geteilt durch Größe zum Quadrat.',
        tabelle: [['Gewicht (kg)', 'Größe (m)', 'BMI'], [82, 1.8, '']],
        ziel: 'C2', loesung: '=A2/B2^2',
        tipp: '„Hoch“ schreibt man mit <code>^</code>. Also <code>B2^2</code>.',
        erklaerung: 'Excel rechnet in dieser Reihenfolge: <b>Klammern → ^ → * und / → + und −</b>. Deshalb wird <code>B2^2</code> zuerst ausgerechnet (3,24) und dann 82 durch 3,24 geteilt. Wenn du unsicher bist, setz Klammern: <code>=A2/(B2^2)</code> ist gleich und besser lesbar.',
      },
      {
        text: 'Jetzt für alle Patienten: Schreib die BMI-Formel in <b>C2</b> – sie wird automatisch bis C6 nach unten kopiert (wie beim Ziehen am Ausfüllkästchen).',
        tabelle: [['Gewicht (kg)', 'Größe (m)', 'BMI'], [82, 1.8, ''], [64, 1.68, ''], [95, 1.85, ''], [58, 1.62, ''], [110, 1.79, '']],
        ziel: 'C2:C6', loesung: '=A2/B2^2',
        tipp: 'Die gleiche Formel wie eben. Achte darauf, dass sie sich auf Zeile 2 bezieht.',
        erklaerung: 'Das ist der eigentliche Zaubertrick von Excel: Beim Kopieren nach unten <b>wandern die Bezüge mit</b>. In C3 steht automatisch <code>=A3/B3^2</code>, in C4 <code>=A4/B4^2</code> usw. Das nennt man <b>relative Bezüge</b>. In Excel: Zelle markieren und das kleine Quadrat unten rechts nach unten ziehen – oder doppelklicken.',
      },
      {
        text: 'Hämoglobin vor und nach der OP. Berechne in <b>C2</b> die <b>prozentuale Veränderung</b> (nachher minus vorher, geteilt durch vorher). Wird bis C4 kopiert.',
        tabelle: [['Hb prä (g/dl)', 'Hb post (g/dl)', 'Änderung'], [13.2, 10.9, ''], [14.1, 12.8, ''], [11.8, 9.4, '']],
        ziel: 'C2:C4', loesung: '=(B2-A2)/A2',
        tipp: 'Die Differenz muss in Klammern: <code>=(B2-A2)/A2</code>.',
        erklaerung: 'Für P1: (10,9 − 13,2) ÷ 13,2 ≈ −0,174, also ein Abfall um 17,4 %. Das Minus zeigt die Richtung. In Excel stellst du das mit dem Prozentformat dar (<b>Cmd+Shift+5</b>). Hier kommt alles zusammen: Klammern, Punkt vor Strich und relative Bezüge beim Kopieren.',
      },
    ],
  },
  {
    id: 'funktionen', einheit: 'Grundlagen', titel: 'Grundfunktionen', symbol: '➕',
    theorie: {
      warum: 'Funktionen sind fertige Rechenwerkzeuge für <b>ganze Bereiche</b>. Statt <code>=E2+E3+E4+…+E11</code> schreibst du einfach <code>=SUMME(E2:E11)</code> – kürzer, weniger fehleranfällig und es funktioniert auch bei 1000 Zeilen.',
      syntax: '=FUNKTION(Bereich)',
      argumente: [
        ['FUNKTION', 'Der Name, z. B. SUMME, MITTELWERT, MIN, MAX, ANZAHL. Englisches Excel: SUM, AVERAGE, MIN, MAX, COUNT.'],
        ['( )', 'In die Klammern kommen die <b>Argumente</b> – also womit gerechnet wird.'],
        ['E2:E11', 'Ein <b>Bereich</b>: alle Zellen von E2 bis E11. Der Doppelpunkt heißt „bis“.'],
      ],
      beispiel: { formel: '=MITTELWERT(B2:B11)', text: 'Durchschnittsalter aller 10 Patienten: Excel addiert die 10 Werte und teilt durch 10.' },
      fehler: [
        'Bereich zu kurz gewählt (z. B. <code>B2:B10</code> statt <code>B2:B11</code>) → ein Patient fehlt, kein Fehlerhinweis!',
        'Überschrift mit im Bereich (<code>B1:B11</code>) → bei SUMME egal (Text wird ignoriert), aber bei ANZAHL2 zählt sie mit.',
        'Fehlende Werte als 0 eintragen → verfälscht den Mittelwert. Leer lassen oder „k.A.“ schreiben.',
      ],
      praxis: 'Das sind die Bausteine deiner <b>Tabelle 1</b> (Patientencharakteristika): n, Mittelwert, Min–Max. Mit ANZAHL prüfst du, wie viele Werte pro Variable fehlen.',
    },
    aufgaben: [
      {
        text: 'Wie viele Minuten wurde insgesamt operiert? Berechne in <b>G2</b> die Summe der OP-Dauer.',
        tabelle: patienten('Gesamt-OP-Zeit'), ziel: 'G2', loesung: '=SUMME(E2:E11)', muss: ['SUMME'],
        tipp: '<code>=SUMME(E2:E11)</code> – die OP-Dauer steht in Spalte E. Klick auf E2, dann Shift+Klick auf E11.',
        erklaerung: 'SUMME addiert alle Zahlen im Bereich und <b>überspringt</b> Text und leere Zellen. In Excel geht SUMME besonders schnell: Zelle unter der Spalte markieren und <b>Alt+=</b> (Mac: <b>Cmd+Shift+T</b>) drücken.',
      },
      {
        text: 'Wie alt sind die Patienten im Durchschnitt? Berechne in <b>G2</b> den Mittelwert des Alters.',
        tabelle: patienten('Ø Alter'), ziel: 'G2', loesung: '=MITTELWERT(B2:B11)', muss: ['MITTELWERT'],
        tipp: 'Die Funktion heißt <code>MITTELWERT</code>, das Alter steht in Spalte B.',
        erklaerung: 'MITTELWERT = Summe ÷ Anzahl der <b>Zahlen</b>. Leere Zellen zählen nicht mit – deshalb Fehlwerte nie als 0 eintragen. Achtung: Der Mittelwert reagiert stark auf Ausreißer. Ein 104-jähriger Patient würde ihn deutlich nach oben ziehen.',
      },
      {
        text: 'Welche war die längste Liegedauer? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Max. Liegedauer'), ziel: 'G2', loesung: '=MAX(F2:F11)', muss: ['MAX'],
        tipp: '<code>MAX</code> findet den größten Wert, <code>MIN</code> den kleinsten.',
        erklaerung: 'Mit MIN und MAX gibst du die <b>Spannweite</b> an, z. B. „Liegedauer 4–16 Tage“. Gleichzeitig ein guter Plausibilitäts-Check: Ein MAX von 160 Tagen wäre vermutlich ein Tippfehler.',
      },
      {
        text: 'Bei zwei Patienten fehlt die OP-Dauer. Wie viele OP-Zeiten sind <b>dokumentiert</b>? Ergebnis in <b>G2</b>.',
        tabelle: patienten('dokumentiert', t => { t[4][4] = ''; t[7][4] = 'k.A.'; }),
        ziel: 'G2', loesung: '=ANZAHL(E2:E11)', muss: ['ANZAHL'],
        tipp: '<code>ANZAHL</code> zählt Zellen mit Zahlen.',
        erklaerung: '<b>ANZAHL</b> zählt nur Zahlen: Die leere Zelle (P04) und „k.A.“ (P07) fallen raus → 8. <b>ANZAHL2</b> zählt alles, was nicht leer ist → wäre 9. Mit <code>=ANZAHL2(A2:A11)-ANZAHL(E2:E11)</code> findest du die Zahl fehlender Werte – das gehört in jede Studie.',
      },
      {
        text: 'Wie alt ist der <b>jüngste</b> Patient? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Jüngster'), ziel: 'G2', loesung: '=MIN(B2:B11)', muss: ['MIN'],
        tipp: 'Das Gegenstück zu MAX heißt <code>MIN</code>.',
        erklaerung: 'MIN liefert 29 (P08). Zusammen mit MAX (88) ergibt das die Altersspanne „29–88 Jahre“, wie man sie in Studien angibt. Tipp: MIN und MAX sind auch ein schneller <b>Fehlercheck</b> – ein Alter von −5 oder 245 fällt sofort auf.',
      },
      {
        text: 'Berechne in <b>G2</b> die <b>Spannweite</b> des Alters: ältester minus jüngster Patient.',
        tabelle: patienten('Spannweite Alter'), ziel: 'G2', loesung: '=MAX(B2:B11)-MIN(B2:B11)', muss: ['MAX', 'MIN'],
        tipp: 'Zwei Funktionen in einer Formel: <code>=MAX(…)-MIN(…)</code>.',
        erklaerung: '88 − 29 = 59 Jahre. Du kannst Funktionen wie Zahlen behandeln und mit ihnen rechnen. Excel rechnet zuerst beide Funktionen aus und zieht dann ab. So entstehen nach und nach längere Formeln aus einfachen Bausteinen.',
      },
      {
        text: 'Wie viele Patienten stehen in der Liste? Zähle in <b>G2</b> die Einträge der Spalte <b>Patient</b>.',
        tabelle: patienten('Anzahl Patienten'), ziel: 'G2', loesung: '=ANZAHL2(A2:A11)', muss: ['ANZAHL2'],
        tipp: 'In Spalte A steht Text (P01, P02 …). <code>ANZAHL</code> zählt nur Zahlen, <code>ANZAHL2</code> alles, was nicht leer ist.',
        erklaerung: 'ANZAHL2 ergibt 10, ANZAHL hätte 0 ergeben, weil „P01“ keine Zahl ist. Das ist das <b>n</b> deiner Studie. Lässt du es von Excel zählen statt es einzutippen, stimmt es automatisch, wenn Patienten dazukommen.',
      },
    ],
  },
  {
    id: 'bezuege', einheit: 'Grundlagen', titel: 'Bezüge fixieren', symbol: '📌',
    theorie: {
      warum: 'Beim Kopieren wandern Bezüge mit – meistens ist das genau richtig. Aber manchmal soll ein Bezug <b>fest</b> bleiben, z. B. eine Gesamtsumme oder ein Umrechnungsfaktor. Dafür gibt es das <code>$</code>-Zeichen.',
      syntax: '=B2/$B$5',
      argumente: [
        ['B2', '<b>Relativ</b>: wird beim Kopieren nach unten zu B3, B4, …'],
        ['$B$5', '<b>Absolut</b>: bleibt immer B5. Das $ „nagelt“ Spalte und Zeile fest.'],
        ['B$5 / $B5', '<b>Gemischt</b>: nur die Zeile bzw. nur die Spalte ist fixiert.'],
        ['F4', 'In Excel setzt die Taste <b>F4</b> (Mac: <b>Cmd+T</b> oder <b>fn+F4</b>) die $-Zeichen automatisch.'],
      ],
      beispiel: { formel: '=B2/$B$5', text: 'Anteil an der Gesamtzahl. Kopiert nach unten: <code>=B3/$B$5</code>, <code>=B4/$B$5</code> – der Nenner bleibt fest.' },
      fehler: [
        '$ vergessen → nach dem Kopieren steht <code>=B3/B6</code>, B6 ist leer → <b>#DIV/0!</b>.',
        'Schlimmer: Die Zelle darunter ist <b>nicht</b> leer → falsches Ergebnis <b>ohne</b> Fehlermeldung.',
      ],
      praxis: 'Prozentangaben in Tabelle 1 („42 Patienten = 46,7 %“) und Umrechnungen (Minuten → Stunden, mg → g) brauchen fast immer einen fixierten Bezug.',
    },
    aufgaben: [
      {
        text: 'Welcher Anteil der Fälle entfällt auf jeden AO-Typ? Schreib in <b>C2</b> eine Formel, die nach unten bis C4 kopiert wird.',
        tabelle: [['AO-Typ', 'Fälle', 'Anteil'], ['A', 42, ''], ['B', 31, ''], ['C', 17, ''], ['Gesamt', 90, '']],
        ziel: 'C2:C4', loesung: '=B2/$B$5',
        tipp: 'Fälle geteilt durch Gesamt. Damit B5 beim Kopieren nicht zu B6, B7 … wird: <code>$B$5</code>.',
        erklaerung: '<code>$B$5</code> ist ein <b>absoluter Bezug</b>. Probe: Die drei Anteile ergeben zusammen 1 (= 100 %). Da hier nur nach unten kopiert wird, hätte auch <code>B$5</code> gereicht – das fixiert nur die Zeile.',
      },
      {
        text: 'Rechne die OP-Dauer in Stunden um. Der Umrechnungsfaktor steht in <b>E2</b>. Formel in <b>B2</b>, wird bis B6 kopiert.',
        tabelle: [['OP-Dauer (min)', 'in Stunden', '', '', 'Minuten pro Stunde'], [95, '', '', '', 60], [120, '', '', '', ''], [150, '', '', '', ''], [70, '', '', '', ''], [165, '', '', '', '']],
        ziel: 'B2:B6', loesung: '=A2/$E$2',
        tipp: 'Teile A2 durch den fixierten Faktor <code>$E$2</code>.',
        erklaerung: 'Gute Praxis: <b>Konstanten</b> (Faktoren, Grenzwerte wie „65 Jahre“) gehören in eine eigene, beschriftete Zelle und werden mit <code>$</code> fixiert. Willst du später den Grenzwert ändern, änderst du eine Zelle statt 200 Formeln.',
      },
      {
        text: 'Die Dosis pro kg steht fest in <b>D2</b>. Berechne in <b>B2</b> die Gesamtdosis jedes Patienten. Wird bis B4 kopiert.',
        tabelle: [['Gewicht (kg)', 'Dosis (mg)', '', 'mg pro kg'], [70, '', '', 1.5], [82, '', '', ''], [55, '', '', '']],
        ziel: 'B2:B4', loesung: '=A2*$D$2',
        tipp: 'Gewicht (relativ, wandert mit) mal Faktor (fixiert): <code>=A2*$D$2</code>.',
        erklaerung: 'Ohne <code>$</code> stünde in B3 <code>=A3*D3</code>, und D3 ist leer → 0 mg. Das wäre ein gefährlicher Fehler ohne Fehlermeldung! Frag dich bei jedem Bezug: <b>Soll er beim Kopieren mitwandern oder nicht?</b>',
      },
      {
        text: 'Wie weit liegt jeder Patient vom Durchschnittsalter entfernt? Das Durchschnittsalter steht in <b>E2</b>. Formel in <b>C2</b>, wird bis C6 kopiert.',
        tabelle: [['Patient', 'Alter', 'Abweichung vom Ø', '', 'Ø Alter'], ['P01', 72, '', '', 59.8], ['P02', 45, '', '', ''], ['P03', 81, '', '', ''], ['P04', 34, '', '', ''], ['P05', 67, '', '', '']],
        ziel: 'C2:C6', loesung: '=B2-$E$2',
        tipp: 'Alter minus fixierter Mittelwert: <code>=B2-$E$2</code>.',
        erklaerung: 'P01 liegt 12,2 Jahre über dem Durchschnitt, P04 25,8 Jahre darunter. Solche Abweichungen vom Mittelwert sind übrigens die Grundlage der <b>Standardabweichung</b>, die dir in der Statistik-Lektion wieder begegnet.',
      },
      {
        text: 'Welchen Anteil an der gesamten OP-Zeit hat jeder Patient? Formel in <b>G2</b>, wird bis G11 kopiert. Rechne die Summe direkt in der Formel aus.',
        tabelle: patienten('Anteil OP-Zeit'), ziel: 'G2:G11', loesung: '=E2/SUMME($E$2:$E$11)', muss: ['SUMME'],
        tipp: 'Auch Bereiche kann man fixieren: <code>=E2/SUMME($E$2:$E$11)</code>.',
        erklaerung: 'Der Zähler (E2) wandert mit, der Bereich in SUMME bleibt fest. Ohne <code>$</code> würde der Bereich beim Kopieren schrumpfen und verrutschen (E3:E12, E4:E13 …). Probe: Alle Anteile zusammen ergeben 1 = 100 %.',
      },
    ],
  },
  // ================= EINHEIT 2 =================
  {
    id: 'runden', einheit: 'Grundlagen', titel: 'Runden', symbol: '🎯',
    theorie: {
      warum: 'Excel rechnet intern mit 15 Stellen. In einer Doktorarbeit berichtest du aber „BMI 25,3“ und nicht „25,34567901“. Mit den Rundungsfunktionen bestimmst du selbst, wie genau ein Ergebnis ist – und ob auf- oder abgerundet wird.',
      syntax: '=RUNDEN(Zahl;Stellen)',
      argumente: [
        ['Zahl', 'Der Wert oder die Rechnung, die gerundet werden soll. Kann auch eine ganze Formel sein: <code>RUNDEN(A2/B2^2;1)</code>.'],
        ['Stellen', 'Wie viele Nachkommastellen: <b>0</b> = ganze Zahl, <b>1</b> = eine Stelle, <b>−1</b> = auf Zehner.'],
        ['ABRUNDEN / AUFRUNDEN', 'Gleicher Aufbau, aber immer Richtung null bzw. immer weg von null – egal, was hinter dem Komma steht.'],
      ],
      beispiel: { formel: '=AUFRUNDEN(A2/B2;0)', text: '140 mg Dosis ÷ 50 mg pro Ampulle = 2,8 → du brauchst <b>3</b> Ampullen. Normales Runden ergäbe hier auch 3, bei 2,2 aber 2 – und dann fehlt Wirkstoff.' },
      fehler: [
        'Zahlenformat statt RUNDEN: Das Format (Cmd+1) ändert nur die <b>Anzeige</b>. Excel rechnet im Hintergrund weiter mit allen Stellen – Summen gerundeter Anzeigen können „falsch“ aussehen.',
        'Ein Semikolon fehlt: <code>=RUNDEN(A2)</code> → im deutschen Excel ist das zweite Argument Pflicht.',
        'Zu früh runden: Erst am Ende runden, sonst summieren sich Rundungsfehler.',
      ],
      praxis: 'In Tabelle 1 rundest du Mittelwerte und SD auf eine Stelle, p-Werte auf drei. Vollendete Lebensjahre (ABRUNDEN) und benötigte Packungen oder Ampullen (AUFRUNDEN) brauchst du in der Klinik ständig.',
    },
    aufgaben: [
      {
        text: 'Der BMI wurde mit vielen Nachkommastellen berechnet. Runde ihn in <b>B2</b> auf eine <b>ganze Zahl</b>.',
        tabelle: [['BMI roh', 'BMI gerundet'], [25.30864, '']],
        ziel: 'B2', loesung: '=RUNDEN(A2;0)', muss: ['RUNDEN'],
        tipp: '<code>=RUNDEN(A2;0)</code> – die 0 heißt „keine Nachkommastelle“.',
        erklaerung: '25,30864 → <b>25</b>. Ab ,5 wird aufgerundet, darunter abgerundet (kaufmännisch). Das zweite Argument nach dem <b>Semikolon</b> sagt Excel, wie viele Stellen bleiben sollen.',
      },
      {
        text: 'Jetzt mit <b>einer Nachkommastelle</b>: Runde den BMI in <b>B2</b>.',
        tabelle: [['BMI roh', 'BMI (1 Stelle)'], [25.30864, '']],
        ziel: 'B2', loesung: '=RUNDEN(A2;1)', muss: ['RUNDEN'],
        tipp: 'Nur die Zahl hinter dem Semikolon ändert sich.',
        erklaerung: '25,30864 → <b>25,3</b>. Die zweite Stelle (0) entscheidet: kleiner als 5, also bleibt die 3. So berichtet man BMI-Werte in Publikationen.',
      },
      {
        text: 'Die OP-Dauer soll für eine Übersicht <b>auf Zehner</b> gerundet werden. Ergebnis in <b>B2</b>.',
        tabelle: [['OP-Dauer (min)', 'gerundet'], [117, '']],
        ziel: 'B2', loesung: '=RUNDEN(A2;-1)', muss: ['RUNDEN'],
        tipp: 'Negative Stellen runden <b>vor</b> dem Komma: −1 = Zehner, −2 = Hunderter.',
        erklaerung: '117 → <b>120</b>. Mit negativen Stellen rundest du links vom Komma. Praktisch für grobe Angaben wie „etwa 120 Minuten“ in einer Präsentation.',
      },
      {
        text: 'Das Alter wurde als Dezimalzahl berechnet. In <b>B2</b> sollen die <b>vollendeten Lebensjahre</b> stehen (immer abrunden).',
        tabelle: [['Alter (Jahre, dezimal)', 'vollendete Jahre'], [67.92, '']],
        ziel: 'B2', loesung: '=ABRUNDEN(A2;0)', muss: ['ABRUNDEN'],
        tipp: 'Normales RUNDEN würde 68 ergeben – der Patient ist aber erst 67. <code>=ABRUNDEN(A2;0)</code>',
        erklaerung: '67,92 → <b>67</b>. ABRUNDEN schneidet einfach ab, egal wie nah an der nächsten Zahl. Beim Alter ist das die korrekte Angabe: Der 68. Geburtstag ist noch nicht erreicht.',
      },
      {
        text: 'Wie viele <b>Ampullen</b> werden gebraucht? Dosis geteilt durch Inhalt pro Ampulle, <b>immer aufgerundet</b>. Ergebnis in <b>C2</b>.',
        tabelle: [['Dosis (mg)', 'mg pro Ampulle', 'Ampullen'], [140, 50, '']],
        ziel: 'C2', loesung: '=AUFRUNDEN(A2/B2;0)', muss: ['AUFRUNDEN'],
        tipp: 'Die Rechnung kommt direkt in die Funktion: <code>=AUFRUNDEN(A2/B2;0)</code>',
        erklaerung: '140 ÷ 50 = 2,8 → <b>3</b> Ampullen. Wichtig ist das Prinzip <b>verschachteln</b>: Excel rechnet erst die innere Division, dann rundet es. Bei 110 mg (2,2) würde RUNDEN 2 ergeben – AUFRUNDEN aber richtig 3.',
      },
      {
        text: 'Zum Abschluss für alle Patienten: Berechne in <b>C2</b> den BMI <b>auf eine Stelle gerundet</b>. Die Formel wird bis C5 kopiert.',
        tabelle: [['Gewicht (kg)', 'Größe (m)', 'BMI'], [82, 1.8, ''], [64, 1.68, ''], [95, 1.85, ''], [58, 1.62, '']],
        ziel: 'C2:C5', loesung: '=RUNDEN(A2/B2^2;1)', muss: ['RUNDEN'],
        tipp: 'Die BMI-Formel aus Lektion 1 in RUNDEN einpacken: <code>=RUNDEN(A2/B2^2;1)</code>',
        erklaerung: 'Ergebnisse: 25,3 · 22,7 · 27,8 · 22,1. Du hast zwei Dinge kombiniert, die du schon kannst: eine Rechnung und eine Funktion drumherum. So entstehen fast alle „großen“ Excel-Formeln – Schritt für Schritt von innen nach außen.',
      },
      {
        text: 'Wie viele <b>volle Wochen</b> lag der Patient? Liegedauer in Tagen geteilt durch 7, <b>abgerundet</b>. Ergebnis in <b>B2</b>.',
        tabelle: [['Liegedauer (Tage)', 'volle Wochen'], [17, ''], [6, ''], [21, '']],
        ziel: 'B2:B4', loesung: '=ABRUNDEN(A2/7;0)', muss: ['ABRUNDEN'],
        tipp: '<code>=ABRUNDEN(A2/7;0)</code> – hier darf die 7 als feste Zahl in der Formel stehen, eine Woche hat immer 7 Tage.',
        erklaerung: '17 ÷ 7 = 2,43 → <b>2</b> volle Wochen, 6 Tage → 0, 21 Tage → 3. Feste Naturkonstanten (7 Tage, 60 Minuten) dürfen in die Formel – Messwerte dagegen immer per Zellbezug.',
      },
      {
        text: 'Ein Patient braucht 25 Physiotherapie-Einheiten, pro Woche sind 6 möglich. Wie viele <b>Wochen</b> dauert das? Ergebnis in <b>C2</b>.',
        tabelle: [['Einheiten gesamt', 'pro Woche', 'Wochen'], [25, 6, ''], [12, 3, ''], [20, 6, '']],
        ziel: 'C2:C4', loesung: '=AUFRUNDEN(A2/B2;0)', muss: ['AUFRUNDEN'],
        tipp: 'Angefangene Wochen zählen mit → aufrunden.',
        erklaerung: '25 ÷ 6 = 4,17 → <b>5</b> Wochen (in der 5. Woche findet die letzte Einheit statt). 12 ÷ 3 = genau 4 → bleibt 4. AUFRUNDEN ändert ganze Zahlen nicht.',
      },
    ],
  },
  {
    id: 'wenn', einheit: 'Logik & Bedingungen', titel: 'Wenn-Dann', symbol: '🔀',
    theorie: {
      warum: 'Mit WENN trifft Excel <b>Entscheidungen</b>: Patienten in Gruppen einteilen, Grenzwerte markieren, Kategorien bilden. Das ist der Schritt von „rechnen“ zu „auswerten“.',
      syntax: '=WENN(Prüfung; Dann; Sonst)',
      argumente: [
        ['Prüfung', 'Eine Aussage, die WAHR oder FALSCH ist, z. B. <code>B2>=65</code>. Vergleiche: <code>= &lt;&gt; &lt; &gt; &lt;= &gt;=</code> (<code>&lt;&gt;</code> = ungleich).'],
        ['Dann', 'Was rauskommt, wenn die Prüfung WAHR ist. Text in <b>Anführungszeichen</b>: <code>"ja"</code>.'],
        ['Sonst', 'Was rauskommt, wenn sie FALSCH ist.'],
        [';', 'Im deutschen Excel trennt das <b>Semikolon</b> die Argumente (englisch: Komma).'],
        ['UND / ODER', '<code>UND(A;B)</code> ist WAHR, wenn alle Bedingungen stimmen, <code>ODER(A;B)</code>, wenn mindestens eine stimmt.'],
      ],
      beispiel: { formel: '=WENN(B2>=65;"ja";"nein")', text: 'Ist der Patient 65 oder älter? Für P01 (72 Jahre): Prüfung WAHR → „ja“.' },
      fehler: [
        'Anführungszeichen bei Text vergessen (<code>ja</code> statt <code>"ja"</code>) → <b>#NAME?</b>',
        'Komma statt Semikolon → Excel meldet einen Fehler.',
        '<code>></code> statt <code>>=</code> → Patienten mit genau 65 landen in der falschen Gruppe. Grenzwerte immer prüfen!',
      ],
      praxis: 'Gruppenbildung für deine Auswertung: geriatrisch ja/nein, Liegedauer verlängert ja/nein, Komplikation ja/nein – das sind später die Gruppen für statistische Tests.',
    },
    aufgaben: [
      {
        text: 'Markiere geriatrische Patienten: In <b>E2</b> soll „ja“ stehen, wenn das Alter ≥ 65 ist, sonst „nein“. Wird bis E11 kopiert.',
        tabelle: patientenKurz('Geriatrisch?'), ziel: 'E2:E11', loesung: '=WENN(B2>=65;"ja";"nein")', muss: ['WENN'],
        tipp: '<code>=WENN(B2>=65;"ja";"nein")</code> – „größer gleich“ schreibt man <code>>=</code>.',
        erklaerung: 'Excel prüft jede Zeile einzeln: P01 ist 72 → <code>72>=65</code> ist WAHR → „ja“. P09 ist 63 → FALSCH → „nein“. Tipp für die Statistik: Statt „ja/nein“ kannst du auch <code>1</code> und <code>0</code> ausgeben – dann kannst du mit SUMME direkt zählen.',
      },
      {
        text: 'Eine Liegedauer über <b>10 Tagen</b> gilt als verlängert. Schreib in <b>G2</b> „ja“ oder „nein“. Wird bis G11 kopiert.',
        tabelle: patienten('verlängert?'), ziel: 'G2:G11', loesung: '=WENN(F2>10;"ja";"nein")', muss: ['WENN'],
        tipp: '„Über 10“ heißt <code>&gt;10</code> (nicht <code>&gt;=</code>). Die Liegedauer steht in Spalte F.',
        erklaerung: 'P07 liegt genau 10 Tage → <code>10&gt;10</code> ist FALSCH → „nein“. Hier entscheidet <code>&gt;</code> oder <code>&gt;=</code> über die Gruppe. Definiere Grenzwerte in deiner Arbeit deshalb immer exakt („&gt; 10 Tage“) und setze sie genauso in Excel um.',
      },
      {
        text: 'Für die Statistik ist <b>1/0</b> praktischer als Text. Schreib in <b>E2</b> eine 1 für weiblich, sonst 0. Wird bis E11 kopiert.',
        tabelle: patientenKurz('weiblich (1/0)'), ziel: 'E2:E11', loesung: '=WENN(C2="w";1;0)', muss: ['WENN'],
        tipp: 'Zahlen brauchen keine Anführungszeichen: <code>=WENN(C2="w";1;0)</code>. Text in der Prüfung schon: <code>"w"</code>.',
        erklaerung: 'Mit 0/1-Spalten (<b>Dummy-Variablen</b>) kannst du rechnen: <code>=SUMME(E2:E11)</code> ergibt die Anzahl der Frauen, <code>=MITTELWERT(E2:E11)</code> direkt den Frauenanteil (0,5 = 50 %). Statistikprogramme wie SPSS oder R erwarten Daten oft genau so.',
      },
      {
        text: 'Hochrisiko = Alter ≥ 65 <b>und</b> AO-Typ C. Schreib in <b>E2</b> „hoch“ oder „normal“. Wird bis E11 kopiert.',
        tabelle: patientenKurz('Risiko'), ziel: 'E2:E11', loesung: '=WENN(UND(B2>=65;D2="C");"hoch";"normal")', muss: ['WENN', 'UND'],
        tipp: 'Bedingungen verknüpfen: <code>UND(B2>=65;D2="C")</code> als Prüfung in WENN einsetzen.',
        erklaerung: 'Funktionen ineinander nennt man <b>verschachteln</b>. Excel rechnet von innen nach außen: Erst ergibt <code>UND(…)</code> WAHR oder FALSCH, dann entscheidet WENN. Nur P03 (81, C) und P10 (88, C) erfüllen beide Bedingungen. Mit <code>ODER</code> wären es alle, die alt <b>oder</b> Typ C sind.',
      },
      {
        text: 'Qualitätskontrolle: Ein Fall soll geprüft werden, wenn die OP-Dauer über 140 min <b>oder</b> die Liegedauer über 12 Tage liegt. Schreib in <b>G2</b> „prüfen“ oder „ok“. Wird bis G11 kopiert.',
        tabelle: patienten('Kontrolle'), ziel: 'G2:G11', loesung: '=WENN(ODER(E2>140;F2>12);"prüfen";"ok")', muss: ['WENN', 'ODER'],
        tipp: 'Wie bei UND, nur mit <code>ODER(E2>140;F2>12)</code> als Prüfung.',
        erklaerung: 'ODER ist WAHR, sobald <b>eine</b> Bedingung stimmt: P03 (150 min), P06 (165 min) und P10 (16 Tage) werden markiert. Vergleich: UND ist streng (alle müssen stimmen), ODER ist großzügig (eine reicht).',
      },
    ],
  },
  {
    id: 'wennstufen', einheit: 'Logik & Bedingungen', titel: 'Mehrere Stufen', symbol: '🪜',
    theorie: {
      warum: 'Oft gibt es mehr als zwei Antworten: Altersgruppen, BMI-Kategorien, Schmerzstufen. Dafür steckst du entweder ein WENN in ein anderes (<b>verschachteln</b>) oder nutzt <b>WENNS</b>, das mehrere Bedingungen der Reihe nach prüft.',
      syntax: '=WENNS(Bedingung1;Wert1;Bedingung2;Wert2;…)',
      argumente: [
        ['Bedingung1; Wert1', 'Ist Bedingung 1 erfüllt, kommt Wert 1 heraus – und Excel hört <b>sofort auf</b> zu prüfen.'],
        ['Bedingung2; Wert2 …', 'Nur wenn die vorherigen nicht passten, wird die nächste geprüft. Bis zu 127 Paare.'],
        ['WAHR; Wert', 'Ein „Sonst“ für alles Übrige: WAHR ist immer erfüllt. Ohne passendes Paar meldet WENNS <code>#NV</code>.'],
        ['WENN(…;…;WENN(…))', 'Die ältere Variante: Ein zweites WENN steht im „Sonst“-Teil des ersten. Funktioniert in jeder Excel-Version.'],
      ],
      beispiel: { formel: '=WENNS(A2<18,5;"Untergewicht";A2<25;"Normal";WAHR;"Übergewicht")', text: 'Ein BMI von 22 ist nicht &lt; 18,5, aber &lt; 25 → „Normal“. Die Reihenfolge ist entscheidend: Prüfe von klein nach groß.' },
      fehler: [
        'Falsche Reihenfolge: <code>=WENNS(A2<30;"Übergewicht";A2<25;"Normal")</code> → ein BMI von 20 ist schon &lt; 30 und landet bei „Übergewicht“.',
        'Klammern zählen: Bei verschachteltem WENN braucht jedes WENN eine eigene schließende Klammer am Ende: <code>…"alt"))</code>.',
        'Lücken an den Grenzen: <code>&lt; 65</code> und <code>&gt; 65</code> vergessen genau 65 – nutze <code>&lt;=</code> oder <code>&gt;=</code>.',
      ],
      praxis: 'Kategorisierung ist Alltag in Studien: Altersgruppen für Subgruppenanalysen, BMI nach WHO, NRS-Schmerzstufen – oder Text in Zahlen umcodieren (A=1, B=2, C=3) für SPSS oder R.',
    },
    aufgaben: [
      {
        text: 'Teile die Patienten in Altersgruppen ein: unter 40 „jung“, unter 65 „mittel“, sonst „alt“. Nutze ein <b>verschachteltes WENN</b> in <b>E2</b>.',
        tabelle: patientenKurz('Altersgruppe'), ziel: 'E2:E11', loesung: '=WENN(B2<40;"jung";WENN(B2<65;"mittel";"alt"))', muss: ['WENN'],
        tipp: 'Das zweite WENN kommt in den Sonst-Teil: <code>=WENN(B2<40;"jung";WENN(B2<65;"mittel";"alt"))</code> – am Ende zwei Klammern.',
        erklaerung: 'Excel liest von außen nach innen: Ist B2 &lt; 40? Wenn nein, wird das <b>innere WENN</b> geprüft: Ist B2 &lt; 65? Drei Ergebnisse aus zwei Fragen. Für P02 (45): nicht &lt; 40, aber &lt; 65 → „mittel“.',
      },
      {
        text: 'Gleiche Idee für die OP-Dauer: bis 90 min „kurz“, bis 130 min „mittel“, sonst „lang“. Ergebnis in <b>G2</b>.',
        tabelle: patienten('OP-Länge'), ziel: 'G2:G11', loesung: '=WENN(E2<=90;"kurz";WENN(E2<=130;"mittel";"lang"))', muss: ['WENN'],
        tipp: '„Bis 90“ heißt <code>&lt;=90</code> – die 90 gehört noch dazu.',
        erklaerung: 'Mit <code>&lt;=</code> landen Grenzwerte wie genau 90 Minuten im richtigen Topf. P09 (90 min) → „kurz“, P02 (120 min) → „mittel“, P03 (150 min) → „lang“. Grenzen immer vorher festlegen und in der Methodik nennen!',
      },
      {
        text: 'Jetzt mit <b>WENNS</b>: BMI-Kategorie nach WHO in <b>B2</b>. Unter 18,5 „Untergewicht“, unter 25 „Normal“, unter 30 „Übergewicht“, sonst „Adipositas“.',
        tabelle: [['BMI', 'WHO-Kategorie'], [17.6, ''], [22.4, ''], [27.1, ''], [31.8, ''], [25, '']],
        ziel: 'B2:B6', loesung: '=WENNS(A2<18,5;"Untergewicht";A2<25;"Normal";A2<30;"Übergewicht";WAHR;"Adipositas")', muss: ['WENNS'],
        tipp: 'Paare aus Bedingung und Ergebnis, von klein nach groß. Zum Schluss <code>WAHR;"Adipositas"</code> als „sonst“.',
        erklaerung: 'WENNS ist lesbarer als vier verschachtelte WENN. Achte auf den letzten Patienten: BMI <b>genau 25</b> ist nicht &lt; 25 → „Übergewicht“ – genau wie in der WHO-Definition. Kommazahlen in Formeln schreibst du im deutschen Excel mit Komma: <code>18,5</code>.',
      },
      {
        text: 'Schmerz auf der NRS (0–10): 0 „kein“, 1–3 „leicht“, 4–6 „mittel“, 7–10 „stark“. Ergebnis in <b>B2</b>.',
        tabelle: [['NRS', 'Schmerzstufe'], [0, ''], [2, ''], [5, ''], [7, ''], [10, ''], [3, '']],
        ziel: 'B2:B7', loesung: '=WENNS(A2=0;"kein";A2<=3;"leicht";A2<=6;"mittel";WAHR;"stark")', muss: ['WENNS'],
        tipp: 'Erste Bedingung <code>A2=0</code>, dann <code>A2&lt;=3</code>, dann <code>A2&lt;=6</code>, zum Schluss <code>WAHR</code>.',
        erklaerung: 'Weil WENNS beim ersten Treffer aufhört, brauchst du keine Untergrenzen: Bei 2 ist <code>A2=0</code> falsch, <code>A2&lt;=3</code> wahr → „leicht“. Eine 3 landet ebenfalls bei „leicht“, eine 7 erst bei WAHR → „stark“.',
      },
      {
        text: 'Für die Statistik-Software: Codiere den AO-Typ als Zahl (A = 1, B = 2, C = 3). Ergebnis in <b>E2</b>.',
        tabelle: patientenKurz('AO-Code'), ziel: 'E2:E11', loesung: '=WENNS(D2="A";1;D2="B";2;D2="C";3)', muss: ['WENNS'],
        tipp: '<code>=WENNS(D2="A";1;D2="B";2;D2="C";3)</code> – Text in Anführungszeichen, Zahlen ohne.',
        erklaerung: 'Viele Statistikprogramme (SPSS, R) rechnen lieber mit Zahlen als mit Buchstaben. Hier ist <b>kein</b> WAHR am Ende sinnvoll: Steht ein Tippfehler in Spalte D (z. B. „D“), zeigt Excel <code>#NV</code> – so fallen fehlerhafte Daten sofort auf.',
      },
    ],
  },
  {
    id: 'zaehlenwenn', einheit: 'Logik & Bedingungen', titel: 'Zählen mit Bedingung', symbol: '🎯',
    theorie: {
      warum: 'Wie viele Frauen? Wie viele über 70? Wie lange dauern OPs bei Typ C im Schnitt? Solche Fragen beantwortest du mit den <b>…WENN</b>-Funktionen – ohne Hilfsspalten und ohne zu filtern.',
      syntax: '=ZÄHLENWENN(Bereich; Kriterium)',
      argumente: [
        ['Bereich', 'Wo gezählt wird, z. B. die Spalte Geschlecht <code>C2:C11</code>.'],
        ['Kriterium', 'Was gezählt wird, immer in Anführungszeichen: <code>"w"</code>, <code>">=70"</code>, <code>"&lt;&gt;C"</code> (alles außer C), <code>"A*"</code> (beginnt mit A).'],
        ['MITTELWERTWENN', '<code>=MITTELWERTWENN(Prüfbereich; Kriterium; Mittelwertbereich)</code> – geprüft wird in einer Spalte, gemittelt in einer anderen. Genauso: <b>SUMMEWENN</b>.'],
      ],
      beispiel: { formel: '=ZÄHLENWENN(C2:C11;"w")', text: 'Zählt alle Zellen in C2:C11, in denen „w“ steht → 5 Patientinnen.' },
      fehler: [
        'Vergleich ohne Anführungszeichen (<code>>=70</code>) → Fehler. Richtig: <code>">=70"</code>.',
        'Bei MITTELWERTWENN Prüf- und Mittelwertbereich vertauscht → falsches Ergebnis.',
        'Bereiche unterschiedlich lang (<code>D2:D11</code> vs. <code>E2:E10</code>) → Werte werden falsch zugeordnet.',
      ],
      praxis: 'Damit füllst du Tabelle 1 aus: „weiblich, n (%)“, „Alter ≥ 70, n (%)“ und Subgruppen-Mittelwerte wie „OP-Dauer nach AO-Typ“.',
    },
    aufgaben: [
      {
        text: 'Wie viele Patientinnen sind in der Kohorte? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Anzahl Frauen'), ziel: 'G2', loesung: '=ZÄHLENWENN(C2:C11;"w")', muss: ['ZÄHLENWENN'],
        tipp: 'Bereich ist die Spalte Geschlecht, Kriterium <code>"w"</code>.',
        erklaerung: 'Excel geht jede Zelle in C2:C11 durch und zählt, wo „w“ steht. Groß-/Kleinschreibung ist egal („W“ zählt auch). Englisch heißt die Funktion <code>COUNTIF</code>.',
      },
      {
        text: 'Wie viele Frakturen sind vom <b>AO-Typ A</b>? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Anzahl Typ A'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"A")', muss: ['ZÄHLENWENN'],
        tipp: 'Gleiches Muster wie eben, nur andere Spalte (D) und anderes Kriterium (<code>"A"</code>).',
        erklaerung: 'P01, P04, P07 und P09 → 4 Typ-A-Frakturen. Merke dir das Muster: <b>ZÄHLENWENN(wo suchen; was zählen)</b>. Damit lässt sich jede Kategorie in deiner Tabelle 1 auszählen.',
      },
      {
        text: 'Wie viele Patienten sind <b>70 oder älter</b>? Ergebnis in <b>G2</b>.',
        tabelle: patienten('≥ 70 Jahre'), ziel: 'G2', loesung: '=ZÄHLENWENN(B2:B11;">=70")', muss: ['ZÄHLENWENN'],
        tipp: 'Vergleiche als Text schreiben: <code>">=70"</code>.',
        erklaerung: 'Der Vergleich steht als Text im Kriterium: <code>">=70"</code>. Den Grenzwert kannst du auch aus einer Zelle holen: <code>">="&H1</code> (das <code>&</code> klebt Text und Zellwert zusammen). Mehrere Bedingungen gleichzeitig? Dafür gibt es <code>ZÄHLENWENNS</code>.',
      },
      {
        text: 'Wie viele Frakturen sind <b>nicht</b> vom Typ C? Ergebnis in <b>G2</b>.',
        tabelle: patienten('nicht Typ C'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"<>C")', muss: ['ZÄHLENWENN'],
        tipp: '„Ungleich“ schreibt man in Excel <code>&lt;&gt;</code>. Als Kriterium also <code>"&lt;&gt;C"</code>.',
        erklaerung: '10 Patienten minus 3 mit Typ C = 7. <code>&lt;&gt;</code> bedeutet „kleiner oder größer“, also „ungleich“. Achtung: Leere Zellen sind auch „ungleich C“ und würden mitgezählt.',
      },
      {
        text: 'Wie lange dauerten OPs bei <b>AO-Typ C</b> im Durchschnitt? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Ø OP-Dauer Typ C'), ziel: 'G2', loesung: '=MITTELWERTWENN(D2:D11;"C";E2:E11)', muss: ['MITTELWERTWENN'],
        tipp: '<code>MITTELWERTWENN(Prüfbereich; Kriterium; Mittelwert-Bereich)</code> – geprüft wird Spalte D, gemittelt Spalte E.',
        erklaerung: 'Excel sucht in Spalte D alle „C“ (P03, P06, P10) und mittelt deren OP-Dauer aus Spalte E: (150 + 165 + 140) ÷ 3 ≈ 151,7 min. Zum Vergleich: Gesamtmittel 115,5 min – Typ-C-Frakturen dauern also deutlich länger. Genau solche Subgruppen-Vergleiche sind der Kern vieler Doktorarbeiten.',
      },
      {
        text: 'Wie lange lagen die <b>Männer</b> im Durchschnitt im Krankenhaus? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Ø Liegedauer Männer'), ziel: 'G2', loesung: '=MITTELWERTWENN(C2:C11;"m";F2:F11)', muss: ['MITTELWERTWENN'],
        tipp: 'Geprüft wird das Geschlecht (Spalte C), gemittelt die Liegedauer (Spalte F).',
        erklaerung: 'Männer: (6 + 4 + 12 + 5 + 7) ÷ 5 = 6,8 Tage. Frauen wären 11,4 Tage. Ein großer Unterschied, aber Vorsicht: Die Frauen in dieser Kohorte sind auch deutlich älter. Solche <b>Störfaktoren</b> (Confounder) musst du in der Diskussion deiner Arbeit beachten.',
      },
      {
        text: 'Wie viele OP-Minuten entfallen <b>insgesamt</b> auf Patientinnen? Ergebnis in <b>G2</b>.',
        tabelle: patienten('OP-Minuten Frauen'), ziel: 'G2', loesung: '=SUMMEWENN(C2:C11;"w";E2:E11)', muss: ['SUMMEWENN'],
        tipp: 'SUMMEWENN ist aufgebaut wie MITTELWERTWENN: <code>(Prüfbereich; Kriterium; Summenbereich)</code>.',
        erklaerung: '95 + 150 + 110 + 85 + 140 = 580 Minuten. Die drei …WENN-Funktionen folgen alle dem gleichen Bauplan. Hast du einen verstanden, kannst du alle. SUMMEWENN brauchst du z. B. für Kosten, Materialverbrauch oder Gesamt-OP-Zeiten pro Gruppe.',
      },
    ],
  },
  // ================= EINHEIT 3 =================
  {
    id: 'mehrbedingungen', einheit: 'Logik & Bedingungen', titel: 'Mehrere Bedingungen', symbol: '🧮',
    theorie: {
      warum: 'ZÄHLENWENN kann nur <b>eine</b> Bedingung. Für „Frauen <b>und</b> über 75“ oder „Männer <b>mit</b> Typ-B-Fraktur“ brauchst du die Varianten mit <b>S</b> am Ende: ZÄHLENWENNS, SUMMEWENNS, MITTELWERTWENNS. Damit beschreibst du Subgruppen deiner Studie in einer Zelle.',
      syntax: '=ZÄHLENWENNS(Bereich1;Kriterium1;Bereich2;Kriterium2;…)',
      argumente: [
        ['Bereich1; Kriterium1', 'Wie bei ZÄHLENWENN: Wo wird geprüft, was muss passen? Z. B. <code>C2:C11;"w"</code>.'],
        ['Bereich2; Kriterium2 …', 'Weitere Paare. Gezählt wird nur, wo <b>alle</b> Bedingungen gleichzeitig stimmen (UND).'],
        ['SUMMEWENNS / MITTELWERTWENNS', 'Achtung: Hier kommt der <b>Bereich, der gerechnet wird, zuerst</b>: <code>=MITTELWERTWENNS(F2:F11;C2:C11;"w";…)</code>.'],
      ],
      beispiel: { formel: '=ZÄHLENWENNS(B2:B11;">=60";B2:B11;"<80")', text: 'Zwei Bedingungen auf <b>derselben</b> Spalte ergeben einen Bereich: alle Patienten von 60 bis 79 Jahren.' },
      fehler: [
        'Reihenfolge verwechselt: Bei SUMMEWENN steht der Summenbereich hinten, bei <b>SUMMEWENNS vorne</b>. Häufigste Fehlerquelle!',
        'Unterschiedlich große Bereiche (<code>C2:C11</code> und <code>D2:D10</code>) → <code>#WERT!</code>.',
        'ODER erwartet: ZÄHLENWENNS verknüpft immer mit UND. „Typ A <b>oder</b> B“ = zwei ZÄHLENWENN addieren.',
      ],
      praxis: 'Subgruppen-Tabellen („Liegedauer nach Geschlecht und Frakturtyp“) und Ein-/Ausschlusskriterien prüfen („Wie viele sind ≥ 65 <b>und</b> haben eine Typ-C-Fraktur?“).',
    },
    aufgaben: [
      {
        text: 'Wie viele <b>Frauen ab 75 Jahren</b> sind in der Kohorte? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Frauen ≥ 75'), ziel: 'G2', loesung: '=ZÄHLENWENNS(C2:C11;"w";B2:B11;">=75")', muss: ['ZÄHLENWENNS'],
        tipp: 'Erstes Paar: <code>C2:C11;"w"</code>, zweites Paar: <code>B2:B11;">=75"</code>.',
        erklaerung: 'Ergebnis: <b>3</b> (P03, P07, P10). P01 ist zwar weiblich, aber erst 72 – beide Bedingungen müssen stimmen. Das S in ZÄHLENWENN<b>S</b> steht für die Mehrzahl: Bedingung<b>en</b>.',
      },
      {
        text: 'Wie viele <b>Männer mit Typ-A-Fraktur</b> gibt es? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Männer Typ A'), ziel: 'G2', loesung: '=ZÄHLENWENNS(C2:C11;"m";D2:D11;"A")', muss: ['ZÄHLENWENNS'],
        tipp: 'Geschlecht in Spalte C, AO-Typ in Spalte D.',
        erklaerung: '<b>2</b> Patienten (P04, P09). So füllst du eine Kreuztabelle (Geschlecht × Frakturtyp): Für jede Zelle eine ZÄHLENWENNS-Formel – Grundlage für einen Chi-Quadrat-Test.',
      },
      {
        text: 'Wie viele Patienten sind zwischen <b>60 und 79</b> Jahre alt? Ergebnis in <b>G2</b>.',
        tabelle: patienten('60–79 Jahre'), ziel: 'G2', loesung: '=ZÄHLENWENNS(B2:B11;">=60";B2:B11;"<80")', muss: ['ZÄHLENWENNS'],
        tipp: 'Zweimal dieselbe Spalte: <code>B2:B11;">=60"</code> und <code>B2:B11;"&lt;80"</code>.',
        erklaerung: '<b>4</b> Patienten (72, 67, 77, 63). Eine Altersspanne braucht <b>zwei</b> Bedingungen: Untergrenze und Obergrenze. Mit <code>&lt;80</code> statt <code>&lt;=79</code> gehen auch Dezimalalter wie 79,5 nicht verloren.',
      },
      {
        text: 'Wie viele OP-Minuten entfielen auf <b>Männer mit Typ-B-Fraktur</b>? Ergebnis in <b>G2</b>.',
        tabelle: patienten('OP-Minuten m/B'), ziel: 'G2', loesung: '=SUMMEWENNS(E2:E11;C2:C11;"m";D2:D11;"B")', muss: ['SUMMEWENNS'],
        tipp: 'Bei SUMMEWENNS kommt der <b>Summenbereich zuerst</b>: <code>=SUMMEWENNS(E2:E11;C2:C11;"m";D2:D11;"B")</code>',
        erklaerung: 'P02 (120) + P08 (130) = <b>250</b> Minuten. Merke: Bei den S-Funktionen steht immer vorne, <b>womit gerechnet</b> wird, danach beliebig viele Paare aus Bereich und Bedingung.',
      },
      {
        text: 'Wie lange liegen <b>Frauen mit Typ-A-Fraktur</b> im Durchschnitt? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Ø Liegedauer w/A'), ziel: 'G2', loesung: '=MITTELWERTWENNS(F2:F11;C2:C11;"w";D2:D11;"A")', muss: ['MITTELWERTWENNS'],
        tipp: 'Erst der Mittelwertbereich (Liegedauer, Spalte F), dann die Paare.',
        erklaerung: 'P01 (8 Tage) und P07 (10 Tage) → <b>9</b> Tage. Gleiche Logik wie SUMMEWENNS, nur mit Durchschnitt.',
      },
      {
        text: 'Durchschnittliche OP-Dauer bei Patienten <b>ab 65</b>, die <b>keine</b> Typ-A-Fraktur haben. Ergebnis in <b>G2</b>.',
        tabelle: patienten('Ø OP ≥65, nicht A'), ziel: 'G2', loesung: '=MITTELWERTWENNS(E2:E11;B2:B11;">=65";D2:D11;"<>A")', muss: ['MITTELWERTWENNS'],
        tipp: '„Nicht A“ schreibt man <code>"&lt;&gt;A"</code>.',
        erklaerung: 'P03 (150), P05 (110) und P10 (140) → 400 ÷ 3 ≈ <b>133,3</b> Minuten. Du hast jetzt Vergleichsoperator, Ungleich-Kriterium und mehrere Bedingungen in einer Formel kombiniert. Damit kannst du praktisch jede Subgruppe beschreiben.',
      },
    ],
  },

  // ================= EINHEIT: DATEN AUFBEREITEN =================
  {
    id: 'texte', einheit: 'Daten aufbereiten', titel: 'Text zerlegen', symbol: '✂️',
    theorie: {
      warum: 'Exportierte Klinikdaten sind selten sauber: Codes stecken in einem Feld („31-A2“), Leerzeichen hängen hinten dran, Groß-/Kleinschreibung ist uneinheitlich. Mit Textfunktionen holst du dir die Teile heraus, die du brauchst – ohne alles von Hand abzutippen.',
      syntax: '=TEIL(Text;Start;Anzahl)',
      argumente: [
        ['LINKS(Text;n) / RECHTS(Text;n)', 'Die ersten bzw. letzten n Zeichen.'],
        ['TEIL(Text;Start;Anzahl)', 'Zeichen aus der Mitte: ab Position Start, so viele wie Anzahl.'],
        ['LÄNGE(Text)', 'Wie viele Zeichen (Leerzeichen zählen mit!).'],
        ['GLÄTTEN · GROSS · KLEIN', 'Überflüssige Leerzeichen entfernen, alles groß bzw. klein schreiben.'],
        ['&', 'Verbindet Texte: <code>=A2&"-"&B2</code> → „P01-A“.'],
      ],
      beispiel: { formel: '=TEIL("31-A2";4;1)', text: 'Ab dem 4. Zeichen genau 1 Zeichen → „A“ (der Frakturtyp im AO-Code 31-A2).' },
      fehler: [
        'Zeichen falsch gezählt: Auch der Bindestrich ist ein Zeichen. Bei „31-A2“ ist das A das <b>4.</b> Zeichen.',
        'Unsichtbare Leerzeichen: „w “ ist nicht gleich „w“ → ZÄHLENWENN findet es nicht. Erst GLÄTTEN!',
        'Ergebnis ist Text: <code>LINKS("31-A2";2)</code> gibt den <b>Text</b> „31“ – rechnen kannst du damit erst nach <code>*1</code> oder WERT().',
      ],
      praxis: 'AO-Klassifikation zerlegen (Knochen, Region, Typ, Gruppe), Fallnummern prüfen, Freitext-Einträge vereinheitlichen, bevor du sie zählst.',
    },
    aufgaben: [
      {
        text: 'Der AO-Code „31-A2“ beginnt mit der Knochenregion (31 = proximaler Femur). Hole in <b>B2</b> die <b>ersten zwei Zeichen</b> heraus.',
        tabelle: [['AO-Code', 'Region'], ['31-A2', ''], ['42-B3', ''], ['22-C1', ''], ['31-B1', '']],
        ziel: 'B2:B5', loesung: '=LINKS(A2;2)', muss: ['LINKS'],
        tipp: '<code>=LINKS(A2;2)</code> – Text und Anzahl Zeichen.',
        erklaerung: '31, 42, 22, 31. LINKS zählt vom Anfang. Das Ergebnis ist <b>Text</b> (deshalb steht es links in der Zelle). Zum Zählen mit ZÄHLENWENN reicht das völlig.',
      },
      {
        text: 'Der Frakturtyp (A, B oder C) steht an <b>4. Stelle</b>. Hole ihn in <b>B2</b> heraus.',
        tabelle: [['AO-Code', 'Typ'], ['31-A2', ''], ['42-B3', ''], ['22-C1', ''], ['31-B1', '']],
        ziel: 'B2:B5', loesung: '=TEIL(A2;4;1)', muss: ['TEIL'],
        tipp: 'Zähle: 3 (1.), 1 (2.), - (3.), A (4.). Also <code>=TEIL(A2;4;1)</code>.',
        erklaerung: 'A, B, C, B. TEIL braucht drei Angaben: <b>welcher Text</b>, <b>ab welcher Stelle</b>, <b>wie viele Zeichen</b>. Der Bindestrich zählt mit – das ist der häufigste Fehler.',
      },
      {
        text: 'Die Gruppe ist die <b>letzte Ziffer</b>. Hole sie in <b>B2</b> heraus.',
        tabelle: [['AO-Code', 'Gruppe'], ['31-A2', ''], ['42-B3', ''], ['22-C1', ''], ['31-B1', '']],
        ziel: 'B2:B5', loesung: '=RECHTS(A2;1)', muss: ['RECHTS'],
        tipp: 'RECHTS zählt vom Ende: <code>=RECHTS(A2;1)</code>.',
        erklaerung: '2, 3, 1, 1. Mit LINKS, TEIL und RECHTS kannst du jeden Code mit fester Struktur in seine Bausteine zerlegen – in Excel unter <b>Daten → Text in Spalten</b> gibt es dafür auch einen Assistenten.',
      },
      {
        text: 'Beim Export sind <b>Leerzeichen</b> in die Diagnosen geraten. Bereinige sie in <b>B2</b>.',
        tabelle: [['Diagnose (roh)', 'bereinigt'], ['  Femurfraktur', ''], ['Radiusfraktur  ', ''], ['Tibiakopf   Fraktur', ''], ['Beckenfraktur', '']],
        ziel: 'B2:B5', loesung: '=GLÄTTEN(A2)', muss: ['GLÄTTEN'],
        tipp: '<code>=GLÄTTEN(A2)</code> entfernt Leerzeichen am Anfang, am Ende und doppelte in der Mitte.',
        erklaerung: 'Für Excel sind „Femurfraktur“ und „  Femurfraktur“ <b>verschiedene</b> Texte – ZÄHLENWENN würde sie getrennt zählen. GLÄTTEN ist deshalb oft der erste Schritt beim Aufräumen von Exportdaten.',
      },
      {
        text: 'Baue eine eindeutige Kennung aus Patient und AO-Typ, getrennt durch einen Bindestrich (z. B. „P01-A“). Ergebnis in <b>E2</b>.',
        tabelle: patientenKurz('Kennung'), ziel: 'E2:E11', loesung: '=A2&"-"&D2',
        tipp: 'Mit <code>&</code> klebst du Texte zusammen: <code>=A2&"-"&D2</code>.',
        erklaerung: 'P01-A, P02-B … Das <code>&</code> funktioniert wie ein Kleber zwischen Texten. Feste Zeichen wie der Bindestrich stehen in Anführungszeichen. Solche Schlüssel brauchst du, um zwei Tabellen per SVERWEIS zu verbinden.',
      },
      {
        text: 'Eine korrekte Fallnummer hat genau <b>13 Zeichen</b>. Prüfe in <b>B2</b>: „ok“ oder „prüfen“.',
        tabelle: [['Fallnummer', 'Prüfung'], ['UKE-2026-0153', ''], ['UKE-2026-153', ''], ['UKE-2026-0871', ''], ['UKE-2026-00412', '']],
        ziel: 'B2:B5', loesung: '=WENN(LÄNGE(A2)=13;"ok";"prüfen")', muss: ['WENN', 'LÄNGE'],
        tipp: 'LÄNGE in die Bedingung von WENN: <code>=WENN(LÄNGE(A2)=13;"ok";"prüfen")</code>.',
        erklaerung: 'Zeile 3 hat eine Ziffer zu wenig, Zeile 5 eine zu viel. So eine <b>Plausibilitätsprüfung</b> findet Tippfehler, bevor sie in deiner Auswertung landen. Ein Fall für die Methodik: „Datenqualität wurde geprüft“.',
      },
      {
        text: 'Beim Geschlecht wurde uneinheitlich eingetragen (Leerzeichen, groß/klein). Vereinheitliche in <b>B2</b> zu „W“ oder „M“ – ohne Leerzeichen, in Großbuchstaben.',
        tabelle: [['Geschlecht (roh)', 'bereinigt'], [' w', ''], ['W ', ''], ['m', ''], ['  M ', '']],
        ziel: 'B2:B5', loesung: '=GROSS(GLÄTTEN(A2))', muss: ['GROSS', 'GLÄTTEN'],
        tipp: 'Zwei Funktionen ineinander: erst GLÄTTEN, dann GROSS drumherum.',
        erklaerung: 'W, W, M, M. Excel arbeitet von innen nach außen: GLÄTTEN entfernt die Leerzeichen, GROSS macht Großbuchstaben. Erst danach zählt ZÄHLENWENN alle Frauen korrekt. Hinweis: ZÄHLENWENN ignoriert Groß/klein – aber nicht Leerzeichen!',
      },
      {
        text: 'Kombiniere Knochenregion und Frakturtyp zu einem Kurzcode (aus „31-A2“ wird „31A“). Ergebnis in <b>B2</b>.',
        tabelle: [['AO-Code', 'Kurzcode'], ['31-A2', ''], ['42-B3', ''], ['22-C1', ''], ['31-B1', '']],
        ziel: 'B2:B5', loesung: '=LINKS(A2;2)&TEIL(A2;4;1)', muss: ['LINKS', 'TEIL'],
        tipp: 'Die ersten zwei Zeichen <code>&</code> das 4. Zeichen: <code>=LINKS(A2;2)&TEIL(A2;4;1)</code>.',
        erklaerung: '31A, 42B, 22C, 31B. Du hast zwei Textfunktionen mit <code>&</code> verbunden. So kannst du Codes umbauen, die z. B. ein Register oder eine andere Software in anderem Format erwartet.',
      },
    ],
  },
  {
    id: 'datum', einheit: 'Daten aufbereiten', titel: 'Mit Datum rechnen', symbol: '📅',
    theorie: {
      warum: 'Liegedauer, Alter bei OP, Zeit bis zur Revision – fast jede klinische Studie rechnet mit Daten. Das Geheimnis: Für Excel ist ein Datum <b>eine Zahl</b> (Tage seit dem 30.12.1899). Der 01.01.2026 ist intern 46023. Deshalb kannst du Daten einfach voneinander abziehen.',
      syntax: '=DATEDIF(Start;Ende;"Y")',
      argumente: [
        ['Ende − Start', 'Einfache Subtraktion ergibt die Anzahl Tage dazwischen.'],
        ['TAGE(Ende;Start)', 'Gleiches Ergebnis, aber lesbarer. Achtung: Das <b>Ende zuerst</b>!'],
        ['JAHR · MONAT · TAG', 'Holen einen Teil aus einem Datum, z. B. <code>=JAHR(B2)</code> → 2026.'],
        ['DATEDIF(Start;Ende;"Y")', 'Volle Jahre zwischen zwei Daten – ideal fürs Alter. "M" = volle Monate, "D" = Tage.'],
        ['DATUM(Jahr;Monat;Tag)', 'Baut ein Datum aus Zahlen, z. B. als Stichtag in einer Bedingung.'],
      ],
      beispiel: { formel: '=DATEDIF(B2;C2;"Y")', text: 'Geburtsdatum in B2, OP-Datum in C2 → Alter am OP-Tag in vollen Jahren.' },
      fehler: [
        'Datum als Text: Steht „14.3.26“ linksbündig in der Zelle, hat Excel es nicht erkannt – dann rechnet nichts. Ein echtes Datum steht rechtsbündig.',
        'Ergebnis sieht aus wie ein Datum: <code>=C2-B2</code> zeigt manchmal „08.01.1900“ an. Das ist die Zahl 8 im falschen Format → Format auf „Zahl“ stellen.',
        'Alter mit <code>(C2-B2)/365</code>: Schaltjahre machen das ungenau. DATEDIF zählt korrekt.',
      ],
      praxis: 'Liegedauer, Alter bei OP, Follow-up-Dauer, Zeit bis zur Komplikation. Und mit ZÄHLENWENNS + DATUM: „Wie viele Fälle im Februar?“',
    },
    aufgaben: [
      {
        text: 'Berechne in <b>D2</b> die <b>Liegedauer</b> in Tagen: Entlassung minus Aufnahme.',
        tabelle: [['Patient', 'Aufnahme', 'Entlassung', 'Liegedauer (Tage)'],
          ['P01', '03.02.2026', '11.02.2026', ''], ['P02', '10.02.2026', '16.02.2026', ''], ['P03', '14.02.2026', '28.02.2026', ''],
          ['P04', '20.02.2026', '24.02.2026', ''], ['P05', '01.03.2026', '10.03.2026', ''], ['P06', '05.03.2026', '17.03.2026', '']],
        ziel: 'D2:D7', loesung: '=C2-B2',
        tipp: 'Ganz normal subtrahieren: <code>=C2-B2</code>.',
        erklaerung: '8, 6, 14, 4, 9, 12 Tage. Für Excel ist der 11.02.2026 die Zahl 46064 und der 03.02.2026 die Zahl 46056 – die Differenz ist 8. Schau in den Rechenweg unten: Dort siehst du die Zahlen hinter den Daten.',
      },
      {
        text: 'Gleiche Rechnung, aber mit der Funktion <b>TAGE</b>. Ergebnis in <b>D2</b>.',
        tabelle: [['Patient', 'Aufnahme', 'Entlassung', 'Liegedauer (Tage)'],
          ['P01', '03.02.2026', '11.02.2026', ''], ['P02', '10.02.2026', '16.02.2026', ''], ['P03', '14.02.2026', '28.02.2026', ''],
          ['P04', '20.02.2026', '24.02.2026', ''], ['P05', '01.03.2026', '10.03.2026', ''], ['P06', '05.03.2026', '17.03.2026', '']],
        ziel: 'D2:D7', loesung: '=TAGE(C2;B2)', muss: ['TAGE'],
        tipp: 'Das <b>Ende kommt zuerst</b>: <code>=TAGE(C2;B2)</code>.',
        erklaerung: 'Gleiches Ergebnis, aber die Formel sagt klarer, was sie tut. Dreht man die Reihenfolge um, kommen negative Zahlen heraus – ein typischer Fehler, der aber sofort auffällt.',
      },
      {
        text: 'In welchem <b>Monat</b> wurde aufgenommen? Ergebnis als Zahl (1–12) in <b>D2</b>.',
        tabelle: [['Patient', 'Aufnahme', 'Entlassung', 'Monat'],
          ['P01', '03.02.2026', '11.02.2026', ''], ['P02', '10.02.2026', '16.02.2026', ''], ['P03', '14.02.2026', '28.02.2026', ''],
          ['P04', '20.02.2026', '24.02.2026', ''], ['P05', '01.03.2026', '10.03.2026', ''], ['P06', '05.03.2026', '17.03.2026', '']],
        ziel: 'D2:D7', loesung: '=MONAT(B2)', muss: ['MONAT'],
        tipp: '<code>=MONAT(B2)</code> – genauso gibt es JAHR und TAG.',
        erklaerung: '2, 2, 2, 2, 3, 3. MONAT, JAHR und TAG holen einen Teil aus dem Datum. Praktisch, um Fälle nach Monat oder Jahr zu gruppieren – etwa für saisonale Häufungen (Glatteis-Frakturen im Winter!).',
      },
      {
        text: 'Wie alt war der Patient am <b>Aufnahmetag</b>? Berechne in <b>D2</b> die vollen Lebensjahre.',
        tabelle: [['Patient', 'Geburtsdatum', 'Aufnahme', 'Alter (Jahre)'],
          ['P01', '12.04.1954', '03.02.2026', ''], ['P02', '23.09.1980', '10.02.2026', ''], ['P03', '05.01.1945', '14.02.2026', ''],
          ['P04', '30.11.1991', '20.02.2026', ''], ['P05', '17.07.1958', '01.03.2026', ''], ['P06', '08.03.1967', '05.03.2026', '']],
        ziel: 'D2:D7', loesung: '=DATEDIF(B2;C2;"Y")', muss: ['DATEDIF'],
        tipp: '<code>=DATEDIF(B2;C2;"Y")</code> – erst das frühere Datum, dann das spätere, dann "Y" für Jahre.',
        erklaerung: '71, 45, 81, 34, 67, 58. Schau dir P06 an: Geburtstag am 08.03., Aufnahme am 05.03. – drei Tage vor dem 59. Geburtstag, also noch <b>58</b>. DATEDIF beachtet das korrekt. Kurios: DATEDIF fehlt in der Excel-Funktionsliste, funktioniert aber trotzdem.',
      },
      {
        text: 'Wie viele Patienten wurden im <b>Februar 2026</b> aufgenommen? Ergebnis in <b>F2</b>.',
        tabelle: [['Patient', 'Aufnahme', 'Entlassung', '', '', 'Fälle Februar'],
          ['P01', '03.02.2026', '11.02.2026', '', '', ''], ['P02', '10.02.2026', '16.02.2026'], ['P03', '14.02.2026', '28.02.2026'],
          ['P04', '20.02.2026', '24.02.2026'], ['P05', '01.03.2026', '10.03.2026'], ['P06', '05.03.2026', '17.03.2026']],
        ziel: 'F2', loesung: '=ZÄHLENWENNS(B2:B7;">="&DATUM(2026;2;1);B2:B7;"<"&DATUM(2026;3;1))', muss: ['ZÄHLENWENNS', 'DATUM'],
        tipp: 'Zwei Bedingungen auf Spalte B: ab dem 01.02. und vor dem 01.03. Das Datum hängst du mit <code>&</code> an: <code>">="&DATUM(2026;2;1)</code>.',
        erklaerung: '<b>4</b> Fälle. Das ist die anspruchsvollste Formel bisher: <code>">="&DATUM(2026;2;1)</code> baut aus dem Vergleichszeichen und der Datumszahl das Kriterium „&gt;=46054“. Mit „&lt; 1. März“ statt „&lt;= 28. Februar“ musst du nicht wissen, wie viele Tage der Monat hat.',
      },
      {
        text: 'Wie viele Tage lagen zwischen OP und <b>Revision</b>? Nutze TAGE. Ergebnis in <b>D2</b>.',
        tabelle: [['Patient', 'OP-Datum', 'Revision', 'Tage bis Revision'],
          ['P03', '15.02.2026', '02.03.2026', ''], ['P06', '06.03.2026', '27.03.2026', ''], ['P10', '20.01.2026', '07.04.2026', '']],
        ziel: 'D2:D4', loesung: '=TAGE(C2;B2)', muss: ['TAGE'],
        tipp: 'Späteres Datum zuerst: <code>=TAGE(C2;B2)</code>.',
        erklaerung: '15, 21 und 77 Tage. Excel kennt die unterschiedlichen Monatslängen (Februar 2026 hat 28 Tage) – das erledigt die Datumszahl für dich. Revisionen innerhalb von 30 Tagen gelten oft als „Frührevision“: ein typischer Endpunkt in Studien.',
      },
      {
        text: 'In welchem <b>Jahr</b> wurden die Patienten geboren? Ergebnis in <b>C2</b>.',
        tabelle: [['Patient', 'Geburtsdatum', 'Geburtsjahr'],
          ['P01', '12.04.1954', ''], ['P02', '23.09.1980', ''], ['P03', '05.01.1945', ''], ['P04', '30.11.1991', '']],
        ziel: 'C2:C5', loesung: '=JAHR(B2)', muss: ['JAHR'],
        tipp: '<code>=JAHR(B2)</code>',
        erklaerung: '1954, 1980, 1945, 1991. Für den Datenschutz ist das nützlich: Viele Studien speichern statt des vollen Geburtsdatums nur das <b>Geburtsjahr</b>, weil es weniger identifizierend ist.',
      },
      {
        text: 'Wie viele <b>volle Monate</b> lief das Follow-up (von OP bis letzte Kontrolle)? Ergebnis in <b>D2</b>.',
        tabelle: [['Patient', 'OP-Datum', 'Letzte Kontrolle', 'Follow-up (Monate)'],
          ['P01', '04.02.2026', '10.08.2026', ''], ['P02', '11.02.2026', '05.02.2027', ''], ['P03', '15.02.2026', '15.11.2026', '']],
        ziel: 'D2:D4', loesung: '=DATEDIF(B2;C2;"M")', muss: ['DATEDIF'],
        tipp: 'Wie beim Alter, nur mit <code>"M"</code> für Monate.',
        erklaerung: '6, 11 und 9 Monate. P02 fehlen 6 Tage zum 12. Monat – DATEDIF zählt nur <b>volle</b> Monate. In der Arbeit berichtest du die Follow-up-Dauer meist als Median (IQR) in Monaten.',
      },
    ],
  },
  {
    id: 'fehlend', einheit: 'Daten aufbereiten', titel: 'Fehlende Werte', symbol: '🕳️',
    theorie: {
      warum: 'In echten Studien fehlt immer etwas: Laborwert nicht abgenommen, Fragebogen nicht ausgefüllt. Du musst wissen, <b>wie viel</b> fehlt (gehört in die Arbeit!), und deine Formeln dürfen dadurch nicht abstürzen. Excel hilft mit Zählfunktionen und WENNFEHLER.',
      syntax: '=WENNFEHLER(Formel;Ersatzwert)',
      argumente: [
        ['ANZAHLLEEREZELLEN(Bereich)', 'Zählt leere Zellen – also fehlende Werte.'],
        ['ANZAHL vs. ANZAHL2', 'ANZAHL zählt nur <b>Zahlen</b>, ANZAHL2 alles, was <b>nicht leer</b> ist (auch „k.A.“).'],
        ['WENNFEHLER(Formel;Ersatz)', 'Ergibt die Formel einen Fehler (#DIV/0!, #NV, #WERT! …), erscheint stattdessen der Ersatzwert.'],
        ['WENN(A2="";…)', 'Prüft gezielt auf eine leere Zelle: <code>""</code> heißt „leer“.'],
      ],
      beispiel: { formel: '=WENNFEHLER(C2/B2;"fehlt")', text: 'Fehlt B2, wäre das eine Division durch null. Statt #DIV/0! steht dann „fehlt“ in der Zelle.' },
      fehler: [
        'Fehlende Werte als <b>0</b> eintragen → MITTELWERT rechnet sie mit und verfälscht das Ergebnis. Leer lassen!',
        'WENNFEHLER zu früh: Es versteckt <b>jeden</b> Fehler – auch Tippfehler in deiner Formel. Erst prüfen, ob die Formel stimmt, dann absichern.',
        '„k.A.“, „-“, „n/a“ gemischt: Für Excel alles Text. Einheitlich leer lassen oder einheitlich markieren.',
      ],
      praxis: 'In jede Methodik und Tabelle 1 gehört: „Für 2 von 10 Patienten lag kein postoperativer Hb vor.“ Mit diesen Funktionen hast du die Zahl sofort.',
    },
    aufgaben: [
      {
        text: 'Bei manchen Patienten fehlt der postoperative Hb. Wie viele Werte <b>fehlen</b>? Ergebnis in <b>E2</b>.',
        tabelle: [['Patient', 'Hb prä', 'Hb post', '', 'fehlend'],
          ['P01', 13.2, 10.9, '', ''], ['P02', 14.1, ''], ['P03', 11.8, 9.4], ['P04', 15.0, 13.6], ['P05', 12.4, ''],
          ['P06', 13.9, 11.2], ['P07', 12.0, 'k.A.'], ['P08', 14.6, 12.9], ['P09', 13.3, 11.8], ['P10', 11.5, 8.9]],
        ziel: 'E2', loesung: '=ANZAHLLEEREZELLEN(C2:C11)', muss: ['ANZAHLLEEREZELLEN'],
        tipp: '<code>=ANZAHLLEEREZELLEN(C2:C11)</code>',
        erklaerung: '<b>2</b> leere Zellen (P02, P05). Aber Achtung: Bei P07 steht „k.A.“ – das ist <b>nicht leer</b>, sondern Text. Tatsächlich fehlen also 3 Werte. Darum geht es in der nächsten Aufgabe.',
      },
      {
        text: 'Wie viele <b>gültige Zahlenwerte</b> gibt es für Hb post? (Text wie „k.A.“ zählt nicht.) Ergebnis in <b>E2</b>.',
        tabelle: [['Patient', 'Hb prä', 'Hb post', '', 'gültig'],
          ['P01', 13.2, 10.9, '', ''], ['P02', 14.1, ''], ['P03', 11.8, 9.4], ['P04', 15.0, 13.6], ['P05', 12.4, ''],
          ['P06', 13.9, 11.2], ['P07', 12.0, 'k.A.'], ['P08', 14.6, 12.9], ['P09', 13.3, 11.8], ['P10', 11.5, 8.9]],
        ziel: 'E2', loesung: '=ANZAHL(C2:C11)', muss: ['ANZAHL'],
        tipp: 'ANZAHL zählt nur Zahlen.',
        erklaerung: '<b>7</b> gültige Werte. 10 Patienten − 7 gültige = 3 fehlende. Das „n“ in deiner Ergebnistabelle ist bei Hb post also 7, nicht 10 – das musst du angeben.',
      },
      {
        text: 'Welcher <b>Anteil</b> der Patienten hat einen gültigen Hb post? Gültige Werte geteilt durch Anzahl Patienten. Ergebnis in <b>E2</b>.',
        tabelle: [['Patient', 'Hb prä', 'Hb post', '', 'Vollständigkeit'],
          ['P01', 13.2, 10.9, '', ''], ['P02', 14.1, ''], ['P03', 11.8, 9.4], ['P04', 15.0, 13.6], ['P05', 12.4, ''],
          ['P06', 13.9, 11.2], ['P07', 12.0, 'k.A.'], ['P08', 14.6, 12.9], ['P09', 13.3, 11.8], ['P10', 11.5, 8.9]],
        ziel: 'E2', loesung: '=ANZAHL(C2:C11)/ANZAHL2(A2:A11)', muss: ['ANZAHL', 'ANZAHL2'],
        tipp: 'Zähler: <code>ANZAHL(C2:C11)</code>. Nenner: alle Patienten, also <code>ANZAHL2(A2:A11)</code>.',
        erklaerung: '7 ÷ 10 = <b>0,7</b> = 70 % Vollständigkeit. Faustregel: Fehlen mehr als 5–10 % einer Variable, sollte man in der Arbeit diskutieren, ob das Ergebnis dadurch verzerrt sein könnte.',
      },
      {
        text: 'Markiere fehlende Werte: Steht in C2 nichts, soll „fehlt“ erscheinen, sonst der Wert selbst. Ergebnis in <b>D2</b>.',
        tabelle: [['Patient', 'Hb prä', 'Hb post', 'Kontrolle'],
          ['P01', 13.2, 10.9, ''], ['P02', 14.1, '', ''], ['P03', 11.8, 9.4, ''], ['P04', 15.0, 13.6, ''], ['P05', 12.4, '', '']],
        ziel: 'D2:D6', loesung: '=WENN(C2="";"fehlt";C2)', muss: ['WENN'],
        tipp: 'Zwei Anführungszeichen ohne Inhalt bedeuten „leer“: <code>=WENN(C2="";"fehlt";C2)</code>.',
        erklaerung: 'P02 und P05 werden markiert, die anderen zeigen ihren Hb. <code>""</code> ist ein <b>leerer Text</b> – damit fragst du „ist die Zelle leer?“. Praktisch zum schnellen Durchsehen großer Tabellen.',
      },
      {
        text: 'Berechne den <b>Hb-Abfall</b> (prä minus post). Wo Hb post fehlt oder „k.A.“ steht, soll statt eines Fehlers „fehlt“ erscheinen. Ergebnis in <b>D2</b>.',
        tabelle: [['Patient', 'Hb prä', 'Hb post', 'Abfall'],
          ['P01', 13.2, 10.9, ''], ['P05', 12.4, '', ''], ['P07', 12.0, 'k.A.', ''], ['P08', 14.6, 12.9, '']],
        ziel: 'D2:D5', loesung: '=WENNFEHLER(B2-C2;"fehlt")', muss: ['WENNFEHLER'],
        tipp: 'Die Rechnung in WENNFEHLER einpacken: <code>=WENNFEHLER(B2-C2;"fehlt")</code>.',
        erklaerung: 'P01: 2,3 · P05: <b>12,4</b>?! – eine leere Zelle zählt beim Rechnen als 0, das ist <b>kein</b> Fehler! Nur bei „k.A.“ (Text) entsteht <code>#WERT!</code>, den WENNFEHLER abfängt. Merke: WENNFEHLER findet nur echte Fehler. Für leere Zellen brauchst du WENN(C2="";…) aus der Aufgabe davor.',
      },
      {
        text: 'Absichern einer Division: <b>Blutverlust pro OP-Minute</b> (ml ÷ min). Fehlt die OP-Dauer, soll „fehlt“ erscheinen. Ergebnis in <b>D2</b>.',
        tabelle: [['Patient', 'Blutverlust (ml)', 'OP-Dauer (min)', 'ml pro min'],
          ['P01', 450, 95, ''], ['P02', 600, '', ''], ['P03', 900, 150, ''], ['P04', 200, 'k.A.', '']],
        ziel: 'D2:D5', loesung: '=WENNFEHLER(B2/C2;"fehlt")', muss: ['WENNFEHLER'],
        tipp: '<code>=WENNFEHLER(B2/C2;"fehlt")</code>',
        erklaerung: 'Bei P02 wäre das ohne WENNFEHLER <code>#DIV/0!</code> (Teilen durch eine leere Zelle = durch 0), bei P04 <code>#WERT!</code> (Text). Beides wird zu „fehlt“. Bei Divisionen ist WENNFEHLER also genau richtig – anders als bei der Subtraktion vorhin.',
      },
    ],
  },

  {
    id: 'sverweis', einheit: 'Profi-Werkzeuge', titel: 'Nachschlagen', symbol: '🔎',
    theorie: {
      warum: 'Daten liegen oft in <b>mehreren Tabellen</b>: Patientenliste hier, Laborwerte dort, Klassifikationen in einer dritten. SVERWEIS und XVERWEIS holen passende Werte automatisch zusammen.',
      syntax: '=SVERWEIS(Suchwert; Matrix; Spalte; FALSCH)',
      argumente: [
        ['Suchwert', 'Wonach gesucht wird, z. B. der AO-Typ in E2.'],
        ['Matrix', 'Die Nachschlagetabelle. Gesucht wird <b>immer in ihrer ersten Spalte</b>. Mit $ fixieren!'],
        ['Spalte', 'Aus welcher Spalte der Matrix das Ergebnis kommt (1 = erste, 2 = zweite …).'],
        ['FALSCH', '<b>Exakte</b> Suche. Ohne FALSCH sucht Excel „ungefähr“ – gefährlich!'],
        ['XVERWEIS', 'Moderner (Excel 2021/365): <code>=XVERWEIS(Suchwert; Suchspalte; Rückgabespalte)</code> – keine Spaltennummer, exakt per Standard, sucht auch nach links.'],
      ],
      beispiel: { formel: '=SVERWEIS("B";$A$2:$B$4;2;FALSCH)', text: 'Sucht „B“ in der ersten Spalte von A2:B4 und gibt den Wert aus Spalte 2 zurück → „partiell intraartikulär“.' },
      fehler: [
        '<b>FALSCH vergessen</b> → bei unsortierten Daten kommen falsche Treffer, ohne Fehlermeldung. Der häufigste Excel-Fehler überhaupt!',
        'Matrix nicht fixiert → beim Kopieren verrutscht die Nachschlagetabelle → <b>#NV</b>.',
        'Suchwert mit Leerzeichen („B “) → wird nicht gefunden → <b>#NV</b>.',
      ],
      praxis: 'Zusammenführen von Daten: Patienten-IDs aus dem KIS mit Messwerten aus deiner KI-Auswertung, Codes (ICD, AO) mit Beschreibungen.',
    },
    aufgaben: [
      {
        text: 'Ergänze die Beschreibung des AO-Typs. Formel in <b>F2</b>, wird bis F4 kopiert. Die Nachschlagetabelle steht in A1:B4.',
        tabelle: [
          ['AO-Typ', 'Beschreibung', '', 'Patient', 'AO-Typ', 'Beschreibung'],
          ['A', 'extraartikulär', '', 'P01', 'B', ''],
          ['B', 'partiell intraartikulär', '', 'P02', 'A', ''],
          ['C', 'vollständig intraartikulär', '', 'P03', 'C', ''],
        ],
        ziel: 'F2:F4', loesung: '=SVERWEIS(E2;$A$2:$B$4;2;FALSCH)', muss: ['SVERWEIS'],
        tipp: 'Suchwert E2, Tabelle <code>$A$2:$B$4</code> (fixiert!), Spalte 2, <code>FALSCH</code>.',
        erklaerung: 'Für P01 sucht Excel „B“ in A2:A4, findet es in Zeile 3 und gibt den Wert aus Spalte 2 dieser Zeile zurück. Die Matrix ist mit <code>$</code> fixiert, sonst würde sie beim Kopieren nach unten rutschen (A3:B5, A4:B6 …) und Treffer verlieren.',
      },
      {
        text: 'Nachschlagen in der Patiententabelle: Gib in <b>G2</b> mit <b>SVERWEIS</b> das Alter von Patient <b>P04</b> aus.',
        tabelle: patienten('Alter P04'), ziel: 'G2', loesung: '=SVERWEIS("P04";A2:F11;2;FALSCH)', muss: ['SVERWEIS'],
        tipp: 'Gesucht wird in der ersten Spalte (Patient). Das Alter ist die <b>2.</b> Spalte der Matrix A2:F11.',
        erklaerung: 'SVERWEIS findet „P04“ in Zeile 5 und gibt die 2. Spalte zurück → 34. Die Spaltennummer zählt ab dem <b>Beginn der Matrix</b>, nicht ab Spalte A des Blatts. Würdest du die Matrix bei B beginnen lassen, fände SVERWEIS „P04“ gar nicht mehr.',
      },
      {
        text: 'Gleiche Tabelle, andere Spalte: Gib in <b>G2</b> mit SVERWEIS den <b>AO-Typ</b> von Patient <b>P08</b> aus.',
        tabelle: patienten('AO-Typ P08'), ziel: 'G2', loesung: '=SVERWEIS("P08";A2:F11;4;FALSCH)', muss: ['SVERWEIS'],
        tipp: 'Zähle die Spalten ab A: Patient = 1, Alter = 2, Geschlecht = 3, AO-Typ = <b>4</b>.',
        erklaerung: 'Ergebnis: „B“. Genau diese Spaltennummer ist die Schwachstelle von SVERWEIS: Fügst du eine Spalte ein, zeigt die 4 plötzlich auf die falsche Spalte. Deshalb gibt es XVERWEIS – das kommt jetzt.',
      },
      {
        text: 'Moderner geht es mit <b>XVERWEIS</b>: Gib in <b>G2</b> die Liegedauer von Patient <b>P06</b> aus.',
        tabelle: patienten('Liegedauer P06'), ziel: 'G2', loesung: '=XVERWEIS("P06";A2:A11;F2:F11)', muss: ['XVERWEIS'],
        tipp: '<code>=XVERWEIS("P06";A2:A11;F2:F11)</code> – Suchwert; wo suchen; was zurückgeben.',
        erklaerung: 'XVERWEIS sucht „P06“ in der Spalte A und gibt den Wert aus derselben Zeile in Spalte F zurück. Vorteile gegenüber SVERWEIS: keine Spaltennummer (bricht nicht, wenn du Spalten einfügst), exakte Suche als Standard, optional ein Text für „nicht gefunden“ als 4. Argument. Falls dein Excel älter ist: SVERWEIS kann alles Nötige auch.',
      },
      {
        text: 'Noch einmal XVERWEIS: Gib in <b>G2</b> das <b>Alter</b> von Patient <b>P09</b> aus.',
        tabelle: patienten('Alter P09'), ziel: 'G2', loesung: '=XVERWEIS("P09";A2:A11;B2:B11)', muss: ['XVERWEIS'],
        tipp: 'Suchspalte bleibt A, nur die Rückgabespalte ändert sich: <code>B2:B11</code>.',
        erklaerung: 'Ergebnis: 63. Bei XVERWEIS gibst du die Rückgabe-<b>Spalte</b> direkt an statt einer Nummer. Das ist lesbarer und robuster. Merkhilfe: <b>XVERWEIS(was; wo; was zurück)</b>.',
      },
    ],
  },
  {
    id: 'indexvergleich', einheit: 'Profi-Werkzeuge', titel: 'INDEX & VERGLEICH', symbol: '🧭',
    theorie: {
      warum: 'SVERWEIS sucht nur nach rechts und bricht, wenn jemand eine Spalte einfügt. Das Duo <b>INDEX + VERGLEICH</b> ist flexibler: VERGLEICH findet heraus, <b>in welcher Zeile</b> etwas steht, INDEX holt den Wert <b>aus dieser Zeile</b> – in jeder beliebigen Spalte.',
      syntax: '=INDEX(Ergebnisspalte;VERGLEICH(Suchwert;Suchspalte;0))',
      argumente: [
        ['VERGLEICH(Suchwert;Bereich;0)', 'Gibt die <b>Position</b> zurück: „P05 steht an 5. Stelle“. Die 0 heißt „genau“.'],
        ['INDEX(Bereich;Nummer)', 'Holt den Wert an der Nummer: <code>INDEX(B2:B11;3)</code> = 3. Wert der Spalte.'],
        ['Zusammen', 'Die Position aus VERGLEICH wird direkt zur Nummer für INDEX.'],
        ['WENNFEHLER drumherum', 'Wird nichts gefunden (#NV), zeigst du einen eigenen Text an.'],
      ],
      beispiel: { formel: '=INDEX(F2:F11;VERGLEICH("P07";A2:A11;0))', text: 'VERGLEICH findet P07 an Position 7 → INDEX holt den 7. Wert aus Spalte F (Liegedauer).' },
      fehler: [
        'Die 0 in VERGLEICH vergessen → Excel sucht „ungefähr“ und liefert bei unsortierten Daten Unsinn.',
        'Bereiche unterschiedlich lang (<code>A2:A11</code> vs. <code>F2:F10</code>) → Positionen passen nicht mehr zusammen.',
        'VERGLEICH allein erwartet: Es liefert die <b>Position</b> (z. B. 5), nicht den Wert.',
      ],
      praxis: 'Daten aus zwei Exporten zusammenführen (Labor + OP-Daten über die Fallnummer), auch wenn die gesuchte Spalte links von der Suchspalte steht. In neuem Excel geht das auch mit XVERWEIS.',
    },
    aufgaben: [
      {
        text: 'An welcher <b>Position</b> steht Patient P05 in der Liste? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Position P05'), ziel: 'G2', loesung: '=VERGLEICH("P05";A2:A11;0)', muss: ['VERGLEICH'],
        tipp: '<code>=VERGLEICH("P05";A2:A11;0)</code> – Suchwert, wo suchen, 0 für „genau“.',
        erklaerung: 'Ergebnis: <b>5</b>. Nicht das Alter oder sonst ein Wert, sondern nur die Stelle in der Liste. Für sich allein ist das selten nützlich – aber gleich wird es zum Schlüssel für INDEX.',
      },
      {
        text: 'Hole mit INDEX das <b>Alter des 3. Patienten</b> in der Liste. Ergebnis in <b>G2</b>.',
        tabelle: patienten('Alter Nr. 3'), ziel: 'G2', loesung: '=INDEX(B2:B11;3)', muss: ['INDEX'],
        tipp: '<code>=INDEX(B2:B11;3)</code> – aus Spalte B den 3. Wert.',
        erklaerung: '<b>81</b> (P03). INDEX ist das Gegenstück zu VERGLEICH: Du gibst eine Nummer, es gibt dir den Wert. Gezählt wird ab dem Anfang des Bereichs – B2 ist Nummer 1.',
      },
      {
        text: 'Jetzt zusammen: Wie lange lag <b>P07</b>? Kombiniere INDEX und VERGLEICH. Ergebnis in <b>G2</b>.',
        tabelle: patienten('Liegedauer P07'), ziel: 'G2', loesung: '=INDEX(F2:F11;VERGLEICH("P07";A2:A11;0))', muss: ['INDEX', 'VERGLEICH'],
        tipp: 'Die Nummer für INDEX ist die VERGLEICH-Formel: <code>=INDEX(F2:F11;VERGLEICH("P07";A2:A11;0))</code>.',
        erklaerung: '<b>10</b> Tage. Excel rechnet von innen nach außen: VERGLEICH → 7, dann INDEX(F2:F11;7) → 10. Vorteil gegenüber SVERWEIS: Ergebnisspalte und Suchspalte sind getrennt – fügt jemand eine Spalte ein, stimmt die Formel trotzdem.',
      },
      {
        text: 'Wie alt ist der Patient mit der <b>längsten OP</b>? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Alter längste OP'), ziel: 'G2', loesung: '=INDEX(B2:B11;VERGLEICH(MAX(E2:E11);E2:E11;0))', muss: ['INDEX', 'VERGLEICH', 'MAX'],
        tipp: 'Gesucht wird jetzt kein fester Text, sondern <code>MAX(E2:E11)</code>. Das ist der Suchwert für VERGLEICH.',
        erklaerung: 'MAX → 165 min, VERGLEICH findet 165 an Position 6, INDEX holt das 6. Alter → <b>58</b> (P06). Drei Funktionen ineinander – und trotzdem logisch, wenn du von innen liest.',
      },
      {
        text: 'Suche Patient <b>P11</b> per SVERWEIS. Weil es ihn nicht gibt, soll „nicht gefunden“ erscheinen statt #NV. Ergebnis in <b>G2</b>.',
        tabelle: patienten('Alter P11'), ziel: 'G2', loesung: '=WENNFEHLER(SVERWEIS("P11";A2:F11;2;FALSCH);"nicht gefunden")', muss: ['WENNFEHLER', 'SVERWEIS'],
        tipp: 'SVERWEIS wie gewohnt, alles in WENNFEHLER einpacken: <code>=WENNFEHLER(SVERWEIS(…);"nicht gefunden")</code>.',
        erklaerung: 'Ohne WENNFEHLER stünde da <code>#NV</code>. Beim Zusammenführen zweier Tabellen ist das sehr nützlich: Du siehst sofort, welche Fälle in der zweiten Tabelle fehlen – lesbar statt kryptisch.',
      },
      {
        text: 'Welchen <b>AO-Typ</b> hat P08? Nutze INDEX und VERGLEICH. Ergebnis in <b>G2</b>.',
        tabelle: patienten('AO-Typ P08'), ziel: 'G2', loesung: '=INDEX(D2:D11;VERGLEICH("P08";A2:A11;0))', muss: ['INDEX', 'VERGLEICH'],
        tipp: 'Gleiches Muster wie bei P07, nur andere Ergebnisspalte (D) und anderer Suchwert.',
        erklaerung: '<b>B</b>. Das Muster bleibt immer gleich: <code>INDEX(Ergebnisspalte;VERGLEICH(Suchwert;Suchspalte;0))</code>. Merk es dir als Satzbaustein – du wirst es oft brauchen.',
      },
      {
        text: 'Welcher <b>Patient</b> hatte die kürzeste Liegedauer? Gib die Patienten-ID in <b>G2</b> aus.',
        tabelle: patienten('kürzeste Liegedauer'), ziel: 'G2', loesung: '=INDEX(A2:A11;VERGLEICH(MIN(F2:F11);F2:F11;0))', muss: ['INDEX', 'VERGLEICH', 'MIN'],
        tipp: 'Suchwert ist <code>MIN(F2:F11)</code>, Ergebnisspalte ist A – sie steht <b>links</b> der Suchspalte. Das kann SVERWEIS nicht!',
        erklaerung: '<b>P04</b> (4 Tage). Hier zeigt sich der Vorteil: Die Ergebnisspalte A steht links von der Suchspalte F. SVERWEIS kann nur nach rechts schauen – INDEX/VERGLEICH in jede Richtung.',
      },
    ],
  },
  {
    id: 'statistik', einheit: 'Profi-Werkzeuge', titel: 'Statistik für die Doktorarbeit', symbol: '📈',
    theorie: {
      warum: 'Jede klinische Studie beginnt mit <b>deskriptiver Statistik</b>: Wie sieht meine Kohorte aus? Lage (Mittelwert/Median), Streuung (Standardabweichung) und Anteile – die Zahlen für Tabelle 1.',
      syntax: '=RUNDEN(STABW.S(B2:B11);1)',
      argumente: [
        ['MEDIAN', 'Der mittlere Wert der sortierten Daten. Robust gegenüber Ausreißern.'],
        ['STABW.S', 'Standardabweichung einer <b>Stichprobe</b> (teilt durch n−1) – in Studien fast immer richtig.'],
        ['RUNDEN(Zahl; Stellen)', 'Rundet auf die angegebene Zahl an Nachkommastellen. Nur für die Darstellung – gerechnet wird mit ungerundeten Werten!'],
        ['Anteil', 'ZÄHLENWENN ÷ ANZAHL2 → als Prozent formatieren.'],
      ],
      beispiel: { formel: '=MEDIAN(F2:F11)', text: 'Sortiert: 4, 5, 6, 7, <b>8, 9</b>, 10, 12, 14, 16. Bei gerader Anzahl ist der Median der Mittelwert der beiden mittleren Werte → 8,5.' },
      fehler: [
        '<b>STABW.N</b> statt STABW.S → zu kleine Streuung (teilt durch n statt n−1).',
        'Zwischenergebnisse runden und damit weiterrechnen → Rundungsfehler summieren sich.',
        'Mittelwert ± SD bei schiefen Daten (Liegedauer, Laborwerte) → besser Median (IQR) berichten.',
      ],
      praxis: 'Typische Darstellung: „Alter 61,4 ± 19,9 Jahre“, „Liegedauer Median 8,5 Tage (IQR 6,3–11,5)“, „weiblich 5 (50 %)“. Für Tests (t-Test, Mann-Whitney) nutzt du später SPSS oder R – die Daten bereitest du aber in Excel vor.',
    },
    aufgaben: [
      {
        text: 'Liegedauern sind oft schief verteilt. Berechne in <b>G2</b> den <b>Median</b> der Liegedauer.',
        tabelle: patienten('Median Liegedauer'), ziel: 'G2', loesung: '=MEDIAN(F2:F11)', muss: ['MEDIAN'],
        tipp: '<code>=MEDIAN(F2:F11)</code>',
        erklaerung: 'Sortiert: 4, 5, 6, 7, <b>8, 9</b>, 10, 12, 14, 16 → Median = (8 + 9) ÷ 2 = 8,5. Der Mittelwert wäre 9,1 – er wird von den langen Liegezeiten (14, 16) nach oben gezogen. Diese Differenz ist ein Hinweis auf eine <b>rechtsschiefe</b> Verteilung.',
      },
      {
        text: 'Und die OP-Dauer? Berechne in <b>G2</b> den <b>Median</b> der OP-Dauer.',
        tabelle: patienten('Median OP-Dauer'), ziel: 'G2', loesung: '=MEDIAN(E2:E11)', muss: ['MEDIAN'],
        tipp: 'Gleiche Funktion, andere Spalte (E).',
        erklaerung: 'Sortiert: 70, 85, 90, 95, <b>110, 120</b>, 130, 140, 150, 165 → Median = 115. Der Mittelwert liegt bei 115,5, also fast gleich. Das spricht für eine <b>symmetrische</b> Verteilung. Liegen Mittelwert und Median nah beieinander, darfst du eher Mittelwert ± SD berichten.',
      },
      {
        text: 'Berechne in <b>G2</b> das Durchschnittsalter, <b>gerundet auf 1 Nachkommastelle</b>.',
        tabelle: patienten('Ø Alter gerundet'), ziel: 'G2', loesung: '=RUNDEN(MITTELWERT(B2:B11);1)', muss: ['RUNDEN', 'MITTELWERT'],
        tipp: 'MITTELWERT in RUNDEN einpacken: <code>=RUNDEN(MITTELWERT(…);1)</code>.',
        erklaerung: '61,4 Jahre. Das zweite Argument von RUNDEN ist die Zahl der Nachkommastellen: 0 = ganze Zahl, 1 = eine Stelle, −1 = auf Zehner. In medizinischen Arbeiten ist eine Nachkommastelle beim Alter üblich.',
      },
      {
        text: 'Berechne in <b>G2</b> die Standardabweichung des Alters, <b>gerundet auf 1 Nachkommastelle</b>.',
        tabelle: patienten('SD Alter'), ziel: 'G2', loesung: '=RUNDEN(STABW.S(B2:B11);1)', muss: ['RUNDEN', 'STABW.S'],
        tipp: 'Verschachteln: <code>=RUNDEN(STABW.S(B2:B11);1)</code>',
        erklaerung: 'Excel rechnet von innen nach außen: erst STABW.S (≈ 19,93), dann RUNDEN auf 1 Stelle → 19,9. Bedeutung: Das Alter streut im Mittel um ca. 20 Jahre um den Mittelwert 61,4. In der Arbeit schreibst du „61,4 ± 19,9 Jahre“.',
      },
      {
        text: 'Welcher <b>Anteil</b> der Kohorte ist weiblich? Berechne in <b>G2</b>: Anzahl Frauen geteilt durch Anzahl aller Patienten.',
        tabelle: patienten('Anteil Frauen'), ziel: 'G2', loesung: '=ZÄHLENWENN(C2:C11;"w")/ANZAHL2(C2:C11)', muss: ['ZÄHLENWENN', 'ANZAHL2'],
        tipp: 'Zähler: <code>ZÄHLENWENN(C2:C11;"w")</code>, Nenner: <code>ANZAHL2(C2:C11)</code> (zählt auch Text).',
        erklaerung: '5 ÷ 10 = 0,5. In Excel formatierst du die Zelle als Prozent (<b>Strg+Shift+5</b> bzw. <b>Cmd+Shift+5</b>) → 50 %. Wichtig: Der Nenner kommt aus den Daten (ANZAHL2) statt „10“ abzutippen – kommen Patienten dazu oder fehlen Angaben, stimmt der Anteil trotzdem.',
      },
      {
        text: 'Zum Abschluss: Welcher <b>Anteil</b> der Frakturen ist vom <b>Typ C</b>? Ergebnis in <b>G2</b>.',
        tabelle: patienten('Anteil Typ C'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"C")/ANZAHL2(D2:D11)', muss: ['ZÄHLENWENN', 'ANZAHL2'],
        tipp: 'Gleiches Muster wie beim Frauenanteil, nur Spalte D und Kriterium <code>"C"</code>.',
        erklaerung: '3 ÷ 10 = 0,3 = 30 %. In Tabelle 1 schreibst du das als „AO-Typ C, n (%): 3 (30,0)“. Mit diesem Muster (ZÄHLENWENN ÷ ANZAHL2) kannst du jetzt jede kategoriale Variable deiner Studie beschreiben.',
      },
    ],
  },
  {
    id: 'verteilung', einheit: 'Profi-Werkzeuge', titel: 'Verteilung & Zusammenhang', symbol: '📊',
    theorie: {
      warum: 'Klinische Daten sind oft schief verteilt – wenige Patienten liegen sehr lange. Dann berichtet man <b>Median (IQR)</b> statt Mittelwert ± SD. Dafür brauchst du Quartile. Außerdem: Hängen zwei Größen zusammen, z. B. Alter und Liegedauer? Das misst die <b>Korrelation</b>.',
      syntax: '=QUARTILE.INKL(Bereich;Quartil)',
      argumente: [
        ['QUARTILE.INKL(Bereich;1 oder 3)', '1. Quartil (25 % liegen darunter) bzw. 3. Quartil (75 %). Quartil 2 = Median.'],
        ['QUANTIL.INKL(Bereich;p)', 'Beliebiger Anteil, z. B. <code>0,9</code> für das 90. Perzentil.'],
        ['KGRÖSSTE / KKLEINSTE(Bereich;k)', 'Der k-größte bzw. k-kleinste Wert, z. B. die zweitlängste OP.'],
        ['KORREL(Bereich1;Bereich2)', 'Korrelationskoeffizient r nach Pearson: −1 bis +1. Nahe 0 = kein linearer Zusammenhang.'],
      ],
      beispiel: { formel: '=QUARTILE.INKL(F2:F11;3)-QUARTILE.INKL(F2:F11;1)', text: 'Der <b>Interquartilsabstand</b> (IQR): Die mittleren 50 % der Liegedauern liegen in dieser Spanne.' },
      fehler: [
        'QUARTILE.EXKL statt .INKL: Die beiden rechnen leicht anders. Gib in der Methodik an, welche Methode du benutzt hast – SPSS und R haben wieder eigene Standards.',
        'KORREL mit verrutschten Zeilen: Beide Bereiche müssen dieselben Patienten in derselben Reihenfolge enthalten.',
        'Korrelation ≠ Kausalität: Ältere Patienten liegen länger – aber vielleicht wegen der schwereren Frakturen, nicht wegen des Alters selbst.',
      ],
      praxis: '„Die Liegedauer betrug median 8,5 Tage (IQR 6,3–11,5).“ – genau so steht es später in deiner Arbeit. Und KORREL gibt dir einen ersten Eindruck, bevor du einen richtigen Test rechnest.',
    },
    aufgaben: [
      {
        text: 'Berechne in <b>G2</b> das <b>1. Quartil</b> der Liegedauer.',
        tabelle: patienten('Q1 Liegedauer'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;1)', muss: ['QUARTILE.INKL'],
        tipp: '<code>=QUARTILE.INKL(F2:F11;1)</code>',
        erklaerung: 'Sortiert: 4, 5, <b>6, 7</b>, 8, 9, 10, 12, 14, 16. Das 1. Quartil liegt bei <b>6,25</b> – ein Viertel der Patienten lag kürzer. Excel interpoliert zwischen 6 und 7, deshalb die krumme Zahl.',
      },
      {
        text: 'Jetzt das <b>3. Quartil</b> der Liegedauer in <b>G2</b>.',
        tabelle: patienten('Q3 Liegedauer'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;3)', muss: ['QUARTILE.INKL'],
        tipp: 'Nur das zweite Argument ändert sich.',
        erklaerung: '<b>11,5</b> Tage. Drei Viertel lagen kürzer als 11,5 Tage. Zusammen mit dem Median (8,5) schreibst du: „8,5 (6,25–11,5)“.',
      },
      {
        text: 'Berechne den <b>Interquartilsabstand</b> (Q3 minus Q1) der Liegedauer in <b>G2</b>.',
        tabelle: patienten('IQR Liegedauer'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;3)-QUARTILE.INKL(F2:F11;1)', muss: ['QUARTILE.INKL'],
        tipp: 'Zwei QUARTILE.INKL-Formeln mit Minus dazwischen.',
        erklaerung: '11,5 − 6,25 = <b>5,25</b> Tage. Der IQR ist das robuste Gegenstück zur Standardabweichung: Ein einzelner Patient mit 60 Tagen Liegedauer würde die SD stark aufblähen, den IQR kaum.',
      },
      {
        text: 'Wie lange dauerte die <b>zweitlängste</b> OP? Ergebnis in <b>G2</b>.',
        tabelle: patienten('2.-längste OP'), ziel: 'G2', loesung: '=KGRÖSSTE(E2:E11;2)', muss: ['KGRÖSSTE'],
        tipp: '<code>=KGRÖSSTE(E2:E11;2)</code> – MAX wäre KGRÖSSTE(…;1).',
        erklaerung: '<b>150</b> Minuten (P03). KGRÖSSTE und KKLEINSTE helfen bei „Top 3“-Listen oder um Ausreißer zu prüfen: Ist der größte Wert plausibel, oder ein Tippfehler?',
      },
      {
        text: 'Wie alt ist der <b>drittjüngste</b> Patient? Ergebnis in <b>G2</b>.',
        tabelle: patienten('3.-jüngster'), ziel: 'G2', loesung: '=KKLEINSTE(B2:B11;3)', muss: ['KKLEINSTE'],
        tipp: '<code>=KKLEINSTE(B2:B11;3)</code>',
        erklaerung: 'Sortiert: 29, 34, <b>45</b> … Der drittjüngste ist <b>45</b> Jahre alt. KKLEINSTE(…;1) ist dasselbe wie MIN.',
      },
      {
        text: 'Ab welchem Alter gehört man zu den <b>ältesten 10 %</b>? Berechne das 90. Perzentil des Alters in <b>G2</b>.',
        tabelle: patienten('P90 Alter'), ziel: 'G2', loesung: '=QUANTIL.INKL(B2:B11;0,9)', muss: ['QUANTIL.INKL'],
        tipp: '<code>=QUANTIL.INKL(B2:B11;0,9)</code> – 0,9 steht für 90 %.',
        erklaerung: '<b>81,7</b> Jahre. Quartile sind nur Sonderfälle von Perzentilen: Q1 = 0,25, Median = 0,5, Q3 = 0,75. Perzentile kennst du aus der Pädiatrie (Wachstumskurven) – gleiche Idee.',
      },
      {
        text: 'Hängen <b>Alter</b> und <b>Liegedauer</b> zusammen? Berechne den Korrelationskoeffizienten, <b>auf 2 Stellen gerundet</b>, in <b>G2</b>.',
        tabelle: patienten('r Alter/Liegedauer'), ziel: 'G2', loesung: '=RUNDEN(KORREL(B2:B11;F2:F11);2)', muss: ['KORREL', 'RUNDEN'],
        tipp: '<code>=RUNDEN(KORREL(B2:B11;F2:F11);2)</code>',
        erklaerung: 'r ≈ <b>0,84</b>: ein starker positiver Zusammenhang – ältere Patienten liegen in diesen Daten länger. Aber Vorsicht: Bei nur 10 Patienten ist das wackelig, und es sagt nichts über die Ursache. Für die Arbeit brauchst du zusätzlich einen p-Wert (z. B. in SPSS oder R).',
      },
      {
        text: 'Und <b>Alter</b> und <b>OP-Dauer</b>? Berechne r, auf 2 Stellen gerundet, in <b>G2</b>.',
        tabelle: patienten('r Alter/OP-Dauer'), ziel: 'G2', loesung: '=RUNDEN(KORREL(B2:B11;E2:E11);2)', muss: ['KORREL', 'RUNDEN'],
        tipp: 'Wie eben, nur Spalte E statt F.',
        erklaerung: 'r ≈ <b>0,20</b> – nur ein <b>schwacher</b> Zusammenhang, verglichen mit 0,84 bei der Liegedauer. Die OP-Dauer hängt hier eher vom Frakturtyp ab als vom Alter. Faustregel für |r|: unter 0,3 schwach, 0,3–0,7 mittel, über 0,7 stark.',
      },
      {
        text: 'Die <b>drei längsten</b> OPs: Wie lange dauerte die <b>drittlängste</b>? Ergebnis in <b>G2</b>.',
        tabelle: patienten('3.-längste OP'), ziel: 'G2', loesung: '=KGRÖSSTE(E2:E11;3)', muss: ['KGRÖSSTE'],
        tipp: '<code>=KGRÖSSTE(E2:E11;3)</code>',
        erklaerung: 'Sortiert absteigend: 165, 150, <b>140</b> … Die drittlängste OP dauerte 140 Minuten (P10). Mit KGRÖSSTE(…;1), (…;2), (…;3) untereinander baust du eine „Top 3“-Liste.',
      },
    ],
  },
];

// ============================================================
// ZUSATZAUFGABEN – werden ans ENDE der jeweiligen Lektion angehängt
// (so bleibt der gespeicherte Lernstand der bisherigen Aufgaben gültig)
// ============================================================
const ZUSATZ = {
  formeln: [
    {
      text: 'Flüssigkeitsbilanz: Einfuhr minus Ausfuhr. Berechne sie in <b>C2</b> (wird bis C4 kopiert).',
      tabelle: [['Einfuhr (ml)', 'Ausfuhr (ml)', 'Bilanz (ml)'], [2500, 1800, ''], [1900, 2200, ''], [3100, 2600, '']],
      ziel: 'C2:C4', loesung: '=A2-B2',
      tipp: '<code>=A2-B2</code>',
      erklaerung: '+700, −300, +500 ml. Eine negative Bilanz (Patient 2) zeigt Excel einfach mit Minus an. Auf Station wäre das ein Hinweis auf zu wenig Flüssigkeit.',
    },
    {
      text: 'Infusionsrate: Menge geteilt durch Laufzeit ergibt ml pro Stunde. Ergebnis in <b>C2</b>.',
      tabelle: [['Menge (ml)', 'Laufzeit (h)', 'Rate (ml/h)'], [1000, 8, ''], [500, 6, '']],
      ziel: 'C2:C3', loesung: '=A2/B2',
      tipp: 'Geteilt schreibt man mit <code>/</code>.',
      erklaerung: '125 ml/h und 83,33 ml/h. Krumme Ergebnisse zeigt Excel mit vielen Nachkommastellen – runden lernst du in der Lektion „Runden“.',
    },
    {
      text: 'Wie viel muss noch gegeben werden? Gewicht mal Dosis pro kg, <b>minus</b> die bereits gegebene Menge. Ergebnis in <b>D2</b>.',
      tabelle: [['Gewicht (kg)', 'Dosis (mg/kg)', 'schon gegeben (mg)', 'Rest (mg)'], [80, 15, 450, '']],
      ziel: 'D2', loesung: '=A2*B2-C2',
      tipp: 'Punkt vor Strich hilft hier: <code>=A2*B2-C2</code> rechnet zuerst die Multiplikation.',
      erklaerung: '80 × 15 = 1200 mg, minus 450 = <b>750 mg</b>. Klammern sind hier nicht nötig, weil Excel ohnehin zuerst multipliziert. <code>=(A2*B2)-C2</code> wäre aber genauso richtig und manchmal lesbarer.',
    },
    {
      text: 'Komplikationsrate: Anzahl Komplikationen geteilt durch Anzahl Patienten. Ergebnis in <b>C2</b>.',
      tabelle: [['Komplikationen', 'Patienten gesamt', 'Rate'], [12, 150, '']],
      ziel: 'C2', loesung: '=A2/B2',
      tipp: 'Anteil = Teil ÷ Ganzes.',
      erklaerung: '12 ÷ 150 = <b>0,08</b> = 8 %. Excel rechnet Anteile immer als Dezimalzahl, das Prozentzeichen ist nur Formatierung (<b>Cmd+Shift+5</b>).',
    },
  ],
  funktionen: [
    {
      text: 'Wie viele <b>Liegetage</b> kamen insgesamt zusammen? Ergebnis in <b>G2</b>.',
      tabelle: patienten('Liegetage gesamt'), ziel: 'G2', loesung: '=SUMME(F2:F11)', muss: ['SUMME'],
      tipp: 'Liegedauer steht in Spalte F.',
      erklaerung: '<b>91</b> Liegetage. Solche Summen braucht man z. B. für Kostenberechnungen (Tage × Tagessatz).',
    },
    {
      text: 'Wie lange dauerte eine OP <b>im Durchschnitt</b>? Ergebnis in <b>G2</b>.',
      tabelle: patienten('Ø OP-Dauer'), ziel: 'G2', loesung: '=MITTELWERT(E2:E11)', muss: ['MITTELWERT'],
      tipp: '<code>=MITTELWERT(E2:E11)</code>',
      erklaerung: '<b>115,5</b> Minuten. Zur Kontrolle: SUMME (1155) geteilt durch ANZAHL (10) ergibt dasselbe.',
    },
    {
      text: 'Wie groß ist die <b>Spannweite</b> der OP-Dauer (längste minus kürzeste)? Ergebnis in <b>G2</b>.',
      tabelle: patienten('Spannweite OP'), ziel: 'G2', loesung: '=MAX(E2:E11)-MIN(E2:E11)', muss: ['MAX', 'MIN'],
      tipp: 'Zwei Funktionen mit Minus dazwischen.',
      erklaerung: '165 − 70 = <b>95</b> Minuten. In Tabelle 1 gibt man oft „Min–Max“ an, also „70–165 min“.',
    },
    {
      text: 'Was war die <b>kürzeste</b> Liegedauer? Ergebnis in <b>G2</b>.',
      tabelle: patienten('kürzeste Liegedauer'), ziel: 'G2', loesung: '=MIN(F2:F11)', muss: ['MIN'],
      tipp: '<code>=MIN(F2:F11)</code>',
      erklaerung: '<b>4</b> Tage (P04, der jüngste Patient mit einer Typ-A-Fraktur).',
    },
  ],
  bezuege: [
    {
      text: 'Rechne das Gewicht in <b>Pfund</b> um. Der Umrechnungsfaktor steht in <b>D2</b> und muss beim Kopieren fest bleiben. Ergebnis in <b>B2</b>.',
      tabelle: [['Gewicht (kg)', 'Gewicht (lb)', '', 'Faktor'], [82, '', '', 2.2046], [64], [95]],
      ziel: 'B2:B4', loesung: '=A2*$D$2',
      tipp: 'Der Faktor bekommt Dollarzeichen: <code>$D$2</code>.',
      erklaerung: '180,8 · 141,1 · 209,4 lb. Ohne <code>$</code> würde Excel in B3 nach D3 schauen – die Zelle ist leer, also Ergebnis 0. Tipp: In Excel setzt <b>Cmd+T</b> (Windows: F4) die Dollarzeichen automatisch.',
    },
    {
      text: 'Wie viel Prozent des unteren Normwerts (steht in <b>D2</b>) erreicht der Hb? Ergebnis in <b>B2</b>.',
      tabelle: [['Hb (g/dl)', '% vom Normwert', '', 'Normwert'], [10.9, '', '', 12], [13.6], [9.4]],
      ziel: 'B2:B4', loesung: '=A2/$D$2',
      tipp: '<code>=A2/$D$2</code>',
      erklaerung: '0,91 · 1,13 · 0,78 – also 91 %, 113 % und 78 %. Ändert sich der Normwert (anderes Labor), passt du nur D2 an, und alle Ergebnisse stimmen wieder.',
    },
    {
      text: 'Welchen Anteil an allen Liegetagen hat jeder Patient? Ergebnis in <b>G2</b>, wird bis G11 kopiert.',
      tabelle: patienten('Anteil Liegetage'), ziel: 'G2:G11', loesung: '=F2/SUMME($F$2:$F$11)', muss: ['SUMME'],
      tipp: 'Der Nenner (die Summe) muss fest bleiben: <code>SUMME($F$2:$F$11)</code>.',
      erklaerung: 'P10 hat mit 16 von 91 Tagen den größten Anteil (≈ 17,6 %). Alle Anteile zusammen ergeben genau 1, also 100 %. Das ist ein guter Selbsttest.',
    },
  ],
  runden: [
    {
      text: 'Ø OP-Dauer als <b>ganze Minuten</b>: Runde den Mittelwert in <b>G2</b>.',
      tabelle: patienten('Ø OP gerundet'), ziel: 'G2', loesung: '=RUNDEN(MITTELWERT(E2:E11);0)', muss: ['RUNDEN', 'MITTELWERT'],
      tipp: 'MITTELWERT in RUNDEN einpacken.',
      erklaerung: '115,5 → <b>116</b>. Genau auf ,5 rundet Excel kaufmännisch <b>auf</b>. (Manche Statistikprogramme runden ,5 zur nächsten geraden Zahl. Deshalb können Werte minimal abweichen.)',
    },
    {
      text: 'Wie viele <b>volle Stunden</b> dauerte jede OP? Ergebnis in <b>G2</b>.',
      tabelle: patienten('volle Stunden'), ziel: 'G2:G11', loesung: '=ABRUNDEN(E2/60;0)', muss: ['ABRUNDEN'],
      tipp: 'Minuten ÷ 60, dann abrunden.',
      erklaerung: '95 min → 1 h, 120 min → 2 h, 165 min → 2 h. ABRUNDEN schneidet die angefangene Stunde ab. Mit RUNDEN wäre 95 min = 1,58 → 2 h.',
    },
  ],
  wenn: [
    {
      text: 'Lag die OP-Dauer <b>über dem Durchschnitt</b>? „über Ø“ oder „unter Ø“ in <b>G2</b>.',
      tabelle: patienten('vs. Durchschnitt'), ziel: 'G2:G11', loesung: '=WENN(E2>MITTELWERT($E$2:$E$11);"über Ø";"unter Ø")', muss: ['WENN', 'MITTELWERT'],
      tipp: 'Die Bedingung vergleicht mit <code>MITTELWERT($E$2:$E$11)</code> – mit Dollarzeichen, sonst verrutscht der Bereich.',
      erklaerung: 'Der Durchschnitt ist 115,5 min. 120, 150, 165, 130 und 140 liegen darüber. Funktionen dürfen auch <b>innerhalb</b> einer Bedingung stehen, das macht WENN sehr flexibel.',
    },
    {
      text: 'Markiere <b>Männer unter 50</b> mit „ja“, alle anderen mit „nein“. Ergebnis in <b>E2</b>.',
      tabelle: patientenKurz('Mann < 50'), ziel: 'E2:E11', loesung: '=WENN(UND(C2="m";B2<50);"ja";"nein")', muss: ['WENN', 'UND'],
      tipp: '<code>UND(C2="m";B2&lt;50)</code> als Bedingung.',
      erklaerung: 'P02 (45), P04 (34) und P08 (29) → „ja“. P06 ist zwar männlich, aber 58 Jahre alt → „nein“.',
    },
    {
      text: 'Alle Frakturen, die <b>nicht</b> Typ A sind, gelten als „komplex“, sonst „einfach“. Nutze NICHT. Ergebnis in <b>E2</b>.',
      tabelle: patientenKurz('Komplexität'), ziel: 'E2:E11', loesung: '=WENN(NICHT(D2="A");"komplex";"einfach")', muss: ['WENN', 'NICHT'],
      tipp: '<code>NICHT(D2="A")</code> dreht die Bedingung um.',
      erklaerung: 'NICHT macht aus WAHR ein FALSCH und umgekehrt. Kürzer ginge es mit <code>D2&lt;&gt;"A"</code>. Beide Wege sind richtig, NICHT ist bei langen Bedingungen aber oft lesbarer.',
    },
  ],
  wennstufen: [
    {
      text: 'Liegedauer einordnen: bis 7 Tage „kurz“, bis 12 Tage „mittel“, sonst „lang“. Nutze WENNS. Ergebnis in <b>G2</b>.',
      tabelle: patienten('Liegedauer-Kategorie'), ziel: 'G2:G11', loesung: '=WENNS(F2<=7;"kurz";F2<=12;"mittel";WAHR;"lang")', muss: ['WENNS'],
      tipp: '<code>F2&lt;=7</code>, dann <code>F2&lt;=12</code>, zum Schluss <code>WAHR</code>.',
      erklaerung: 'Kurz: P02, P04, P08, P09 · lang: P03 und P10 · der Rest mittel. P06 mit genau 12 Tagen landet bei „mittel“, weil <code>&lt;=</code> die Grenze einschließt.',
    },
    {
      text: 'Anämie-Grad nach Hb: ab 12 „keine“, ab 10 „leicht“, ab 8 „mittel“, darunter „schwer“. Ergebnis in <b>B2</b>.',
      tabelle: [['Hb (g/dl)', 'Anämie'], [13.1, ''], [11.2, ''], [9.4, ''], [7.6, ''], [12, '']],
      ziel: 'B2:B6', loesung: '=WENNS(A2>=12;"keine";A2>=10;"leicht";A2>=8;"mittel";WAHR;"schwer")', muss: ['WENNS'],
      tipp: 'Diesmal von <b>oben nach unten</b> prüfen: <code>A2&gt;=12</code> zuerst.',
      erklaerung: 'keine, leicht, mittel, schwer, keine. Wichtig ist die Richtung: Bei <code>&gt;=</code> fängst du beim höchsten Wert an, bei <code>&lt;</code> beim niedrigsten. Falsch herum würde alles in der ersten Gruppe landen.',
    },
  ],
  zaehlenwenn: [
    {
      text: 'Wie viele Patienten lagen <b>länger als 10 Tage</b>? Ergebnis in <b>G2</b>.',
      tabelle: patienten('> 10 Tage'), ziel: 'G2', loesung: '=ZÄHLENWENN(F2:F11;">10")', muss: ['ZÄHLENWENN'],
      tipp: 'Das Kriterium steht in Anführungszeichen: <code>">10"</code>.',
      erklaerung: '<b>3</b> Patienten (14, 12 und 16 Tage). P07 mit genau 10 Tagen zählt nicht, denn <code>&gt;</code> heißt „echt größer“.',
    },
    {
      text: 'Platzhalter: Wie viele Patienten-IDs beginnen mit <b>„P0“</b>? Ergebnis in <b>G2</b>.',
      tabelle: patienten('IDs mit P0…'), ziel: 'G2', loesung: '=ZÄHLENWENN(A2:A11;"P0*")', muss: ['ZÄHLENWENN'],
      tipp: 'Das Sternchen <code>*</code> steht für „beliebige Zeichen“: <code>"P0*"</code>.',
      erklaerung: '<b>9</b>: P01 bis P09, nur P10 nicht. Mit <code>*</code> zählst du z. B. alle Diagnosen, die mit „S72“ (Femurfraktur im ICD-10) beginnen: <code>"S72*"</code>.',
    },
    {
      text: 'Wie viele <b>Liegetage</b> entfallen auf Typ-C-Frakturen? Ergebnis in <b>G2</b>.',
      tabelle: patienten('Liegetage Typ C'), ziel: 'G2', loesung: '=SUMMEWENN(D2:D11;"C";F2:F11)', muss: ['SUMMEWENN'],
      tipp: 'Prüfbereich D, Kriterium "C", Summenbereich F.',
      erklaerung: '14 + 12 + 16 = <b>42</b> Tage, also fast die Hälfte aller 91 Liegetage, obwohl Typ C nur 30 % der Patienten ausmacht.',
    },
  ],
  mehrbedingungen: [
    {
      text: 'Wie viele Patienten hatten eine OP von <b>mindestens 100 min</b> <b>und</b> lagen <b>mindestens 10 Tage</b>? Ergebnis in <b>G2</b>.',
      tabelle: patienten('lange OP & Liegedauer'), ziel: 'G2', loesung: '=ZÄHLENWENNS(E2:E11;">=100";F2:F11;">=10")', muss: ['ZÄHLENWENNS'],
      tipp: 'Zwei Paare: Spalte E mit ">=100", Spalte F mit ">=10".',
      erklaerung: '<b>3</b> (P03, P06, P10), alles Typ-C-Frakturen. P07 lag zwar 10 Tage, aber die OP dauerte nur 85 Minuten.',
    },
    {
      text: 'Wie viele Liegetage hatten <b>Frauen ab 70</b> zusammen? Ergebnis in <b>G2</b>.',
      tabelle: patienten('Liegetage w ≥ 70'), ziel: 'G2', loesung: '=SUMMEWENNS(F2:F11;C2:C11;"w";B2:B11;">=70")', muss: ['SUMMEWENNS'],
      tipp: 'Summenbereich F zuerst, dann die Paare.',
      erklaerung: 'P01 (8) + P03 (14) + P07 (10) + P10 (16) = <b>48</b> Tage. P05 (67) fällt durch die Altersgrenze.',
    },
    {
      text: 'Durchschnittsalter der <b>Männer mit Typ-A-Fraktur</b>? Ergebnis in <b>G2</b>.',
      tabelle: patienten('Ø Alter m/A'), ziel: 'G2', loesung: '=MITTELWERTWENNS(B2:B11;D2:D11;"A";C2:C11;"m")', muss: ['MITTELWERTWENNS'],
      tipp: 'Mittelwertbereich ist das Alter (B).',
      erklaerung: 'P04 (34) und P09 (63) → <b>48,5</b> Jahre. Die Reihenfolge der Bedingungspaare ist egal, nur der Mittelwertbereich muss vorne stehen.',
    },
  ],
  texte: [
    {
      text: 'Die Fallnummer „UKE-2026-0153“ endet mit der laufenden Nummer. Hole die <b>letzten 4 Zeichen</b> in <b>B2</b>.',
      tabelle: [['Fallnummer', 'laufende Nr.'], ['UKE-2026-0153', ''], ['UKE-2026-0871', ''], ['UKE-2025-1204', '']],
      ziel: 'B2:B4', loesung: '=RECHTS(A2;4)', muss: ['RECHTS'],
      tipp: '<code>=RECHTS(A2;4)</code>',
      erklaerung: '0153, 0871, 1204. Die führende 0 bleibt erhalten, weil das Ergebnis <b>Text</b> ist. Als Zahl würde Excel daraus 153 machen.',
    },
    {
      text: 'Hole das <b>Jahr</b> aus der Fallnummer: 4 Zeichen ab der 5. Stelle. Ergebnis in <b>B2</b>.',
      tabelle: [['Fallnummer', 'Jahr'], ['UKE-2026-0153', ''], ['UKE-2026-0871', ''], ['UKE-2025-1204', '']],
      ziel: 'B2:B4', loesung: '=TEIL(A2;5;4)', muss: ['TEIL'],
      tipp: 'U-K-E-Bindestrich sind 4 Zeichen, das Jahr beginnt also an Stelle 5.',
      erklaerung: '2026, 2026, 2025. Mit LINKS, TEIL und RECHTS kannst du jeden Teil eines festen Formats herausholen.',
    },
    {
      text: 'Baue eine lesbare Beschriftung, z. B. „P01 (72 J.)“. Ergebnis in <b>E2</b>.',
      tabelle: patientenKurz('Beschriftung'), ziel: 'E2:E11', loesung: '=A2&" ("&B2&" J.)"',
      tipp: 'Feste Textteile in Anführungszeichen, dazwischen <code>&</code>: <code>=A2&" ("&B2&" J.)"</code>. Auf die Leerzeichen achten!',
      erklaerung: 'P01 (72 J.), P02 (45 J.) … Zahlen werden beim Verketten automatisch zu Text. So beschriftest du Diagrammpunkte oder baust Sätze für einen Bericht.',
    },
  ],
  datum: [
    {
      text: 'War es eine <b>Frührevision</b> (höchstens 30 Tage nach OP)? „Frührevision“ oder „spät“ in <b>D2</b>.',
      tabelle: [['Patient', 'OP-Datum', 'Revision', 'Einordnung'],
        ['P03', '15.02.2026', '02.03.2026', ''], ['P06', '06.03.2026', '27.03.2026', ''], ['P10', '20.01.2026', '07.04.2026', '']],
      ziel: 'D2:D4', loesung: '=WENN(TAGE(C2;B2)<=30;"Frührevision";"spät")', muss: ['WENN', 'TAGE'],
      tipp: 'TAGE als Bedingung in WENN: <code>=WENN(TAGE(C2;B2)&lt;=30;…)</code>.',
      erklaerung: '15 und 21 Tage → Frührevision, 77 Tage → spät. So definierst du Endpunkte direkt in der Tabelle.',
    },
    {
      text: 'Wie viele Patienten wurden <b>ab dem 1. März 2026</b> aufgenommen? Ergebnis in <b>F2</b>.',
      tabelle: [['Patient', 'Aufnahme', 'Entlassung', '', '', 'ab März'],
        ['P01', '03.02.2026', '11.02.2026', '', '', ''], ['P02', '10.02.2026', '16.02.2026'], ['P03', '14.02.2026', '28.02.2026'],
        ['P04', '20.02.2026', '24.02.2026'], ['P05', '01.03.2026', '10.03.2026'], ['P06', '05.03.2026', '17.03.2026']],
      ziel: 'F2', loesung: '=ZÄHLENWENN(B2:B7;">="&DATUM(2026;3;1))', muss: ['ZÄHLENWENN', 'DATUM'],
      tipp: 'Kriterium <code>">="&DATUM(2026;3;1)</code>.',
      erklaerung: '<b>2</b> Patienten (P05 am 01.03. zählt dank <code>&gt;=</code> mit, dazu P06).',
    },
    {
      text: 'An welchem <b>Tag des Monats</b> wurde aufgenommen? Ergebnis in <b>D2</b>.',
      tabelle: [['Patient', 'Aufnahme', 'Entlassung', 'Tag'],
        ['P01', '03.02.2026', '11.02.2026', ''], ['P02', '10.02.2026', '16.02.2026', ''], ['P03', '14.02.2026', '28.02.2026', '']],
      ziel: 'D2:D4', loesung: '=TAG(B2)', muss: ['TAG'],
      tipp: '<code>=TAG(B2)</code>, genauso aufgebaut wie MONAT und JAHR.',
      erklaerung: '3, 10, 14. Mit TAG, MONAT und JAHR zerlegst du jedes Datum, mit DATUM baust du es wieder zusammen: <code>=DATUM(JAHR(B2);MONAT(B2);TAG(B2))</code> ergibt wieder B2.',
    },
  ],
  fehlend: [
    {
      text: 'Wie viele Einträge sind <b>Text statt Zahl</b> (z. B. „k.A.“)? Nicht leere minus Zahlen. Ergebnis in <b>E2</b>.',
      tabelle: [['Patient', 'Hb prä', 'Hb post', '', 'Text-Einträge'],
        ['P01', 13.2, 10.9, '', ''], ['P02', 14.1, ''], ['P03', 11.8, 9.4], ['P04', 15.0, 13.6], ['P05', 12.4, ''],
        ['P06', 13.9, 11.2], ['P07', 12.0, 'k.A.'], ['P08', 14.6, 12.9], ['P09', 13.3, 11.8], ['P10', 11.5, 8.9]],
      ziel: 'E2', loesung: '=ANZAHL2(C2:C11)-ANZAHL(C2:C11)', muss: ['ANZAHL2', 'ANZAHL'],
      tipp: 'ANZAHL2 zählt alles Nicht-Leere, ANZAHL nur Zahlen. Die Differenz ist der Text.',
      erklaerung: '8 − 7 = <b>1</b> (das „k.A.“ bei P07). Diese Prüfung findet auch Tippfehler wie „11,2g“, die Excel als Text speichert.',
    },
    {
      text: 'Mittelwert des Hb post, auf <b>1 Stelle</b> gerundet. Leere Zellen und Text sollen nicht mitzählen. Ergebnis in <b>E2</b>.',
      tabelle: [['Patient', 'Hb prä', 'Hb post', '', 'Ø Hb post'],
        ['P01', 13.2, 10.9, '', ''], ['P02', 14.1, ''], ['P03', 11.8, 9.4], ['P04', 15.0, 13.6], ['P05', 12.4, ''],
        ['P06', 13.9, 11.2], ['P07', 12.0, 'k.A.'], ['P08', 14.6, 12.9], ['P09', 13.3, 11.8], ['P10', 11.5, 8.9]],
      ziel: 'E2', loesung: '=RUNDEN(MITTELWERT(C2:C11);1)', muss: ['RUNDEN', 'MITTELWERT'],
      tipp: 'MITTELWERT überspringt Leeres und Text von selbst.',
      erklaerung: '78,7 ÷ 7 = <b>11,2</b> g/dl. MITTELWERT teilt durch 7, nicht durch 10. Stünde statt der Lücken eine 0 drin, wäre der Mittelwert viel zu niedrig (7,9).',
    },
    {
      text: 'Ist der Datensatz <b>vollständig</b> (Hb prä und post vorhanden)? „ok“ oder „unvollständig“ in <b>D2</b>.',
      tabelle: [['Patient', 'Hb prä', 'Hb post', 'Status'],
        ['P01', 13.2, 10.9, ''], ['P02', 14.1, '', ''], ['P03', '', 9.4, ''], ['P07', 12.0, 'k.A.', ''], ['P08', 14.6, 12.9, '']],
      ziel: 'D2:D6', loesung: '=WENN(ANZAHL(B2:C2)<2;"unvollständig";"ok")', muss: ['WENN', 'ANZAHL'],
      tipp: 'ANZAHL über die Zeile <code>B2:C2</code> muss 2 ergeben.',
      erklaerung: 'P02, P03 und P07 sind unvollständig. Diese Zeilen-Prüfung zeigt dir, welche Patienten für eine <b>Complete-Case-Analyse</b> übrig bleiben.',
    },
  ],
  sverweis: [
    {
      text: '<b>Ungefähre Suche</b>: Ordne jedes Alter einer Gruppe aus der Tabelle D:E zu (ab 0 „Kind“, ab 18 „Erwachsen“, ab 65 „Senior“). Ergebnis in <b>B2</b>.',
      tabelle: [['Alter', 'Gruppe', '', 'ab Alter', 'Gruppe'], [34, '', '', 0, 'Kind'], [72, '', '', 18, 'Erwachsen'], [12, '', '', 65, 'Senior'], [65, '']],
      ziel: 'B2:B5', loesung: '=SVERWEIS(A2;$D$2:$E$4;2;WAHR)', muss: ['SVERWEIS'],
      tipp: 'Letztes Argument <code>WAHR</code> = ungefähr. Die Nachschlagetabelle mit <code>$</code> fixieren.',
      erklaerung: 'Erwachsen, Senior, Kind, Senior. Bei WAHR nimmt SVERWEIS den <b>größten Wert, der nicht größer ist</b> als der Suchwert. 34 → Zeile „18“. Die erste Spalte muss dafür <b>aufsteigend sortiert</b> sein. Das ist eine elegante Alternative zu langen WENNS-Ketten.',
    },
    {
      text: 'Wie lange lag <b>P10</b>? Nutze SVERWEIS. Ergebnis in <b>G2</b>.',
      tabelle: patienten('Liegedauer P10'), ziel: 'G2', loesung: '=SVERWEIS("P10";A2:F11;6;FALSCH)', muss: ['SVERWEIS'],
      tipp: 'Liegedauer ist die 6. Spalte des Bereichs A:F.',
      erklaerung: '<b>16</b> Tage. Spalten zählen ab der ersten Spalte des Suchbereichs (A = 1, …, F = 6).',
    },
    {
      text: 'OP-Dauer von <b>P02</b> per XVERWEIS. Ergebnis in <b>G2</b>.',
      tabelle: patienten('OP-Dauer P02'), ziel: 'G2', loesung: '=XVERWEIS("P02";A2:A11;E2:E11)', muss: ['XVERWEIS'],
      tipp: 'Suchwert, Suchspalte, Ergebnisspalte.',
      erklaerung: '<b>120</b> Minuten. XVERWEIS braucht keine Spaltennummer und kein FALSCH, er sucht standardmäßig genau.',
    },
  ],
  indexvergleich: [
    {
      text: 'An welcher <b>Position</b> steht die OP-Dauer 165 min? Ergebnis in <b>G2</b>.',
      tabelle: patienten('Position 165 min'), ziel: 'G2', loesung: '=VERGLEICH(165;E2:E11;0)', muss: ['VERGLEICH'],
      tipp: 'Zahlen ohne Anführungszeichen suchen.',
      erklaerung: '<b>6</b>, also P06. VERGLEICH findet Zahlen und Texte gleichermaßen.',
    },
    {
      text: 'Welcher Patient ist der <b>älteste</b>? Gib die ID in <b>G2</b> aus.',
      tabelle: patienten('ältester Patient'), ziel: 'G2', loesung: '=INDEX(A2:A11;VERGLEICH(MAX(B2:B11);B2:B11;0))', muss: ['INDEX', 'VERGLEICH', 'MAX'],
      tipp: 'Wie bei der kürzesten Liegedauer, nur mit MAX und Spalte B.',
      erklaerung: '<b>P10</b> (88 Jahre). Dieses Muster („Wer hat den höchsten/niedrigsten Wert?“) brauchst du oft, um Ausreißer zu finden und zu prüfen.',
    },
  ],
  statistik: [
    {
      text: 'Wie hoch ist der <b>Median</b> des Alters? Ergebnis in <b>G2</b>.',
      tabelle: patienten('Median Alter'), ziel: 'G2', loesung: '=MEDIAN(B2:B11)', muss: ['MEDIAN'],
      tipp: '<code>=MEDIAN(B2:B11)</code>',
      erklaerung: 'Sortiert: 29, 34, 45, 58, <b>63, 67</b>, 72, 77, 81, 88 → (63 + 67) ÷ 2 = <b>65</b>. Bei gerader Anzahl ist der Median der Mittelwert der beiden mittleren Werte.',
    },
    {
      text: 'Standardabweichung der <b>OP-Dauer</b>, auf 1 Stelle gerundet. Ergebnis in <b>G2</b>.',
      tabelle: patienten('SD OP-Dauer'), ziel: 'G2', loesung: '=RUNDEN(STABW.S(E2:E11);1)', muss: ['RUNDEN', 'STABW.S'],
      tipp: 'Wie beim Alter, nur Spalte E.',
      erklaerung: '<b>30,9</b> Minuten. In der Arbeit: „OP-Dauer 115,5 ± 30,9 min“.',
    },
    {
      text: 'Ø Liegedauer, auf 1 Stelle gerundet. Ergebnis in <b>G2</b>.',
      tabelle: patienten('Ø Liegedauer'), ziel: 'G2', loesung: '=RUNDEN(MITTELWERT(F2:F11);1)', muss: ['RUNDEN', 'MITTELWERT'],
      tipp: 'Verschachteln: RUNDEN(MITTELWERT(…);1).',
      erklaerung: '91 ÷ 10 = <b>9,1</b> Tage. Der Median liegt bei 8,5, also etwas niedriger, weil wenige lange Aufenthalte (14, 16 Tage) den Mittelwert nach oben ziehen.',
    },
    {
      text: 'Anteil der <b>Typ-A-Frakturen</b> an allen. Ergebnis in <b>G2</b>.',
      tabelle: patienten('Anteil Typ A'), ziel: 'G2', loesung: '=ZÄHLENWENN(D2:D11;"A")/ANZAHL2(D2:D11)', muss: ['ZÄHLENWENN', 'ANZAHL2'],
      tipp: 'Muster: ZÄHLENWENN ÷ ANZAHL2.',
      erklaerung: '4 ÷ 10 = <b>0,4</b> = 40 %. Mit Typ B (30 %) und C (30 %) ergibt das 100 %, ein guter Selbsttest für deine Tabelle 1.',
    },
  ],
  verteilung: [
    {
      text: 'Berechne den <b>Median</b> der Liegedauer mit QUARTILE.INKL (2. Quartil). Ergebnis in <b>G2</b>.',
      tabelle: patienten('Q2 Liegedauer'), ziel: 'G2', loesung: '=QUARTILE.INKL(F2:F11;2)', muss: ['QUARTILE.INKL'],
      tipp: 'Das 2. Quartil ist der Median.',
      erklaerung: '<b>8,5</b>, genau wie MEDIAN(F2:F11). Q1, Median und Q3 teilen die Daten in vier gleich große Teile.',
    },
    {
      text: 'Unter welcher Liegedauer liegen die <b>kürzesten 10 %</b>? Ergebnis in <b>G2</b>.',
      tabelle: patienten('P10 Liegedauer'), ziel: 'G2', loesung: '=QUANTIL.INKL(F2:F11;0,1)', muss: ['QUANTIL.INKL'],
      tipp: '10 % = <code>0,1</code>.',
      erklaerung: '<b>4,9</b> Tage. Excel liegt zwischen dem kleinsten (4) und zweitkleinsten Wert (5), 90 % des Weges Richtung 5.',
    },
  ],
};
Object.entries(ZUSATZ).forEach(([id, liste]) => LEKTIONEN.find(l => l.id === id).aufgaben.push(...liste));

return LEKTIONEN;
})();
