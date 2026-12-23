window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // QUALLEN-EINSTELLUNGEN
    // ==========================================
    const QUALLE_GROESSE = 68;
    const QUALLE_TEMPO = 44;
    const LEUCHT_DAUER_MS = 2600;     // Wie lange soll sie nach dem Antippen leuchten?
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.qualle-schirm { transform-origin: 50px 38px; animation: quallePuls 1.3s infinite alternate ease-in-out; }',
        '.qualle-tentakel { transform-origin: 50px 44px; animation: qualleFaden 1.6s infinite alternate ease-in-out; }',
        '.qualle-kuppel, .qualle-tentakel-pfad { transition: fill 0.25s ease, stroke 0.25s ease; }',
        '.qualle-lichthof { opacity: 0; transition: opacity 0.25s ease; pointer-events: none; }',

        /* iPhone-sicheres Biolumineszenz-Leuchten beim Antippen! */
        '.qualle-leuchtet .qualle-lichthof { opacity: 1; }',
        '.qualle-leuchtet .qualle-kuppel { fill: rgba(94, 234, 212, 0.92); stroke: #ffffff; }',
        '.qualle-leuchtet .qualle-tentakel-pfad { stroke: #99f6e4; }',
        '.qualle-leuchtet .qualle-svg-root { -webkit-filter: drop-shadow(0 0 14px #2dd4bf); filter: drop-shadow(0 0 14px #2dd4bf); }',

        '@keyframes quallePuls { from { transform: scaleX(1.08) scaleY(0.9); } to { transform: scaleX(0.9) scaleY(1.1); } }',
        '@keyframes qualleFaden { from { transform: skewX(-6deg); } to { transform: skewX(6deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const qualleSvg = [
        '<svg class="qualle-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible;">',
        '  <defs>',
        '    <radialGradient id="qualle-glow-grad" cx="50%" cy="42%" r="50%">',
        '      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />',
        '      <stop offset="45%" stop-color="#2dd4bf" stop-opacity="0.7" />',
        '      <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0" />',
        '    </radialGradient>',
        '  </defs>',
        '  <!-- Großer Lichthof hinter der Qualle (funktioniert auf jedem iPhone!) -->',
        '  <circle class="qualle-lichthof" cx="50" cy="42" r="46" fill="url(#qualle-glow-grad)" />',
        '  <!-- Tentakel -->',
        '  <g class="qualle-tentakel" fill="none" stroke-linecap="round">',
        '    <path class="qualle-tentakel-pfad" d="M 34 44 Q 28 66, 35 88" stroke="rgba(244, 114, 182, 0.8)" stroke-width="2.6" />',
        '    <path class="qualle-tentakel-pfad" d="M 44 46 Q 48 70, 42 94" stroke="rgba(244, 114, 182, 0.8)" stroke-width="2.6" />',
        '    <path class="qualle-tentakel-pfad" d="M 56 46 Q 52 70, 58 94" stroke="rgba(244, 114, 182, 0.8)" stroke-width="2.6" />',
        '    <path class="qualle-tentakel-pfad" d="M 66 44 Q 72 66, 65 88" stroke="rgba(244, 114, 182, 0.8)" stroke-width="2.6" />',
        '  </g>',
        '  <!-- Schimmernder Quallenschirm -->',
        '  <g class="qualle-schirm">',
        '    <path class="qualle-kuppel" d="M 24 44 C 24 16, 76 16, 76 44 C 66 48, 34 48, 24 44 Z" fill="rgba(236, 72, 153, 0.7)" stroke="#f472b6" stroke-width="1.8" />',
        '    <ellipse cx="42" cy="28" rx="7" ry="4" transform="rotate(-20 42 28)" fill="rgba(255, 255, 255, 0.55)" />',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Leucht-Qualle2',
        groesse: QUALLE_GROESSE,
        tempo: QUALLE_TEMPO,
        panikTempo: 160,
        eigeneKlickReaktion: true,
        nurBoden: true,
        flugHoehe: 0.72,
        svg: qualleSvg
    });

    function qualleLeuchtet(event) {
        const svg = event.target.closest('.qualle-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('qualle-leuchtet');
        setTimeout(function() { krabbler.classList.remove('qualle-leuchtet'); }, LEUCHT_DAUER_MS);
    }

    document.addEventListener('mousedown', qualleLeuchtet, true);
    document.addEventListener('touchstart', qualleLeuchtet, { capture: true, passive: false });
})();

