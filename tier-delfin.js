window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const DELFIN_GROESSE = 86;
    const DELFIN_TEMPO = 92;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.delfin-body { width: 100%; height: 100%; transform-origin: 50px 50px; animation: delfinWelle 1.1s infinite alternate ease-in-out; }',
        '.delfin-salto .delfin-body { animation: delfinLoop 0.85s ease-in-out; }',
        '@keyframes delfinWelle { from { transform: translateY(-4px) rotate(-8deg); } to { transform: translateY(4px) rotate(8deg); } }',
        '@keyframes delfinLoop { 0% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-38px) rotate(-180deg); } 100% { transform: translateY(0) rotate(-360deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const delfinSvg = [
        '<svg class="delfin-svg-root" viewBox="0 0 100 80" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.22));">',
        '  <g class="boden-flip-wrap" style="transform-origin: 50px 40px;">',
        '    <g class="delfin-body" style="transform-origin: 50px 40px;">',
        '      <!-- Schwanzflosse & Rückenfinne -->',
        '      <polygon points="18,44 6,34 10,44 6,54" fill="#0284c7" />',
        '      <path d="M 46 30 Q 42 18, 54 30 Z" fill="#0284c7" />',
        '      <!-- Geschwungener Delfinkörper & Schnabel -->',
        '      <path d="M 16 44 C 28 24, 66 24, 82 40 L 94 43 C 94 46, 86 48, 80 47 C 64 56, 30 54, 16 44 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5" />',
        '      <path d="M 32 46 C 48 52, 68 51, 80 46 C 68 48, 48 48, 32 46 Z" fill="#f0f9ff" />',
        '      <path d="M 54 46 L 44 60 L 52 60 L 60 46 Z" fill="#0284c7" />',
        '      <circle cx="75" cy="39" r="2" fill="#09090b" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Delfin',
        groesse: DELFIN_GROESSE,
        tempo: DELFIN_TEMPO,
        panikTempo: 320,
        eigeneKlickReaktion: true,
        nurBoden: true,
        flugHoehe: 0.72,
        svg: delfinSvg
    });

    function delfinSprung(event) {
        const svg = event.target.closest('.delfin-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('delfin-salto')) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('delfin-salto');
        setTimeout(function() { krabbler.classList.remove('delfin-salto'); }, 900);
    }

    document.addEventListener('mousedown', delfinSprung, true);
    document.addEventListener('touchstart', delfinSprung, { capture: true, passive: false });
})();

