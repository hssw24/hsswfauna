window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // GÄNSE-EINSTELLUNGEN
    // ==========================================
    const GAENSE_ANZAHL = 3;          // Kleiner Gänsetrupp (1 = Einzelgans, 3 = Watschel-Truppe)
    const GANS_GROESSE = 72;
    const GANS_TEMPO = 56;
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.gans-body { width: 100%; height: 100%; transform-origin: 50px 88px; }',
        '.laeuft .gans-body { animation: gansWatscheln 0.42s infinite alternate ease-in-out; }',
        '.laeuft .gans-fuss-1 { animation: gansFuss 0.42s infinite alternate ease-in-out; transform-origin: 46px 68px; }',
        '.laeuft .gans-fuss-2 { animation: gansFuss 0.42s infinite alternate-reverse ease-in-out; transform-origin: 54px 68px; }',
        '.gans-fluegel { transform-origin: 48px 54px; transition: transform 0.2s; }',
        /* Schnattern & Flügelschlagen beim Antippen */
        '.gans-schnattert .gans-fluegel { animation: gansFluegelSchlag 0.16s infinite alternate ease-in-out; }',
        '.gans-text { opacity: 0; font-family: system-ui, sans-serif; font-weight: 800; font-size: 12px; fill: #ea580c; }',
        '.gans-schnattert .gans-text { animation: gansRuf 1.1s ease-out forwards; }',
        '@keyframes gansWatscheln { from { transform: rotate(-5deg); } to { transform: rotate(5deg); } }',
        '@keyframes gansFuss { from { transform: rotate(-18deg); } to { transform: rotate(18deg); } }',
        '@keyframes gansFluegelSchlag { from { transform: rotate(-8deg) scaleY(1); } to { transform: rotate(-38deg) scaleY(1.25); } }',
        '@keyframes gansRuf { 0% { opacity: 1; transform: translate(0, 0); } 100% { opacity: 0; transform: translate(8px, -22px); } }'
    ].join('\n');
    document.head.appendChild(style);

    const gansSvg = [
        '<svg class="gans-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.22));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="gans-body">',
        '      <!-- Orangene Paddelfüße -->',
        '      <g class="gans-fuss-2" stroke="#ea580c" stroke-width="2.6" fill="#f97316" stroke-linecap="round">',
        '        <line x1="52" y1="66" x2="54" y2="86" />',
        '        <polygon points="52,86 62,88 50,89" />',
        '      </g>',
        '      <g class="gans-fuss-1" stroke="#f97316" stroke-width="2.8" fill="#fb923c" stroke-linecap="round">',
        '        <line x1="45" y1="66" x2="43" y2="87" />',
        '        <polygon points="41,87 52,89 40,90" />',
        '      </g>',
        '      <!-- Rundlicher weißer Gänsekörper & langer Hals -->',
        '      <path d="M 20 56 C 24 46, 48 46, 60 50 C 64 40, 62 24, 66 18 L 76 20 C 73 30, 74 48, 68 62 C 58 70, 28 70, 20 56 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6" stroke-linejoin="round" />',
        '      <!-- Flügel an der Seite -->',
        '      <path class="gans-fluegel" d="M 32 54 C 42 48, 56 50, 60 58 C 50 63, 36 62, 32 54 Z" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.4" />',
        '      <!-- Gänsekopf, Auge & kräftiger orangener Schnabel -->',
        '      <circle cx="71" cy="19" r="7" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" />',
        '      <polygon points="77,17 91,20 77,23" fill="#f97316" stroke="#c2410c" stroke-width="1.2" stroke-linejoin="round" />',
        '      <circle cx="72" cy="17.5" r="1.8" fill="#18181b" />',
        '      <text class="gans-text" x="74" y="11">Schnatter!</text>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Gänsetrupp',
        anzahl: GAENSE_ANZAHL,
        groesse: GANS_GROESSE,
        tempo: GANS_TEMPO,
        panikTempo: GANS_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: gansSvg
    });

    function behandleGansKlick(event) {
        const svg = event.target.closest('.gans-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('gans-schnattert')) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.classList.add('gans-schnattert');
        setTimeout(function() { krabbler.classList.remove('gans-schnattert'); }, 1150);
    }

    document.addEventListener('mousedown', behandleGansKlick, true);
    document.addEventListener('touchstart', behandleGansKlick, { capture: true, passive: false });
})();

