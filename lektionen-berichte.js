// ============================================================
// lektionen-berichte.js – Einheit 5 „Berichte & Diagramme“ (Lektion 16–18) für ALLE Beispiel-Themen
// Wird NACH lektionen-alltag/-medizin/-business.js geladen und hängt die Lektionen hinten an jedes Thema an.
// Vorteil: Alle Themen bekommen automatisch dieselben IDs, dieselbe Aufgabenzahl und dieselben „muss“-Funktionen –
// nur Daten und Geschichten unterscheiden sich (Objekt DATEN unten).
// Die Zahlen in den Erklärungen werden aus den Daten ausgerechnet, damit Text und Ergebnis nie auseinanderlaufen.
// WICHTIG: Neue Aufgaben nur am ENDE einer Lektion anfügen (Lernstand = Lektions-id + Position).
//
// Neue Aufgaben-Felder:
//   kachel      – Dashboard-Kachel nach dem Lösen (siehe app.js, Abschnitt 6b)
//   hervorheben – true: Zeilen, in denen die Formel WAHR ergibt, leuchten live auf (bedingte Formatierung)
//   art: 'diagramm' mit bereich + typ – Diagramm-Aufgabe (app.js, Abschnitt 6c)
// ============================================================
var THEMEN = THEMEN || {};
(function () {
const zahl = (x, d = 2) => x.toLocaleString('de-DE', { maximumFractionDigits: d, useGrouping: false });
const proz = (x, d = 1) => `${zahl(x * 100, d)} %`;
const r3 = x => Math.round(x * 1000) / 1000;
const MONATE = ['Jan', 'Feb', 'Mär'];
const summe = l => l.reduce((a, b) => a + b, 0);
const liste = l => l.length > 1 ? `${l.slice(0, -1).join(', ')} und ${l[l.length - 1]}` : l[0] || '–';

// ------------------------------------------------------------
// DATEN je Thema
// buch: Buchungsliste Monat × Gruppe (Lektion „Kennzahlen-Dashboard“)
// plan: Plan/Budget gegen Ist je Zeile (Lektion „Ampeln & Hervorhebung“)
// dia:  8 Tabellen für „Das passende Diagramm“ (Typ und Bereich stehen unten in DIA_LOESUNG, für alle Themen gleich)
// ------------------------------------------------------------
const DATEN = {
  alltag: {
    buch: {
      kopf: ['Monat', 'Kategorie', 'Betrag (€)'], gruppen: ['Lebensmittel', 'Freizeit', 'Mobilität'],
      werte: [[320, 140, 90], [290, 180, 85], [340, 120, 110]], einheit: '€', fokus: 'Lebensmittel',
      was: 'Ausgaben', gruppeWort: 'Kategorie', gruppenWort: 'Kategorien',
      intro: 'Dein Haushaltsbuch für das erste Quartal: jede Zeile eine Kategorie in einem Monat.',
      plan: [600, 520, 560], planWort: 'Budget', quoteWort: 'Ausschöpfung', mehrIstGut: false,
    },
    plan: {
      kopf: ['Kategorie', 'Budget (€)', 'Ausgegeben (€)'], einheit: '€', quoteWort: 'Ausschöpfung',
      zeilen: [['Lebensmittel', 350, 340], ['Freizeit', 150, 180], ['Mobilität', 100, 110], ['Kleidung', 80, 45], ['Haushalt', 60, 58], ['Geschenke', 50, 75]],
      mehrIstGut: false, grenze: 1.15,
      intro: 'Monatsbudget gegen tatsächliche Ausgaben.',
    },
    praxis: {
      dashboard: 'Ein Haushalts-Dashboard auf einem eigenen Tabellenblatt: oben die Gesamtausgaben des Monats, daneben der Anteil für Lebensmittel und die Veränderung zum Vormonat. Alle Kacheln rechnen mit SUMMEWENNS aus deiner Buchungsliste – du trägst nur noch neue Zeilen ein.',
      ampeln: 'Budget-Ampel fürs Haushaltsbuch: Kategorien, die das Budget sprengen, werden automatisch rot. So siehst du am Monatsende in zwei Sekunden, wo das Geld geblieben ist.',
      diagramme: 'Stromverbrauch übers Jahr (Linie), Aufteilung deines Budgets (Kreis), Ausgaben je Kategorie (Säulen): Das richtige Diagramm macht aus einer Zahlenwüste eine Aussage, die man in drei Sekunden versteht.',
    },
    dia: [
      { text: 'Welche Kursgruppe hat im Schnitt die meisten Punkte? Zeig die <b>Durchschnittspunkte der 4 Gruppen</b> im Vergleich.',
        tabelle: [['Gruppe', 'Ø Punkte'], ['A', 62], ['B', 47], ['C', 76], ['D', 58]],
        erklaerung: 'Vier Gruppen, ein Wert pro Gruppe: ein klassischer <b>Vergleich</b> → <b>Säulen</b>. Das Auge vergleicht Säulenhöhen sofort: Gruppe C liegt vorn, B hinten.' },
      { text: 'Wie hat sich dein <b>Stromverbrauch über das Jahr</b> entwickelt? Erstelle ein Diagramm für alle 12 Monate.',
        tabelle: [['Monat', 'Strom (kWh)'], ['Jan', 310], ['Feb', 285], ['Mär', 260], ['Apr', 220], ['Mai', 190], ['Jun', 170], ['Jul', 165], ['Aug', 175], ['Sep', 200], ['Okt', 240], ['Nov', 280], ['Dez', 320]],
        erklaerung: '12 Zeitpunkte nacheinander: Es geht um eine <b>Entwicklung über die Zeit</b> → <b>Linie</b>. Man sieht sofort die „Badewanne“: im Sommer wenig, im Winter viel Strom (Licht, Heizung). Mit 12 Säulen ginge das auch, aber die Linie zeigt den Verlauf viel klarer.' },
      { text: 'Wie teilt sich dein <b>Monatsbudget</b> auf? Zeig, welchen <b>Anteil</b> jeder Posten am Ganzen hat.',
        tabelle: [['Posten', 'Betrag (€)'], ['Miete', 750], ['Lebensmittel', 340], ['Freizeit', 180], ['Sparen', 230]],
        erklaerung: 'Vier Posten, die zusammen das <b>ganze Budget</b> (1500 €) ergeben: Das ist der seltene Fall, in dem ein <b>Kreis</b> passt. Die Miete ist genau die Hälfte des Kuchens. Faustregel: höchstens 5 Stücke, sonst wird es unleserlich.' },
      { text: 'Welche Freizeitaktivitäten sind im Kurs am beliebtesten? Zeig die <b>Rangliste</b>. Achtung: Die Namen sind lang.',
        tabelle: [['Aktivität', 'Stimmen'], ['Wandern in den Bergen', 14], ['Fahrrad fahren am Wochenende', 11], ['Kochen mit Freunden', 9], ['Brettspielabend', 7], ['Konzerte und Festivals', 12], ['Lesen auf dem Balkon', 6], ['Schwimmen im See', 8], ['Fotografieren unterwegs', 5]],
        erklaerung: 'Eine <b>Rangliste</b> mit <b>langen Beschriftungen</b> → <b>Balken</b>. Liegend haben die Namen Platz und müssen nicht schräg gestellt werden. Tipp für Excel: Sortiere die Tabelle vorher nach Stimmen, dann steht der Spitzenreiter oben.' },
      { text: 'Bringt mehr Lernzeit mehr Punkte? Zeig den <b>Zusammenhang</b> zwischen <b>Lernzeit</b> und <b>Punkten</b>. Die Namen gehören nicht ins Diagramm.',
        tabelle: [['Name', 'Lernzeit (min)', 'Punkte'], ['Anna', 95, 72], ['Ben', 120, 45], ['Clara', 150, 81], ['David', 70, 34], ['Emma', 110, 67], ['Felix', 165, 58], ['Greta', 85, 77], ['Hannes', 130, 29], ['Ilyas', 90, 63], ['Jana', 140, 88]],
        erklaerung: 'Zwei <b>Zahlenspalten</b>, und die Frage „hängt das eine mit dem anderen zusammen?“ → <b>Punkt (XY)</b>. Jeder Punkt ist eine Person: x = Lernzeit, y = Punkte. Die Punkte streuen stark, Lernzeit allein erklärt die Punkte also nur wenig. Spalte A bleibt draußen: Excel würde die Namen sonst als eigene Achse missverstehen.' },
      { text: 'Die Spendenaktion: Zeig die <b>Spenden der 4 Wochen</b> im Vergleich. Unter der Tabelle steht schon eine Summenzeile.',
        tabelle: [['Woche', 'Spenden (€)'], ['Woche 1', 120], ['Woche 2', 185], ['Woche 3', 160], ['Woche 4', 210], ['Gesamt', 675]],
        erklaerung: 'Vier Wochen vergleichen → <b>Säulen</b>, aber <b>ohne die Gesamt-Zeile</b>! Sie wäre eine Riesensäule (675 €), neben der alle Wochen winzig aussehen. Merke: Summen- und Durchschnittszeilen nie mit ins Diagramm nehmen.' },
      { text: 'Hast du dieses Jahr Strom gespart? Zeig den Verbrauch von <b>Januar bis Juni</b> für <b>2025 und 2026</b> in einem Diagramm.',
        tabelle: [['Monat', '2025', '2026'], ['Jan', 330, 310], ['Feb', 300, 285], ['Mär', 275, 260], ['Apr', 230, 220], ['Mai', 200, 190], ['Jun', 180, 170]],
        erklaerung: 'Zwei Jahre über die Monate: zwei <b>Linien</b> übereinander. Weil du die Überschriften „2025“ und „2026“ mitmarkiert hast, beschriftet Excel die Legende automatisch. Die 2026-Linie liegt durchgehend darunter: Du sparst jeden Monat 10–20 kWh.' },
      { text: 'Haben sich die Gruppen vom 1. zum 2. Test verbessert? Zeig beide Tests <b>nebeneinander je Gruppe</b>.',
        tabelle: [['Gruppe', 'Test 1', 'Test 2'], ['A', 56, 62], ['B', 49, 47], ['C', 68, 76]],
        erklaerung: 'Wenige Gruppen, je zwei Werte: <b>gruppierte Säulen</b>. Pro Gruppe stehen Test 1 und Test 2 direkt nebeneinander. A und C haben sich verbessert, B ist leicht schlechter geworden. Als Linie sähe es aus, als gäbe es einen Verlauf von A über B nach C, den es nicht gibt.' },
    ],
  },

  medizin: {
    buch: {
      kopf: ['Monat', 'Fachbereich', 'OPs'], gruppen: ['Unfallchirurgie', 'Orthopädie', 'Handchirurgie'],
      werte: [[64, 48, 22], [58, 51, 19], [71, 46, 27]], einheit: 'OPs', fokus: 'Unfallchirurgie',
      was: 'OPs', gruppeWort: 'Fachbereich', gruppenWort: 'Fachbereiche',
      intro: 'Die OP-Statistik der Klinik für das erste Quartal: jede Zeile ein Fachbereich in einem Monat.',
      plan: [130, 135, 140], planWort: 'Plan', quoteWort: 'Erfüllung', mehrIstGut: true,
    },
    plan: {
      kopf: ['Fachbereich', 'Plan (OPs)', 'Ist (OPs)'], einheit: 'OPs', quoteWort: 'Erfüllung',
      zeilen: [['Unfallchirurgie', 190, 193], ['Orthopädie', 150, 145], ['Handchirurgie', 80, 68], ['Wirbelsäule', 60, 62], ['Sportmedizin', 45, 38], ['Kinderchirurgie', 40, 37]],
      mehrIstGut: true, grenze: 0.95,
      intro: 'Geplante gegen tatsächlich durchgeführte OPs im Quartal.',
    },
    praxis: {
      dashboard: 'Klinik-Controlling, QM-Bericht, Stationsbesprechung: Fallzahlen pro Monat, Anteil eines Fachbereichs und die Veränderung zum Vormonat sind die Standard-Kacheln. Auch für die Doktorarbeit lohnt sich ein kleines Dashboard über den Stand der Datenerhebung (eingeschlossene Patienten pro Monat).',
      ampeln: 'OP-Plan-Ampel, Liegedauer über dem Zielwert, Laborwerte außerhalb des Referenzbereichs: Bedingte Formatierung macht Auffälligkeiten in langen Listen sofort sichtbar, auch in deinen Studiendaten (z. B. unplausible Werte rot markieren).',
      diagramme: 'Für Paper, Poster und Doktorarbeit: Fallzahlen im Verlauf (Linie), Verteilung auf Fachbereiche (Säulen), Zusammenhang zweier Messwerte (Punkt/XY). Kreisdiagramme sieht man in Fachzeitschriften selten, weil Säulen fast immer genauer ablesbar sind.',
    },
    dia: [
      { text: 'Welcher Fachbereich hat im Quartal am meisten operiert? Zeig die <b>OP-Zahlen der 4 Fachbereiche</b> im Vergleich.',
        tabelle: [['Fachbereich', 'OPs Q1'], ['Unfallchirurgie', 193], ['Orthopädie', 145], ['Handchirurgie', 68], ['Wirbelsäule', 62]],
        erklaerung: 'Vier Fachbereiche, ein Wert pro Bereich: ein klassischer <b>Vergleich</b> → <b>Säulen</b>. Die Unfallchirurgie ragt deutlich heraus.' },
      { text: 'Wie haben sich die <b>Fälle in der Notaufnahme</b> über das Jahr entwickelt? Erstelle ein Diagramm für alle 12 Monate.',
        tabelle: [['Monat', 'Fälle'], ['Jan', 1820], ['Feb', 1690], ['Mär', 1850], ['Apr', 1910], ['Mai', 2040], ['Jun', 2110], ['Jul', 2280], ['Aug', 2190], ['Sep', 1980], ['Okt', 1900], ['Nov', 1870], ['Dez', 2050]],
        erklaerung: '12 Zeitpunkte nacheinander: eine <b>Entwicklung über die Zeit</b> → <b>Linie</b>. Man sieht den Sommergipfel im Juli (Freizeit- und Sportunfälle) sofort. Mit 12 Säulen ginge das auch, aber die Linie zeigt den Verlauf klarer.' },
      { text: 'Wie verteilen sich die <b>Unfallursachen</b> der Studienpatienten? Zeig den <b>Anteil</b> jeder Ursache am Ganzen (Angaben in %).',
        tabelle: [['Ursache', 'Anteil (%)'], ['Sturz', 48], ['Verkehr', 22], ['Sport', 18], ['Arbeit', 12]],
        erklaerung: 'Vier Ursachen, die zusammen <b>100 %</b> ergeben: Das ist der seltene Fall, in dem ein <b>Kreis</b> passt. Fast die Hälfte sind Stürze. Faustregel: höchstens 5 Stücke, sonst lieber Säulen.' },
      { text: 'Welche Diagnosen sind in der Unfallchirurgie am häufigsten? Zeig die <b>Rangliste</b>. Achtung: Die Diagnosen haben lange Namen.',
        tabelle: [['Diagnose', 'Fälle'], ['Distale Radiusfraktur', 86], ['Proximale Femurfraktur', 74], ['Sprunggelenksfraktur', 58], ['Vordere Kreuzbandruptur', 41], ['Rotatorenmanschettenruptur', 33], ['Klavikulafraktur', 29], ['Wirbelkörperfraktur', 27], ['Tibiakopffraktur', 19]],
        erklaerung: 'Eine <b>Rangliste</b> mit <b>langen Beschriftungen</b> → <b>Balken</b>. Liegend haben „Rotatorenmanschettenruptur“ und Co. Platz und müssen nicht schräg gestellt werden. Tipp für Excel: Tabelle vorher nach Fällen sortieren.' },
      { text: 'Bleiben Patienten mit langer OP auch länger im Krankenhaus? Zeig den <b>Zusammenhang</b> zwischen <b>OP-Dauer</b> und <b>Liegedauer</b>. Die Patienten-IDs gehören nicht ins Diagramm.',
        tabelle: [['Patient', 'OP-Dauer (min)', 'Liegedauer (Tage)'], ['P01', 95, 8], ['P02', 120, 6], ['P03', 150, 14], ['P04', 70, 4], ['P05', 110, 9], ['P06', 165, 12], ['P07', 85, 10], ['P08', 130, 5], ['P09', 90, 7], ['P10', 140, 16]],
        erklaerung: 'Zwei <b>Zahlenspalten</b>, und die Frage „hängt das eine mit dem anderen zusammen?“ → <b>Punkt (XY)</b>, im Paper auch <b>Streudiagramm</b> (Scatterplot). Jeder Punkt ist ein Patient. Die Punkte steigen tendenziell nach rechts oben. Spalte A bleibt draußen, sonst missversteht Excel die IDs als Achse.' },
      { text: 'Zeig die <b>OPs je Quartal</b> im Vergleich. Unter der Tabelle steht schon eine Summenzeile.',
        tabelle: [['Quartal', 'OPs'], ['Q1', 406], ['Q2', 431], ['Q3', 398], ['Q4', 452], ['Gesamt', 1687]],
        erklaerung: 'Vier Quartale vergleichen → <b>Säulen</b>, aber <b>ohne die Gesamt-Zeile</b>! Sie wäre eine Riesensäule (1687), neben der alle Quartale winzig aussehen. Merke: Summen- und Mittelwertzeilen nie mit ins Diagramm nehmen.' },
      { text: 'Hat die Notaufnahme dieses Jahr mehr zu tun? Zeig die Fälle von <b>Januar bis Juni</b> für <b>2025 und 2026</b> in einem Diagramm.',
        tabelle: [['Monat', '2025', '2026'], ['Jan', 1750, 1820], ['Feb', 1640, 1690], ['Mär', 1790, 1850], ['Apr', 1880, 1910], ['Mai', 1960, 2040], ['Jun', 2020, 2110]],
        erklaerung: 'Zwei Jahre über die Monate: zwei <b>Linien</b> übereinander. Weil du die Überschriften „2025“ und „2026“ mitmarkiert hast, beschriftet Excel die Legende automatisch. 2026 liegt jeden Monat über 2025.' },
      { text: 'Wie haben sich die OP-Zahlen der Fachbereiche von <b>2025 auf 2026</b> verändert? Zeig beide Jahre <b>nebeneinander je Fachbereich</b>.',
        tabelle: [['Fachbereich', '2025', '2026'], ['Unfallchirurgie', 702, 748], ['Orthopädie', 590, 571], ['Handchirurgie', 241, 266]],
        erklaerung: 'Wenige Fachbereiche, je zwei Werte: <b>gruppierte Säulen</b>. Pro Bereich stehen 2025 und 2026 direkt nebeneinander. Unfall- und Handchirurgie sind gewachsen, die Orthopädie leicht geschrumpft. Als Linie sähe es aus, als gäbe es einen Verlauf zwischen den Fachbereichen, den es nicht gibt.' },
    ],
  },

  business: {
    buch: {
      kopf: ['Monat', 'Region', 'Umsatz (Tsd €)'], gruppen: ['Nord', 'Süd', 'West'],
      werte: [[42, 35, 28], [38, 41, 31], [47, 39, 36]], einheit: 'Tsd €', fokus: 'Nord',
      was: 'Umsätze', gruppeWort: 'Region', gruppenWort: 'Regionen',
      intro: 'Die Umsatzliste des ersten Quartals: jede Zeile eine Region in einem Monat.',
      plan: [100, 115, 120], planWort: 'Plan', quoteWort: 'Zielerreichung', mehrIstGut: true,
    },
    plan: {
      kopf: ['Filiale', 'Plan (Tsd €)', 'Ist (Tsd €)'], einheit: 'Tsd €', quoteWort: 'Zielerreichung',
      zeilen: [['Hamburg', 500, 528], ['München', 640, 651], ['Köln', 360, 322], ['Berlin', 600, 612], ['Frankfurt', 420, 395], ['Stuttgart', 400, 352]],
      mehrIstGut: true, grenze: 0.95,
      intro: 'Umsatzplan gegen Ist je Filiale.',
    },
    praxis: {
      dashboard: 'Monatsbericht, Vertriebsmeeting, Management-Übersicht: Umsatz gesamt, Anteil je Region, Veränderung zum Vormonat und Zielerreichung sind die vier Kacheln, die fast jedes Dashboard hat. Mit SUMMEWENNS aus einer sauberen Rohdatenliste aktualisiert sich alles, sobald neue Zeilen dazukommen.',
      ampeln: 'Ampel im Vertriebsbericht, überfällige Rechnungen rot, Lagerbestand unter Mindestmenge gelb: Bedingte Formatierung lenkt den Blick der Chefin genau dahin, wo gehandelt werden muss.',
      diagramme: 'Umsatzentwicklung (Linie), Vergleich der Regionen (Säulen), Top-Produkte (Balken), Umsatzmix nach Kanal (Kreis): Wer im Meeting das passende Diagramm zeigt, muss weniger erklären. Und niemand fragt, wo man in der Tabelle hinschauen soll.',
    },
    dia: [
      { text: 'Welche Region hat im Quartal den meisten Umsatz gemacht? Zeig den <b>Umsatz der 4 Regionen</b> im Vergleich.',
        tabelle: [['Region', 'Umsatz (Tsd €)'], ['Nord', 127], ['Süd', 115], ['West', 95], ['Ost', 88]],
        erklaerung: 'Vier Regionen, ein Wert pro Region: ein klassischer <b>Vergleich</b> → <b>Säulen</b>. Das Auge vergleicht Säulenhöhen sofort: Nord vorn, Ost hinten.' },
      { text: 'Wie hat sich der <b>Monatsumsatz über das Jahr</b> entwickelt? Erstelle ein Diagramm für alle 12 Monate.',
        tabelle: [['Monat', 'Umsatz (Tsd €)'], ['Jan', 98], ['Feb', 104], ['Mär', 122], ['Apr', 118], ['Mai', 131], ['Jun', 127], ['Jul', 112], ['Aug', 108], ['Sep', 136], ['Okt', 141], ['Nov', 149], ['Dez', 168]],
        erklaerung: '12 Zeitpunkte nacheinander: eine <b>Entwicklung über die Zeit</b> → <b>Linie</b>. Man sieht den Trend nach oben, das Sommerloch und das starke Weihnachtsgeschäft auf einen Blick. Mit 12 Säulen ginge das auch, aber die Linie zeigt den Verlauf klarer.' },
      { text: 'Wie verteilt sich der Umsatz auf die <b>Vertriebskanäle</b>? Zeig den <b>Anteil</b> jedes Kanals am Ganzen (Angaben in %).',
        tabelle: [['Kanal', 'Anteil (%)'], ['Filiale', 46], ['Online-Shop', 31], ['Marktplatz', 15], ['Telefon', 8]],
        erklaerung: 'Vier Kanäle, die zusammen <b>100 %</b> ergeben: Das ist der seltene Fall, in dem ein <b>Kreis</b> passt. Die Filiale bringt knapp die Hälfte. Faustregel: höchstens 5 Stücke, sonst lieber Säulen oder Balken.' },
      { text: 'Welche Produkte verkaufen sich am besten? Zeig die <b>Rangliste</b> nach Umsatz. Achtung: Die Produktnamen sind lang.',
        tabelle: [['Produkt', 'Umsatz (Tsd €)'], ['Bürostuhl ErgoPlus', 184], ['Schreibtisch höhenverstellbar', 162], ['Monitorarm Doppel', 97], ['Dockingstation USB-C', 88], ['Kabelkanal Set', 41], ['Schreibtischlampe LED', 63], ['Fußstütze ergonomisch', 35], ['Headset kabellos', 120]],
        erklaerung: 'Eine <b>Rangliste</b> mit <b>langen Beschriftungen</b> → <b>Balken</b>. Liegend haben die Produktnamen Platz und müssen nicht schräg gestellt werden. Tipp für Excel: Tabelle vorher nach Umsatz sortieren, dann steht der Bestseller oben.' },
      { text: 'Bringen mehr Kundenkontakte mehr Umsatz? Zeig den <b>Zusammenhang</b> zwischen <b>Kontakten</b> und <b>Umsatz</b>. Die Namen gehören nicht ins Diagramm.',
        tabelle: [['Name', 'Kundenkontakte', 'Umsatz (Tsd €)'], ['Adler', 96, 74], ['Becker', 118, 48], ['Conrad', 152, 85], ['Dietz', 72, 36], ['Engel', 108, 69], ['Fuchs', 160, 57], ['Graf', 88, 79], ['Hoffmann', 134, 31], ['Iske', 90, 62], ['Jansen', 144, 91]],
        erklaerung: 'Zwei <b>Zahlenspalten</b>, und die Frage „hängt das eine mit dem anderen zusammen?“ → <b>Punkt (XY)</b>. Jeder Punkt ist eine Person: x = Kontakte, y = Umsatz. Die Punkte streuen stark: Mehr Kontakte allein bringen kaum mehr Umsatz (passt zu r = 0,22 aus der Statistik-Lektion). Spalte A bleibt draußen, sonst missversteht Excel die Namen als Achse.' },
      { text: 'Zeig den <b>Umsatz je Quartal</b> im Vergleich. Unter der Tabelle steht schon eine Summenzeile.',
        tabelle: [['Quartal', 'Umsatz (Tsd €)'], ['Q1', 337], ['Q2', 362], ['Q3', 356], ['Q4', 418], ['Gesamt', 1473]],
        erklaerung: 'Vier Quartale vergleichen → <b>Säulen</b>, aber <b>ohne die Gesamt-Zeile</b>! Sie wäre eine Riesensäule (1473), neben der alle Quartale winzig aussehen. Merke: Summen- und Durchschnittszeilen nie mit ins Diagramm nehmen.' },
      { text: 'Läuft dieses Jahr besser als letztes? Zeig den Umsatz von <b>Januar bis Juni</b> für <b>2025 und 2026</b> in einem Diagramm.',
        tabelle: [['Monat', '2025', '2026'], ['Jan', 92, 98], ['Feb', 97, 104], ['Mär', 110, 122], ['Apr', 108, 118], ['Mai', 115, 131], ['Jun', 121, 127]],
        erklaerung: 'Zwei Jahre über die Monate: zwei <b>Linien</b> übereinander. Weil du die Überschriften „2025“ und „2026“ mitmarkiert hast, beschriftet Excel die Legende automatisch. 2026 liegt jeden Monat über dem Vorjahr.' },
      { text: 'Wie haben sich die Regionen von <b>2025 auf 2026</b> entwickelt? Zeig beide Jahre <b>nebeneinander je Region</b> (Umsatz in Tsd €).',
        tabelle: [['Region', '2025', '2026'], ['Nord', 118, 127], ['Süd', 121, 115], ['West', 84, 95]],
        erklaerung: 'Wenige Regionen, je zwei Werte: <b>gruppierte Säulen</b>. Pro Region stehen 2025 und 2026 direkt nebeneinander. Nord und West sind gewachsen, Süd hat verloren. Als Linie sähe es aus, als gäbe es einen Verlauf von Nord über Süd nach West, den es nicht gibt.' },
    ],
  },
};

// Diagramm-Lektion: Typ + Bereich je Aufgabe (für alle Themen gleich, nur die Daten unterscheiden sich)
const DIA_LOESUNG = [
  { typ: 'saeule', bereich: 'A1:B5', tipp: 'Vier Kategorien mit je einem Wert, die du <b>vergleichen</b> willst. Markiere Überschrift und Daten: A1 bis B5.' },
  { typ: 'linie', bereich: 'A1:B13', tipp: 'Monate hintereinander sind eine <b>Zeitachse</b>. Welcher Typ zeigt einen Verlauf? Bereich: A1 bis B13.' },
  { typ: 'kreis', bereich: 'A1:B5', tipp: 'Teile, die zusammen ein <b>Ganzes</b> ergeben – dafür gibt es genau einen Typ. Bereich: A1 bis B5.' },
  { typ: 'balken', bereich: 'A1:B9', tipp: 'Rangliste mit langen Namen: Dreh die Säulen um 90°. Bereich: A1 bis B9.' },
  { typ: 'punkt', bereich: 'B1:C11', tipp: 'Zwei Zahlenspalten gegeneinander → Punkt (XY). Markiere nur die <b>Zahlenspalten</b> B und C: B1 bis C11.' },
  { typ: 'saeule', bereich: 'A1:B5', tipp: 'Die Zeile „Gesamt“ gehört nicht dazu. Markiere nur A1 bis B5.' },
  { typ: 'linie', bereich: 'A1:C7', tipp: 'Zwei Jahre = zwei Datenreihen über die Zeit. Markiere beide Jahresspalten mit: A1 bis C7.' },
  { typ: 'saeule', bereich: 'A1:C4', tipp: 'Wenige Gruppen, je zwei Werte nebeneinander vergleichen. Bereich: A1 bis C4.' },
];

// ------------------------------------------------------------
// Lektionen aus den Daten bauen
// ------------------------------------------------------------
function bauen(D) {
  const b = D.buch, p = D.plan;
  const e = b.einheit;
  const n = b.gruppen.length * MONATE.length; // Zeilen der Buchungsliste
  const letzte = n + 1;                        // letzte Datenzeile (Zeile 1 = Überschrift)
  const rohdaten = MONATE.flatMap((m, i) => b.gruppen.map((g, j) => [m, g, b.werte[i][j]]));
  // Buchungsliste A:C, dahinter eine leere Spalte D und ein Kennzahlen-Bereich ab Spalte E
  const buch = (rechts) => [[...b.kopf, '', ...(rechts[0] || [])], ...rohdaten.map((z, i) => [...z, '', ...(rechts[i + 1] || [])])];
  const gesamt = summe(b.werte.flat());
  const monat = b.werte.map(summe);
  const gruppe = b.gruppen.map((g, j) => summe(b.werte.map(m => m[j])));
  const fokusNr = b.gruppen.indexOf(b.fokus);
  const BEREICH = (sp) => `${sp}2:${sp}${letzte}`;
  const FIX = (sp) => `$${sp}$2:$${sp}$${letzte}`;

  // Plan/Ist-Tabelle
  const quote = p.zeilen.map(z => r3(z[2] / z[1]));
  const gut = p.mehrIstGut;
  const zw2 = gut ? '>=1' : '<=1';
  const ampel2 = quote.map(q => (gut ? q >= 1 : q <= 1) ? 'grün' : 'rot');
  const ampel3 = quote.map(q => gut ? (q >= 1 ? 'grün' : q >= 0.9 ? 'gelb' : 'rot') : (q <= 0.9 ? 'grün' : q <= 1 ? 'gelb' : 'rot'));
  const namen = p.zeilen.map(z => z[0]);
  const auffaellig = p.zeilen.filter(z => gut ? z[2] < z[1] : z[2] > z[1]).map(z => z[0]);
  const ueberGrenze = namen.filter((x, i) => gut ? quote[i] < p.grenze : quote[i] > p.grenze);
  const besterNr = quote.indexOf(gut ? Math.max(...quote) : Math.min(...quote));
  const planTab = (extra) => [[...p.kopf, ...extra[0]], ...p.zeilen.map((z, i) => [...z, ...(extra[i + 1] || [])])];
  const mitQuote = (extra) => planTab([[p.quoteWort, ...extra[0]], ...quote.map((q, i) => [q, ...(extra[i + 1] || [])])]);
  const abw = p.zeilen.map(z => z[2] - z[1]);

  return [
    // ================= LEKTION 16: KENNZAHLEN-DASHBOARD =================
    {
      id: 'dashboard', einheit: 'Berichte & Diagramme', titel: 'Kennzahlen-Dashboard', symbol: '📟',
      theorie: {
        warum: `Ein <b>Dashboard</b> ist eine Übersichtsseite mit den wenigen Zahlen, auf die es ankommt – wie das Armaturenbrett im Auto: Tempo, Tank, Warnlampen. Statt einer langen Liste siehst du <b>Kennzahlen</b> (englisch KPIs): Gesamtsumme, Summe pro Monat, Anteile, Veränderung zum Vormonat, Zielerreichung. Das Geniale: Jede Kachel ist nur eine Formel auf die Rohdaten. Kommen neue Zeilen dazu, aktualisiert sich alles von selbst.`,
        syntax: '=SUMMEWENNS(Summe_Bereich;Kriterien_Bereich1;Kriterium1;…)',
        argumente: [
          ['Summe gesamt', '<code>=SUMME(C2:C10)</code> – die wichtigste Kachel.'],
          ['Summe nach Gruppe', '<code>=SUMMEWENN(A2:A10;"Mär";C2:C10)</code> oder mit mehreren Bedingungen <code>SUMMEWENNS</code>.'],
          ['Anteil', '<b>Teil ÷ Ganzes</b>, z. B. <code>=SUMMEWENN(…)/SUMME(…)</code>. Als Prozent formatieren: <b>⌃⇧%</b> (Control + Shift + 5).'],
          ['Veränderung', '<b>(neu − alt) ÷ alt</b>, z. B. <code>=(B3-B2)/B2</code> – positiv heißt gestiegen.'],
          ['Zielerreichung', '<b>Ist ÷ Plan</b>: 100 % = Ziel genau erreicht.'],
        ],
        beispiel: { formel: `=SUMMEWENN($A$2:$A$${letzte};E2;$C$2:$C$${letzte})`, text: `Eine Monatstabelle fürs Dashboard: In E2 steht „Jan“. Die Bereiche sind mit <code>$</code> fixiert, nur das Kriterium E2 wandert beim Kopieren nach unten mit (E3 = „Feb“, E4 = „Mär“).` },
        fehler: [
          'Bereiche beim Kopieren nicht fixiert → die Summen-Bereiche rutschen nach unten und es fehlen Zeilen. Lösung: <code>$A$2:$A$10</code>.',
          'Bei der Veränderung durch den <b>neuen</b> statt den <b>alten</b> Wert teilen → falsche Prozentzahl.',
          'Anteile als 0,38 stehen lassen, statt sie als 38 % zu formatieren → schwer lesbar.',
          'Zahlen fürs Dashboard abtippen statt sie zu berechnen → beim nächsten Monat stimmt nichts mehr.',
        ],
        praxis: D.praxis.dashboard,
      },
      aufgaben: [
        {
          text: `${b.intro} Erste Kachel fürs Dashboard: Berechne in <b>F2</b> die <b>Summe aller ${b.was}</b> im Quartal.`,
          tabelle: buch([['Kennzahl', 'Wert'], ['Gesamt Q1', '']]), ziel: 'F2', loesung: `=SUMME(${BEREICH('C')})`, muss: ['SUMME'],
          tipp: `<code>=SUMME(C2:C${letzte})</code> – markiere die ganze Spalte C ohne Überschrift.`,
          kachel: { titel: 'Gesamt Q1', einheit: e },
          erklaerung: `Insgesamt <b>${zahl(gesamt)} ${e}</b>. Die Gesamtsumme ist die „große Zahl“ oben links auf jedem Dashboard. Sie steht auf einem eigenen Bereich und holt sich die Werte aus der Rohdatenliste – du tippst nie etwas doppelt.`,
        },
        {
          text: `Zweite Kachel: Wie viel war es im <b>März</b>? Berechne in <b>F2</b> die Summe für den Monat „Mär“.`,
          tabelle: buch([['Kennzahl', 'Wert'], ['Summe März', '']]), ziel: 'F2', loesung: `=SUMMEWENN(${BEREICH('A')};"Mär";${BEREICH('C')})`, muss: ['SUMMEWENN'],
          tipp: `<code>=SUMMEWENN(A2:A${letzte};"Mär";C2:C${letzte})</code> – erst die Spalte mit der Bedingung, dann die Bedingung, dann die Spalte mit den Zahlen.`,
          kachel: { titel: 'März', einheit: e },
          erklaerung: `Im März: ${b.werte[2].map(v => zahl(v)).join(' + ')} = <b>${zahl(monat[2])} ${e}</b>. SUMMEWENN durchsucht Spalte A nach „Mär“ und addiert nur die Zahlen aus diesen Zeilen. Genau so entstehen Monatskacheln.`,
        },
        {
          text: `Jetzt genauer: ${b.gruppeWort} <b>„${b.fokus}“</b> im <b>März</b>. Berechne die Summe mit zwei Bedingungen in <b>F2</b>.`,
          tabelle: buch([['Kennzahl', 'Wert'], [`${b.fokus} März`, '']]), ziel: 'F2',
          loesung: `=SUMMEWENNS(${BEREICH('C')};${BEREICH('A')};"Mär";${BEREICH('B')};"${b.fokus}")`, muss: ['SUMMEWENNS'],
          tipp: `Bei SUMMEWENNS kommt der Summen-Bereich <b>zuerst</b>: <code>=SUMMEWENNS(C2:C${letzte};A2:A${letzte};"Mär";B2:B${letzte};"${b.fokus}")</code>`,
          kachel: { titel: `${b.fokus} · März`, einheit: e },
          erklaerung: `<b>${zahl(b.werte[2][fokusNr])} ${e}</b> – nur eine Zeile erfüllt beide Bedingungen. Mit SUMMEWENNS kannst du ein Dashboard beliebig fein aufschneiden: Monat × ${b.gruppeWort}, später auch Monat × ${b.gruppeWort} × weitere Merkmale.`,
        },
        {
          text: `Welchen <b>Anteil</b> hat „${b.fokus}“ am ganzen Quartal? Berechne in <b>F2</b>: Summe von „${b.fokus}“ geteilt durch die Gesamtsumme.`,
          tabelle: buch([['Kennzahl', 'Wert'], [`Anteil ${b.fokus}`, '']]), ziel: 'F2',
          loesung: `=SUMMEWENN(${BEREICH('B')};"${b.fokus}";${BEREICH('C')})/SUMME(${BEREICH('C')})`, muss: ['SUMMEWENN', 'SUMME'],
          tipp: `Teil ÷ Ganzes: <code>=SUMMEWENN(B2:B${letzte};"${b.fokus}";C2:C${letzte})/SUMME(C2:C${letzte})</code>`,
          kachel: { titel: `Anteil ${b.fokus}`, format: 'prozent', unter: `${zahl(gruppe[fokusNr])} von ${zahl(gesamt)} ${e}` },
          erklaerung: `${zahl(gruppe[fokusNr])} ÷ ${zahl(gesamt)} = ${zahl(gruppe[fokusNr] / gesamt, 4)}, also <b>${proz(gruppe[fokusNr] / gesamt)}</b>. In der Zelle steht die Dezimalzahl; mit dem Prozentformat (<b>⌃⇧%</b>) wird daraus „${zahl(gruppe[fokusNr] / gesamt * 100, 0)} %“. Rechne Anteile nie mit <code>*100</code> aus, sondern formatiere sie – sonst rechnen spätere Formeln mit dem Hundertfachen.`,
        },
        {
          text: `Baue eine <b>Monatstabelle</b> fürs Dashboard: In E2:E4 stehen die Monate. Schreib in <b>F2</b> eine Formel, die du bis F4 kopieren kannst.`,
          tabelle: buch([['Monat', 'Summe'], ['Jan', ''], ['Feb', ''], ['Mär', '']]), ziel: 'F2:F4',
          loesung: `=SUMMEWENN(${FIX('A')};E2;${FIX('C')})`, muss: ['SUMMEWENN'],
          tipp: `Das Kriterium ist die Zelle <code>E2</code> (wandert mit), die Bereiche werden fixiert: <code>=SUMMEWENN($A$2:$A$${letzte};E2;$C$2:$C$${letzte})</code>`,
          kachel: { titel: 'Summe je Monat', liste: 'E', einheit: e },
          erklaerung: `${MONATE.map((m, i) => `${m} ${zahl(monat[i])}`).join(' · ')} ${e}. Das ist das Herzstück jedes Dashboards: <b>Kriterium als Zellbezug</b> statt als Text („Mär“). Willst du später April ergänzen, schreibst du nur „Apr“ in E5 und kopierst die Formel. Ohne <code>$</code> würden die Bereiche beim Kopieren nach unten rutschen und Zeilen verlieren.`,
        },
        {
          text: `Die Monatssummen stehen in B2:B4. Berechne in <b>C3</b> die <b>Veränderung zum Vormonat</b> (neu minus alt, geteilt durch alt). Wird bis C4 kopiert.`,
          tabelle: [['Monat', `Summe (${e})`, 'Veränderung'], ...MONATE.map((m, i) => [m, monat[i], ''])], ziel: 'C3:C4', loesung: '=(B3-B2)/B2',
          tipp: 'Februar im Vergleich zu Januar: <code>=(B3-B2)/B2</code> – die Klammer ist wichtig.',
          kachel: { titel: 'Veränderung zum Vormonat', format: 'prozent', trend: true, liste: 'A', umgekehrt: !b.mehrIstGut },
          erklaerung: `Februar: (${zahl(monat[1])} − ${zahl(monat[0])}) ÷ ${zahl(monat[0])} = <b>${proz((monat[1] - monat[0]) / monat[0])}</b>, März: <b>${proz((monat[2] - monat[1]) / monat[1])}</b>. Geteilt wird immer durch den <b>alten</b> Wert – er ist die Basis. C2 bleibt leer: Für Januar gibt es keinen Vormonat in der Tabelle. Auf Dashboards zeigt ein Pfeil ▲/▼ die Richtung${b.mehrIstGut ? '' : ' – bei Ausgaben ist ▲ übrigens schlecht, deshalb rot'}.`,
        },
        {
          text: `${b.mehrIstGut ? 'Wurde der Plan erreicht?' : 'Wie viel vom Budget wurde verbraucht?'} Berechne in <b>D2</b> die <b>${b.quoteWort}</b>: Ist geteilt durch ${b.planWort}. Wird bis D4 kopiert.`,
          tabelle: [['Monat', `Ist (${e})`, `${b.planWort} (${e})`, b.quoteWort], ...MONATE.map((m, i) => [m, monat[i], b.plan[i], ''])], ziel: 'D2:D4', loesung: '=B2/C2',
          tipp: '<code>=B2/C2</code> – Ist durch Plan.',
          kachel: { titel: b.quoteWort, format: 'prozent', liste: 'A' },
          erklaerung: `${MONATE.map((m, i) => `${m} <b>${proz(monat[i] / b.plan[i])}</b>`).join(', ')}. 100 % heißt: genau im ${b.planWort}. ${b.mehrIstGut ? 'Über 100 % = Ziel übertroffen, darunter = verfehlt.' : 'Über 100 % = Budget überzogen, darunter = Geld übrig.'} In der nächsten Lektion färbst du solche Werte automatisch als Ampel ein.`,
        },
        {
          text: `Letzte Kachel: der <b>Anteil ${b.gruppeWort === 'Fachbereich' ? 'jedes Fachbereichs' : 'jeder ' + b.gruppeWort}</b> am Quartal. In E2:E4 stehen die ${b.gruppenWort}. Schreib in <b>F2</b> eine Formel, die du bis F4 kopieren kannst.`,
          tabelle: buch([[b.gruppeWort, 'Anteil'], ...b.gruppen.map(g => [g, ''])]), ziel: 'F2:F4',
          loesung: `=SUMMEWENN(${FIX('B')};E2;${FIX('C')})/SUMME(${FIX('C')})`, muss: ['SUMMEWENN', 'SUMME'],
          tipp: `Wie Aufgabe 4, aber mit E2 als Kriterium und fixierten Bereichen: <code>=SUMMEWENN($B$2:$B$${letzte};E2;$C$2:$C$${letzte})/SUMME($C$2:$C$${letzte})</code>`,
          kachel: { titel: `Anteil je ${b.gruppeWort}`, format: 'prozent', liste: 'E' },
          erklaerung: `${b.gruppen.map((g, j) => `${g} ${proz(gruppe[j] / gesamt)}`).join(' · ')} – zusammen genau 100 %. Gut zu wissen: Anteile, die sich zu 100 % ergänzen, sind die Daten für ein <b>Kreisdiagramm</b>. Dazu mehr in Lektion 18.`,
        },
      ],
    },

    // ================= LEKTION 17: AMPELN & HERVORHEBUNG =================
    {
      id: 'ampeln', einheit: 'Berichte & Diagramme', titel: 'Ampeln & Hervorhebung', symbol: '🚦',
      theorie: {
        warum: 'Ein Dashboard soll in <b>drei Sekunden</b> zeigen, wo es brennt. Dafür gibt es zwei Werkzeuge: eine <b>Ampel-Spalte</b> mit WENN/WENNS („grün“, „gelb“, „rot“) und die <b>bedingte Formatierung</b>: Excel färbt Zellen automatisch, sobald eine Regel zutrifft. Die Regel ist dabei nichts anderes als eine Formel, die <b>WAHR</b> oder <b>FALSCH</b> ergibt – genau das übst du hier. In den Aufgaben leuchten die Zeilen live auf, sobald deine Regel WAHR ergibt.',
        syntax: '=C2<B2',
        argumente: [
          ['Abweichung', '<b>Ist − Plan</b>: negativ = darunter, positiv = darüber.'],
          ['Ampel', `<code>=WENNS(D2>=1;"grün";D2>=0,9;"gelb";WAHR;"rot")</code> – von oben nach unten geprüft, die erste passende Stufe gewinnt.`],
          ['Regel (bedingte Formatierung)', 'Eine Formel mit Vergleich, z. B. <code>=C2&lt;B2</code>. Ergibt sie WAHR, wird die Zeile eingefärbt.'],
          ['$ in Regeln', 'Fester Grenzwert in einer eigenen Zelle: <code>=D2&lt;$G$1</code>. So änderst du die Grenze an einer Stelle für alle Zeilen.'],
          ['In Excel (Mac)', '<b>Start › Bedingte Formatierung › Neue Regel › „Formel zur Ermittlung der zu formatierenden Zellen verwenden“</b>, Formel eintragen, Farbe wählen.'],
        ],
        beispiel: { formel: gut ? '=WENN(D2>=1;"grün";"rot")' : '=WENN(D2<=1;"grün";"rot")', text: gut ? 'Plan erreicht (100 % oder mehr) → „grün“, sonst „rot“.' : 'Budget eingehalten (höchstens 100 %) → „grün“, sonst „rot“.' },
        fehler: [
          'In der Regel-Formel einen Bezug ohne <code>$</code> auf den Grenzwert → beim Anwenden auf viele Zeilen rutscht er weg und die Färbung stimmt nicht.',
          'WENNS in falscher Reihenfolge (erst „&gt;=0,9“, dann „&gt;=1“) → alles ab 90 % wird gelb, grün kommt nie vor.',
          'Zu viele Farben: Wenn alles bunt ist, fällt nichts mehr auf. Lieber nur das Auffällige markieren.',
          'Ampeltext mit Tippfehler („Rot“, „rot “) → ZÄHLENWENN findet ihn später nicht. GLÄTTEN hilft.',
        ],
        praxis: D.praxis.ampeln,
      },
      aufgaben: [
        {
          text: `${p.intro} Berechne in <b>D2</b> die <b>Abweichung</b> (Ist minus ${gut ? 'Plan' : 'Budget'}). Wird bis D7 kopiert.`,
          tabelle: planTab([['Abweichung'], ...p.zeilen.map(() => [''])]), ziel: 'D2:D7', loesung: '=C2-B2',
          tipp: '<code>=C2-B2</code>',
          kachel: { titel: 'Abweichung', einheit: p.einheit, liste: 'A', trend: true, umgekehrt: !gut },
          erklaerung: `${namen.map((x, i) => `${x} ${abw[i] > 0 ? '+' : ''}${zahl(abw[i])}`).join(' · ')}. ${gut ? 'Negativ heißt: Plan verfehlt.' : 'Positiv heißt: mehr ausgegeben als geplant.'} Die Reihenfolge Ist − Plan ist Konvention, damit „+“ immer „mehr als geplant“ bedeutet.`,
        },
        {
          text: `Absolute Zahlen sind schwer zu vergleichen (${p.zeilen[0][1]} vs. ${p.zeilen[5][1]}). Berechne in <b>D2</b> die <b>${p.quoteWort}</b> in %: Ist geteilt durch ${gut ? 'Plan' : 'Budget'}. Wird bis D7 kopiert.`,
          tabelle: planTab([[p.quoteWort], ...p.zeilen.map(() => [''])]), ziel: 'D2:D7', loesung: '=C2/B2',
          tipp: '<code>=C2/B2</code>',
          kachel: { titel: p.quoteWort, format: 'prozent', liste: 'A' },
          erklaerung: `${namen.map((x, i) => `${x} ${proz(p.zeilen[i][2] / p.zeilen[i][1])}`).join(' · ')}. Prozentwerte machen große und kleine Posten vergleichbar: Bei ${namen[5]} sind ${zahl(Math.abs(abw[5]))} Abweichung schon ${proz(Math.abs(abw[5]) / p.zeilen[5][1], 0)}, bei ${namen[0]} wären dieselben ${zahl(Math.abs(abw[5]))} nur ${proz(Math.abs(abw[5]) / p.zeilen[0][1], 0)}.`,
        },
        {
          text: `Jetzt die Ampel: In D steht die ${p.quoteWort} (1 = 100 %). Schreib in <b>E2</b> „grün“, wenn ${gut ? 'der Plan erreicht ist (mindestens 1)' : 'das Budget eingehalten ist (höchstens 1)'}, sonst „rot“. Wird bis E7 kopiert.`,
          tabelle: mitQuote([['Ampel'], ...quote.map(() => [''])]), ziel: 'E2:E7', loesung: `=WENN(D2${zw2};"grün";"rot")`, muss: ['WENN'],
          tipp: `<code>=WENN(D2${zw2};"grün";"rot")</code>`,
          kachel: { titel: 'Ampel', liste: 'A' },
          erklaerung: `Grün: ${liste(namen.filter((x, i) => ampel2[i] === 'grün'))}. Rot: ${liste(namen.filter((x, i) => ampel2[i] === 'rot'))}. Zwei Stufen sind schnell gebaut, aber grob: ${namen[quote.indexOf(gut ? Math.max(...quote.filter(q => q < 1)) : Math.min(...quote.filter(q => q > 1)))]} ist knapp dran und trotzdem rot. Dafür gibt es gleich die gelbe Stufe.`,
        },
        {
          text: `Eine echte Ampel mit drei Farben: ${gut ? '<b>grün</b> ab 1 (100 %), <b>gelb</b> ab 0,9, sonst <b>rot</b>' : '<b>grün</b> bis 0,9 (90 %), <b>gelb</b> bis 1, sonst <b>rot</b>'}. Schreib die Formel in <b>E2</b> (wird bis E7 kopiert).`,
          tabelle: mitQuote([['Ampel'], ...quote.map(() => [''])]), ziel: 'E2:E7',
          loesung: gut ? '=WENNS(D2>=1;"grün";D2>=0,9;"gelb";WAHR;"rot")' : '=WENNS(D2<=0,9;"grün";D2<=1;"gelb";WAHR;"rot")', muss: ['WENNS'],
          tipp: gut ? '<code>=WENNS(D2>=1;"grün";D2>=0,9;"gelb";WAHR;"rot")</code> – die strengste Stufe zuerst.' : '<code>=WENNS(D2<=0,9;"grün";D2<=1;"gelb";WAHR;"rot")</code> – die strengste Stufe zuerst.',
          kachel: { titel: 'Ampel', liste: 'A' },
          erklaerung: `Grün: ${liste(namen.filter((x, i) => ampel3[i] === 'grün'))} · Gelb: ${liste(namen.filter((x, i) => ampel3[i] === 'gelb'))} · Rot: ${liste(namen.filter((x, i) => ampel3[i] === 'rot'))}. WENNS prüft von links nach rechts und nimmt die <b>erste</b> passende Stufe. <code>WAHR</code> am Ende ist der „Sonst“-Fall.`,
        },
        {
          text: `Bedingte Formatierung: Excel soll alle Zeilen einfärben, in denen ${gut ? 'das Ist <b>unter dem Plan</b>' : 'mehr <b>ausgegeben als budgetiert</b>'} liegt. Schreib die <b>Regel-Formel</b> in <b>D2</b> (wird bis D7 kopiert). Sie soll WAHR oder FALSCH ergeben – die Tabelle leuchtet live mit.`,
          tabelle: planTab([['Regel'], ...p.zeilen.map(() => [''])]), ziel: 'D2:D7', loesung: gut ? '=C2<B2' : '=C2>B2', hervorheben: true,
          tipp: `Ein Vergleich ohne WENN: <code>${gut ? '=C2&lt;B2' : '=C2&gt;B2'}</code>`,
          erklaerung: `Markiert: <b>${liste(auffaellig)}</b>. Eine Regel ist einfach ein Vergleich, der WAHR oder FALSCH ergibt – kein WENN nötig. In Excel trägst du genau diese Formel unter <b>Start › Bedingte Formatierung › Neue Regel › Formel …</b> ein. Excel prüft sie für jede Zeile und färbt bei WAHR.`,
        },
        {
          text: `Die Grenze soll änderbar sein: Sie steht in <b>G1</b> (${zahl(p.grenze)}). Markiere alle Zeilen, deren ${p.quoteWort} <b>${gut ? 'unter' : 'über'} dieser Grenze</b> liegt. Regel in <b>E2</b>, wird bis E7 kopiert.`,
          tabelle: (() => { const t = mitQuote([['Regel'], ...quote.map(() => [''])]); t[0].push('Grenze', p.grenze); return t; })(),
          ziel: 'E2:E7', loesung: gut ? '=D2<$G$1' : '=D2>$G$1', hervorheben: true,
          tipp: `G1 muss beim Kopieren fest bleiben: <code>${gut ? '=D2&lt;$G$1' : '=D2&gt;$G$1'}</code>`,
          erklaerung: `Markiert: <b>${liste(ueberGrenze)}</b>. Mit <code>$G$1</code> zeigen alle Zeilen auf dieselbe Grenze. Ändert jemand G1, färbt sich die ganze Tabelle neu – ohne die Regel anzufassen. Das ist der Profi-Trick für Dashboards: Stellschrauben in eigene Zellen.`,
        },
        {
          text: `Für die Übersichtskachel: Wie viele <b>rote Ampeln</b> gibt es? Ergebnis in <b>E2</b>.`,
          tabelle: [['Name', p.quoteWort, 'Ampel', '', 'Rote Ampeln'], ...namen.map((x, i) => [x, quote[i], ampel3[i], '', ''])], ziel: 'E2', loesung: '=ZÄHLENWENN(C2:C7;"rot")', muss: ['ZÄHLENWENN'],
          tipp: '<code>=ZÄHLENWENN(C2:C7;"rot")</code>',
          kachel: { titel: 'Rote Ampeln', unter: `von ${namen.length}` },
          erklaerung: `<b>${ampel3.filter(x => x === 'rot').length}</b> rote Ampeln (${liste(namen.filter((x, i) => ampel3[i] === 'rot'))}). So eine Zahl gehört ganz nach oben aufs Dashboard: Ist sie 0, kann man beruhigt weiterblättern.`,
        },
        {
          text: `Wer hat ${gut ? 'die <b>beste</b> ' + p.quoteWort : 'das meiste Budget <b>übrig</b> (kleinste ' + p.quoteWort + ')'}? Gib in <b>D2</b> den <b>Namen</b> aus.`,
          tabelle: [['Name', p.quoteWort, '', gut ? 'Bester Wert' : 'Meister im Sparen'], ...namen.map((x, i) => [x, quote[i], '', ''])], ziel: 'D2',
          loesung: `=INDEX(A2:A7;VERGLEICH(${gut ? 'MAX' : 'MIN'}(B2:B7);B2:B7;0))`, muss: ['INDEX', 'VERGLEICH'],
          tipp: `Erst den ${gut ? 'größten' : 'kleinsten'} Wert finden (${gut ? 'MAX' : 'MIN'}), dann seine Position (VERGLEICH), dann den Namen dazu (INDEX): <code>=INDEX(A2:A7;VERGLEICH(${gut ? 'MAX' : 'MIN'}(B2:B7);B2:B7;0))</code>`,
          kachel: { titel: gut ? 'Spitzenreiter' : 'Am sparsamsten' },
          erklaerung: `<b>${namen[besterNr]}</b> mit ${proz(quote[besterNr])}. Diese Formel-Kette (${gut ? 'MAX' : 'MIN'} → VERGLEICH → INDEX) kennst du aus der Lektion INDEX & VERGLEICH. Auf Dashboards ist sie beliebt für Kacheln wie „Top-${gut ? 'Filiale' : 'Kategorie'}“, die sich von selbst aktualisieren.`,
        },
      ],
    },

    // ================= LEKTION 18: DAS PASSENDE DIAGRAMM =================
    {
      id: 'diagramme', einheit: 'Berichte & Diagramme', titel: 'Das passende Diagramm', symbol: '📉',
      theorie: {
        warum: 'Ein Diagramm beantwortet <b>eine Frage</b> auf einen Blick. Welcher Typ passt, hängt nur von der Frage ab: Will ich <b>vergleichen</b>, eine <b>Entwicklung</b> zeigen, <b>Anteile</b> an einem Ganzen oder einen <b>Zusammenhang</b>? In Excel sind es immer zwei Schritte: <b>1. Datenbereich markieren</b> (mit Überschriften, ohne Summenzeilen), <b>2. Einfügen › Diagramm</b> und den Typ wählen. Genau das übst du hier – das Diagramm erscheint sofort.',
        syntax: 'Bereich markieren → Einfügen › Diagramm',
        argumente: [
          ['Säulen 📊', '<b>Vergleich</b> weniger Kategorien (bis ca. 7), auch mit 2–3 Reihen nebeneinander.'],
          ['Balken', '<b>Rangliste</b> oder <b>lange Beschriftungen</b> – Säulen, nur liegend.'],
          ['Linie 📈', '<b>Entwicklung über die Zeit</b>: Monate, Jahre, Messzeitpunkte.'],
          ['Kreis 🥧', '<b>Anteile an einem Ganzen</b>: nur eine Reihe, höchstens ca. 5 Stücke, zusammen 100 %.'],
          ['Punkt (XY)', '<b>Zusammenhang</b> zweier Zahlenspalten: Jeder Punkt ist ein Fall.'],
          ['Datenbereich', 'Erste Spalte = Beschriftungen, erste Zeile = Namen der Reihen (Legende). Summenzeilen und unbeteiligte Spalten weglassen.'],
        ],
        beispiel: { formel: 'A1:B13 → Linie', text: 'Zwölf Monate mit je einem Wert: Spalte A liefert die Beschriftung der x-Achse, Spalte B die Werte, die Überschrift in B1 wird zum Namen der Linie.' },
        fehler: [
          '<b>Summenzeile mitmarkiert</b> → eine Riesensäule bzw. ein halber Kuchen verfälscht alles.',
          '<b>Kreis für Dinge, die kein Ganzes sind</b> (z. B. Durchschnittswerte oder Zeitreihen) oder mit 10 Stücken → unlesbar.',
          '<b>Linie für Kategorien ohne Reihenfolge</b> (Regionen, Gruppen) → die Linie behauptet einen Verlauf, den es nicht gibt.',
          '<b>Namensspalte im Punktdiagramm</b> → Excel braucht dort zwei Zahlenspalten.',
        ],
        praxis: D.praxis.diagramme,
      },
      aufgaben: D.dia.map((x, i) => ({ art: 'diagramm', ...DIA_LOESUNG[i], ...x })),
    },
  ];
}

Object.keys(DATEN).forEach(id => { if (THEMEN[id]) THEMEN[id].push(...bauen(DATEN[id])); });
})();
