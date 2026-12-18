window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // BIENEN-EINSTELLUNGEN
    // ==========================================
    const BIENE_GROESSE = 126;  // 46       // Größe in Pixeln
    const BIENE_TEMPO = 55;   // 125       // Flottes Summ-Tempo
    const BIENE_PANIK_TEMPO = 230;    // 430 Blitzschnelles Davonsummen
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.biene-fluegel-links { transform-origin: 45px 46px; animation: bieneSchwirrenLinks 0.05s infinite alternate; }',
        '.biene-fluegel-rechts { transform-origin: 55px 46px; animation: bieneSchwirrenRechts 0.05s infinite alternate; }',
        '.panik .biene-fluegel-links, .panik .biene-fluegel-rechts { animation-duration: 0.025s; }',
        '@keyframes bieneSchwirrenLinks { from { transform: rotate(-18deg) scaleX(1); } to { transform: rotate(18deg) scaleX(0.65); } }',
        '@keyframes bieneSchwirrenRechts { from { transform: rotate(18deg) scaleX(1); } to { transform: rotate(-18deg) scaleX(0.65); } }'
    ].join('\n');
    document.head.appendChild(style);

    const bieneSvg = [
        '<svg viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(3px 6px 4px rgba(0,0,0,0.22));">',
        '  <!-- Kleiner Stachel hinten -->',
        '  <polygon points="50,86 47,76 53,76" fill="#1e293b" />',
        '  <!-- Kleine Beinchen -->',
        '  <g stroke="#1e293b" stroke-width="2.2" stroke-linecap="round">',
        '    <line x1="40" y1="45" x2="31" y2="39" /><line x1="60" y1="45" x2="69" y2="39" />',
        '    <line x1="38" y1="56" x2="29" y2="58" /><line x1="62" y1="56" x2="71" y2="58" />',
        '    <line x1="41" y1="67" x2="33" y2="74" /><line x1="59" y1="67" x2="67" y2="74" />',
        '  </g>',
        '  <!-- Rundlicher, gelb-schwarz gestreifter Bienenkörper -->',
        '  <ellipse cx="50" cy="56" rx="15" ry="21" fill="#facc15" stroke="#1e293b" stroke-width="2.2" />',
        '  <!-- Schwarze Bienenstreifen -->',
        '  <path d="M 36 49 Q 50 53, 64 49" stroke="#1e293b" stroke-width="4.5" fill="none" />',
        '  <path d="M 35 58 Q 50 62, 65 58" stroke="#1e293b" stroke-width="4.5" fill="none" />',
        '  <path d="M 38 67 Q 50 71, 62 67" stroke="#1e293b" stroke-width="4" fill="none" />',
        '  <!-- Durchscheinende, schwirrende Flügel -->',
        '  <g class="biene-fluegel-links">',
        '    <ellipse cx="26" cy="48" rx="19" ry="9" transform="rotate(-18 26 48)" fill="rgba(224, 242, 254, 0.82)" stroke="#38bdf8" stroke-width="1.5" />',
        '  </g>',
        '  <g class="biene-fluegel-rechts">',
        '    <ellipse cx="74" cy="48" rx="19" ry="9" transform="rotate(18 74 48)" fill="rgba(224, 242, 254, 0.82)" stroke="#38bdf8" stroke-width="1.5" />',
        '  </g>',
        '  <!-- Fühler -->',
        '  <path d="M 46 25 Q 40 13, 34 11 M 54 25 Q 60 13, 66 11" stroke="#1e293b" stroke-width="2" fill="none" stroke-linecap="round" />',
        '  <circle cx="34" cy="11" r="2" fill="#1e293b" />',
        '  <circle cx="66" cy="11" r="2" fill="#1e293b" />',
        '  <!-- Niedlicher Bienenkopf mit goldenem Haarschopf & großen Augen -->',
        '  <circle cx="50" cy="31" r="10.5" fill="#fde047" stroke="#1e293b" stroke-width="2" />',
        '  <!-- Kleiner gelber Haarschopf -->',
        '  <path d="M 46 22 Q 50 15, 54 22" fill="#facc15" stroke="#1e293b" stroke-width="1.6" />',
        '  <!-- Große Kulleraugen -->',
        '  <circle cx="45.5" cy="28" r="2.8" fill="#1e293b" />',
        '  <circle cx="54.5" cy="28" r="2.8" fill="#1e293b" />',
        '  <circle cx="44.8" cy="27.2" r="1" fill="#ffffff" />',
        '  <circle cx="53.8" cy="27.2" r="1" fill="#ffffff" />',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Buchholzbiene',
        groesse: BIENE_GROESSE,
        tempo: BIENE_TEMPO,
        panikTempo: BIENE_PANIK_TEMPO,
        svg: bieneSvg
    });
})();

