window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const FUCHS_GROESSE = 74;
    const FUCHS_TEMPO = 82;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.fuchs-body { width: 100%; height: 100%; transform-origin: 50px 86px; }',
        '.laeuft .fuchs-body { animation: fuchsFlitzen 0.32s infinite alternate ease-in-out; }',
        '.laeuft .fuchs-b1 { animation: fuchsBein 0.32s infinite alternate ease-in-out; transform-origin: 50px 66px; }',
        '.laeuft .fuchs-b2 { animation: fuchsBein 0.32s infinite alternate-reverse ease-in-out; transform-origin: 50px 66px; }',
        '.fuchs-schweif { transform-origin: 24px 58px; animation: fuchsSchweif 0.8s infinite alternate ease-in-out; }',
        /* Typischer Polarfuchs-Mäusesprung (Bogen-Kopfsprung in den Schnee!) */
        '.fuchs-maeusesprung .fuchs-body { animation: maeuseSprung 0.85s ease-in-out; }',
        '@keyframes fuchsFlitzen { from { transform: translateY(0px); } to { transform: translateY(-2.5px); } }',
        '@keyframes fuchsBein { from { transform: rotate(-18deg); } to { transform: rotate(18deg); } }',
        '@keyframes fuchsSchweif { from { transform: rotate(-8deg); } to { transform: rotate(10deg); } }',
        '@keyframes maeuseSprung {',
        '    0%   { transform: translateY(0) rotate(0deg); }',
        '    40%  { transform: translateY(-34px) rotate(-25deg); }',
        '    80%  { transform: translateY(10px) rotate(55deg); }',
        '    100% { transform: translateY(0) rotate(0deg); }',
        '}'
    ].join('\n');
    document.head.appendChild(style);

    const fuchsSvg = [
        '<svg class="fuchs-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.22));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="fuchs-body">',
        '      <!-- Buschiger weißer Polarfuchs-Schweif -->',
        '      <g class="fuchs-schweif">',
        '        <path d="M 24 58 C 6 54, 4 40, 18 42 C 26 44, 28 52, 24 58 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4" />',
        '      </g>',
        '      <g class="fuchs-b2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2">',
        '        <rect x="28" y="64" width="5.5" height="22" rx="2.8" />',
        '        <rect x="56" y="64" width="5.5" height="22" rx="2.8" />',
        '      </g>',
        '      <!-- Schneeweißes Winterfell -->',
        '      <path d="M 22 58 C 24 46, 48 46, 66 50 C 70 55, 66 66, 58 67 C 40 68, 26 67, 22 58 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" />',
        '      <g class="fuchs-b1" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3">',
        '        <rect x="24" y="65" width="6" height="22" rx="3" />',
        '        <rect x="52" y="65" width="6" height="22" rx="3" />',
        '      </g>',
        '      <!-- Fuchskopf mit spitzen Ohren & schwarzer Nase -->',
        '      <polygon points="60,36 62,24 69,34" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3" />',
        '      <polygon points="70,35 75,24 78,36" fill="#ffffff" stroke="#94a3b8" stroke-width="1.3" />',
        '      <path d="M 58 42 C 62 33, 76 34, 88 44 C 82 50, 66 51, 58 42 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5" />',
        '      <circle cx="72" cy="40" r="1.9" fill="#18181b" />',
        '      <circle cx="88.5" cy="44" r="2.2" fill="#18181b" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Schneefuchs',
        groesse: FUCHS_GROESSE,
        tempo: FUCHS_TEMPO,
        panikTempo: FUCHS_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: fuchsSvg
    });

    function fuchsSprung(event) {
        const svg = event.target.closest('.fuchs-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('fuchs-maeusesprung')) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('fuchs-maeusesprung');
        setTimeout(function() { krabbler.classList.remove('fuchs-maeusesprung'); }, 900);
    }

    document.addEventListener('mousedown', fuchsSprung, true);
    document.addEventListener('touchstart', fuchsSprung, { capture: true, passive: false });
})();

