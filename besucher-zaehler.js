(function () {
  'use strict';

  /* =====================================================================
     1. VARIABLEN & KONFIGURATION (alles gesammelt am Anfang)
     ===================================================================== */
  var skriptTag = document.currentScript || document.querySelector('script[src*="besucher-zaehler.js"]');
  var zielId = (skriptTag && skriptTag.getAttribute('data-target')) || 'zaehler-anzeige';
  var namespace = (skriptTag && skriptTag.getAttribute('data-namespace')) || 'hsswfauna';
  var key = (skriptTag && skriptTag.getAttribute('data-key')) || 'startseite';
  var basisUrl = (skriptTag && skriptTag.getAttribute('data-base-url')) || 'https://abacus.jasoncameron.dev';
  var autorParam = (skriptTag && skriptTag.getAttribute('data-author-param')) || 'ich_bin_der_autor';
  var geheimerSchluessel = (skriptTag && skriptTag.getAttribute('data-author-secret')) || 'geheim123';

  var eigeneBesucheKey = 'eigener_besuch_ignorieren';
  var besuchGezaehltKey = 'in_diesem_besuch_gezaehlt';

  var anzeigeEl = null;
  var urlParameter = null;
  var eigeneBesucheIgnorieren = false;
  var bereitsInDiesemBesuchGezaehlt = false;
  var sollZaehlen = false;
  var endpoint = '';

  /* =====================================================================
     2. HILFSFUNKTIONEN FÜR SPEICHER (sicher gegen Blockaden)
     ===================================================================== */
  function leseSpeicher(speicher, schluessel) {
    try {
      return speicher.getItem(schluessel);
    } catch (err) {
      return null;
    }
  }

  function schreibeSpeicher(speicher, schluessel, wert) {
    try {
      speicher.setItem(schluessel, wert);
      return true;
    } catch (err) {
      return false;
    }
  }

  /* =====================================================================
     3. ZÄHLER-ABLAUF STARTEN
     ===================================================================== */
  function initZaehler() {
    anzeigeEl = document.getElementById(zielId);
    if (!anzeigeEl) return;

    // Schritt A: Prüfen, ob in der URL der geheime Autor-Schlüssel steckt.
    // Falls ja, wird dieser Browser dauerhaft im localStorage ausgenommen.
    urlParameter = new URLSearchParams(window.location.search);
    if (urlParameter.get(autorParam) === geheimerSchluessel) {
      schreibeSpeicher(localStorage, eigeneBesucheKey, 'true');
    }

    eigeneBesucheIgnorieren = leseSpeicher(localStorage, eigeneBesucheKey) === 'true';

    // Schritt B: sessionStorage gilt nur für den aktuellen Tab/Besuch.
    // So zählt ein einfaches Neu Laden (F5) nicht sofort doppelt.
    bereitsInDiesemBesuchGezaehlt = leseSpeicher(sessionStorage, besuchGezaehltKey) === 'true';

    // Schritt C: Nur hochzählen (/hit), wenn es kein eigener Besuch ist
    // und in diesem Tab noch nicht gezählt wurde.
    sollZaehlen = !eigeneBesucheIgnorieren && !bereitsInDiesemBesuchGezaehlt;
    endpoint = sollZaehlen
      ? basisUrl + '/hit/' + encodeURIComponent(namespace) + '/' + encodeURIComponent(key)
      : basisUrl + '/get/' + encodeURIComponent(namespace) + '/' + encodeURIComponent(key);

    // Schritt D: Anfrage absenden und Ergebnis anzeigen.
    fetch(endpoint)
      .then(function (antwort) {
        if (!antwort.ok) {
          throw new Error('HTTP-Fehler: ' + antwort.status);
        }
        return antwort.json();
      })
      .then(function (daten) {
        anzeigeEl.textContent = (daten && daten.value !== undefined) ? daten.value : '–';
        if (sollZaehlen) {
          schreibeSpeicher(sessionStorage, besuchGezaehltKey, 'true');
        }
      })
      .catch(function (fehler) {
        // Bei Adblocker, Offline-Modus oder Ausfall des Dienstes sauber abfangen
        console.warn('Zähler-Anfrage fehlgeschlagen:', fehler);
        anzeigeEl.textContent = '–';
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initZaehler);
  } else {
    initZaehler();
  }
})();

