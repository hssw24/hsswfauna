window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const RENTIER_GROESSE = 86;
    const RENTIER_TEMPO = 68;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.rentier-body { width: 100%; height: 100%; transform-origin: 48px 90px; }',
        '.laeuft .rentier-body { animation: rentierTrab 0.36s infinite alternate ease-in-out; }',
        '.laeuft .rentier-b1 { animation: rentierBein 0.36s infinite alternate ease-in-out; transform-origin: 48px 66px; }',
        '.laeuft .rentier-b2 { animation: rentierBein 0.36s infinite alternate-reverse ease-in-out; transform-origin: 48px 66px; }',
        '.rentier-huepft .rentier-body { animation: rentierLuftsprung 0.65s ease-out; }',
        '@keyframes rentierTrab { from { transform: translateY(0px); } to { transform: translateY(-3px); } }',
        '@keyframes rentierBein { from { transform: rotate(-16deg); } to { transform: rotate(16deg); } }',
        '@keyframes rentierLuftsprung { 0% { transform: translateY(0); } 45% { transform: translateY(-28px) rotate(-10deg); } 100% { transform: translateY(0); } }'
    ].join('\n');
    document.head.appendChild(style);

    const rentierSvg = [
        '<svg class="rentier-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.24));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="rentier-body">',
        '      <polygon points="22,52 14,48 21,57" fill="#f8fafc" />',
        '      <g class="rentier-b2" fill="#78350f">',
        '        <rect x="28" y="64" width="5.5" height="26" rx="2.8" />',
        '        <rect x="58" y="64" width="5.5" height="26" rx="2.8" />',
        '      </g>',
        '      <!-- Körper mit hellem Winterkragen -->',
        '      <path d="M 22 56 C 24 44, 48 44, 68 47 C 72 52, 68 65, 60 66 C 42 68, 26 67, 22 56 Z" fill="#92400e" stroke="#451a03" stroke-width="1.5" />',
        '      <path d="M 56 45 C 64 46, 69 52, 66 63 L 56 62 Z" fill="#f1f5f9" />',
        '      <g class="rentier-b1" fill="#92400e" stroke="#451a03" stroke-width="1.2">',
        '        <rect x="24" y="65" width="6" height="26" rx="3" />',
        '        <rect x="54" y="65" width="6" height="26" rx="3" />',
        '      </g>',
        '      <!-- Hals, Kopf & verzweigtes Geweih -->',
        '      <path d="M 60 48 L 65 32 L 73 34 L 68 50 Z" fill="#92400e" />',
        '      <path d="M 66 26 L 60 10 M 63 18 L 56 16 M 61 13 L 66 10 M 70 26 L 74 11 M 72 18 L 78 16" stroke="#fde68a" stroke-width="2" fill="none" stroke-linecap="round" />',
        '      <ellipse cx="73" cy="32" rx="10" ry="7" fill="#92400e" stroke="#451a03" stroke-width="1.4" />',
        '      <circle cx="73" cy="30" r="1.8" fill="#18181b" />',
        '      <circle cx="83" cy="32" r="2.2" fill="#451a03" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Rentier',
        groesse: RENTIER_GROESSE,
        tempo: RENTIER_TEMPO,
        panikTempo: RENTIER_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: rentierSvg
    });

    function rentierSprung(event) {
        const svg = event.target.closest('.rentier-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('rentier-huepft')) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('rentier-huepft');
        setTimeout(function() { krabbler.classList.remove('rentier-huepft'); }, 700);
    }

    document.addEventListener('mousedown', rentierSprung, true);
    document.addEventListener('touchstart', rentierSprung, { capture: true, passive: false });
})();

