window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // SCHWARZE KATZE – EINSTELLUNGEN
    // ==========================================
    const KATZE_GROESSE = 74;
    const KATZE_TEMPO = 64;
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.katze-schwarz-body { width: 100%; height: 100%; transform-origin: 50px 85px; transition: transform 0.2s ease-out; }',
        '.laeuft .katze-schwarz-body { animation: katzeSchleichen 0.45s infinite alternate ease-in-out; }',
        '.laeuft .katze-s-bein-1 { animation: katzeSchritt 0.45s infinite alternate ease-in-out; transform-origin: 50px 66px; }',
        '.laeuft .katze-s-bein-2 { animation: katzeSchritt 0.45s infinite alternate-reverse ease-in-out; transform-origin: 50px 66px; }',
        '.katze-s-schwanz { transform-origin: 24px 56px; animation: katzeSchwanz 1.4s infinite alternate ease-in-out; }',
        /* Katzenbuckel beim Antippen */
        '.katze-s-buckel .katze-schwarz-body { transform: scaleY(1.16) scaleX(0.92); }',
        '.katze-s-miau { opacity: 0; font-family: system-ui, sans-serif; font-weight: 700; font-size: 12px; fill: #10b981; }',
        '.katze-s-buckel .katze-s-miau { animation: miauFlug 1s ease-out forwards; }',
        '@keyframes katzeSchleichen { from { transform: translateY(0px); } to { transform: translateY(-2px); } }',
        '@keyframes katzeSchritt { from { transform: rotate(-14deg); } to { transform: rotate(14deg); } }',
        '@keyframes katzeSchwanz { from { transform: rotate(-10deg); } to { transform: rotate(12deg); } }',
        '@keyframes miauFlug { 0% { opacity: 1; transform: translate(0, 0); } 100% { opacity: 0; transform: translate(8px, -20px); } }'
    ].join('\n');
    document.head.appendChild(style);

    
    const katzeSchwarzSvg = [
        '<svg class="katze-s-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(0 0 3px rgba(255,255,255,0.55)) drop-shadow(2px 4px 3px rgba(0,0,0,0.4));">',

        /*'<svg class="katze-s-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.28));">',*/
        '  <g class="boden-flip-wrap">',
        '    <g class="katze-schwarz-body">',
        '      <!-- Geschwungener schwarzer Katzenschwanz -->',
        '      <g class="katze-s-schwanz">',
        '        <path d="M 24 56 C 10 52, 8 30, 18 22 C 22 19, 25 23, 21 27 C 15 33, 17 48, 26 52" fill="none" stroke="#18181b" stroke-width="4.5" stroke-linecap="round" />',
        '      </g>',
        '      <!-- Hintere Beine -->',
        '      <g class="katze-s-bein-2" fill="#27272a">',
        '        <rect x="28" y="64" width="6" height="24" rx="3" />',
        '        <rect x="58" y="64" width="6" height="24" rx="3" />',
        '      </g>',
        '      <!-- Geschmeidiger schwarzer Körper MIT nahtlosem Hals nach oben -->',
        '      <path d="M 22 58 C 24 46, 44 45, 58 46 C 62 43, 64 36, 65 32 L 77 35 C 75 44, 72 56, 68 63 C 62 68, 26 68, 22 58 Z" fill="#18181b" stroke="#09090b" stroke-width="1.5" stroke-linejoin="round" />',
        '      <!-- Vordere Beine -->',
        '      <g class="katze-s-bein-1" fill="#18181b" stroke="#09090b" stroke-width="1.2">',
        '        <rect x="24" y="65" width="6.5" height="24" rx="3.2" />',
        '        <rect x="54" y="65" width="6.5" height="24" rx="3.2" />',
        '      </g>',
        '      <!-- Katzenkopf mit spitzen Ohren & grünen Augen -->',
        '      <g>',
        '        <polygon points="62,28 64,14 72,24" fill="#18181b" />',
        '        <polygon points="74,25 81,14 83,28" fill="#18181b" />',
        '        <circle cx="73" cy="34" r="12" fill="#18181b" />',
        '        <ellipse cx="70" cy="33" rx="2.4" ry="2.8" fill="#10b981" />',
        '        <ellipse cx="79" cy="33" rx="2.4" ry="2.8" fill="#10b981" />',
        '        <ellipse cx="70" cy="33" rx="0.8" ry="2.2" fill="#09090b" />',
        '        <ellipse cx="79" cy="33" rx="0.8" ry="2.2" fill="#09090b" />',
        '        <polygon points="75,37 77,37 76,39" fill="#f472b6" />',
        '        <path d="M 70 38 L 58 36 M 70 40 L 59 42 M 81 38 L 92 36 M 81 40 L 91 42" stroke="#71717a" stroke-width="1" stroke-linecap="round" />',
        '      </g>',
        '      <text class="katze-s-miau" x="76" y="16">Miau!</text>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Schwarze Katze',
        groesse: KATZE_GROESSE,
        tempo: KATZE_TEMPO,
        panikTempo: KATZE_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: katzeSchwarzSvg
    });

    function behandleKatzeSKlick(event) {
        const svg = event.target.closest('.katze-s-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('katze-s-buckel')) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.classList.add('katze-s-buckel');
        setTimeout(function() { krabbler.classList.remove('katze-s-buckel'); }, 1050);
    }

    document.addEventListener('mousedown', behandleKatzeSKlick, true);
    document.addEventListener('touchstart', behandleKatzeSKlick, { capture: true, passive: false });
})();

