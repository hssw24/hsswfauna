window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const SCHILDKROETE_GROESSE = 88;
    const SCHILDKROETE_TEMPO = 52;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.28s ease-out; }',
        '.sk-flosse-vorn { transform-origin: 58px 54px; animation: flosseRudern 1.1s infinite alternate ease-in-out; }',
        '.panik .sk-flosse-vorn { animation-duration: 0.25s; }',
        '@keyframes flosseRudern { from { transform: rotate(-22deg); } to { transform: rotate(24deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const schildkroeteSvg = [
        '<svg viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 5px 4px rgba(0,0,0,0.28));">',
        '  <g class="boden-flip-wrap">',
        '    <!-- Hintere Flosse -->',
        '    <path d="M 24 54 L 10 62 L 16 68 L 28 58 Z" fill="#15803d" stroke="#052e16" stroke-width="1.4" />',
        '    <!-- Schildkrötenkopf -->',
        '    <path d="M 72 48 C 82 44, 92 48, 90 55 C 86 59, 76 58, 70 55 Z" fill="#22c55e" stroke="#052e16" stroke-width="1.5" />',
        '    <circle cx="83" cy="50" r="1.8" fill="#052e16" />',
        '    <!-- Gemusterter Panzer -->',
        '    <path d="M 22 52 C 26 30, 68 30, 74 52 C 66 58, 30 58, 22 52 Z" fill="#166534" stroke="#052e16" stroke-width="1.8" />',
        '    <path d="M 34 40 L 48 35 L 62 40 L 56 50 L 40 50 Z" fill="#15803d" stroke="#86efac" stroke-width="1.1" />',
        '    <!-- Große Ruderflosse vorn -->',
        '    <path class="sk-flosse-vorn" d="M 56 52 L 44 78 L 54 80 L 64 54 Z" fill="#22c55e" stroke="#052e16" stroke-width="1.5" stroke-linejoin="round" />',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Meeresschildkröte',
        groesse: SCHILDKROETE_GROESSE,
        tempo: SCHILDKROETE_TEMPO,
        panikTempo: 280, // Turbo-Schwimmstoß bei Berührung!
        nurBoden: true,
        flugHoehe: 0.72,
        svg: schildkroeteSvg
    });
})();

