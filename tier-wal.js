window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const WAL_GROESSE = 128;
    const WAL_TEMPO = 48;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 60px 50px; transition: transform 0.3s ease-out; }',
        '.wal-body { width: 100%; height: 100%; animation: walSchaukeln 2.2s infinite alternate ease-in-out; }',
        '.wal-fluke { transform-origin: 26px 56px; animation: flukeSchlag 1.1s infinite alternate ease-in-out; }',
        '.wal-fontaene { opacity: 0; transform-origin: 76px 36px; transform: scaleY(0.1); transition: opacity 0.2s, transform 0.35s cubic-bezier(0.18, 0.89, 0.32, 1.28); }',
        '.wal-spritzt .wal-fontaene { opacity: 1; transform: scaleY(1); animation: fontaeneSprudeln 0.25s infinite alternate ease-in-out; }',
        '@keyframes walSchaukeln { from { transform: translateY(-3px) rotate(-2deg); } to { transform: translateY(3px) rotate(2deg); } }',
        '@keyframes flukeSchlag { from { transform: rotate(-10deg); } to { transform: rotate(12deg); } }',
        '@keyframes fontaeneSprudeln { from { transform: scaleY(0.92) scaleX(1.05); } to { transform: scaleY(1.08) scaleX(0.95); } }'
    ].join('\n');
    document.head.appendChild(style);

    const walSvg = [
        '<svg class="wal-svg-root" viewBox="0 0 120 90" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 5px 4px rgba(0,0,0,0.25));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="wal-body">',
        '      <!-- WASSERFONTÄNE AUS DEM BLASLOCH (erscheint beim Antippen!) -->',
        '      <g class="wal-fontaene">',
        '        <path d="M 76 36 Q 68 8, 54 4 M 76 36 L 76 -6 M 76 36 Q 84 8, 98 4" stroke="#e0f2fe" stroke-width="3.2" fill="none" stroke-linecap="round" />',
        '        <circle cx="52" cy="5" r="3" fill="#ffffff" /><circle cx="76" cy="-8" r="3.5" fill="#ffffff" /><circle cx="100" cy="5" r="3" fill="#ffffff" />',
        '        <circle cx="62" cy="12" r="2.2" fill="#bae6fd" /><circle cx="90" cy="12" r="2.2" fill="#bae6fd" />',
        '      </g>',
        '      <!-- Schwanzflosse (Fluke) -->',
        '      <g class="wal-fluke">',
        '        <path d="M 28 56 L 8 42 Q 14 56, 8 70 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.5" stroke-linejoin="round" />',
        '      </g>',
        '      <!-- Großer Blauwal-Körper -->',
        '      <path d="M 24 56 C 32 34, 82 30, 108 48 C 112 56, 104 68, 84 70 C 56 72, 34 66, 24 56 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.8" />',
        '      <!-- Heller gerillter Walbauch -->',
        '      <path d="M 54 64 C 72 68, 96 66, 107 56 C 98 62, 74 63, 54 64 Z" fill="#bfdbfe" />',
        '      <!-- Seitenflosse & freundliches Auge -->',
        '      <path d="M 68 60 L 54 76 L 64 78 L 76 62 Z" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.4" />',
        '      <circle cx="94" cy="50" r="2.6" fill="#ffffff" />',
        '      <circle cx="94.7" cy="50" r="1.3" fill="#09090b" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Blauwal',
        groesse: WAL_GROESSE,
        tempo: WAL_TEMPO,
        panikTempo: WAL_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        flugHoehe: 0.78,
        svg: walSvg
    });

    function walFontaene(event) {
        const svg = event.target.closest('.wal-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('wal-spritzt')) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('wal-spritzt');
        setTimeout(function() { krabbler.classList.remove('wal-spritzt'); }, 2200);
    }

    document.addEventListener('mousedown', walFontaene, true);
    document.addEventListener('touchstart', walFontaene, { capture: true, passive: false });
})();

