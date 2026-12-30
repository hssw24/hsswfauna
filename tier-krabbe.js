window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const KRABBE_GROESSE = 62;
    const KRABBE_TEMPO = 76;

    const style = document.createElement('style');
    style.textContent = [
        '.laeuft .krabbe-beine { animation: krabbeTrippeln 0.14s infinite alternate ease-in-out; transform-origin: 50px 64px; }',
        '.krabbe-schere-l { transform-origin: 34px 52px; transition: transform 0.2s; }',
        '.krabbe-schere-r { transform-origin: 66px 52px; transition: transform 0.2s; }',
        '.krabbe-klappert .krabbe-schere-l { animation: schereKlappernL 0.16s infinite alternate; }',
        '.krabbe-klappert .krabbe-schere-r { animation: schereKlappernR 0.16s infinite alternate; }',
        '@keyframes krabbeTrippeln { from { transform: rotate(-4deg); } to { transform: rotate(4deg); } }',
        '@keyframes schereKlappernL { from { transform: rotate(0deg); } to { transform: rotate(-26deg); } }',
        '@keyframes schereKlappernR { from { transform: rotate(0deg); } to { transform: rotate(26deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const krabbeSvg = [
        '<svg class="krabbe-svg-root" viewBox="0 0 100 90" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.24));">',
        '  <!-- Krabbenbeine -->',
        '  <g class="krabbe-beine" stroke="#dc2626" stroke-width="3.2" fill="none" stroke-linecap="round">',
        '    <path d="M 32 62 L 16 68 L 12 82 M 34 68 L 20 76 L 18 86" />',
        '    <path d="M 68 62 L 84 68 L 88 82 M 66 68 L 80 76 L 82 86" />',
        '  </g>',
        '  <!-- Große Scheren -->',
        '  <g class="krabbe-schere-l" fill="#ef4444" stroke="#991b1b" stroke-width="1.5">',
        '    <path d="M 36 52 L 24 38 C 16 32, 20 20, 28 24 L 30 32 L 35 25 C 42 28, 38 38, 32 42 Z" />',
        '  </g>',
        '  <g class="krabbe-schere-r" fill="#ef4444" stroke="#991b1b" stroke-width="1.5">',
        '    <path d="M 64 52 L 76 38 C 84 32, 80 20, 72 24 L 70 32 L 65 25 C 58 28, 62 38, 68 42 Z" />',
        '  </g>',
        '  <!-- Panzer & Stielaugen -->',
        '  <ellipse cx="50" cy="60" rx="22" ry="15" fill="#ef4444" stroke="#991b1b" stroke-width="1.8" />',
        '  <line x1="43" y1="46" x2="41" y2="36" stroke="#dc2626" stroke-width="2.5" />',
        '  <line x1="57" y1="46" x2="59" y2="36" stroke="#dc2626" stroke-width="2.5" />',
        '  <circle cx="41" cy="35" r="3.2" fill="#ffffff" /><circle cx="41" cy="35" r="1.6" fill="#09090b" />',
        '  <circle cx="59" cy="35" r="3.2" fill="#ffffff" /><circle cx="59" cy="35" r="1.6" fill="#09090b" />',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Strandkrabbe',
        groesse: KRABBE_GROESSE,
        tempo: KRABBE_TEMPO,
        panikTempo: 280,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: krabbeSvg
    });

    function krabbeKlappert(event) {
        const svg = event.target.closest('.krabbe-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('krabbe-klappert');
        setTimeout(function() { krabbler.classList.remove('krabbe-klappert'); }, 1200);
    }

    document.addEventListener('mousedown', krabbeKlappert, true);
    document.addEventListener('touchstart', krabbeKlappert, { capture: true, passive: false });
})();

