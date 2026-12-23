window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const QUALLE_GROESSE = 98;//68
    const QUALLE_TEMPO = 24;//44

    const style = document.createElement('style');
    style.textContent = [
        '.qualle-schirm { transform-origin: 50px 38px; animation: quallePuls 1.3s infinite alternate ease-in-out; transition: filter 0.3s; }',
        '.qualle-tentakel { transform-origin: 50px 44px; animation: qualleFaden 1.6s infinite alternate ease-in-out; }',
        /* Biolumineszenz-Leuchten beim Antippen! */
        '.qualle-leuchtet .qualle-schirm { filter: drop-shadow(0 0 16px #2dd4bf) brightness(1.45); }',
        '@keyframes quallePuls { from { transform: scaleX(1.08) scaleY(0.9); } to { transform: scaleX(0.9) scaleY(1.1); } }',
        '@keyframes qualleFaden { from { transform: skewX(-6deg); } to { transform: skewX(6deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const qualleSvg = [
        '<svg class="qualle-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible;">',
        '  <!-- Durchscheinende Tentakel -->',
        '  <g class="qualle-tentakel" stroke="rgba(244, 114, 182, 0.75)" stroke-width="2.4" fill="none" stroke-linecap="round">',
        '    <path d="M 34 44 Q 28 66, 35 88" />',
        '    <path d="M 44 46 Q 48 70, 42 94" />',
        '    <path d="M 56 46 Q 52 70, 58 94" />',
        '    <path d="M 66 44 Q 72 66, 65 88" />',
        '  </g>',
        '  <!-- Schimmernder Quallenschirm -->',
        '  <g class="qualle-schirm">',
        '    <path d="M 24 44 C 24 16, 76 16, 76 44 C 66 48, 34 48, 24 44 Z" fill="rgba(236, 72, 153, 0.65)" stroke="#f472b6" stroke-width="1.8" />',
        '    <ellipse cx="42" cy="28" rx="7" ry="4" transform="rotate(-20 42 28)" fill="rgba(255, 255, 255, 0.45)" />',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Leucht-Qualle1',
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
        setTimeout(function() { krabbler.classList.remove('qualle-leuchtet'); }, 2200);
    }

    document.addEventListener('mousedown', qualleLeuchtet, true);
    document.addEventListener('touchstart', qualleLeuchtet, { capture: true, passive: false });
})();

