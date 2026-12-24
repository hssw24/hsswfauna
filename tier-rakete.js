window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const RAKETE_GROESSE = 86;
    const RAKETE_TEMPO = 125;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.rakete-flamme { transform-origin: 24px 50px; animation: flammeFlackern 0.14s infinite alternate ease-in-out; transition: transform 0.2s; }',
        '.rakete-turbo .rakete-flamme { transform: scaleX(1.85) scaleY(1.35); }',
        '@keyframes flammeFlackern { from { transform: scaleX(0.85) scaleY(0.92); } to { transform: scaleX(1.15) scaleY(1.08); } }'
    ].join('\n');
    document.head.appendChild(style);

    const raketeSvg = [
        '<svg class="rakete-svg-root" viewBox="0 0 110 80" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 4px rgba(0,0,0,0.3));">',
        '  <g class="boden-flip-wrap" style="transform-origin: 55px 40px;">',
        '    <!-- Flackernder Feuerstrahl -->',
        '    <g class="rakete-flamme" style="transform-origin: 24px 40px;">',
        '      <polygon points="26,31 2,40 26,49" fill="#f97316" />',
        '      <polygon points="26,35 10,40 26,45" fill="#fde047" />',
        '    </g>',
        '    <!-- Rote Leitwerke & Düse -->',
        '    <polygon points="34,26 20,14 44,26" fill="#dc2626" stroke="#991b1b" stroke-width="1.4" />',
        '    <polygon points="34,54 20,66 44,54" fill="#dc2626" stroke="#991b1b" stroke-width="1.4" />',
        '    <rect x="24" y="32" width="6" height="16" rx="2" fill="#475569" />',
        '    <!-- Weißer Raketenrumpf & rote Spitze -->',
        '    <path d="M 30 26 L 72 26 C 86 26, 98 34, 104 40 C 98 46, 86 54, 72 54 L 30 54 Z" fill="#ffffff" stroke="#64748b" stroke-width="1.6" />',
        '    <path d="M 78 26 C 88 28, 98 34, 104 40 C 98 46, 88 52, 78 54 Z" fill="#dc2626" />',
        '    <!-- Bullauge -->',
        '    <circle cx="58" cy="40" r="8" fill="#38bdf8" stroke="#475569" stroke-width="2.5" />',
        '    <circle cx="55.5" cy="37.5" r="2.2" fill="#ffffff" opacity="0.85" />',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Weltraum-Rakete',
        groesse: RAKETE_GROESSE,
        tempo: RAKETE_TEMPO,
        panikTempo: 440,
        nurBoden: true,
        flugHoehe: 0.55,
        svg: raketeSvg
    });

    function raketeTurbo(event) {
        const svg = event.target.closest('.rakete-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler) return;
        krabbler.classList.add('rakete-turbo');
        setTimeout(function() { krabbler.classList.remove('rakete-turbo'); }, 1400);
    }

    document.addEventListener('mousedown', raketeTurbo, true);
    document.addEventListener('touchstart', raketeTurbo, { capture: true, passive: true });
})();

