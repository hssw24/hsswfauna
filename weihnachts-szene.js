(function () {
  'use strict';

/* weihnachts-szene.js und binde ihn einfach vor dem schließenden </body>-Tag ein:

<script
  src="weihnachts-szene.js"
  data-button-text="Weihnachtsszene anzeigen"
  data-title="Frohe Weihnachten"
  data-auto-button="true">
</script>

(Optional: Wenn du einen eigenen Button auf deiner Seite nutzen willst, setze data-auto-button="false" und rufe per Klick einfach window.oeffneWeihnachtsSzene() auf.)


*/
  /* =====================================================================
     1. VARIABLEN & KONFIGURATION (alles gesammelt am Anfang)
     ===================================================================== */
  var skriptTag = document.currentScript || document.querySelector('script[src*="weihnachts-szene.js"]');
  var buttonText = (skriptTag && skriptTag.getAttribute('data-button-text')) || 'Weihnachtsszene anzeigen';
  var titelText = (skriptTag && skriptTag.getAttribute('data-title')) || 'Frohe Weihnachten';
  var autoButton = (skriptTag && skriptTag.getAttribute('data-auto-button')) !== 'false';

  var styleId = 'wx-szene-styles';
  var overlayId = 'wx-szene-overlay';
  var toggleBtnId = 'wx-szene-open-btn';

  var overlayEl = null;
  var lichtButtonEl = null;
  var lichtKetteGruppeEl = null;
  var lichterAn = true;

  /* Positionen der Lichterketten-Lämpchen [x, y, animationDelayInSekunden] */
  var lichterKoordinaten = [
    [48, 68, 0.0], [72, 92, 0.4], [105, 112, 0.9], [142, 126, 0.2],
    [182, 132, 0.7], [220, 126, 1.1], [258, 112, 0.3], [292, 92, 0.8],
    [312, 68, 0.5], [60, 148, 1.0], [95, 178, 0.1], [135, 198, 0.6],
    [180, 206, 1.2], [225, 198, 0.4], [265, 178, 0.9], [300, 148, 0.2],
    [52, 232, 0.7], [110, 250, 0.3], [180, 258, 1.1], [250, 250, 0.5],
    [308, 232, 0.8]
  ];

  /* =====================================================================
     2. CSS DYNAMISCH EINFÜGEN (iPhone-optimiert, ohne transform/drop-shadow)
     ===================================================================== */
  function stylesEinfuegen() {
    if (document.getElementById(styleId)) return;

    var style = document.createElement('style');
    style.id = styleId;
    style.textContent = [
      '#' + toggleBtnId + ' {',
      '  appearance: none;',
      '  -webkit-appearance: none;',
      '  -webkit-tap-highlight-color: transparent;',
      '  background: linear-gradient(135deg, #b91c1c, #7f1d1d);',
      '  color: #fef3c7;',
      '  border: 1px solid #f59e0b;',
      '  border-radius: 999px;',
      '  padding: 12px 22px;',
      '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;',
      '  font-size: 16px;',
      '  font-weight: 600;',
      '  cursor: pointer;',
      '  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);',
      '  touch-action: manipulation;',
      '}',

      '#' + overlayId + ' {',
      '  position: fixed;',
      '  inset: 0;',
      '  z-index: 99999;',
      '  display: none;',
      '  flex-direction: column;',
      '  align-items: center;',
      '  justify-content: center;',
      '  background: radial-gradient(circle at top, #1e1b4b 0%, #09090b 72%);',
      '  height: 100vh;',
      '  height: 100dvh;',
      '  padding: max(14px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(14px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));',
      '  box-sizing: border-box;',
      '  overflow: hidden;',
      '  -webkit-tap-highlight-color: transparent;',
      '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;',
      '}',

      '#' + overlayId + '.is-open {',
      '  display: flex;',
      '}',

      '.wx-toolbar {',
      '  width: 100%;',
      '  max-width: 420px;',
      '  display: flex;',
      '  justify-content: space-between;',
      '  align-items: center;',
      '  gap: 10px;',
      '  margin-bottom: 10px;',
      '}',

      '.wx-title {',
      '  color: #fde68a;',
      '  font-size: 16px;',
      '  font-weight: 600;',
      '  margin: 0;',
      '}',

      '.wx-controls {',
      '  display: flex;',
      '  gap: 8px;',
      '}',

      '.wx-btn {',
      '  appearance: none;',
      '  -webkit-appearance: none;',
      '  border: 1px solid rgba(253, 230, 138, 0.45);',
      '  background: rgba(30, 27, 75, 0.85);',
      '  color: #fef3c7;',
      '  border-radius: 999px;',
      '  padding: 8px 14px;',
      '  font-size: 14px;',
      '  font-weight: 600;',
      '  cursor: pointer;',
      '  touch-action: manipulation;',
      '}',

      '.wx-stage {',
      '  width: 100%;',
      '  max-width: 420px;',
      '  max-height: calc(100dvh - 86px);',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  border-radius: 18px;',
      '  overflow: hidden;',
      '  border: 1px solid rgba(253, 230, 138, 0.25);',
      '  background: #14121d;',
      '  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.65);',
      '}',

      '.wx-stage svg {',
      '  width: 100%;',
      '  height: auto;',
      '  max-height: calc(100dvh - 88px);',
      '  display: block;',
      '}',

      /* Ruhige, kräftige Flacker-Animationen NUR über opacity (kein transform!) */
      '@keyframes wxFlickerLeft {',
      '  0%   { opacity: 0.95; }',
      '  18%  { opacity: 0.58; }',
      '  34%  { opacity: 1.00; }',
      '  52%  { opacity: 0.66; }',
      '  71%  { opacity: 0.92; }',
      '  86%  { opacity: 0.54; }',
      '  100% { opacity: 0.95; }',
      '}',

      '@keyframes wxFlickerRight {',
      '  0%   { opacity: 0.72; }',
      '  22%  { opacity: 1.00; }',
      '  41%  { opacity: 0.52; }',
      '  60%  { opacity: 0.94; }',
      '  79%  { opacity: 0.60; }',
      '  100% { opacity: 0.72; }',
      '}',

      '@keyframes wxTwinkle {',
      '  0%   { opacity: 0.28; }',
      '  35%  { opacity: 1.00; }',
      '  65%  { opacity: 0.42; }',
      '  100% { opacity: 0.28; }',
      '}',

      '.wx-flame-left  { animation: wxFlickerLeft 1.9s infinite ease-in-out; }',
      '.wx-flame-right { animation: wxFlickerRight 2.3s infinite ease-in-out; }',
      '.wx-bulb        { animation: wxTwinkle 2.4s infinite ease-in-out; }',

      '.wx-lights-off .wx-lights-layer {',
      '  opacity: 0.08;',
      '}',
      '.wx-lights-off .wx-flame-left,',
      '.wx-lights-off .wx-flame-right,',
      '.wx-lights-off .wx-bulb {',
      '  animation: none;',
      '  opacity: 0.12;',
      '}',

      /* Respektiert iOS-Einstellung "Bewegung reduzieren" */
      '@media (prefers-reduced-motion: reduce) {',
      '  .wx-flame-left, .wx-flame-right, .wx-bulb {',
      '    animation: none;',
      '    opacity: 0.95;',
      '  }',
      '}'
    ].join('\n');

    document.head.appendChild(style);
  }

  /* =====================================================================
     3. SZENE ALS SVG AUFBAUEN (inkl. statischer Glow-Gradients für iPhone)
     ===================================================================== */
  function erstelleLichterMarkup() {
    var teile = [];
    for (var i = 0; i < lichterKoordinaten.length; i++) {
      var punkt = lichterKoordinaten[i];
      var x = punkt[0];
      var y = punkt[1];
      var delay = punkt[2];
      teile.push(
        '<g class="wx-bulb" style="animation-delay:' + delay + 's">' +
          '<circle cx="' + x + '" cy="' + y + '" r="10" fill="url(#wxWarmGlow)" />' +
          '<circle cx="' + x + '" cy="' + y + '" r="2.8" fill="#fef08a" />' +
        '</g>'
      );
    }
    return teile.join('');
  }

  function erstelleOverlay() {
    if (document.getElementById(overlayId)) return;

    var overlay = document.createElement('div');
    overlay.id = overlayId;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');

    overlay.innerHTML = [
      '<div class="wx-toolbar">',
      '  <p class="wx-title">' + titelText + '</p>',
      '  <div class="wx-controls">',
      '    <button type="button" class="wx-btn" id="wx-szene-licht-btn">Lichter aus</button>',
      '    <button type="button" class="wx-btn" id="wx-szene-close-btn">Schließen</button>',
      '  </div>',
      '</div>',
      '<div class="wx-stage">',
      '  <svg viewBox="0 0 360 480" xmlns="http://www.w3.org/2000/svg" aria-label="Weihnachtliche Dekoszene">',
      '    <defs>',
      '      <linearGradient id="wxCurtain" x1="0" y1="0" x2="0" y2="1">',
      '        <stop offset="0%" stop-color="#f3efe6" />',
      '        <stop offset="100%" stop-color="#cfc7b8" />',
      '      </linearGradient>',
      '      <radialGradient id="wxWarmGlow" cx="50%" cy="50%" r="50%">',
      '        <stop offset="0%" stop-color="#fde047" stop-opacity="0.95" />',
      '        <stop offset="45%" stop-color="#f59e0b" stop-opacity="0.35" />',
      '        <stop offset="100%" stop-color="#f59e0b" stop-opacity="0" />',
      '      </radialGradient>',
      '      <radialGradient id="wxCandleGlow" cx="50%" cy="50%" r="50%">',
      '        <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95" />',
      '        <stop offset="35%" stop-color="#fb923c" stop-opacity="0.45" />',
      '        <stop offset="100%" stop-color="#fb923c" stop-opacity="0" />',
      '      </radialGradient>',
      '    </defs>',

      '    <!-- Hintergrund-Vorhang & Tisch -->',
      '    <rect x="0" y="0" width="360" height="480" fill="#231f1b" />',
      '    <path d="M24,42 Q180,14 336,42 L346,355 L14,355 Z" fill="url(#wxCurtain)" opacity="0.9" />',
      '    <rect x="0" y="295" width="360" height="185" fill="#d8cfc0" />',
      '    <rect x="0" y="295" width="360" height="14" fill="#e9e2d5" />',

      '    <!-- Girlande oben -->',
      '    <path d="M36,64 Q180,165 324,64" fill="none" stroke="#e5e7eb" stroke-width="11" stroke-linecap="round" opacity="0.72" />',
      '    <path d="M36,64 Q180,165 324,64" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="4 6" />',

      '    <!-- Kleiner roter Weihnachtsbaum als Anhänger -->',
      '    <g transform="translate(180,68)">',
      '      <polygon points="0,-16 -11,4 11,4" fill="#b91c1c" />',
      '      <polygon points="0,-6 -14,16 14,16" fill="#991b1b" />',
      '      <circle cx="0" cy="-19" r="4" fill="#facc15" />',
      '    </g>',

      '    <!-- Linke Kerze -->',
      '    <g>',
      '      <rect x="52" y="216" width="12" height="72" rx="3" fill="#ca8a04" />',
      '      <line x1="58" y1="210" x2="58" y2="216" stroke="#1f2937" stroke-width="2" />',
      '      <g class="wx-lights-layer wx-flame-left">',
      '        <circle cx="58" cy="204" r="24" fill="url(#wxCandleGlow)" />',
      '        <ellipse cx="58" cy="203" rx="4.5" ry="9" fill="#fef08a" />',
      '        <ellipse cx="58" cy="205" rx="2.5" ry="5" fill="#f97316" />',
      '      </g>',
      '    </g>',

      '    <!-- Rechte Kerze -->',
      '    <g>',
      '      <rect x="296" y="216" width="12" height="72" rx="3" fill="#ca8a04" />',
      '      <line x1="302" y1="210" x2="302" y2="216" stroke="#1f2937" stroke-width="2" />',
      '      <g class="wx-lights-layer wx-flame-right">',
      '        <circle cx="302" cy="204" r="24" fill="url(#wxCandleGlow)" />',
      '        <ellipse cx="302" cy="203" rx="4.5" ry="9" fill="#fef08a" />',
      '        <ellipse cx="302" cy="205" rx="2.5" ry="5" fill="#f97316" />',
      '      </g>',
      '    </g>',

      '    <!-- Kleines beleuchtetes Holzhaus links -->',
      '    <g transform="translate(26,315)">',
      '      <polygon points="0,34 42,0 84,34" fill="#9a3412" />',
      '      <rect x="8" y="34" width="68" height="48" fill="#d97706" rx="2" />',
      '      <rect x="20" y="48" width="16" height="16" fill="#fef08a" class="wx-lights-layer" />',
      '      <rect x="48" y="48" width="16" height="16" fill="#fef08a" class="wx-lights-layer" />',
      '    </g>',

      '    <!-- Drei kleine Häuschen in der Mitte -->',
      '    <g transform="translate(132,332)">',
      '      <polygon points="0,20 20,4 40,20" fill="#9a3412" />',
      '      <rect x="4" y="20" width="32" height="28" fill="#b45309" />',
      '      <rect x="14" y="28" width="12" height="12" fill="#fde047" class="wx-lights-layer" />',
      '    </g>',
      '    <g transform="translate(182,324)">',
      '      <polygon points="0,22 22,2 44,22" fill="#7c2d12" />',
      '      <rect x="4" y="22" width="36" height="34" fill="#d97706" />',
      '      <rect x="15" y="32" width="14" height="14" fill="#fef08a" class="wx-lights-layer" />',
      '    </g>',

      '    <!-- Kleiner Schlitten rechts -->',
      '    <g transform="translate(248,318)">',
      '      <path d="M4,46 L68,46 Q82,46 84,32" fill="none" stroke="#b45309" stroke-width="5" stroke-linecap="round" />',
      '      <path d="M12,40 L12,18 Q26,28 52,22 L72,10 L76,40 Z" fill="#991b1b" />',
      '    </g>',

      '    <!-- Lichterkette (antippbar zum Ein-/Ausschalten) -->',
      '    <g id="wx-lichterkette-gruppe" class="wx-lights-layer" style="cursor:pointer">',
      '      ' + erstelleLichterMarkup(),
      '    </g>',
      '  </svg>',
      '</div>'
    ].join('');

    document.body.appendChild(overlay);

    overlayEl = overlay;
    lichtButtonEl = document.getElementById('wx-szene-licht-btn');
    lichtKetteGruppeEl = document.getElementById('wx-lichterkette-gruppe');

    /* Events verknüpfen */
    document.getElementById('wx-szene-close-btn').addEventListener('click', schliesseSzene);
    lichtButtonEl.addEventListener('click', schalteLichterUm);
    lichtKetteGruppeEl.addEventListener('click', schalteLichterUm);

    /* Klick auf dunklen Hintergrund schließt die Szene */
    overlayEl.addEventListener('click', function (event) {
      if (event.target === overlayEl) {
        schliesseSzene();
      }
    });
  }

  /* =====================================================================
     4. STEUERFUNKTIONEN (Öffnen, Schließen, Lichter umschalten)
     ===================================================================== */
  function oeffneSzene() {
    if (!overlayEl) erstelleOverlay();
    overlayEl.classList.add('is-open');
    document.documentElement.style.overflow = 'hidden';
  }

  function schliesseSzene() {
    if (!overlayEl) return;
    overlayEl.classList.remove('is-open');
    document.documentElement.style.overflow = '';
  }

  function schalteLichterUm() {
    if (!overlayEl || !lichtButtonEl) return;
    lichterAn = !lichterAn;
    overlayEl.classList.toggle('wx-lights-off', !lichterAn);
    lichtButtonEl.textContent = lichterAn ? 'Lichter aus' : 'Lichter an';
  }

  /* =====================================================================
     5. INITIALISIERUNG & GLOBALE FUNKTIONEN
     ===================================================================== */
  function init() {
    stylesEinfuegen();

    if (autoButton && !document.getElementById(toggleBtnId)) {
      var btn = document.createElement('button');
      btn.id = toggleBtnId;
      btn.type = 'button';
      btn.textContent = buttonText;
      btn.addEventListener('click', oeffneSzene);

      if (skriptTag && skriptTag.parentNode) {
        skriptTag.parentNode.insertBefore(btn, skriptTag);
      } else {
        document.body.appendChild(btn);
      }
    }

    /* Für eigene Buttons auf der Host-Seite global verfügbar machen */
    window.oeffneWeihnachtsSzene = oeffneSzene;
    window.schliesseWeihnachtsSzene = schliesseSzene;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

