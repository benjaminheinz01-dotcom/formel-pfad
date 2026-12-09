// engine.js – eine kleine Excel-Formel-Engine
// Versteht deutsches Excel (SUMME, WENN … und ";" als Trennzeichen), englische Namen gehen auch.
//
// Ablauf – genau wie in echtem Excel:
//   "=SUMME(A1:A3)*2"  →  zerlegen()  →  Tokens: [SUMME] [(] [A1:A3] [)] [*] [2]
//                       →  parsen()   →  Baum:   (* (SUMME A1:A3) 2)
//                       →  auswerten()→  Ergebnis: 42

class ExcelFehler extends Error {
  constructor(code) { super(code); this.code = code; } // z. B. '#DIV/0!'
}

// ============================================================
// 1. ZELLBEZÜGE  (A1, $B$7, C2:C11)
// ============================================================
function spaltenName(n) { // 1 → A, 27 → AA
  let s = '';
  while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); }
  return s;
}
function spaltenNummer(buchstaben) { // A → 1, AA → 27
  return [...buchstaben].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);
}
function bezugLesen(ref) { // "$B$7" → { spalte: 2, zeile: 7, ref: "B7" }
  const m = ref.replace(/\$/g, '').toUpperCase().match(/^([A-Z]{1,2})(\d+)$/);
  return { spalte: spaltenNummer(m[1]), zeile: +m[2], ref: m[1] + m[2] };
}
function bereichZellen(von, bis) { // "A1","B2" → [["A1","B1"],["A2","B2"]]  (Zeilen × Spalten)
  const a = bezugLesen(von), b = bezugLesen(bis);
  const zeilen = [];
  for (let z = Math.min(a.zeile, b.zeile); z <= Math.max(a.zeile, b.zeile); z++) {
    const zeile = [];
    for (let s = Math.min(a.spalte, b.spalte); s <= Math.max(a.spalte, b.spalte); s++) zeile.push(spaltenName(s) + z);
    zeilen.push(zeile);
  }
  return zeilen;
}
// Datum: Excel speichert ein Datum als fortlaufende Zahl = Tage seit dem 30.12.1899.
// Deshalb kann man mit Daten rechnen: Entlassung − Aufnahme = Liegedauer in Tagen.
const DATUM_NULL = Date.UTC(1899, 11, 30);
function datumSerie(j, m, t) { return Math.round((Date.UTC(j, m - 1, t) - DATUM_NULL) / 864e5); }
function serieDatum(n) { const d = new Date(DATUM_NULL + Math.floor(n) * 864e5); return { j: d.getUTCFullYear(), m: d.getUTCMonth() + 1, t: d.getUTCDate() }; }
function datumText(n) { const { j, m, t } = serieDatum(n); return `${String(t).padStart(2, '0')}.${String(m).padStart(2, '0')}.${j}`; }

// Tabelle (Array von Zeilen) → Blatt { werte: { A1: ..., B2: ... }, anzeige: { … } }
// Texte wie "14.03.2026" werden – wie in Excel – automatisch als Datum (Zahl) erkannt.
function blattAus(tabelle) {
  const werte = {}, anzeige = {};
  tabelle.forEach((zeile, z) => zeile.forEach((w, s) => {
    if (w === '' || w == null) return;
    const ref = spaltenName(s + 1) + (z + 1);
    const d = typeof w === 'string' && w.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (d) { werte[ref] = datumSerie(+d[3], +d[2], +d[1]); anzeige[ref] = w; }
    else werte[ref] = w;
  }));
  return { werte, anzeige, zeilen: tabelle.length }; // zeilen: für ganze Spalten wie E:E
}
function zellwert(blatt, ref) { return blatt.werte[bezugLesen(ref).ref] ?? null; } // leer = null

