// fenster.js – macht aus der Web-App eine echte Mac-App.
// Geschrieben in "JavaScript for Automation" (JXA): macOS kann damit direkt Apples
// Bausteine (Cocoa) ansprechen – ein Fenster (NSWindow) mit eingebautem Browser (WKWebView).
// Wird von bauen.sh in eine .app verwandelt.

ObjC.import('Cocoa');
ObjC.import('WebKit');

function run() {
  const app = $.NSApplication.sharedApplication;
  app.setActivationPolicy(0); // 0 = normale App mit Dock-Symbol

  // Fenster: Titelleiste + schließen + minimieren + Größe ändern (1 + 2 + 4 + 8)
  const rahmen = $.NSMakeRect(0, 0, 1150, 860);
  const fenster = $.NSWindow.alloc.initWithContentRectStyleMaskBackingDefer(rahmen, 15, 2, false);
  fenster.title = 'Formel-Pfad';
  fenster.minSize = $.NSMakeSize(420, 600);
  fenster.releasedWhenClosed = false;

  // Eingebauter Browser, der die App-Dateien aus dem App-Paket lädt
  const browser = $.WKWebView.alloc.initWithFrameConfiguration(rahmen, $.WKWebViewConfiguration.alloc.init);
  browser.autoresizingMask = 18; // passt sich der Fenstergröße an (Breite 2 + Höhe 16)
  const ordner = $.NSBundle.mainBundle.resourcePath.js + '/web';
  browser.loadFileURLAllowingReadAccessToURL(
    $.NSURL.fileURLWithPath(ordner + '/index.html'),
    $.NSURL.fileURLWithPath(ordner)
  );

  fenster.contentView = browser;
  fenster.center;
  fenster.setFrameAutosaveName('FormelPfadFenster'); // merkt sich Position und Größe
  fenster.makeKeyAndOrderFront(null);
  app.activateIgnoringOtherApps(true);

  // Global merken, damit das Fenster nicht vom Speicher aufgeräumt wird
  globalThis.fenster = fenster;
  globalThis.browser = browser;
}

// Klick auf das Dock-Symbol bei geschlossenem Fenster → Fenster wieder zeigen
function reopen() {
  if (globalThis.fenster) globalThis.fenster.makeKeyAndOrderFront(null);
}
