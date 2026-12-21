window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // PINGUIN-EINSTELLUNGEN
    // ==========================================
    const PINGUIN_GROESSE = 74;
    const PINGUIN_TEMPO = 50;
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.pinguin-body { width: 100%; height: 100%; transform-origin: 50px 88px; transition: transform 0.25s ease-out; }',
        '.laeuft .pinguin-body { animation: pinguinWatscheln 0.36s infinite alternate ease-in-out; }',
        '.laeuft .pinguin-fuss-1 { animation: pinguinFuss 0.36s infinite alternate ease-in-out; transform-origin: 46px 76px; }',
        '.laeuft .pinguin-fuss-2 { animation: pinguinFuss 0.36s infinite alternate-reverse ease-in-out; transform-origin: 54px 76px; }',
        '.pinguin-flosse { transform-origin: 48px 46px; }',
        '.laeuft .pinguin-flosse { animation: pinguinFlosse 0.36s infinite alternate ease-in-out; }',
        /* Bauch-Rutscher & Flossenklatschen beim Antippen */
        '.pinguin-rutscht .pinguin-body { transform: translateY(14px) rotate(68deg); }',
        '.pinguin-rutscht .pinguin-flosse { animation: pinguinFlosse 0.14s infinite alternate ease-in-out; }',
        '@keyframes pinguinWatscheln { from { transform: rotate(-7deg); } to { transform: rotate(7deg); } }',
        '@keyframes pinguinFuss { from { transform: rotate(-16deg); } to { transform: rotate(16deg); } }',
        '@keyframes pinguinFlosse { from { transform: rotate(-12deg); } to { transform: rotate(22deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const pinguinSvg = [
        '<svg class="pinguin-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.25));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="pinguin-body">',
        '      <!-- Orangene Pinguinfüße -->',
        '      <g class="pinguin-fuss-2" fill="#ea580c">',
        '        <ellipse cx="53" cy="87" rx="8" ry="3.5" />',
        '      </g>',
        '      <g class="pinguin-fuss-1" fill="#f97316" stroke="#c2410c" stroke-width="1.2">',
        '        <ellipse cx="47" cy="88" rx="8.5" ry="3.8" />',
        '      </g>',
        '      <!-- Kleiner Schwanz hinten -->',
        '      <polygon points="34,74 26,78 36,80" fill="#1e293b" />',
        '      <!-- Schwarzer Frack & weißer Bauch -->',
        '      <ellipse cx="48" cy="54" rx="17" ry="31" fill="#1e293b" stroke="#0f172a" stroke-width="1.6" />',
        '      <path d="M 48 34 C 59 34, 64 46, 63 68 C 61 80, 53 83, 47 82 C 51 66, 51 46, 48 34 Z" fill="#ffffff" />',
        '      <!-- Goldgelber Kaiserpinguin-Wangenfleck -->',
        '      <path d="M 52 24 C 58 25, 60 32, 55 37 C 51 35, 50 28, 52 24 Z" fill="#facc15" />',
        '      <!-- Flosse an der Seite -->',
        '      <path class="pinguin-flosse" d="M 44 42 C 39 54, 40 68, 46 72 C 50 66, 50 52, 44 42 Z" fill="#0f172a" stroke="#334155" stroke-width="1.2" />',
        '      <!-- Auge & spitzer Schnabel -->',
        '      <circle cx="57" cy="24" r="2.2" fill="#ffffff" />',
        '      <circle cx="57.6" cy="24" r="1.1" fill="#09090b" />',
        '      <polygon points="63,23 76,26 63,29" fill="#f97316" stroke="#c2410c" stroke-width="1.1" stroke-linejoin="round" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Kaiserpinguin',
        groesse: PINGUIN_GROESSE,
        tempo: PINGUIN_TEMPO,
        panikTempo: PINGUIN_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: pinguinSvg
    });

    function behandlePinguinKlick(event) {
        const svg = event.target.closest('.pinguin-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('pinguin-rutscht')) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.classList.add('pinguin-rutscht');
        setTimeout(function() {
            krabbler.classList.remove('pinguin-rutscht');
        }, 1200);
    }

    document.addEventListener('mousedown', behandlePinguinKlick, true);
    document.addEventListener('touchstart', behandlePinguinKlick, { capture: true, passive: false });
})();