// ============================================================
// 2. ZERLEGEN (Tokenizer): Text → Liste von Bausteinen
// ============================================================
function zerlegen(formel) {
  const tokens = [];
  let i = 0;
  while (i < formel.length) {
    const rest = formel.slice(i);
    if (rest[0] === ' ') { i++; continue; }
    if (rest[0] === '"') { // Text in Anführungszeichen ("" = ein Anführungszeichen)
      let j = 1, str = '';
      while (j < rest.length) {
        if (rest[j] === '"') { if (rest[j + 1] === '"') { str += '"'; j += 2; continue; } break; }
        str += rest[j++];
      }
      if (j >= rest.length) throw new ExcelFehler('#NAME?');
      tokens.push({ typ: 'text', wert: str });
      i += j + 1;
      continue;
    }
    // Ganze Spalte wie E:E oder $B:$C – Excel nimmt dann alle Zeilen dieser Spalte(n)
    let m = rest.match(/^(\$?[A-Za-z]{1,2}):(\$?[A-Za-z]{1,2})(?![A-Za-z0-9(.])/);
    if (m) { tokens.push({ typ: 'bereich', von: m[1] + '1', bis: m[2], ganzeSpalte: true }); i += m[0].length; continue; }
    m = rest.match(/^(\$?[A-Za-z]{1,2}\$?\d+)(?::(\$?[A-Za-z]{1,2}\$?\d+))?(?![A-Za-z0-9(.])/);
    if (m) {
      tokens.push(m[2] ? { typ: 'bereich', von: m[1], bis: m[2] } : { typ: 'bezug', wert: m[1] });
      i += m[0].length;
      continue;
    }
    m = rest.match(/^\d+([.,]\d+)?/);
    if (m) { tokens.push({ typ: 'zahl', wert: parseFloat(m[0].replace(',', '.')) }); i += m[0].length; continue; }
    m = rest.match(/^[A-Za-zÄÖÜäöü][A-Za-zÄÖÜäöü0-9.]*/);
    if (m) { tokens.push({ typ: 'name', wert: m[0].toUpperCase() }); i += m[0].length; continue; }
    m = rest.match(/^(<=|>=|<>|[-+*/^&=<>();%])/);
    if (m) { tokens.push({ typ: 'op', wert: m[0] }); i += m[0].length; continue; }
    throw new ExcelFehler('#NAME?'); // unbekanntes Zeichen, z. B. ein Komma als Trennzeichen
  }
  return tokens;
}

// ============================================================
// 3. PARSEN: Tokens → Baum. Jede Funktion ist eine Rangstufe:
//    Vergleich < Verkettung (&) < Plus/Minus < Mal/Geteilt < Hoch < Vorzeichen < Klammer/Wert
//    So entsteht automatisch "Punkt vor Strich".
// ============================================================
function parsen(tokens) {
  let pos = 0;
  const jetzt = () => tokens[pos];
  const istOp = w => jetzt()?.typ === 'op' && jetzt().wert === w;
  const nimm = () => tokens[pos++];
  const erwarte = w => { if (!istOp(w)) throw new ExcelFehler('#NAME?'); pos++; };
  const binaer = (naechste, ops) => () => {
    let links = naechste();
    while (jetzt()?.typ === 'op' && ops.includes(jetzt().wert)) {
      const op = nimm().wert;
      links = { art: 'op', op, l: links, r: naechste() };
    }
    return links;
  };

  const basis = () => {
    const t = nimm();
    if (!t) throw new ExcelFehler('#NAME?');
    if (t.typ === 'zahl' || t.typ === 'text') return { art: 'wert', wert: t.wert };
    if (t.typ === 'bezug') return { art: 'bezug', ref: t.wert };
    if (t.typ === 'bereich') return { art: 'bereich', von: t.von, bis: t.bis, ganzeSpalte: t.ganzeSpalte };
    if (t.typ === 'op' && t.wert === '(') { const x = vergleich(); erwarte(')'); return x; }
    if (t.typ === 'name') {
      if (istOp('(')) { // Funktionsaufruf: NAME(arg; arg; …)
        nimm();
        const args = [];
        if (!istOp(')')) {
          args.push(vergleich());
          while (istOp(';')) { nimm(); args.push(vergleich()); }
        }
        erwarte(')');
        return { art: 'funktion', name: t.wert, args };
      }
      if (t.wert === 'WAHR' || t.wert === 'TRUE') return { art: 'wert', wert: true };
      if (t.wert === 'FALSCH' || t.wert === 'FALSE') return { art: 'wert', wert: false };
    }
    throw new ExcelFehler('#NAME?');
  };
  const prozent = () => { let x = basis(); while (istOp('%')) { nimm(); x = { art: 'op', op: '/', l: x, r: { art: 'wert', wert: 100 } }; } return x; };
  const vorzeichen = () => {
    if (istOp('-')) { nimm(); return { art: 'neg', x: vorzeichen() }; }
    if (istOp('+')) { nimm(); return vorzeichen(); }
    return prozent();
  };
  const potenz = binaer(vorzeichen, ['^']);
  const produkt = binaer(potenz, ['*', '/']);
  const summe = binaer(produkt, ['+', '-']);
  const verkettung = binaer(summe, ['&']);
  const vergleich = binaer(verkettung, ['=', '<>', '<', '>', '<=', '>=']);

  const baum = vergleich();
  if (pos < tokens.length) throw new ExcelFehler('#NAME?'); // Reste übrig → Formel kaputt
  return baum;
}

// ============================================================
// 4. AUSWERTEN: Baum → Ergebnis
// ============================================================
const istBereich = v => v !== null && typeof v === 'object' && Array.isArray(v.bereich);
const flach = v => istBereich(v) ? v.bereich.flat() : [v];

function zahl(v) {
  if (v === null) return 0;
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return v ? 1 : 0;
  if (typeof v === 'string' && v.trim() !== '' && !isNaN(Number(v.replace(',', '.')))) return Number(v.replace(',', '.'));
  throw new ExcelFehler('#WERT!'); // mit Text kann man nicht rechnen
}
function text(v) {
  if (v === null) return '';
  if (typeof v === 'number') return String(+v.toFixed(10)).replace('.', ',');
  if (typeof v === 'boolean') return v ? 'WAHR' : 'FALSCH';
  if (istBereich(v)) throw new ExcelFehler('#WERT!');
  return String(v);
}
function wahrheit(v) {
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return v !== 0;
  if (v === null) return false;
  if (typeof v === 'string' && /^(wahr|true)$/i.test(v)) return true;
  if (typeof v === 'string' && /^(falsch|false)$/i.test(v)) return false;
  throw new ExcelFehler('#WERT!');
}
// Vergleich wie in Excel: Zahlen < Text < Wahrheitswerte, Groß/klein egal
function vergleichen(a, b) {
  if (istBereich(a) || istBereich(b)) throw new ExcelFehler('#WERT!');
  const leerWie = x => typeof x === 'string' ? '' : typeof x === 'boolean' ? false : 0;
  if (a === null) a = leerWie(b);
  if (b === null) b = leerWie(a);
  const rang = v => typeof v === 'number' ? 0 : typeof v === 'string' ? 1 : 2;
  if (rang(a) !== rang(b)) return rang(a) < rang(b) ? -1 : 1;
  if (typeof a === 'string') { a = a.toLowerCase(); b = b.toLowerCase(); }
  return a < b ? -1 : a > b ? 1 : 0;
}
function rechnen(op, l, r) {
  if (istBereich(l) || istBereich(r)) throw new ExcelFehler('#WERT!');
  switch (op) {
    case '+': return zahl(l) + zahl(r);
    case '-': return zahl(l) - zahl(r);
    case '*': return zahl(l) * zahl(r);
    case '/': { const n = zahl(r); if (n === 0) throw new ExcelFehler('#DIV/0!'); return zahl(l) / n; }
    case '^': return Math.pow(zahl(l), zahl(r));
    case '&': return text(l) + text(r);
    case '=': return vergleichen(l, r) === 0;
    case '<>': return vergleichen(l, r) !== 0;
    case '<': return vergleichen(l, r) < 0;
    case '>': return vergleichen(l, r) > 0;
    case '<=': return vergleichen(l, r) <= 0;
    case '>=': return vergleichen(l, r) >= 0;
  }
}

function auswerten(knoten, blatt) {
  if (!knoten) throw new ExcelFehler('#NAME?');
  switch (knoten.art) {
    case 'wert': return knoten.wert;
    case 'bezug': return zellwert(blatt, knoten.ref);
    case 'bereich': return { bereich: bereichZellen(knoten.von, knoten.ganzeSpalte ? knoten.bis + Math.max(blatt.zeilen || 1, 1) : knoten.bis).map(z => z.map(ref => zellwert(blatt, ref))) };
    case 'neg': return -zahl(auswerten(knoten.x, blatt));
    case 'op': return rechnen(knoten.op, auswerten(knoten.l, blatt), auswerten(knoten.r, blatt));
    case 'funktion': {
      const f = FUNKTIONEN[knoten.name];
      if (!f) throw new ExcelFehler('#NAME?'); // unbekannter Funktionsname (Tippfehler?)
      return f(knoten.args, blatt);            // Funktionen bekommen die Argumente unausgewertet (wichtig für WENN)
    }
  }
}

// "Kriterium" für ZÄHLENWENN & Co.: "w", ">=65", "<>C", 5, "A*"
function kriterium(krit) {
  if (typeof krit === 'number' || typeof krit === 'boolean') return w => w !== null && vergleichen(w, krit) === 0;
  const m = text(krit).match(/^(<=|>=|<>|<|>|=)?(.*)$/);
  const op = m[1] || '=', rest = m[2];
  const datum = rest.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/); // ">=01.01.2026" → Datum als Zahl, wie in Excel
  const alsZahl = datum ? datumSerie(+datum[3], +datum[2], +datum[1])
    : rest.trim() !== '' && !isNaN(Number(rest.replace(',', '.'))) ? Number(rest.replace(',', '.')) : null;
  if (alsZahl !== null) return w => typeof w === 'number' ? rechnen(op, w, alsZahl) : op === '<>';
  if (op === '=' || op === '<>') {
    const muster = new RegExp('^' + rest.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i');
    return w => {
      const treffer = rest === '' ? (w === null || w === '') : (typeof w === 'string' && muster.test(w));
      return op === '=' ? treffer : !treffer;
    };
  }
  return w => typeof w === 'string' && rechnen(op, w, rest);
}

// ============================================================
// 5. FUNKTIONEN  (deutscher Name zuerst, dann englische Varianten)
// ============================================================
const FUNKTIONEN = {};
const FUNKTIONSNAMEN = {}; // "SUMME" → ["SUMME","SUM"]
function definiere(namen, fn) {
  namen.forEach(n => { FUNKTIONEN[n] = fn; FUNKTIONSNAMEN[n] = namen; });
}

const werte = (args, blatt) => args.map(a => auswerten(a, blatt));
function zahlenAus(args, blatt) { // Zahlen aus Bereichen (Text/leer wird übersprungen) + direkte Werte
  const liste = [];
  werte(args, blatt).forEach(v => {
    if (istBereich(v)) v.bereich.flat().forEach(x => { if (typeof x === 'number') liste.push(x); });
    else liste.push(zahl(v));
  });
  return liste;
}
const summe = l => l.reduce((a, b) => a + b, 0);
function mittel(l) { if (!l.length) throw new ExcelFehler('#DIV/0!'); return summe(l) / l.length; }
function bereichArg(arg, blatt) { const v = auswerten(arg, blatt); return istBereich(v) ? v : { bereich: [[v]] }; }
const arg = (args, i, blatt) => auswerten(args[i], blatt);

definiere(['SUMME', 'SUM'], (a, b) => summe(zahlenAus(a, b)));
definiere(['MITTELWERT', 'AVERAGE'], (a, b) => mittel(zahlenAus(a, b)));
definiere(['MIN'], (a, b) => { const l = zahlenAus(a, b); return l.length ? Math.min(...l) : 0; });
definiere(['MAX'], (a, b) => { const l = zahlenAus(a, b); return l.length ? Math.max(...l) : 0; });
definiere(['ANZAHL', 'COUNT'], (a, b) => werte(a, b).reduce((n, v) =>
  n + (istBereich(v) ? v.bereich.flat().filter(x => typeof x === 'number').length : (typeof v === 'number' ? 1 : 0)), 0));
definiere(['ANZAHL2', 'COUNTA'], (a, b) => werte(a, b).reduce((n, v) =>
  n + (istBereich(v) ? v.bereich.flat().filter(x => x !== null).length : 1), 0));
definiere(['MEDIAN'], (a, b) => {
  const l = zahlenAus(a, b).sort((x, y) => x - y);
  if (!l.length) throw new ExcelFehler('#ZAHL!');
  const m = Math.floor(l.length / 2);
  return l.length % 2 ? l[m] : (l[m - 1] + l[m]) / 2;
});
definiere(['STABW.S', 'STDEV.S', 'STABW', 'STDEV'], (a, b) => { // Stichproben-Standardabweichung (n − 1)
  const l = zahlenAus(a, b);
  if (l.length < 2) throw new ExcelFehler('#DIV/0!');
  const m = mittel(l);
  return Math.sqrt(summe(l.map(x => (x - m) ** 2)) / (l.length - 1));
});
definiere(['RUNDEN', 'ROUND'], (a, b) => {
  const x = zahl(arg(a, 0, b)), n = a[1] ? zahl(arg(a, 1, b)) : 0, f = 10 ** n;
  return Math.sign(x) * Math.round(Math.abs(x) * f + 1e-9) / f; // kaufmännisch: 0,5 → weg von der Null
});
definiere(['ABS'], (a, b) => Math.abs(zahl(arg(a, 0, b))));
definiere(['WURZEL', 'SQRT'], (a, b) => { const x = zahl(arg(a, 0, b)); if (x < 0) throw new ExcelFehler('#ZAHL!'); return Math.sqrt(x); });

definiere(['WENN', 'IF'], (a, b) => wahrheit(arg(a, 0, b))
  ? (a[1] ? arg(a, 1, b) : true)
  : (a[2] ? arg(a, 2, b) : false));
definiere(['UND', 'AND'], (a, b) => werte(a, b).flatMap(flach).filter(v => v !== null).every(v => wahrheit(v)));
definiere(['ODER', 'OR'], (a, b) => werte(a, b).flatMap(flach).filter(v => v !== null).some(v => wahrheit(v)));
definiere(['NICHT', 'NOT'], (a, b) => !wahrheit(arg(a, 0, b)));

definiere(['ZÄHLENWENN', 'COUNTIF'], (a, b) => {
  const passt = kriterium(arg(a, 1, b));
  return bereichArg(a[0], b).bereich.flat().filter(w => passt(w)).length;
});
function wennAuswahl(a, b) { // für SUMMEWENN / MITTELWERTWENN
  const pruef = bereichArg(a[0], b).bereich.flat();
  const passt = kriterium(arg(a, 1, b));
  const ziel = a[2] ? bereichArg(a[2], b).bereich.flat() : pruef;
  return ziel.filter((x, i) => passt(pruef[i]) && typeof x === 'number');
}
definiere(['SUMMEWENN', 'SUMIF'], (a, b) => summe(wennAuswahl(a, b)));
definiere(['MITTELWERTWENN', 'AVERAGEIF'], (a, b) => mittel(wennAuswahl(a, b)));

definiere(['SVERWEIS', 'VLOOKUP'], (a, b) => {
  const such = arg(a, 0, b);
  const matrix = bereichArg(a[1], b).bereich;
  const spalte = zahl(arg(a, 2, b));
  const ungefaehr = a[3] ? wahrheit(arg(a, 3, b)) : true; // Standard in Excel: ungefähre Suche!
  if (spalte < 1 || spalte > matrix[0].length) throw new ExcelFehler('#BEZUG!');
  let zeile = -1;
  if (ungefaehr) {
    for (let i = 0; i < matrix.length; i++) {
      if (matrix[i][0] === null) continue;
      if (vergleichen(matrix[i][0], such) <= 0) zeile = i; else break;
    }
  } else {
    zeile = matrix.findIndex(r => r[0] !== null && vergleichen(r[0], such) === 0);
  }
  if (zeile < 0) throw new ExcelFehler('#NV');
  return matrix[zeile][spalte - 1];
});
definiere(['XVERWEIS', 'XLOOKUP'], (a, b) => {
  const such = arg(a, 0, b);
  const liste = bereichArg(a[1], b).bereich.flat();
  const rueck = bereichArg(a[2], b).bereich;
  const i = liste.findIndex(v => v !== null && vergleichen(v, such) === 0);
  if (i < 0) { if (a[3]) return arg(a, 3, b); throw new ExcelFehler('#NV'); }
  return rueck.length === 1 ? rueck[0][i] : rueck[i][0];
});

definiere(['VERKETTEN', 'TEXTKETTE', 'CONCAT', 'CONCATENATE'], (a, b) => werte(a, b).flatMap(flach).map(text).join(''));
definiere(['LÄNGE', 'LEN'], (a, b) => text(arg(a, 0, b)).length);
definiere(['LINKS', 'LEFT'], (a, b) => text(arg(a, 0, b)).slice(0, a[1] ? zahl(arg(a, 1, b)) : 1));
definiere(['RECHTS', 'RIGHT'], (a, b) => { const t = text(arg(a, 0, b)), n = a[1] ? zahl(arg(a, 1, b)) : 1; return n ? t.slice(-n) : ''; });

// ---------- Runden ----------
definiere(['ABRUNDEN', 'ROUNDDOWN'], (a, b) => { const x = zahl(arg(a, 0, b)), f = 10 ** (a[1] ? zahl(arg(a, 1, b)) : 0); return Math.trunc(x * f + 1e-9 * Math.sign(x)) / f; });
definiere(['AUFRUNDEN', 'ROUNDUP'], (a, b) => { const x = zahl(arg(a, 0, b)), f = 10 ** (a[1] ? zahl(arg(a, 1, b)) : 0); return Math.sign(x) * Math.ceil(Math.abs(x) * f - 1e-9) / f; });

// ---------- Mehrere Bedingungen ----------
function passtAlle(a, b, ab) { // Paare (Bereich; Kriterium) ab Argument-Position ab → Liste true/false je Zeile
  let treffer = null;
  for (let k = ab; k < a.length; k += 2) {
    const werteK = bereichArg(a[k], b).bereich.flat();
    const passt = kriterium(arg(a, k + 1, b));
    const t = werteK.map(w => passt(w));
    if (treffer && treffer.length !== t.length) throw new ExcelFehler('#WERT!'); // Bereiche müssen gleich groß sein
    treffer = treffer ? treffer.map((x, i) => x && t[i]) : t;
  }
  return treffer || [];
}
definiere(['ZÄHLENWENNS', 'COUNTIFS'], (a, b) => passtAlle(a, b, 0).filter(Boolean).length);
function wennsAuswahl(a, b) {
  const ziel = bereichArg(a[0], b).bereich.flat();
  const t = passtAlle(a, b, 1);
  if (t.length !== ziel.length) throw new ExcelFehler('#WERT!');
  return ziel.filter((x, i) => t[i] && typeof x === 'number');
}
definiere(['SUMMEWENNS', 'SUMIFS'], (a, b) => summe(wennsAuswahl(a, b)));
definiere(['MITTELWERTWENNS', 'AVERAGEIFS'], (a, b) => mittel(wennsAuswahl(a, b)));

// ---------- Mehrstufige Logik & Fehler abfangen ----------
definiere(['WENNS', 'IFS'], (a, b) => {
  for (let k = 0; k + 1 < a.length; k += 2) if (wahrheit(arg(a, k, b))) return arg(a, k + 1, b);
  throw new ExcelFehler('#NV'); // keine Bedingung traf zu
});
definiere(['WENNFEHLER', 'IFERROR'], (a, b) => {
  try { const v = arg(a, 0, b); if (typeof v === 'number' && !isFinite(v)) throw new ExcelFehler('#ZAHL!'); return v; }
  catch (e) { if (e instanceof ExcelFehler) return arg(a, 1, b); throw e; }
});

// ---------- Nachschlagen ----------
definiere(['VERGLEICH', 'MATCH'], (a, b) => {
  const such = arg(a, 0, b);
  const liste = bereichArg(a[1], b).bereich.flat();
  const typ = a[2] ? zahl(arg(a, 2, b)) : 1;
  let i = -1;
  if (typ === 0) i = liste.findIndex(v => v !== null && vergleichen(v, such) === 0);
  else for (let k = 0; k < liste.length; k++) { if (liste[k] === null) continue; if (vergleichen(liste[k], such) <= 0) i = k; else break; }
  if (i < 0) throw new ExcelFehler('#NV');
  return i + 1; // Position, nicht der Wert!
});
definiere(['INDEX'], (a, b) => {
  const m = bereichArg(a[0], b).bereich;
  let z = zahl(arg(a, 1, b)), s = a[2] ? zahl(arg(a, 2, b)) : 1;
  if (m.length === 1 && !a[2]) { s = z; z = 1; } // einzeilige Liste: Nummer = Spalte
  if (z < 1 || s < 1 || z > m.length || s > m[0].length) throw new ExcelFehler('#BEZUG!');
  return m[z - 1][s - 1];
});

// ---------- Fehlende Werte ----------
definiere(['ANZAHLLEEREZELLEN', 'COUNTBLANK'], (a, b) => bereichArg(a[0], b).bereich.flat().filter(v => v === null || v === '').length);

// ---------- Verteilung ----------
function sortiertAus(a, b) { const l = zahlenAus([a[0]], b).sort((x, y) => x - y); if (!l.length) throw new ExcelFehler('#ZAHL!'); return l; }
function quantil(l, p) { // Excel-Methode .INKL: Position (n−1)·p, dazwischen linear
  if (p < 0 || p > 1) throw new ExcelFehler('#ZAHL!');
  const h = (l.length - 1) * p, u = Math.floor(h);
  return u + 1 < l.length ? l[u] + (h - u) * (l[u + 1] - l[u]) : l[u];
}
definiere(['QUANTIL.INKL', 'PERCENTILE.INC', 'QUANTIL', 'PERCENTILE'], (a, b) => quantil(sortiertAus(a, b), zahl(arg(a, 1, b))));
definiere(['QUARTILE.INKL', 'QUARTILE.INC', 'QUARTILE'], (a, b) => {
  const q = zahl(arg(a, 1, b));
  if (![0, 1, 2, 3, 4].includes(q)) throw new ExcelFehler('#ZAHL!');
  return quantil(sortiertAus(a, b), q / 4);
});
definiere(['KGRÖSSTE', 'LARGE'], (a, b) => { const l = sortiertAus(a, b), k = zahl(arg(a, 1, b)); if (k < 1 || k > l.length) throw new ExcelFehler('#ZAHL!'); return l[l.length - k]; });
definiere(['KKLEINSTE', 'SMALL'], (a, b) => { const l = sortiertAus(a, b), k = zahl(arg(a, 1, b)); if (k < 1 || k > l.length) throw new ExcelFehler('#ZAHL!'); return l[k - 1]; });
definiere(['KORREL', 'CORREL'], (a, b) => {
  const x = bereichArg(a[0], b).bereich.flat(), y = bereichArg(a[1], b).bereich.flat();
  if (x.length !== y.length) throw new ExcelFehler('#NV');
  const paare = x.map((v, i) => [v, y[i]]).filter(([p, q]) => typeof p === 'number' && typeof q === 'number');
  if (paare.length < 2) throw new ExcelFehler('#DIV/0!');
  const mx = mittel(paare.map(p => p[0])), my = mittel(paare.map(p => p[1]));
  const sxy = summe(paare.map(([p, q]) => (p - mx) * (q - my)));
  const sxx = summe(paare.map(([p]) => (p - mx) ** 2)), syy = summe(paare.map(([, q]) => (q - my) ** 2));
  if (!sxx || !syy) throw new ExcelFehler('#DIV/0!');
  return sxy / Math.sqrt(sxx * syy);
});

// ---------- Text ----------
definiere(['TEIL', 'MID'], (a, b) => { const t = text(arg(a, 0, b)), s = zahl(arg(a, 1, b)), n = zahl(arg(a, 2, b)); if (s < 1 || n < 0) throw new ExcelFehler('#WERT!'); return t.substr(s - 1, n); });
definiere(['GLÄTTEN', 'TRIM'], (a, b) => text(arg(a, 0, b)).trim().replace(/ {2,}/g, ' '));
definiere(['GROSS', 'UPPER'], (a, b) => text(arg(a, 0, b)).toUpperCase());
definiere(['KLEIN', 'LOWER'], (a, b) => text(arg(a, 0, b)).toLowerCase());
definiere(['WERT', 'VALUE'], (a, b) => { // Text → Zahl: "0042" → 42, "14.03.2026" → Datumszahl
  const v = arg(a, 0, b);
  const d = typeof v === 'string' && v.trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  return d ? datumSerie(+d[3], +d[2], +d[1]) : zahl(v);
});
definiere(['FINDEN', 'FIND'], (a, b) => { const i = text(arg(a, 1, b)).indexOf(text(arg(a, 0, b))); if (i < 0) throw new ExcelFehler('#WERT!'); return i + 1; });

// ---------- Datum ----------
definiere(['DATUM', 'DATE'], (a, b) => datumSerie(zahl(arg(a, 0, b)), zahl(arg(a, 1, b)), zahl(arg(a, 2, b))));
definiere(['JAHR', 'YEAR'], (a, b) => serieDatum(zahl(arg(a, 0, b))).j);
definiere(['MONAT', 'MONTH'], (a, b) => serieDatum(zahl(arg(a, 0, b))).m);
definiere(['TAG', 'DAY'], (a, b) => serieDatum(zahl(arg(a, 0, b))).t);
definiere(['HEUTE', 'TODAY'], () => { const d = new Date(); return datumSerie(d.getFullYear(), d.getMonth() + 1, d.getDate()); });
definiere(['TAGE', 'DAYS'], (a, b) => Math.floor(zahl(arg(a, 0, b))) - Math.floor(zahl(arg(a, 1, b))));
definiere(['DATEDIF'], (a, b) => { // (Start; Ende; "Y"|"M"|"D") – volle Jahre/Monate/Tage
  const s = zahl(arg(a, 0, b)), e = zahl(arg(a, 1, b)), art = text(arg(a, 2, b)).toUpperCase();
  if (e < s) throw new ExcelFehler('#ZAHL!');
  const x = serieDatum(s), y = serieDatum(e);
  const monate = (y.j - x.j) * 12 + (y.m - x.m) - (y.t < x.t ? 1 : 0);
  if (art === 'Y') return Math.floor(monate / 12);
  if (art === 'M') return monate;
  if (art === 'D') return Math.floor(e) - Math.floor(s);
  throw new ExcelFehler('#ZAHL!');
});

// ============================================================
// 6. SCHNITTSTELLE für die App
// ============================================================
function berechne(formel, blatt) { // → { wert } oder { fehler }
  try {
    const wert = auswerten(parsen(zerlegen(formel.trim().replace(/^=/, ''))), blatt);
    if (istBereich(wert)) return { fehler: '#WERT!' };
    if (typeof wert === 'number' && !isFinite(wert)) return { fehler: '#ZAHL!' };
    return { wert };
  } catch (e) {
    return { fehler: e instanceof ExcelFehler ? e.code : '#NAME?' };
  }
}

// Formel um dz Zeilen nach unten "kopieren": relative Zeilen wandern mit, $-fixierte nicht.
function verschieben(formel, dz) {
  return formel.split('"').map((teil, i) => i % 2 ? teil : // Text in "…" nicht anfassen
    teil.replace(/(?<![A-Za-zÄÖÜäöü])(\$?)([A-Za-z]{1,2})(\$?)(\d+)(?![A-Za-z0-9(])/g,
      (_, d1, sp, d2, z) => d1 + sp + d2 + (d2 ? z : +z + dz))
  ).join('"');
}

function tokensSicher(formel) { try { return zerlegen(formel.trim().replace(/^=/, '')); } catch { return []; } }
function enthaeltBezug(formel) { return tokensSicher(formel).some(t => t.typ === 'bezug' || t.typ === 'bereich'); }
function enthaeltFunktion(formel, name) {
  const namen = FUNKTIONSNAMEN[name] || [name];
  return tokensSicher(formel).some(t => t.typ === 'name' && namen.includes(t.wert));
}
function gleich(ist, soll) {
  if (soll.fehler || ist.fehler) return ist.fehler === soll.fehler;
  const a = ist.wert, b = soll.wert;
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
  if (typeof a === 'string' && typeof b === 'string') return a.toLowerCase() === b.toLowerCase();
  return a === b;
}

const FEHLERTEXTE = {
  '#DIV/0!': 'Division durch null – oft zeigt ein Bezug auf eine leere Zelle.',
  '#NAME?': 'Excel versteht die Formel nicht: Tippfehler im Funktionsnamen, fehlende Klammer oder Anführungszeichen?',
  '#WERT!': 'Falscher Datentyp – z. B. wird mit Text gerechnet.',
  '#NV': 'Der Suchwert wurde nicht gefunden.',
  '#ZAHL!': 'Ungültige Zahl (z. B. Wurzel aus negativer Zahl).',
  '#BEZUG!': 'Der Bezug zeigt ins Leere (z. B. Spaltennummer zu groß).',
};
