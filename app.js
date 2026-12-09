// app.js – die OBERFLÄCHE: Lernpfad, Lernkarten, Aufgaben, Prüfen, XP, Serie, Herzen.
// Rechnen tut engine.js, die Inhalte stehen in lektionen.js.

const app = document.getElementById('app');
const SPEICHER = 'formel-pfad-v1';
const TAGESZIEL = 30; // XP pro Tag
const HERZEN = 3;
const XP_PRO_AUFGABE = 10;

// ============================================================
// 1. FORTSCHRITT (bleibt im Browser gespeichert)
// ============================================================
let fortschritt = JSON.parse(localStorage.getItem(SPEICHER) || 'null') ||
  { xp: 0, erledigt: {}, serie: 0, letzterTag: '', heuteDatum: '', heuteXp: 0 };
function sichern() { localStorage.setItem(SPEICHER, JSON.stringify(fortschritt)); }

const tag = (verschiebung = 0) => { const d = new Date(); d.setDate(d.getDate() + verschiebung); return d.toLocaleDateString('sv'); }; // JJJJ-MM-TT
function aktuelleSerie() { // Serie zählt nur, wenn heute oder gestern gelernt wurde
  return [tag(0), tag(-1)].includes(fortschritt.letzterTag) ? fortschritt.serie : 0;
}
function heuteXp() { return fortschritt.heuteDatum === tag() ? fortschritt.heuteXp : 0; }

// ============================================================
// 1b. WIEDERHOLUNG MIT ABSTAND (Spaced Repetition, Leitner-System)
// Jede Aufgabe ist eine „Karteikarte“ in einer von 5 Boxen.
// Richtig ohne Fehler → eine Box weiter (längere Pause). Fehler → zurück in Box 1 (morgen wieder).
// ============================================================
const INTERVALLE = [0, 1, 3, 7, 14, 30]; // Tage bis zur nächsten Wiederholung, je Box 0–5
const MAX_WIEDERHOLUNG = 10;             // Aufgaben pro Wiederholungsrunde
const SANFTE_GRENZE = 5;                 // ab so vielen fälligen Karten: erst wiederholen empfohlen
if (!fortschritt.karten) fortschritt.karten = {};

const kartenId = (l, i) => `${l.id}#${i}`;
const karte = (l, i) => fortschritt.karten[kartenId(l, i)];

function karteSpeichern(l, i, fehlerfrei, runde) {
  const k = karte(l, i) || { box: 0, richtig: 0, falsch: 0 };
  if (fehlerfrei && runde > 0) return k; // zweiter Anlauf am selben Tag: keine Beförderung, Karte bleibt fällig für morgen
  k.box = fehlerfrei ? Math.min(k.box + 1, 5) : 1;
  if (fehlerfrei) k.richtig++; else k.falsch++;
  k.faellig = tag(INTERVALLE[k.box]);
  fortschritt.karten[kartenId(l, i)] = k;
  sichern();
  return k;
}

// Fällig: Aufgaben aus abgeschlossenen Lektionen, die nie geübt wurden oder deren Termin erreicht ist
function faelligeKarten() {
  const heute = tag(), liste = [];
  LEKTIONEN.forEach(l => {
    if (!fortschritt.erledigt[l.id]) return;
    l.aufgaben.forEach((a, i) => {
      const k = karte(l, i);
      if (!k || k.faellig <= heute) liste.push({ l, i, box: k ? k.box : 0, faellig: k ? k.faellig : '' });
    });
  });
  return liste.sort((a, b) => a.box - b.box || a.faellig.localeCompare(b.faellig)); // schwächste zuerst
}

// Wie gut sitzt eine Lektion? 0–5 (Durchschnitt der Boxen)
function staerke(l) {
  const boxen = l.aufgaben.map((a, i) => (karte(l, i) || { box: 0 }).box);
  return Math.round(boxen.reduce((s, b) => s + b, 0) / boxen.length);
}
function staerkeHtml(l) { return punkteHtml(staerke(l)); }
function punkteHtml(s) {
  return `<span class="staerke" title="Gefestigt: ${s} von 5">${'<i class="an"></i>'.repeat(s)}${'<i></i>'.repeat(5 - s)}</span>`;
}

