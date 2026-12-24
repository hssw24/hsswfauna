window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const COWBOY_GROESSE = 92;
    const COWBOY_TEMPO = 54;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.cowboy-body { width: 100%; height: 100%; transform-origin: 48px 94px; }',
        '.laeuft .cowboy-body { animation: cowboyGang 0.45s infinite alternate ease-in-out; }',
        '.cowboy-lasso { opacity: 0; transform-origin: 62px 24px; transition: opacity 0.15s; }',
        '.cowboy-yeehaw .cowboy-lasso { opacity: 1; animation: lassoWirbel 0.22s infinite linear; }',
        '.cowboy-text { opacity: 0; font-family: system-ui, sans-serif; font-weight: 900; font-size: 13px; fill: #b45309; }',
        '.cowboy-yeehaw .cowboy-text { animation: yeehawFlug 1.2s ease-out forwards; }',
        '@keyframes cowboyGang { from { transform: rotate(-3deg); } to { transform: rotate(3deg); } }',
        '@keyframes lassoWirbel { from { transform: scaleX(1) rotate(0deg); } to { transform: scaleX(0.75) rotate(360deg); } }',
        '@keyframes yeehawFlug { 0% { opacity: 1; transform: translate(0, 0); } 100% { opacity: 0; transform: translate(10px, -24px); } }'
    ].join('\n');
    document.head.appendChild(style);

    const cowboySvg = [
        '<svg class="cowboy-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.25));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="cowboy-body">',
        '      <!-- Beine & Cowboystiefel -->',
        '      <path d="M 42 68 L 39 94 L 46 94 M 52 68 L 55 94 L 62 94" stroke="#1e3a8a" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />',
        '      <!-- Kariertes Hemd, Weste & rotes Halstuch -->',
        '      <rect x="40" y="42" width="16" height="28" rx="4" fill="#dc2626" />',
        '      <rect x="41" y="42" width="6" height="26" fill="#78350f" />',
        '      <rect x="49" y="42" width="6" height="26" fill="#78350f" />',
        '      <polygon points="43,42 53,42 48,50" fill="#facc15" />',
        '      <!-- Arm -->',
        '      <path d="M 54 46 L 64 34" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round" />',
        '      <!-- Kopf & großer Cowboyhut -->',
        '      <circle cx="48" cy="33" r="6.5" fill="#fed7aa" />',
        '      <ellipse cx="48" cy="27" rx="16" ry="3.5" fill="#92400e" stroke="#451a03" stroke-width="1.2" />',
        '      <path d="M 40 27 L 42 18 L 54 18 L 56 27 Z" fill="#92400e" stroke="#451a03" stroke-width="1.2" />',
        '      <!-- Wirbelndes Lasso über dem Kopf beim Antippen -->',
        '      <g class="cowboy-lasso">',
        '        <ellipse cx="62" cy="14" rx="18" ry="5" fill="none" stroke="#fde68a" stroke-width="2.2" />',
        '      </g>',
        '      <text class="cowboy-text" x="62" y="20">Yeehaw!</text>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Cowboy',
        groesse: COWBOY_GROESSE,
        tempo: COWBOY_TEMPO,
        panikTempo: COWBOY_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: cowboySvg
    });

    function cowboyLasso(event) {
        const svg = event.target.closest('.cowboy-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('cowboy-yeehaw')) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('cowboy-yeehaw');
        setTimeout(function() { krabbler.classList.remove('cowboy-yeehaw'); }, 1350);
    }

    document.addEventListener('mousedown', cowboyLasso, true);
    document.addEventListener('touchstart', cowboyLasso, { capture: true, passive: false });
})();

