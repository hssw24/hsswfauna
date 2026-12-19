window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // WEISSE KATZE – EINSTELLUNGEN
    // ==========================================
    const KATZE_GROESSE = 74;
    const KATZE_TEMPO = 60;
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.katze-weiss-body { width: 100%; height: 100%; transform-origin: 50px 85px; transition: transform 0.2s ease-out; }',
        '.laeuft .katze-weiss-body { animation: katzeWSchleichen 0.48s infinite alternate ease-in-out; }',
        '.laeuft .katze-w-bein-1 { animation: katzeWSchritt 0.48s infinite alternate ease-in-out; transform-origin: 50px 66px; }',
        '.laeuft .katze-w-bein-2 { animation: katzeWSchritt 0.48s infinite alternate-reverse ease-in-out; transform-origin: 50px 66px; }',
        '.katze-w-schwanz { transform-origin: 24px 56px; animation: katzeWSchwanz 1.3s infinite alternate ease-in-out; }',
        '.katze-w-schnurrt .katze-weiss-body { transform: scaleY(1.14) scaleX(0.94); }',
        '.katze-w-text { opacity: 0; font-family: system-ui, sans-serif; font-weight: 700; font-size: 12px; fill: #d97706; }',
        '.katze-w-schnurrt .katze-w-text { animation: schnurrFlug 1s ease-out forwards; }',
        '@keyframes katzeWSchleichen { from { transform: translateY(0px); } to { transform: translateY(-2px); } }',
        '@keyframes katzeWSchritt { from { transform: rotate(-14deg); } to { transform: rotate(14deg); } }',
        '@keyframes katzeWSchwanz { from { transform: rotate(-12deg); } to { transform: rotate(14deg); } }',
        '@keyframes schnurrFlug { 0% { opacity: 1; transform: translate(0, 0); } 100% { opacity: 0; transform: translate(8px, -20px); } }'
    ].join('\n');
    document.head.appendChild(style);

    const katzeWeissSvg = [
        '<svg class="katze-w-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.22));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="katze-weiss-body">',
        '      <!-- DUNKLER BUNTER SCHWANZ (Schildpatt / Calico: Dunkelbraun, Schwarz & Rostorange) -->',
        '      <g class="katze-w-schwanz">',
        '        <!-- Dunkelbraune Basis -->',
        '        <path d="M 24 56 C 10 52, 8 30, 18 22 C 22 19, 25 23, 21 27 C 15 33, 17 48, 26 52" fill="none" stroke="#291d18" stroke-width="5.2" stroke-linecap="round" />',
        '        <!-- Rostrote und schwarze Farbbänder im Schwanz -->',
        '        <path d="M 15 47 C 11 41, 11 33, 14 27" fill="none" stroke="#c2410c" stroke-width="5.2" stroke-linecap="round" />',
        '        <path d="M 15 31 C 16 26, 18 23, 21 24" fill="none" stroke="#18181b" stroke-width="5.2" stroke-linecap="round" />',
        '      </g>',
        '      <!-- Hintere weiße Beine -->',
        '      <g class="katze-w-bein-2" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.4">',
        '        <rect x="28" y="64" width="6" height="24" rx="3" />',
        '        <rect x="58" y="64" width="6" height="24" rx="3" />',
        '      </g>',
        '      <!-- Schneeweißer Katzenkörper -->',
        '      <path d="M 22 58 C 24 46, 46 45, 68 48 C 72 52, 70 64, 62 66 C 46 68, 26 68, 22 58 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6" />',
        '      <!-- Vordere weiße Beine -->',
        '      <g class="katze-w-bein-1" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4">',
        '        <rect x="24" y="65" width="6.5" height="24" rx="3.2" />',
        '        <rect x="54" y="65" width="6.5" height="24" rx="3.2" />',
        '      </g>',
        '      <!-- Weißer Katzenkopf mit buntem Ohr-Fleck & bernsteinfarbenen Augen -->',
        '      <g>',
        '        <!-- Linkes Ohr mit dunklem Calico-Fleck -->',
        '        <polygon points="62,28 64,14 72,24" fill="#291d18" stroke="#94a3b8" stroke-width="1.2" />',
        '        <polygon points="64,14 68,19 63,21" fill="#c2410c" />',
        '        <!-- Rechtes weißes Ohr -->',
        '        <polygon points="74,25 81,14 83,28" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4" />',
        '        <polygon points="76,24 80,17 81,25" fill="#fbcfe8" />',
        '        <circle cx="73" cy="34" r="12" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6" />',
        '        <!-- Bernsteinfarbene Augen -->',
        '        <ellipse cx="70" cy="33" rx="2.4" ry="2.8" fill="#f59e0b" />',
        '        <ellipse cx="79" cy="33" rx="2.4" ry="2.8" fill="#f59e0b" />',
        '        <ellipse cx="70" cy="33" rx="0.8" ry="2.2" fill="#18181b" />',
        '        <ellipse cx="79" cy="33" rx="0.8" ry="2.2" fill="#18181b" />',
        '        <!-- Rosa Näschen & Schnurrhaare -->',
        '        <polygon points="75,37 77,37 76,39" fill="#f472b6" />',
        '        <path d="M 70 38 L 58 36 M 70 40 L 59 42 M 81 38 L 92 36 M 81 40 L 91 42" stroke="#94a3b8" stroke-width="1" stroke-linecap="round" />',
        '      </g>',
        '      <text class="katze-w-text" x="76" y="16">Schnurr~</text>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Weiße Glückskatze',
        groesse: KATZE_GROESSE,
        tempo: KATZE_TEMPO,
        panikTempo: KATZE_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: katzeWeissSvg
    });

    function behandleKatzeWKlick(event) {
        const svg = event.target.closest('.katze-w-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('katze-w-schnurrt')) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.classList.add('katze-w-schnurrt');
        setTimeout(function() { krabbler.classList.remove('katze-w-schnurrt'); }, 1050);
    }

    document.addEventListener('mousedown', behandleKatzeWKlick, true);
    document.addEventListener('touchstart', behandleKatzeWKlick, { capture: true, passive: false });
})();

