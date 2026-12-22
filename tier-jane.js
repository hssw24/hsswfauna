window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const JANE_GROESSE = 88;
    const JANE_TEMPO = 48;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.jane-body { width: 100%; height: 100%; transform-origin: 48px 94px; }',
        '.laeuft .jane-body { animation: janeGehen 0.5s infinite alternate ease-in-out; }',
        '.jane-schirm { transform-origin: 64px 36px; transition: transform 0.5s ease-in-out; }',
        '.jane-dreht .jane-schirm { transform: rotate(360deg) scale(1.08); }',
        '@keyframes janeGehen { from { transform: rotate(-2deg) translateY(0px); } to { transform: rotate(2deg) translateY(-2px); } }'
    ].join('\n');
    document.head.appendChild(style);

    const janeSvg = [
        '<svg class="jane-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.22));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="jane-body">',
        '      <!-- Beine & Stiefelchen -->',
        '      <path d="M 43 74 L 41 94 L 46 94 M 50 74 L 53 94 L 58 94" stroke="#fed7aa" stroke-width="3.5" fill="none" stroke-linecap="round" />',
        '      <!-- Gelbes Kleid -->',
        '      <path d="M 42 52 L 32 76 L 62 76 L 53 52 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.3" />',
        '      <path d="M 42 54 L 43 40 L 52 40 L 53 54 Z" fill="#fde047" stroke="#ca8a04" stroke-width="1.2" />',
        '      <!-- Arm hält Sonnenschirm -->',
        '      <path d="M 51 44 L 62 46" stroke="#fed7aa" stroke-width="3" stroke-linecap="round" />',
        '      <!-- Kopf & hochgesteckte braune Haare -->',
        '      <circle cx="47" cy="32" r="6.5" fill="#fed7aa" />',
        '      <circle cx="42" cy="27" r="4.5" fill="#78350f" />',
        '      <path d="M 41 31 C 41 25, 52 24, 53 30" fill="#78350f" />',
        '      <circle cx="50.5" cy="31.5" r="1.1" fill="#18181b" />',
        '      <!-- Sonnenschirm -->',
        '      <g class="jane-schirm">',
        '        <line x1="62" y1="50" x2="66" y2="18" stroke="#78350f" stroke-width="2" />',
        '        <path d="M 44 22 C 52 10, 78 10, 86 22 Q 65 18, 44 22 Z" fill="#f472b6" stroke="#db2777" stroke-width="1.3" />',
        '      </g>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');


    window.KrabblerTiere.push({
        name: 'Jane',
        groesse: JANE_GROESSE,
        tempo: JANE_TEMPO,
        panikTempo: JANE_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: janeSvg
    });

    function janeSchirmDrehen(event) {
        const svg = event.target.closest('.jane-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('jane-dreht')) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.classList.add('jane-dreht');
        setTimeout(function() { krabbler.classList.remove('jane-dreht'); }, 600);
    }

    document.addEventListener('mousedown', janeSchirmDrehen, true);
    document.addEventListener('touchstart', janeSchirmDrehen, { capture: true, passive: false });
})();