// ============================================================
// 2. HILFEN
// ============================================================
function esc(t) {
  return String(t).replace(/[&<>"']/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[z]));
}
function anzeigen(e) { // Ergebnis so darstellen wie deutsches Excel
  if (!e) return '';
  if (e.fehler) return e.fehler;
  const w = e.wert;
  if (w === null || w === undefined) return '';
  if (typeof w === 'number') return w.toLocaleString('de-DE', { maximumFractionDigits: 4, useGrouping: false }); // wie Excel-Standardformat: 1155 statt 1.155
  if (typeof w === 'boolean') return w ? 'WAHR' : 'FALSCH';
  return w;
}
function zielZellen(ziel) { // "E2:E11" → [{ref:'E2', zeile:2, spalte:5}, …]
  const [von, bis = von] = ziel.split(':');
  return bereichZellen(von, bis).flat().map(bezugLesen);
}
// Formel in die erste Zielzelle schreiben und "nach unten kopieren"
function berechneZiele(formel, ziele, blatt) {
  const ergebnis = {};
  ziele.forEach(z => { ergebnis[z.ref] = berechne(verschieben(formel, z.zeile - ziele[0].zeile), blatt); });
  return ergebnis;
}
// Rechenweg: Zellbezüge durch ihre Werte ersetzen → "=82/1,8^2"
function einsetzen(formel, blatt) {
  return formel.split('"').map((teil, i) => i % 2 ? teil : teil
    .replace(/(\$?[A-Za-z]{1,2}\$?\d+):(\$?[A-Za-z]{1,2}\$?\d+)/g, (m, a, b) =>
      `[${m.replace(/\$/g, '')}: ${bereichZellen(a, b).flat().length} Werte]`)
    .replace(/(?<![A-Za-z0-9[])(\$?[A-Za-z]{1,2}):(\$?[A-Za-z]{1,2})(?![A-Za-z0-9(])/g, m => `[${m.replace(/\$/g, '')}: ganze Spalte]`)
    .replace(/(?<![A-Za-zÄÖÜäöü:[])\$?[A-Za-z]{1,2}\$?\d+(?![A-Za-z0-9(:])/g, ref => {
      const w = zellwert(blatt, ref);
      return w === null ? '0' : typeof w === 'string' ? `"${w}"` : anzeigen({ wert: w });
    })
  ).join('"');
}
// Maskottchen „Zelli“ – eine Tabellenzelle mit Gesicht, als SVG gezeichnet (keine Bilddatei nötig)
function maskottchen(stimmung = 'froh') {
  const mund = {
    froh: '<path d="M48 72 q12 12 24 0" stroke="#1c1f26" stroke-width="4" fill="none" stroke-linecap="round"/>',
    jubel: '<path d="M46 70 q14 18 28 0 z" fill="#1c1f26"/><path d="M52 76 q8 6 16 0" fill="#f87171"/>',
    traurig: '<path d="M50 80 q10 -9 20 0" stroke="#1c1f26" stroke-width="4" fill="none" stroke-linecap="round"/>',
    denkt: '<path d="M52 76 h16" stroke="#1c1f26" stroke-width="4" stroke-linecap="round"/>',
  }[stimmung];
  const arme = stimmung === 'jubel'
    ? '<path d="M20 60 q-14 -10 -10 -30" /><path d="M100 60 q14 -10 10 -30" />'
    : stimmung === 'traurig'
      ? '<path d="M20 72 q-10 8 -8 20" /><path d="M100 72 q10 8 8 20" />'
      : '<path d="M20 70 q-12 0 -12 14" /><path d="M100 64 q14 -6 12 -24" />';
  const farbe = stimmung === 'traurig' ? ['#93c5fd', '#3b82f6', '#1d4ed8'] : ['#86efac', '#22c55e', '#15803d'];
  return `<svg class="maskottchen" viewBox="0 0 120 124" aria-hidden="true">
    <defs><linearGradient id="kg-${stimmung}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${farbe[0]}"/><stop offset="1" stop-color="${farbe[1]}"/></linearGradient></defs>
    <ellipse class="schatten" cx="60" cy="116" rx="36" ry="6"/>
    <g stroke="${farbe[2]}" stroke-width="8" fill="none" stroke-linecap="round">${arme}</g>
    <rect x="18" y="16" width="84" height="88" rx="26" fill="url(#kg-${stimmung})" stroke="${farbe[2]}" stroke-width="3"/>
    <path d="M46 20v80M74 20v80M22 44h76M22 76h76" stroke="rgba(255,255,255,.28)" stroke-width="2"/>
    <circle cx="46" cy="52" r="12" fill="white"/><circle cx="74" cy="52" r="12" fill="white"/>
    <circle cx="${stimmung === 'denkt' ? 50 : 48}" cy="${stimmung === 'denkt' ? 50 : 54}" r="6" fill="#1c1f26"/>
    <circle cx="${stimmung === 'denkt' ? 78 : 76}" cy="${stimmung === 'denkt' ? 50 : 54}" r="6" fill="#1c1f26"/>
    <circle cx="50" cy="51" r="2.2" fill="white"/><circle cx="78" cy="51" r="2.2" fill="white"/>
    <circle cx="33" cy="70" r="5" fill="#fca5a5" opacity=".75"/><circle cx="87" cy="70" r="5" fill="#fca5a5" opacity=".75"/>
    ${mund}
  </svg>`;
}

// Hell/Dunkel-Modus (wird gespeichert)
const THEMA = 'formel-pfad-thema';
if (localStorage.getItem(THEMA) === 'dunkel') document.body.classList.add('dunkel');
function themaWechseln() {
  const dunkel = !document.body.classList.contains('dunkel');
  document.body.classList.toggle('dunkel', dunkel);
  localStorage.setItem(THEMA, dunkel ? 'dunkel' : 'hell');
  startseite();
}

// Beispiel-Thema (Alltag, Medizin …): gleiche Lektionen, andere Beispiele. Fortschritt bleibt.
function beispielWahlZeigen() {
  overlayZeigen(`
    <h2>Worum sollen sich die Beispiele drehen?</h2>
    <p class="karte-text">Die Funktionen und dein Fortschritt bleiben gleich, nur die Tabellen und Geschichten in den Aufgaben ändern sich.</p>
    <div class="beispiel-wahl">
      ${THEMA_LISTE.map(t => `<button class="beispiel-option glas ${t.id === BEISPIEL.id ? 'aktiv' : ''}" onclick="beispielWaehlen('${t.id}')">
        <span class="beispiel-symbol">${t.symbol}</span><b>${t.name}</b><small>${t.kurz}</small>
        ${t.id === BEISPIEL.id ? '<em>✓ aktiv</em>' : ''}</button>`).join('')}
    </div>
    <button class="gross" onclick="overlaySchliessen()">Schließen</button>`);
}
function beispielWaehlen(id) {
  beispielThemaSetzen(id);
  overlaySchliessen();
  startseite();
}

function konfetti() {
  const farben = ['#1d7a4c', '#f0a020', '#3b82f6', '#e5484d', '#8b5cf6'];
  const box = document.createElement('div');
  box.className = 'konfetti';
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('span');
    s.style.left = Math.random() * 100 + 'vw';
    s.style.background = farben[i % farben.length];
    s.style.animationDelay = Math.random() * 0.6 + 's';
    s.style.animationDuration = 2 + Math.random() * 1.5 + 's';
    s.style.transform = `rotate(${Math.random() * 360}deg)`;
    box.appendChild(s);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 4000);
}

// ============================================================
// 3. STARTSEITE mit Lernpfad
// ============================================================
function startseite() {
  sitzung = null;
  const naechste = LEKTIONEN.findIndex(l => !fortschritt.erledigt[l.id]);
  const fertig = LEKTIONEN.filter(l => fortschritt.erledigt[l.id]).length;
  const versatz = [0, 60, 90, 60, 0, -60, -90, -60]; // Schlangenlinie
  let pfad = '';
  LEKTIONEN.forEach((l, i) => {
    if (i === 0 || LEKTIONEN[i - 1].einheit !== l.einheit) {
      const nr = [...new Set(LEKTIONEN.slice(0, i + 1).map(x => x.einheit))].length;
      const inEinheit = LEKTIONEN.filter(x => x.einheit === l.einheit);
      const davonFertig = inEinheit.filter(x => fortschritt.erledigt[x.id]).length;
      pfad += `<div class="einheit einheit-${nr}">
        <span class="einheit-nr">${nr}</span>
        <div><small>Einheit ${nr} · ${davonFertig}/${inEinheit.length} Lektionen</small><b>${l.einheit}</b></div>
      </div>`;
    }
    // frei: erste Lektion, schon erledigt, oder die davor ist erledigt (neu eingefügte Lektionen sperren nichts Erledigtes)
    const frei = i === 0 || i <= (fortschritt.einstieg || 0) || fortschritt.erledigt[l.id] || fortschritt.erledigt[LEKTIONEN[i - 1].id];
    const erledigt = fortschritt.erledigt[l.id];
    const klasse = [erledigt ? 'fertig' : '', frei ? '' : 'gesperrt', i === naechste ? 'naechste' : ''].join(' ');
    pfad += `<button class="knoten ${klasse}" style="--x:${versatz[i % versatz.length]}px"
        ${frei ? `onclick="lektionOeffnen(${i})"` : 'disabled'}>
      ${i === naechste ? '<span class="start-label">Los!</span>' : ''}
      <span class="symbol">${frei ? (erledigt ? '★' : l.symbol) : '🔒'}</span>
      <span class="titel">${l.titel}</span>
      <span class="unter">${l.aufgaben.length} Aufgaben</span>
      ${erledigt ? staerkeHtml(l) : ''}
    </button>`;
  });
  const faellig = faelligeKarten().length;

  const dunkel = document.body.classList.contains('dunkel');
  // Erster Besuch (noch keine Lektion geschafft): Startseite nicht von Hand scrollbar –
  // erst „Jetzt starten“ fährt zum Lernpfad. Die Sperre hängt an diesem unsichtbaren Element
  // (CSS: html:has(.scroll-sperre)) und verschwindet von selbst, sobald ein anderer Bildschirm kommt.
  const sperre = fertig === 0 && naechste >= 0 ? '<i class="scroll-sperre" hidden></i>' : '';
  app.innerHTML = `${sperre}
    <nav class="oben">
      <div class="logo"><span class="logo-zeichen">fx</span>Formel-Pfad</div>
      <div class="stats">
        <button class="pille glas beispiel-knopf" onclick="beispielWahlZeigen()" title="Thema der Beispiele wählen">${BEISPIEL.symbol} ${BEISPIEL.name} ▾</button>
        <button class="pille glas register-knopf" onclick="registerSeite()" title="Funktionen nachschlagen und gezielt üben">📚 Register</button>
        <span class="pille glas" title="Tage in Folge gelernt">🔥 ${aktuelleSerie()}</span>
        <span class="pille glas" title="Erfahrungspunkte">⭐ ${fortschritt.xp}</span>
        <button class="thema-knopf glas" onclick="themaWechseln()" title="${dunkel ? 'Heller Modus' : 'Dunkler Modus'}">${dunkel ? '☀️' : '🌙'}</button>
      </div>
    </nav>
    <section class="held">
      <div>
        <h1>Excel lernen,<br><span class="verlauf">eine Formel nach der anderen.</span></h1>
        <p>${BEISPIEL.held}</p>
        <button class="beispiel-hinweis" onclick="beispielWahlZeigen()">Beispiele aus: <b>${BEISPIEL.symbol} ${BEISPIEL.name}</b> · ändern</button>
        <div class="knopf-reihe">
        ${faellig ? `<button class="held-knopf" onclick="wiederholungStarten()">🔁 Wiederholen (${faellig} fällig)</button>` : ''}
        ${naechste >= 0
          ? `<button class="held-knopf ${faellig ? 'zweitrangig' : ''}" onclick="zurLektionGleiten(${naechste})">${fertig ? `Neue Lektion → ${LEKTIONEN[naechste].titel}` : 'Jetzt starten →'}</button>`
          : (faellig ? '' : '<p class="alles-erledigt">🏆 Alle Lektionen geschafft und heute nichts fällig. Morgen geht die Wiederholung weiter!</p>')}
        </div>
      </div>
      <div class="buehne">
        <div class="formelkarte glas f1"><small>Summe</small>=SUMME(<b>E2:E11</b>)</div>
        <div class="formelkarte glas f2"><small>Bedingung</small>=WENN(B2<b>&gt;=</b>65;…)</div>
        <div class="formelkarte glas f3"><small>Statistik</small>=MEDIAN(<b>F2:F11</b>)</div>
        <div class="formelkarte glas f4"><small>Fixiert</small>=B2/<b>$B$5</b></div>
        ${maskottchen('froh')}
      </div>
    </section>
    <div class="karten">
      <div class="karte">
        <div class="karte-titel">🎯 Tagesziel <small>${Math.min(heuteXp(), TAGESZIEL)} / ${TAGESZIEL} XP</small></div>
        <div class="balken"><div style="width:${Math.min(100, heuteXp() / TAGESZIEL * 100)}%"></div></div>
      </div>
      <div class="karte">
        <div class="karte-titel">📚 Fortschritt <small>${fertig} / ${LEKTIONEN.length} Lektionen</small></div>
        <div class="balken orange"><div style="width:${fertig / LEKTIONEN.length * 100}%"></div></div>
      </div>
      <div class="karte breit">
        <div class="karte-titel">🔁 Wiederholung <small>${faellig ? `${faellig} Aufgaben fällig` : 'heute nichts fällig'}</small></div>
        <p class="karte-text">Gelöste Aufgaben kommen nach <b>1, 3, 7, 14 und 30 Tagen</b> wieder. Bei einem Fehler geht es zurück auf Anfang und die Aufgabe kommt schon morgen wieder. Das ist <b>Spaced Repetition</b>: Abrufen kurz vor dem Vergessen verankert Wissen im Langzeitgedächtnis. Die Punkte unter jeder Lektion zeigen, wie gut sie sitzt.</p>
      </div>
      <button class="karte breit register-teaser" onclick="registerSeite()">
        <div class="karte-titel">📚 Funktions-Register <small>${REGISTER.length} Funktionen</small></div>
        <p class="karte-text">Du brauchst gerade eine bestimmte Funktion, z. B. <code>SVERWEIS</code>, oder etwas zum Thema „Datum“ oder „zählen“? Such sie im Register, lies die Lernkarte und übe <b>gezielt</b> nur die passenden Aufgaben – unabhängig vom Lernpfad.</p>
      </button>
    </div>
    <div class="pfad">${pfad}</div>
    <p class="fusszeile">Deutsches Excel: SUMME, WENN … und <code>;</code> als Trennzeichen. Englische Namen funktionieren auch.<br>
      <button id="zuruecksetzen" onclick="zuruecksetzen(this)">Fortschritt zurücksetzen</button></p>`;
}

// ============================================================
// 3b. FUNKTIONS-REGISTER – suchen, nachschlagen, gezielt üben
// ============================================================
const MAX_UEBUNG = 12; // Aufgaben pro gezielter Übung
const KATEGORIEN = [...new Set(REGISTER.map(r => r.kat))];
const registerFilter = { suche: '', kat: '' };
// Suche soll „zaehlenwenn“, „zählenwenn“ und „countif“ gleich gut finden
const norm = t => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');

// Alle Aufgaben, in denen die Funktion vorkommt – in Lernpfad-Reihenfolge (leicht → schwer)
function registerAufgaben(r) {
  return LEKTIONEN.flatMap(l => l.aufgaben.map((a, i) => ({ l, i, a })))
    .filter(({ l, a }) => r.lektionen ? r.lektionen.includes(l.id) : !!a.loesung && enthaeltFunktion(a.loesung, r.name));
}
function registerStaerke(r) { // 0–5, oder null wenn noch nie geübt
  const boxen = registerAufgaben(r).map(({ l, i }) => karte(l, i)).filter(Boolean).map(k => k.box);
  return boxen.length ? Math.round(boxen.reduce((s, b) => s + b, 0) / registerAufgaben(r).length) : null;
}

function registerSeite() {
  sitzung = null;
  document.querySelectorAll('.overlay').forEach(o => o.remove());
  app.innerHTML = `
    <header class="register-kopf">
      <button class="rund-knopf glas" onclick="startseite()" title="Zur Übersicht">✕</button>
      <div><small>Nachschlagen &amp; gezielt üben</small><h2>📚 Funktions-Register</h2></div>
    </header>
    <label class="register-suche glas"><span>🔍</span>
      <input id="suche" type="search" autocomplete="off" spellcheck="false"
        placeholder="Suchen – z. B. zählen, Datum, SVERWEIS, average …" value="${esc(registerFilter.suche)}"></label>
    <div class="register-chips" id="chips"></div>
    <div class="register-liste" id="liste"></div>`;
  const feld = document.getElementById('suche');
  feld.addEventListener('input', () => { registerFilter.suche = feld.value; registerListe(); });
  feld.addEventListener('keydown', e => { // Enter öffnet den ersten Treffer
    if (e.key === 'Enter') { const erste = document.querySelector('.register-karte'); if (erste) erste.click(); }
  });
  feld.focus();
  registerListe();
}
function registerKategorie(k) { registerFilter.kat = k; registerListe(); }
function registerListe() {
  const s = norm(registerFilter.suche.trim());
  const treffer = REGISTER.filter(r => (!registerFilter.kat || r.kat === registerFilter.kat) &&
    (!s || norm([r.name, r.titel, r.en, r.kurz, r.kat].filter(Boolean).join(' ')).includes(s)));
  document.getElementById('chips').innerHTML = ['', ...KATEGORIEN].map(k =>
    `<button class="chip ${registerFilter.kat === k ? 'an' : ''}" onclick="registerKategorie('${k}')">${k || 'Alle'}</button>`).join('');
  document.getElementById('liste').innerHTML = treffer.length ? treffer.map(r => {
    const n = registerAufgaben(r).length, st = registerStaerke(r);
    return `<button class="register-karte glas" onclick="registerDetail(${REGISTER.indexOf(r)})">
      <span class="rk-kat">${r.kat}</span>
      <code class="rk-name">${esc(r.name)}</code>
      <span class="rk-unter">${r.titel ? `<b>${r.titel}</b>` : r.en && r.en !== r.name ? `engl. ${r.en}` : '&nbsp;'}</span>
      <span class="rk-kurz">${r.kurz}</span>
      <span class="rk-fuss">${n} Aufgabe${n === 1 ? '' : 'n'} ${st === null ? '<span class="rk-neu">neu</span>' : punkteHtml(st)}</span>
    </button>`;
  }).join('') : '<p class="register-leer">Nichts gefunden. Versuch ein anderes Wort – oder den englischen Namen.</p>';
}

function registerDetail(nr) {
  const r = REGISTER[nr];
  const aufgaben = registerAufgaben(r);
  const lektionen = [...new Set(aufgaben.map(x => x.l))];
  const anzahl = Math.min(aufgaben.length, MAX_UEBUNG);
  overlayZeigen(`<div class="register-detail glas">
      <span class="rk-kat">${r.kat}</span>
      <h2><code>${esc(r.name)}</code>${r.titel ? ` <span>${r.titel}</span>` : ''}</h2>
      ${r.en && r.en !== r.name ? `<p class="rd-en">Im englischen Excel: <code>${r.en}</code></p>` : ''}
      <p class="rd-kurz">${r.kurz}</p>
      <div class="syntax">${esc(r.syntax)}</div>
      <h3>📖 Lernkarten</h3>
      <div class="rd-lektionen">${lektionen.map(l =>
        `<button class="chip" onclick="lernkarteZeigen('${l.id}', ${nr})">${l.symbol} ${l.titel}</button>`).join('')}</div>
      <p class="rd-info">🎯 <b>Gezielt üben</b> mischt ${anzahl} Aufgabe${anzahl === 1 ? '' : 'n'} aus ${lektionen.length === 1 ? 'dieser Lektion' : `${lektionen.length} Lektionen`}, in denen <code>${esc(r.name)}</code> vorkommt – zuerst die, die noch nicht sitzen. Gelöste Aufgaben kommen in deine Wiederholung.</p>
    </div>
    <div class="werte">
      <button class="gross" onclick="overlaySchliessen()">Schließen</button>
      <button class="gross haupt" onclick="uebungStarten(${nr})">🎯 Gezielt üben</button>
    </div>`);
}
function lernkarteZeigen(id, nr) {
  const l = LEKTIONEN.find(x => x.id === id);
  overlayZeigen(`${theorieHtml(l)}
    <div class="werte">
      <button class="gross" onclick="registerDetail(${nr})">← Zurück</button>
      <button class="gross haupt" onclick="overlaySchliessen(); lektionStarten(${LEKTIONEN.indexOf(l)})">Ganze Lektion starten</button>
    </div>`);
}
function overlayZeigen(html) {
  overlaySchliessen();
  const fenster = document.createElement('div');
  fenster.className = 'overlay';
  fenster.innerHTML = `<div class="overlay-box">${html}</div>`;
  fenster.onclick = e => { if (e.target === fenster) fenster.remove(); };
  document.body.appendChild(fenster);
}
function overlaySchliessen() { document.querySelectorAll('.overlay').forEach(o => o.remove()); }

function uebungStarten(nr) {
  overlaySchliessen();
  const r = REGISTER[nr];
  let auswahl = registerAufgaben(r).map((x, pos) => ({ ...x, pos, box: (karte(x.l, x.i) || { box: 0 }).box }));
  if (auswahl.length > MAX_UEBUNG) // zu viele? Die schwächsten nehmen, dann wieder leicht → schwer sortieren
    auswahl = auswahl.sort((a, b) => a.box - b.box || a.pos - b.pos).slice(0, MAX_UEBUNG).sort((a, b) => a.pos - b.pos);
  sitzung = { art: 'uebung', registerNr: nr, titel: `Gezielt geübt: ${r.titel || r.name}`,
    liste: auswahl.map(x => ({ l: x.l, i: x.i, runde: 0 })), pos: 0, herzen: HERZEN, xp: 0, fehlerfreiZahl: 0 };
  aufgabeZeigen();
}

// Zweistufig statt confirm()-Dialog (der funktioniert nicht überall, z. B. nicht in der Link-Version)
function zuruecksetzen(knopf) {
  if (!knopf.dataset.sicher) {
    knopf.dataset.sicher = '1';
    knopf.textContent = 'Wirklich alles löschen (XP, Serie, Lektionen, Wiederholungen)? Zum Bestätigen nochmal klicken';
    return;
  }
  localStorage.removeItem(SPEICHER);
  fortschritt = { xp: 0, erledigt: {}, serie: 0, letzterTag: '', heuteDatum: '', heuteXp: 0, karten: {} };
  startseite();
}

// „Jetzt starten“: sanft zum Lernpfad hinunterscrollen und den Knoten der Lektion hervorheben.
// Öffnen muss man ihn selbst – so übt man gleich die Bedienung des Lernpfads.
function zurLektionGleiten(nr, sofort = false) {
  const knoten = document.querySelectorAll('.pfad .knoten')[nr];
  if (!knoten) return lektionOeffnen(nr);
  document.querySelector('.scroll-sperre')?.remove(); // Knopf gedrückt → Scroll-Sperre aufheben (sonst scrollt auch das Skript nicht)
  void getComputedStyle(document.documentElement).overflowY; // Browser die Freigabe sofort übernehmen lassen
  const sanft = !sofort && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  knoten.scrollIntoView({ behavior: sanft ? 'smooth' : 'instant', block: 'center' });
  document.querySelectorAll('.pfad .start-label').forEach(s => s.closest('.knoten') !== knoten && s.remove());
  if (!knoten.querySelector('.start-label')) knoten.insertAdjacentHTML('afterbegin', '<span class="start-label"></span>');
  knoten.querySelector('.start-label').textContent = 'Hier tippen!';
  knoten.classList.add('hinweis');
}

// Lektion öffnen und oben beginnen, mit kurzem Einblenden.
function lektionOeffnen(nr) {
  lektionWaehlen(nr);
  window.scrollTo({ top: 0, behavior: 'instant' });
  app.classList.remove('einblenden'); void app.offsetWidth; app.classList.add('einblenden');
}

// Neue Lektion: Wenn viel Wiederholung ansteht, erst dazu raten (langsamer, aber nachhaltiger Fortschritt)
function lektionWaehlen(nr) {
  const l = LEKTIONEN[nr];
  const faellig = faelligeKarten().length;
  if (fortschritt.erledigt[l.id] || faellig < SANFTE_GRENZE) return lektionStarten(nr);
  app.innerHTML = `
    <div class="abschluss">
      ${maskottchen('denkt')}
      <h2>Erst festigen?</h2>
      <p>Du hast <b>${faellig} fällige Wiederholungen</b>. Wenn du jetzt Neues lernst, verdrängt es das Alte.<br>
        Erst wiederholen, dann geht's mit <b>${l.titel}</b> weiter.</p>
      <div class="werte">
        <button class="gross" onclick="lektionStarten(${nr})">Trotzdem neue Lektion</button>
        <button class="gross haupt" onclick="wiederholungStarten()">🔁 Erst wiederholen</button>
      </div>
    </div>`;
}

// ============================================================
// 4. LERNKARTE (Theorie vor der Lektion, jederzeit über 📖 aufrufbar)
// ============================================================
function theorieHtml(l) {
  const t = l.theorie;
  return `
    <div class="lernkarte">
      <div class="lk-kopf"><span class="lk-symbol">${l.symbol}</span><div><small>${l.einheit}</small><h2>${l.titel}</h2></div></div>
      <section><h3>🤔 Wozu?</h3><p>${t.warum}</p></section>
      <section><h3>🧩 So ist sie aufgebaut</h3>
        <div class="syntax">${esc(t.syntax)}</div>
        <dl>${t.argumente.map(([k, v]) => `<dt><code>${esc(k)}</code></dt><dd>${v}</dd>`).join('')}</dl>
      </section>
      <section><h3>💡 Beispiel</h3>
        <div class="syntax">${esc(t.beispiel.formel)}</div><p>${t.beispiel.text}</p>
      </section>
      <section class="warnung"><h3>⚠️ Typische Fehler</h3><ul>${t.fehler.map(f => `<li>${f}</li>`).join('')}</ul></section>
      <section class="praxis"><h3>${BEISPIEL.praxisTitel}</h3><p>${t.praxis}</p></section>
    </div>`;
}

// Eine Sitzung ist eine Liste von Aufgaben: {l: Lektion, i: Aufgabennummer, runde: 0 = erstes Mal, 1+ = nochmal nach Fehler}
function lektionStarten(nr) {
  const l = LEKTIONEN[nr];
  sitzung = { art: 'lektion', nr, titel: l.titel, liste: l.aufgaben.map((a, i) => ({ l, i, runde: 0 })), pos: 0, herzen: HERZEN, xp: 0, fehlerfreiZahl: 0 };
  app.innerHTML = `
    <header class="lektionskopf">
      <button class="rund-knopf glas" onclick="startseite()" title="Zur Übersicht">✕</button>
      <div class="balken"><div style="width:0%"></div></div>
    </header>
    ${theorieHtml(l)}
    <footer class="aktionsleiste"><button class="haupt" onclick="aufgabeZeigen()">Los geht's →</button></footer>`;
}

function wiederholungStarten() {
  const faellig = faelligeKarten().slice(0, MAX_WIEDERHOLUNG);
  if (!faellig.length) return startseite();
  // leicht mischen, damit nicht immer dieselbe Reihenfolge kommt (Abrufen statt Wiedererkennen)
  for (let k = faellig.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [faellig[k], faellig[j]] = [faellig[j], faellig[k]]; }
  sitzung = { art: 'wiederholung', titel: 'Wiederholung', liste: faellig.map(k => ({ l: k.l, i: k.i, runde: 0 })), pos: 0, herzen: HERZEN, xp: 0, fehlerfreiZahl: 0 };
  aufgabeZeigen();
}

function theorieOeffnen() {
  const fenster = document.createElement('div');
  fenster.className = 'overlay';
  fenster.innerHTML = `<div class="overlay-box">${theorieHtml(aktuell().l)}
    <button class="gross haupt" onclick="this.closest('.overlay').remove()">Zurück zur Aufgabe</button></div>`;
  fenster.onclick = e => { if (e.target === fenster) fenster.remove(); };
  document.body.appendChild(fenster);
}

// ============================================================
// 5. AUFGABE
// ============================================================
let sitzung = null; // { art, nr, titel, liste, pos, herzen, xp, geloest, fehlversuche, loesungGesehen, fehlerfrei }
let anker = null, eingefuegt = ''; // für Klick / Shift+Klick in die Tabelle

const aktuell = () => sitzung.liste[sitzung.pos];
const aktuelleAufgabe = () => aktuell().l.aufgaben[aktuell().i];

function aufgabeZeigen() {
  const { liste, pos } = sitzung;
  const e = aktuell();
  const a = aktuelleAufgabe();
  const etikett = [
    sitzung.art === 'wiederholung' ? `<span class="etikett">🔁 ${e.l.titel}</span>` : '',
    sitzung.art === 'uebung' ? `<span class="etikett">🎯 ${e.l.titel}</span>` : '',
    e.runde > 0 ? '<span class="etikett nochmal">↺ Nochmal üben</span>' : '',
  ].join('');
  const dia = a.art === 'diagramm'; // Diagramm-Aufgabe: Bereich + Typ wählen statt Formel tippen
  Object.assign(sitzung, { geloest: false, fehlversuche: 0, loesungGesehen: false, typ: null });
  anker = null; eingefuegt = '';
  app.innerHTML = `
    <header class="lektionskopf">
      <button class="rund-knopf glas" onclick="startseite()" title="Lektion verlassen">✕</button>
      <div class="balken"><div style="width:${pos / liste.length * 100}%"></div></div>
      <button class="rund-knopf glas" onclick="theorieOeffnen()" title="Lernkarte öffnen">📖</button>
      <span class="herzen glas" id="herzen"></span>
    </header>
    <div class="aufgabenkarte">
      <div class="aufgaben-nr">Aufgabe ${pos + 1} von ${liste.length} ${etikett}</div>
      <p class="auftrag">${a.text}</p>
      <div class="formelleiste" id="formelleiste">
        <span class="zielzelle">${dia ? 'Daten' : a.ziel.split(':')[0]}</span>
        <span class="fx">${dia ? '▦' : 'fx'}</span>
        <input id="eingabe" autocomplete="off" spellcheck="false" placeholder="${dia ? 'Datenbereich, z. B. A1:B5' : '='}">
      </div>
      ${dia ? `<div class="typ-wahl" id="typwahl">${typKnoepfe()}</div>` : ''}
      <div id="tabelle"></div>
      ${dia ? '<div class="diagramm-buehne" id="diagramm"></div>' : ''}
      <p class="bedienhinweis">${dia
        ? 'Klick auf die erste Zelle, dann auf die letzte – das ist dein Datenbereich · Typ wählen · Enter prüft'
        : 'Klick auf eine Zelle fügt sie ein · Shift+Klick wählt einen Bereich · Enter prüft'}</p>
    </div>
    <div id="rueckmeldung"></div>
    <footer class="aktionsleiste" id="fuss">
      <button onclick="tippZeigen()">💡 Tipp</button>
      <button class="haupt" id="knopf" onclick="pruefen()">Prüfen</button>
    </footer>`;
  const feld = document.getElementById('eingabe');
  feld.addEventListener('input', () => { eingefuegt = ''; tabelleZeichnen(); }); // Live-Vorschau
  feld.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    e.preventDefault(); // verhindert, dass derselbe Tastendruck noch einen Knopf auslöst
    pruefen();          // 1. Enter = prüfen, 2. Enter = weiter
  });
  feld.focus();
  herzenZeigen();
  tabelleZeichnen();
}

function herzenZeigen() {
  document.getElementById('herzen').textContent = '❤️'.repeat(sitzung.herzen) + '🤍'.repeat(HERZEN - sitzung.herzen);
}

// Zeichnet die Mini-Tabelle. Zielzellen zeigen live das Ergebnis der getippten Formel.
function tabelleZeichnen(markierung = {}) {
  const a = aktuelleAufgabe();
  if (a.art === 'diagramm') return diagrammTabelle(markierung);
  const blatt = blattAus(a.tabelle);
  const ziele = zielZellen(a.ziel);
  const formel = document.getElementById('eingabe').value.trim();
  const live = formel.startsWith('=') && formel.length > 1 ? berechneZiele(formel, ziele, blatt) : {};
  const spalten = Math.max(...a.tabelle.map(z => z.length), ...ziele.map(z => z.spalte));
  const zeilen = Math.max(a.tabelle.length, ...ziele.map(z => z.zeile));
  // „Bedingte Formatierung“: Zeilen, in denen die Regel-Formel WAHR ergibt, leuchten live auf
  const hervor = new Set(a.hervorheben ? ziele.filter(z => live[z.ref]?.wert === true).map(z => z.zeile) : []);

  let html = '<table class="blatt"><tr><th class="ecke"></th>';
  for (let s = 1; s <= spalten; s++) html += `<th>${spaltenName(s)}</th>`;
  html += '</tr>';
  for (let z = 1; z <= zeilen; z++) {
    html += `<tr><th>${z}</th>`;
    for (let s = 1; s <= spalten; s++) {
      const ref = spaltenName(s) + z;
      const istZiel = ziele.some(k => k.ref === ref);
      // Datumszellen zeigen das Datum, rechnen aber mit der Zahl dahinter (wie in Excel)
      const inhalt = istZiel ? live[ref] : { wert: blatt.anzeige[ref] ?? blatt.werte[ref] ?? null };
      const klassen = [
        istZiel ? 'ziel' : '',
        markierung[ref] || '',
        z === 1 && typeof blatt.werte[ref] === 'string' ? 'kopf' : '',
        inhalt?.fehler ? 'fehlerwert' : '',
        typeof inhalt?.wert === 'number' || blatt.anzeige[ref] ? 'zahl' : '',
        hervor.has(z) ? 'hervor' : '',
      ].join(' ');
      html += `<td class="${klassen}" onclick="zelleKlicken('${ref}', event)">${esc(anzeigen(inhalt))}</td>`;
    }
    html += '</tr>';
  }
  document.getElementById('tabelle').innerHTML = html + '</table>';
}

// Klick auf eine Zelle fügt ihren Bezug ein, Shift+Klick macht daraus einen Bereich (A2:A11)
function zelleKlicken(ref, e) {
  if (sitzung.geloest) return;
  const feld = document.getElementById('eingabe');
  if (aktuelleAufgabe().art === 'diagramm') { // erster Klick = Anfang, zweiter Klick (oder Shift+Klick) = Ende des Bereichs
    const einzeln = /^\$?[A-Z]{1,2}\$?\d+$/i.test(feld.value.trim());
    if (anker && (e.shiftKey || einzeln) && ref !== anker) { feld.value = `${anker}:${ref}`; anker = null; }
    else { anker = ref; feld.value = ref; }
    feld.focus();
    return tabelleZeichnen();
  }
  let text = feld.value;
  if (!text.startsWith('=')) text = '=' + text;
  if (e.shiftKey && anker && eingefuegt && text.endsWith(eingefuegt)) {
    text = text.slice(0, -eingefuegt.length);
    eingefuegt = `${anker}:${ref}`;
  } else {
    anker = ref;
    eingefuegt = ref;
  }
  feld.value = text + eingefuegt;
  feld.focus();
  tabelleZeichnen();
}

function meldung(art, html) {
  const stimmung = { richtig: 'jubel', falsch: 'traurig', tipp: 'denkt', hinweis: 'denkt' }[art];
  document.getElementById('rueckmeldung').innerHTML =
    `<div class="meldung ${art}">${maskottchen(stimmung)}<div class="meldung-text">${html}</div></div>`;
  // Rückmeldung ganz ins Bild scrollen (sonst verdeckt die untere Leiste einen Teil)
  document.getElementById('rueckmeldung').firstElementChild?.scrollIntoView?.({ behavior: 'smooth', block: 'end' });
}
function tippZeigen() { if (!sitzung.geloest) meldung('tipp', '<b>💡 Tipp</b><br>' + aktuelleAufgabe().tipp); }
function wackeln() {
  const leiste = document.getElementById('formelleiste');
  leiste.classList.remove('wackeln');
  void leiste.offsetWidth; // Trick: Animation neu starten
  leiste.classList.add('wackeln');
}

// ============================================================
// 6. PRÜFEN
// ============================================================
function pruefen() {
  if (sitzung.geloest) return weiter();
  const a = aktuelleAufgabe();
  if (a.art === 'diagramm') return diagrammPruefen();
  const formel = document.getElementById('eingabe').value.trim();

  // Formale Fehler kosten kein Herz – das sind Lernhinweise
  if (!formel.startsWith('=')) return meldung('hinweis', '<b>Fast!</b> Jede Formel beginnt mit einem <code>=</code>. Ohne das Gleichheitszeichen hält Excel deine Eingabe für Text.');
  if (/\d\.\d/.test(formel.replace(/"[^"]*"/g, ''))) return meldung('hinweis', '<b>Fast!</b> Im deutschen Excel schreibst du Kommazahlen mit <b>Komma</b>: <code>0,5</code> statt <code>0.5</code>. Ein Punkt macht daraus ein Datum oder einen Fehler.');
  if (!enthaeltBezug(formel)) return meldung('hinweis', '<b>Nicht abtippen!</b> Rechne mit <b>Zellbezügen</b> (z. B. <code>B2</code>) statt mit Zahlen. Sonst rechnet Excel nicht mit, wenn sich die Daten ändern – und Tippfehler fallen nicht auf.');
  const fehlt = (a.muss || []).find(f => !enthaeltFunktion(formel, f));
  if (fehlt) return meldung('hinweis', `<b>Fast!</b> Hier geht es darum, die Funktion <code>${fehlt}</code> zu üben. Schau in die Lernkarte 📖, wenn du nicht weißt, wie sie funktioniert.`);

  // Ergebnis vergleichen: deine Formel vs. Musterlösung – in jeder Zielzelle
  const blatt = blattAus(a.tabelle);
  const ziele = zielZellen(a.ziel);
  const ist = berechneZiele(formel, ziele, blatt);
  const soll = berechneZiele(a.loesung, ziele, blatt);
  const falsch = ziele.filter(z => !gleich(ist[z.ref], soll[z.ref]));

  const markierung = {};
  ziele.forEach(z => { markierung[z.ref] = falsch.includes(z) ? 'falsch' : 'ok'; });
  tabelleZeichnen(markierung);

  if (!falsch.length) return richtig(formel, blatt, ziele, ist);

  // Falsch → Herz weg, aber hilfreiche Erklärung
  sitzung.herzen--;
  sitzung.fehlversuche++;
  herzenZeigen();
  wackeln();
  if (sitzung.herzen <= 0) return verloren();

  let text = ziele.length > 1 && falsch.length < ziele.length
    ? `<b>${falsch.length} von ${ziele.length} Zellen stimmen nicht.</b>`
    : '<b>Das Ergebnis stimmt noch nicht.</b>';
  const ersterFehler = falsch.map(z => ist[z.ref]).find(e => e.fehler);
  if (ersterFehler) text += `<br>Excel meldet <code>${ersterFehler.fehler}</code> – ${FEHLERTEXTE[ersterFehler.fehler] || ''}`;
  else text += `<br>Deine Formel ergibt in ${falsch[0].ref} <code>${esc(anzeigen(ist[falsch[0].ref]))}</code>. Gerechnet wurde: <code>${esc(einsetzen(verschieben(formel, falsch[0].zeile - ziele[0].zeile), blatt))}</code>`;
  const ohneText = formel.replace(/"[^"]*"/g, '');
  if (ohneText.includes(',') && ohneText.includes('(')) text += '<br>👉 Im deutschen Excel trennt man Argumente mit <b>;</b> (Semikolon), nicht mit Komma.';
  if (a.loesung.includes('$') && !formel.includes('$') && ziele.length > 1) text += '<br>👉 Schau dir die unteren Zellen an: Beim Kopieren ist ein Bezug „mitgewandert“, der fest bleiben sollte → <code>$</code>.';
  if (sitzung.fehlversuche >= 2) text += '<br><button class="klein" onclick="loesungZeigen()">Lösung zeigen</button>';
  meldung('falsch', text);
}

function richtig(formel, blatt, ziele, ist) {
  const erste = ziele[0];
  const rechenweg = `<div class="rechenweg"><small>So hat Excel in ${erste.ref} gerechnet</small>
      <code>${esc(formel)}</code> → <code>${esc(einsetzen(formel, blatt))}</code> → <b>${esc(anzeigen(ist[erste.ref]))}</b></div>`;
  const a = aktuelleAufgabe();
  geschafft(rechenweg + (a.kachel ? kachelHtml(a.kachel, ziele, ist, blatt) : ''));
}

// Gemeinsamer Erfolgs-Ablauf für Formel- und Diagramm-Aufgaben: XP, Karteikarte, Wiederholungsplan, Rückmeldung
function geschafft(oben) {
  const a = aktuelleAufgabe();
  sitzung.geloest = true;
  const xp = sitzung.loesungGesehen ? 0 : XP_PRO_AUFGABE;
  sitzung.xp += xp;
  // Karteikarte einsortieren
  const e = aktuell();
  sitzung.fehlerfrei = sitzung.fehlversuche === 0 && !sitzung.loesungGesehen;
  if (sitzung.fehlerfrei && e.runde === 0) sitzung.fehlerfreiZahl++; // zweite Anläufe zählen nicht als „auf Anhieb“
  const k = karteSpeichern(e.l, e.i, sitzung.fehlerfrei, e.runde);
  const tage = INTERVALLE[k.box];
  const tageText = `<b>${tage} ${tage === 1 ? 'Tag' : 'Tagen'}</b>`;
  const plan = sitzung.fehlerfrei
    ? (e.runde > 0
      ? '<p class="plan">🔁 Diesmal ohne Fehler, gut! Zur Sicherheit kommt die Aufgabe <b>morgen</b> nochmal.</p>'
      : `<p class="plan">🔁 Sitzt! Nächste Wiederholung in ${tageText} (Stufe ${k.box} von 5).</p>`)
    : `<p class="plan">🔁 Weil es nicht auf Anhieb geklappt hat, kommt diese Aufgabe ${e.runde < 2 ? '<b>am Ende dieser Runde nochmal</b> und ' : ''}<b>morgen</b> in der Wiederholung.</p>`;
  meldung('richtig', `<div class="richtig-kopf">✓ Richtig!${xp ? ` <span class="xp">+${xp} XP</span>` : ''}</div>
    ${oben}<p>${a.erklaerung}</p>${plan}`);
  document.getElementById('fuss').classList.add('geschafft');
  document.getElementById('knopf').textContent = 'Weiter →';
  document.getElementById('eingabe').readOnly = true; // Fokus bleibt im Feld: Enter führt zur nächsten Aufgabe
}

function loesungZeigen() {
  sitzung.loesungGesehen = true;
  const a = aktuelleAufgabe();
  document.getElementById('eingabe').value = a.art === 'diagramm' ? a.bereich : a.loesung;
  if (a.art === 'diagramm') typWaehlen(a.typ);
  tabelleZeichnen();
  meldung('tipp', '<b>So geht es.</b> Schau dir die Formel genau an – welcher Teil hat bei dir gefehlt? Dann klick auf <b>Prüfen</b> (gibt keine XP).');
}

function weiter() {
  const e = aktuell();
  // Fehler gemacht? Dann kommt die Aufgabe am Ende der Runde nochmal (höchstens 2-mal)
  if (!sitzung.fehlerfrei && e.runde < 2) sitzung.liste.push({ ...e, runde: e.runde + 1 });
  sitzung.pos++;
  if (sitzung.pos >= sitzung.liste.length) abschluss();
  else aufgabeZeigen();
}

// ============================================================
// 6b. DASHBOARD-KACHEL – zeigt das Ergebnis nach dem Lösen wie auf einem echten Bericht
// In einer Aufgabe: kachel: { titel, format: 'zahl'|'euro'|'prozent', einheit, trend: true (▲/▼),
//   zelle: welche Zielzelle (Standard: erste), liste: 'E' (Spalte mit Beschriftungen → alle Zielzellen als Mini-Balken) }
// ============================================================
const AMPEL = { 'grün': 'gruen', gelb: 'gelb', rot: 'rot' };
function kennzahl(v, k) {
  if (typeof v !== 'number') return esc(anzeigen({ wert: v }));
  const z = (x, d = 2) => x.toLocaleString('de-DE', { maximumFractionDigits: d });
  if (k.format === 'prozent') return `${v > 0 && k.trend ? '+' : ''}${z(v * 100, 1)} %`;
  if (k.format === 'euro') return `${z(v)} €`;
  return `${z(v)}${k.einheit ? ' ' + k.einheit : ''}`;
}
function kachelHtml(k, ziele, ist, blatt) {
  // Pfeil zeigt die Richtung; Farbe zeigt gut/schlecht (umgekehrt: z. B. Ausgaben über Budget = schlecht)
  const pfeil = v => k.trend && typeof v === 'number' && v !== 0
    ? `<em class="${(v > 0) !== !!k.umgekehrt ? 'hoch' : 'runter'}">${v > 0 ? '▲' : '▼'}</em>` : '';
  const punkt = v => typeof v === 'string' && AMPEL[v.toLowerCase()] ? `<span class="ampel-punkt ${AMPEL[v.toLowerCase()]}"></span>` : '';
  if (k.liste) { // mehrere Zielzellen → kleine Balkenliste mit Beschriftung
    const zeilen = ziele.map(z => ({ name: anzeigen({ wert: zellwert(blatt, k.liste + z.zeile) }), v: ist[z.ref]?.wert }));
    const max = Math.max(...zeilen.map(x => typeof x.v === 'number' ? Math.abs(x.v) : 0), 1e-9);
    return `<div class="kachel"><small>📟 ${k.titel}</small>
      ${zeilen.map(x => `<div class="kachel-zeile"><span>${esc(x.name)}</span>
        <span class="kachel-spur">${typeof x.v === 'number' ? `<i class="${k.trend && (k.umgekehrt ? x.v > 0 : x.v < 0) ? 'neg' : ''}" style="width:${Math.abs(x.v) / max * 100}%"></i>` : punkt(x.v)}</span>
        <b>${kennzahl(x.v, k)} ${pfeil(x.v)}</b></div>`).join('')}</div>`;
  }
  const v = ist[k.zelle || ziele[0].ref]?.wert;
  return `<div class="kachel"><small>📟 ${k.titel}</small>
    <div class="kachel-wert">${punkt(v)}${kennzahl(v, k)} ${pfeil(v)}</div>
    ${k.unter ? `<span class="kachel-unter">${k.unter}</span>` : ''}</div>`;
}

// ============================================================
// 6c. DIAGRAMM-AUFGABEN – Datenbereich markieren + Diagrammtyp wählen, die App zeichnet live (SVG)
// Aufgabe: { art: 'diagramm', text, tabelle, bereich: 'A1:B5' (mit Überschrift), typ, tipp, erklaerung }
// Der Bereich zählt auch ohne die Überschriftenzeile (Excel braucht sie nur für die Legende).
// ============================================================
const DIAGRAMMTYPEN = {
  saeule: { name: 'Säulen', wort: 'Säulendiagramm', wann: 'vergleicht Werte <b>weniger Kategorien</b> nebeneinander, z. B. Gruppen, Filialen oder ein paar Monate.' },
  balken: { name: 'Balken', wort: 'Balkendiagramm', wann: 'ist ein liegendes Säulendiagramm: ideal für <b>Ranglisten</b> und <b>lange Beschriftungen</b>.' },
  linie:  { name: 'Linie', wort: 'Liniendiagramm', wann: 'zeigt eine <b>Entwicklung über die Zeit</b>: Trends und Verläufe über viele Zeitpunkte.' },
  kreis:  { name: 'Kreis', wort: 'Kreisdiagramm', wann: 'zeigt <b>Anteile an einem Ganzen</b>: wenige Stücke, die zusammen 100 % ergeben, und nur eine Datenreihe.' },
  punkt:  { name: 'Punkt (XY)', wort: 'Punktdiagramm', wann: 'zeigt den <b>Zusammenhang zweier Zahlenspalten</b>: Jeder Punkt ist ein Fall mit einem x- und einem y-Wert.' },
};
const TYP_ICONS = {
  saeule: '<path d="M4 20V11h4v9zM10 20V5h4v15zM16 20v-7h4v7z"/>',
  balken: '<path d="M3 4h12v4H3zM3 10h18v4H3zM3 16h8v4H3z"/>',
  linie: '<path d="M3 18l5-6 4 3 8-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  kreis: '<path d="M11 3.1A9 9 0 1 0 20.9 13H11z"/><path d="M13 1.2V11h9.8A9.8 9.8 0 0 0 13 1.2z" opacity=".5"/>',
  punkt: '<circle cx="5" cy="18" r="2"/><circle cx="9" cy="13" r="2"/><circle cx="13" cy="15" r="2"/><circle cx="16" cy="8" r="2"/><circle cx="20" cy="5" r="2"/>',
};
const FARBEN = ['#16a34a', '#7c3aed', '#f59e0b', '#0ea5e9', '#e5484d', '#0d9488', '#db2777', '#64748b', '#a16207', '#4f46e5'];

function typKnoepfe() {
  return Object.entries(DIAGRAMMTYPEN).map(([id, t]) => `<button class="typ-knopf" data-typ="${id}" onclick="typWaehlen('${id}')">
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${TYP_ICONS[id]}</svg>${t.name}</button>`).join('');
}
function typWaehlen(id) {
  if (sitzung.geloest) return;
  sitzung.typ = id;
  document.querySelectorAll('.typ-knopf').forEach(k => { k.classList.remove('ok', 'falsch'); k.classList.toggle('an', k.dataset.typ === id); });
  tabelleZeichnen();
  document.getElementById('eingabe').focus();
}

// "b5:a1" → { s1:1, s2:2, z1:1, z2:5 } (immer oben links → unten rechts), sonst null
function bereichLesen(t) {
  const m = String(t || '').trim().replace(/^=/, '').match(/^\$?([A-Z]{1,2})\$?(\d+)(?::\$?([A-Z]{1,2})\$?(\d+))?$/i);
  if (!m) return null;
  const s1 = spaltenNummer(m[1].toUpperCase()), z1 = +m[2];
  const s2 = m[3] ? spaltenNummer(m[3].toUpperCase()) : s1, z2 = m[4] ? +m[4] : z1;
  return { s1: Math.min(s1, s2), s2: Math.max(s1, s2), z1: Math.min(z1, z2), z2: Math.max(z1, z2) };
}
const bereichText = r => `${spaltenName(r.s1)}${r.z1}:${spaltenName(r.s2)}${r.z2}`;
function bereichPasst(r, soll) { // mit oder ohne Überschriftenzeile
  return !!r && r.s1 === soll.s1 && r.s2 === soll.s2 && r.z2 === soll.z2 && (r.z1 === soll.z1 || r.z1 === soll.z1 + 1);
}

// Bereich → Beschriftungen (erste Spalte, wenn sie Text enthält) + Datenreihen (Zahlenspalten, Name aus der Überschrift)
function diagrammDaten(r, blatt) {
  const w = (z, s) => blatt.werte[spaltenName(s) + z] ?? null;
  const zeilen = [], spalten = [];
  for (let z = r.z1; z <= r.z2; z++) zeilen.push(z);
  for (let s = r.s1; s <= r.s2; s++) spalten.push(s);
  const istText = v => typeof v === 'string' && v !== '';
  const kopf = zeilen.length > 1 && spalten.some(s => istText(w(r.z1, s))) && spalten.every(s => w(r.z1, s) === null || istText(w(r.z1, s)));
  const daten = kopf ? zeilen.slice(1) : zeilen;
  const beschriftet = spalten.length > 1 && daten.some(z => istText(w(z, r.s1)));
  const wertSpalten = beschriftet ? spalten.slice(1) : spalten;
  return {
    kategorien: daten.map((z, i) => beschriftet ? String(anzeigen({ wert: blatt.anzeige[spaltenName(r.s1) + z] ?? w(z, r.s1) })) : String(i + 1)),
    reihen: wertSpalten.map((s, i) => ({
      name: kopf ? String(w(r.z1, s) ?? '') : `Reihe ${i + 1}`,
      werte: daten.map(z => typeof w(z, s) === 'number' ? w(z, s) : null),
    })),
  };
}

function schoeneSkala(min, max, mitNull = true) { // „runde“ Achse: 0, 20, 40 …
  if (mitNull) { min = Math.min(0, min); max = Math.max(0, max); }
  if (min === max) { max += 1; min -= mitNull ? 0 : 1; }
  const roh = (max - min) / 4, p = 10 ** Math.floor(Math.log10(roh)), f = roh / p;
  const schritt = (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p;
  const lo = Math.floor(min / schritt + 1e-9) * schritt, hi = Math.ceil(max / schritt - 1e-9) * schritt;
  const ticks = [];
  for (let t = lo; t <= hi + schritt / 2; t += schritt) ticks.push(+t.toFixed(10));
  return { lo, hi, ticks };
}
const kuerzen = (t, n) => (t.length > n ? t.slice(0, Math.max(1, n - 1)) + '…' : t);
const zahlKurz = v => v.toLocaleString('de-DE', { maximumFractionDigits: 2 });
const svgText = (x, y, t, klasse = '', anker = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anker}" class="${klasse}">${esc(t)}</text>`;

function diagrammSvg(typ, d) {
  const leer = t => `<div class="dg-leer">${t}</div>`;
  const alle = d.reihen.flatMap(r => r.werte).filter(v => v !== null);
  if (!alle.length) return leer('Im markierten Bereich stehen keine Zahlen – also gibt es nichts zu zeichnen.');
  const n = d.kategorien.length, m = d.reihen.length;
  const farbe = j => FARBEN[j % FARBEN.length];
  let W = 560, H = 280, svg = '';
  const legende = m > 1 && typ !== 'kreis' && typ !== 'punkt'
    ? `<div class="dg-legende">${d.reihen.map((r, j) => `<span><i style="background:${farbe(j)}"></i>${esc(r.name)}</span>`).join('')}</div>` : '';

  if (typ === 'saeule' || typ === 'linie') {
    const L = 50, R = 14, T = 16, B = 42, w = W - L - R, h = H - T - B;
    const sk = schoeneSkala(Math.min(...alle), Math.max(...alle));
    const y = v => T + h - (v - sk.lo) / (sk.hi - sk.lo) * h;
    sk.ticks.forEach(t => { svg += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" class="dg-gitter"/>` + svgText(L - 6, y(t) + 4, zahlKurz(t), 'dg-achse', 'end'); });
    const band = w / n, jeder = Math.ceil(n / 12);
    const xMitte = i => typ === 'linie' ? L + (n === 1 ? w / 2 : band / 2 + i * band) : L + i * band + band / 2;
    d.kategorien.forEach((k, i) => { if (i % jeder === 0) svg += svgText(xMitte(i), H - B + 18, kuerzen(k, Math.max(3, Math.floor(band * jeder / 7))), 'dg-achse'); });
    if (typ === 'saeule') {
      const bw = band * 0.72 / m;
      d.reihen.forEach((r, j) => r.werte.forEach((v, i) => {
        if (v === null) return;
        const x = L + i * band + band * 0.14 + j * bw, y0 = y(Math.max(v, 0)), y1 = y(Math.min(v, 0));
        svg += `<rect x="${x.toFixed(1)}" y="${y0.toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${Math.max(1, y1 - y0).toFixed(1)}" rx="3" fill="${farbe(j)}"><title>${esc(d.kategorien[i])}: ${zahlKurz(v)}</title></rect>`;
        if (n * m <= 14) svg += svgText(x + bw / 2 - 1, y0 - 5, zahlKurz(v), 'dg-wert');
      }));
    } else {
      d.reihen.forEach((r, j) => {
        const punkte = r.werte.map((v, i) => v === null ? null : [xMitte(i), y(v)]).filter(Boolean);
        svg += `<polyline points="${punkte.map(p => p.map(q => q.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${farbe(j)}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
        punkte.forEach(p => { svg += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.6" fill="${farbe(j)}"/>`; });
      });
    }
    svg += `<line x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}" class="dg-achslinie"/>`;
  } else if (typ === 'balken') {
    H = Math.max(180, 40 + n * m * 22 + n * 8);
    const L = 196, R = 40, T = 10, B = 28, w = W - L - R, h = H - T - B;
    const sk = schoeneSkala(Math.min(...alle), Math.max(...alle));
    const x = v => L + (v - sk.lo) / (sk.hi - sk.lo) * w;
    sk.ticks.forEach(t => { svg += `<line y1="${T}" y2="${H - B}" x1="${x(t)}" x2="${x(t)}" class="dg-gitter"/>` + svgText(x(t), H - B + 16, zahlKurz(t), 'dg-achse'); });
    const band = h / n, bh = band * 0.74 / m;
    d.kategorien.forEach((k, i) => { svg += svgText(L - 8, T + i * band + band / 2 + 4, kuerzen(k, 30), 'dg-achse', 'end'); });
    d.reihen.forEach((r, j) => r.werte.forEach((v, i) => {
      if (v === null) return;
      const yy = T + i * band + band * 0.13 + j * bh, x0 = x(Math.min(v, 0)), x1 = x(Math.max(v, 0));
      svg += `<rect x="${x0.toFixed(1)}" y="${yy.toFixed(1)}" width="${Math.max(1, x1 - x0).toFixed(1)}" height="${(bh - 2).toFixed(1)}" rx="3" fill="${farbe(j)}"><title>${esc(d.kategorien[i])}: ${zahlKurz(v)}</title></rect>`;
      svg += svgText(x1 + 5, yy + bh / 2 + 3, zahlKurz(v), 'dg-wert', 'start');
    }));
    svg += `<line y1="${T}" y2="${H - B}" x1="${x(0)}" x2="${x(0)}" class="dg-achslinie"/>`;
  } else if (typ === 'kreis') {
    const r0 = d.reihen[0], teile = r0.werte.map((v, i) => ({ v, k: d.kategorien[i], i })).filter(t => t.v !== null && t.v > 0);
    if (!teile.length) return leer('Ein Kreis braucht positive Zahlen.');
    const summe = teile.reduce((s, t) => s + t.v, 0), cx = 140, cy = H / 2, rad = 112;
    let winkel = -Math.PI / 2;
    teile.forEach((t, j) => {
      const anteil = t.v / summe, w2 = winkel + anteil * 2 * Math.PI;
      const p = a => `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`;
      svg += anteil > 0.9999
        ? `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${farbe(j)}"/>`
        : `<path d="M${cx},${cy} L${p(winkel)} A${rad},${rad} 0 ${anteil > 0.5 ? 1 : 0} 1 ${p(w2)} Z" fill="${farbe(j)}" class="dg-stueck"><title>${esc(t.k)}: ${zahlKurz(t.v)}</title></path>`;
      if (anteil >= 0.06) { const mi = (winkel + w2) / 2; svg += svgText(cx + rad * 0.62 * Math.cos(mi), cy + rad * 0.62 * Math.sin(mi) + 4, `${Math.round(anteil * 100)} %`, 'dg-kreiswert'); }
      const ly = 30 + j * Math.min(24, (H - 40) / teile.length);
      svg += `<rect x="290" y="${ly - 10}" width="12" height="12" rx="3" fill="${farbe(j)}"/>` + svgText(308, ly, `${kuerzen(t.k, 18)} · ${zahlKurz(t.v)}`, 'dg-achse', 'start');
      winkel = w2;
    });
    if (m > 1) svg += svgText(W - 8, H - 8, `Kreis zeigt nur die erste Reihe (${r0.name})`, 'dg-hinweis', 'end');
  } else if (typ === 'punkt') {
    if (m < 2) return leer('Ein Punktdiagramm braucht <b>zwei Zahlenspalten</b>: eine für x, eine für y.');
    const xs = d.reihen[0].werte, ys = d.reihen[1].werte;
    const paare = xs.map((v, i) => [v, ys[i]]).filter(([a, b]) => a !== null && b !== null);
    if (!paare.length) return leer('Keine vollständigen x/y-Paare im Bereich.');
    const L = 54, R = 16, T = 14, B = 46, w = W - L - R, h = H - T - B;
    const sx = schoeneSkala(Math.min(...paare.map(p => p[0])), Math.max(...paare.map(p => p[0])), false);
    const sy = schoeneSkala(Math.min(...paare.map(p => p[1])), Math.max(...paare.map(p => p[1])), false);
    const x = v => L + (v - sx.lo) / (sx.hi - sx.lo) * w, y = v => T + h - (v - sy.lo) / (sy.hi - sy.lo) * h;
    sy.ticks.forEach(t => { svg += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" class="dg-gitter"/>` + svgText(L - 6, y(t) + 4, zahlKurz(t), 'dg-achse', 'end'); });
    sx.ticks.forEach(t => { svg += svgText(x(t), H - B + 16, zahlKurz(t), 'dg-achse'); });
    paare.forEach(([a, b]) => { svg += `<circle cx="${x(a).toFixed(1)}" cy="${y(b).toFixed(1)}" r="5" fill="${farbe(0)}" fill-opacity=".8"><title>${zahlKurz(a)} | ${zahlKurz(b)}</title></circle>`; });
    svg += svgText(L + w / 2, H - 8, `x: ${d.reihen[0].name}`, 'dg-achstitel');
    svg += `<text x="14" y="${T + h / 2}" transform="rotate(-90 14 ${T + h / 2})" text-anchor="middle" class="dg-achstitel">y: ${esc(d.reihen[1].name)}</text>`;
    if (m > 2) svg += svgText(W - 8, T + 10, `nur die ersten zwei Zahlenspalten`, 'dg-hinweis', 'end');
  }
  return `<svg viewBox="0 0 ${W} ${H}" class="diagramm-svg" role="img" aria-label="${DIAGRAMMTYPEN[typ].wort}">${svg}</svg>${legende}`;
}

// Tabelle der Diagramm-Aufgabe: markierter Bereich wird hervorgehoben, darunter das Live-Diagramm
function diagrammTabelle(markierung = {}) {
  const a = aktuelleAufgabe();
  const blatt = blattAus(a.tabelle);
  const r = bereichLesen(document.getElementById('eingabe').value);
  const spalten = Math.max(...a.tabelle.map(z => z.length)), zeilen = a.tabelle.length;
  let html = '<table class="blatt"><tr><th class="ecke"></th>';
  for (let s = 1; s <= spalten; s++) html += `<th>${spaltenName(s)}</th>`;
  html += '</tr>';
  for (let z = 1; z <= zeilen; z++) {
    html += `<tr><th>${z}</th>`;
    for (let s = 1; s <= spalten; s++) {
      const ref = spaltenName(s) + z;
      const drin = r && z >= r.z1 && z <= r.z2 && s >= r.s1 && s <= r.s2;
      const w = blatt.anzeige[ref] ?? blatt.werte[ref] ?? null;
      const klassen = [
        drin ? `auswahl ${markierung.bereich || ''}` : '',
        ref === anker ? 'anker' : '',
        z === 1 && typeof blatt.werte[ref] === 'string' ? 'kopf' : '',
        typeof blatt.werte[ref] === 'number' ? 'zahl' : '',
      ].join(' ');
      html += `<td class="${klassen}" onclick="zelleKlicken('${ref}', event)">${esc(anzeigen({ wert: w }))}</td>`;
    }
    html += '</tr>';
  }
  document.getElementById('tabelle').innerHTML = html + '</table>';
  const buehne = document.getElementById('diagramm');
  const typ = sitzung.typ;
  buehne.innerHTML = r && typ
    ? `<div class="dg-titel">${DIAGRAMMTYPEN[typ].wort} aus <code>${bereichText(r)}</code></div>${diagrammSvg(typ, diagrammDaten(r, blatt))}`
    : `<div class="dg-leer">${r ? '✓' : '①'} Datenbereich in der Tabelle markieren${r ? ` (<code>${bereichText(r)}</code>)` : ''}<br>
        ${typ ? '✓' : '②'} Diagrammtyp wählen${typ ? ` (${DIAGRAMMTYPEN[typ].name})` : ''}<br>
        <small>Dann erscheint hier sofort dein Diagramm – wie in Excel nach <b>Einfügen → Diagramm</b>.</small></div>`;
}

function diagrammPruefen() {
  const a = aktuelleAufgabe();
  const eingabe = document.getElementById('eingabe').value.trim();
  const r = bereichLesen(eingabe);
  // Formale Fehler kosten kein Herz
  if (!eingabe) return meldung('hinweis', '<b>Erst die Daten:</b> Klick in der Tabelle auf die erste Zelle (oben links) und dann auf die letzte (unten rechts). In Excel ziehst du dafür mit gedrückter Maustaste über den Bereich.');
  if (!r) return meldung('hinweis', '<b>Fast!</b> Ein Bereich sieht so aus: <code>A1:B5</code> – erste Zelle, Doppelpunkt, letzte Zelle.');
  if (r.s1 === r.s2 && r.z1 === r.z2) return meldung('hinweis', '<b>Nur eine Zelle?</b> Ein Diagramm braucht einen ganzen Bereich. Klick noch auf die letzte Zelle.');
  if (!sitzung.typ) return meldung('hinweis', '<b>Fast!</b> Wähle noch einen <b>Diagrammtyp</b> über der Tabelle.');

  const soll = bereichLesen(a.bereich);
  const bereichOk = bereichPasst(r, soll), typOk = sitzung.typ === a.typ;
  tabelleZeichnen({ bereich: bereichOk ? 'ok' : 'falsch' });
  document.querySelectorAll('.typ-knopf.an').forEach(k => k.classList.add(typOk ? 'ok' : 'falsch'));
  if (bereichOk && typOk) return geschafft(`<div class="rechenweg"><small>Dein Diagramm</small>
    <b>${DIAGRAMMTYPEN[a.typ].wort}</b> aus <code>${bereichText(r)}</code></div>`);

  sitzung.herzen--;
  sitzung.fehlversuche++;
  herzenZeigen();
  wackeln();
  if (sitzung.herzen <= 0) return verloren();
  let text = bereichOk ? '<b>Die Daten stimmen, aber der Diagrammtyp passt nicht.</b>'
    : typOk ? '<b>Der Typ passt, aber der Datenbereich stimmt noch nicht.</b>'
    : '<b>Datenbereich und Diagrammtyp passen beide noch nicht.</b>';
  if (!bereichOk) text += '<br>' + bereichHinweis(r, soll, blattAus(a.tabelle));
  if (!typOk) text += `<br>👉 Ein <b>${DIAGRAMMTYPEN[sitzung.typ].wort}</b> ${DIAGRAMMTYPEN[sitzung.typ].wann} Frag dich: Geht es hier um einen <b>Vergleich</b>, eine <b>Entwicklung</b>, <b>Anteile</b> oder einen <b>Zusammenhang</b>?`;
  if (sitzung.fehlversuche >= 2) text += '<br><button class="klein" onclick="loesungZeigen()">Lösung zeigen</button>';
  meldung('falsch', text);
}

// Was ist am markierten Bereich zu viel oder zu wenig? (Zeilen werden über ihre Beschriftung benannt)
function bereichHinweis(r, soll, blatt) {
  const name = z => { const v = zellwert(blatt, spaltenName(soll.s1) + z); return v === null ? '' : ` („${esc(anzeigen({ wert: v }))}“)`; };
  const kopf = s => { const v = zellwert(blatt, spaltenName(s) + soll.z1); return typeof v === 'string' ? ` („${esc(v)}“)` : ''; };
  const teile = [];
  for (let s = r.s1; s <= r.s2; s++) if (s < soll.s1 || s > soll.s2) teile.push(`Spalte <b>${spaltenName(s)}</b>${kopf(s)} gehört nicht in dieses Diagramm.`);
  for (let s = soll.s1; s <= soll.s2; s++) if (s < r.s1 || s > r.s2) teile.push(`Es fehlt Spalte <b>${spaltenName(s)}</b>${kopf(s)}.`);
  for (let z = r.z1; z <= r.z2; z++) if (z < soll.z1 || z > soll.z2) {
    const summe = /gesamt|summe|total/i.test(name(z));
    teile.push(`Zeile <b>${z}</b>${name(z)} gehört nicht dazu.${summe ? ' Eine <b>Summenzeile</b> wäre ein riesiger Extra-Balken bzw. ein halber Kuchen und verfälscht das ganze Diagramm.' : ''}`);
  }
  const fehlt = [];
  for (let z = soll.z1 + 1; z <= soll.z2; z++) if (z < r.z1 || z > r.z2) fehlt.push(z);
  if (fehlt.length) teile.push(`Es fehlen Daten: Zeile <b>${fehlt.length > 1 ? `${fehlt[0]}–${fehlt[fehlt.length - 1]}` : fehlt[0]}</b>.`);
  return `Dein Bereich: <code>${bereichText(r)}</code>. ${teile.join(' ') || 'Schau dir das Diagramm unten an: Was fehlt, was ist zu viel?'}`;
}

// ============================================================
// 7. LEKTIONSENDE
// ============================================================
// Verdiente XP der Sitzung gutschreiben (auch wenn die Herzen ausgehen – richtig gelöst ist richtig gelöst)
function xpGutschreiben() {
  const heute = tag();
  if (fortschritt.heuteDatum !== heute) { fortschritt.heuteDatum = heute; fortschritt.heuteXp = 0; }
  fortschritt.xp += sitzung.xp;
  fortschritt.heuteXp += sitzung.xp;
  sitzung.xp = 0; // nicht doppelt zählen
}

function abschluss() {
  const heute = tag();
  if (fortschritt.letzterTag !== heute) {
    fortschritt.serie = fortschritt.letzterTag === tag(-1) ? fortschritt.serie + 1 : 1;
    fortschritt.letzterTag = heute;
  }
  const verdient = sitzung.xp;
  xpGutschreiben();
  sitzung.xp = verdient; // für die Anzeige unten
  if (sitzung.art === 'lektion') fortschritt.erledigt[LEKTIONEN[sitzung.nr].id] = true;
  sichern();

  const perfekt = sitzung.herzen === HERZEN;
  const ersteRunde = sitzung.liste.filter(e => e.runde === 0).length;
  const nochFaellig = faelligeKarten().length;
  app.innerHTML = `
    <div class="abschluss">
      ${maskottchen('jubel')}
      <h2>${perfekt ? '🏆 Perfekt – ohne Fehler!' : { lektion: '🎉 Lektion geschafft!', wiederholung: '🎉 Wiederholung geschafft!', uebung: '🎉 Übung geschafft!' }[sitzung.art]}</h2>
      <p>${sitzung.titel}<br><small>${sitzung.fehlerfreiZahl} von ${ersteRunde} Aufgaben auf Anhieb richtig.
        ${sitzung.fehlerfreiZahl < ersteRunde ? 'Die anderen kommen morgen wieder.' : ''}</small></p>
      <div class="werte">
        <div><small>XP</small>⭐ +${sitzung.xp}</div>
        <div><small>Serie</small>🔥 ${fortschritt.serie}</div>
        <div><small>Herzen</small>❤️ ${sitzung.herzen}/${HERZEN}</div>
      </div>
      ${heuteXp() >= TAGESZIEL ? '<p class="tagesziel-geschafft">🎯 Tagesziel erreicht!</p>' : ''}
      <div class="werte">
        ${nochFaellig ? `<button class="gross" onclick="wiederholungStarten()">🔁 Weiter wiederholen (${nochFaellig})</button>` : ''}
        ${sitzung.art === 'uebung' ? '<button class="gross" onclick="registerSeite()">📚 Zurück zum Register</button>' : ''}
        <button class="gross haupt" onclick="startseite()">Weiter</button>
      </div>
    </div>`;
  konfetti();
}

function verloren() {
  const verdient = sitzung.xp;
  xpGutschreiben();
  sichern();
  app.innerHTML = `
    <div class="abschluss">
      ${maskottchen('traurig')}
      <h2>Keine Herzen mehr</h2>
      <p>Kein Problem – Fehler gehören zum Lernen.<br>Lies dir die Lernkarte nochmal durch und versuch es erneut.
        ${verdient ? `<br><small>Deine ${verdient} XP aus dieser Runde bleiben dir.</small>` : ''}</p>
      <div class="werte">
        <button class="gross" onclick="startseite()">Zur Übersicht</button>
        <button class="gross haupt" onclick="${{ lektion: `lektionStarten(${sitzung.nr})`, wiederholung: 'wiederholungStarten()', uebung: `uebungStarten(${sitzung.registerNr})` }[sitzung.art]}">Nochmal</button>
      </div>
    </div>`;
}

// Startlektion per Link, z. B. formel-pfad.de/app/?lektion=1 (Knopf auf der Website).
// Schon VOR dem ersten Zeichnen auswerten: dann gibt es keinen Willkommensbildschirm mit zweitem Startknopf –
// die App beginnt direkt am Lernpfad, der Knoten trägt „Hier tippen!“.
const linkLektion = (() => {
  const nr = parseInt(new URLSearchParams(location.search).get('lektion'), 10);
  if (!(nr >= 1 && nr <= LEKTIONEN.length)) return -1;
  history.replaceState(null, '', location.pathname); // Parameter entfernen, damit Neuladen normal startet
  // Einstufung überspringt Lektionen: der empfohlene Knoten und alle davor werden freigeschaltet.
  if (nr - 1 > (fortschritt.einstieg || 0)) { fortschritt.einstieg = nr - 1; sichern(); }
  // Wer schon weiter ist (z. B. beim zweiten Besuch), landet bei seiner nächsten Lektion.
  return Math.max(nr - 1, LEKTIONEN.findIndex(l => !fortschritt.erledigt[l.id]));
})();
if (linkLektion >= 0) document.documentElement.classList.add('link-start'); // CSS: keine Scroll-Sperre, kurz unsichtbar

startseite();

// Erst wenn alle Skripte geladen sind: ohne Animation
// zum Knoten springen und die Seite einblenden – der Nutzer sieht nur den Lernpfad, nie den Startbildschirm.
if (linkLektion >= 0) addEventListener('DOMContentLoaded', () => {
  zurLektionGleiten(linkLektion, true);
  document.documentElement.classList.remove('link-start');
  app.classList.add('einblenden');
});
