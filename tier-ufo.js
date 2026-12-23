window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const UFO_GROESSE = 92;
    const UFO_TEMPO = 115;

    const style = document.createElement('style');
    style.textContent = [
        '.ufo-schweben { transform-origin: 50px 45px; animation: ufoWackeln 1.4s infinite alternate ease-in-out; }',
        '.ufo-strahl { opacity: 0; transition: opacity 0.25s ease; pointer-events: none; }',
        '.ufo-beamt .ufo-strahl { opacity: 1; }',
        '@keyframes ufoWackeln { from { transform: translateY(-4px) rotate(-4deg); } to { transform: translateY(4px) rotate(4deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const ufoSvg = [
        '<svg class="ufo-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible;">',
        '  <!-- Grüner Traktorstrahl beim Antippen -->',
        '  <polygon class="ufo-strahl" points="36,52 64,52 88,360 12,360" fill="rgba(74, 222, 128, 0.38)" />',
        '  <g class="ufo-schweben">',
        '    <!-- Glaskuppel & kleiner Alien-Pilot -->',
        '    <path d="M 32 40 C 32 20, 68 20, 68 40 Z" fill="rgba(186, 230, 253, 0.65)" stroke="#38bdf8" stroke-width="1.5" />',
        '    <circle cx="50" cy="33" r="6" fill="#84cc16" />',
        '    <circle cx="48" cy="32" r="1.4" fill="#09090b" /><circle cx="52" cy="32" r="1.4" fill="#09090b" />',
        '    <!-- Metallische Untertasse -->',
        '    <ellipse cx="50" cy="44" rx="42" ry="11" fill="#94a3b8" stroke="#475569" stroke-width="1.8" />',
        '    <ellipse cx="50" cy="42" rx="34" ry="6" fill="#cbd5e1" />',
        '    <!-- Bunte Lichter -->',
        '    <circle cx="24" cy="45" r="2.8" fill="#ef4444" />',
        '    <circle cx="37" cy="47" r="2.8" fill="#facc15" />',
        '    <circle cx="50" cy="48" r="2.8" fill="#22c55e" />',
        '    <circle cx="63" cy="47" r="2.8" fill="#3b82f6" />',
        '    <circle cx="76" cy="45" r="2.8" fill="#ec4899" />',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'UFO',
        groesse: UFO_GROESSE,
        tempo: UFO_TEMPO,
        panikTempo: 380,
        eigeneKlickReaktion: true,
        nurBoden: true,
        flugHoehe: 0.45,
        svg: ufoSvg
    });

    function ufoTraktorstrahl(event) {
        const svg = event.target.closest('.ufo-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('ufo-beamt');
        setTimeout(function() { krabbler.classList.remove('ufo-beamt'); }, 1800);
    }

    document.addEventListener('mousedown', ufoTraktorstrahl, true);
    document.addEventListener('touchstart', ufoTraktorstrahl, { capture: true, passive: false });
})();

