window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const ELCH_GROESSE = 104;
    const ELCH_TEMPO = 46;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 55px; transition: transform 0.28s ease-out; }',
        '.elch-body { width: 100%; height: 100%; transform-origin: 48px 94px; }',
        '.laeuft .elch-body { animation: elchSchreiten 0.55s infinite alternate ease-in-out; }',
        '.laeuft .elch-bein-1 { animation: elchSchritt 0.55s infinite alternate ease-in-out; transform-origin: 48px 66px; }',
        '.laeuft .elch-bein-2 { animation: elchSchritt 0.55s infinite alternate-reverse ease-in-out; transform-origin: 48px 66px; }',
        '.elch-kopf { transform-origin: 64px 44px; transition: transform 0.25s ease-out; }',
        '.elch-schnaubt .elch-kopf { transform: rotate(16deg); }',
        '.elch-atem { opacity: 0; fill: #f0f9ff; }',
        '.elch-schnaubt .elch-atem { animation: atemWolke 1.1s ease-out forwards; }',
        '@keyframes elchSchreiten { from { transform: translateY(0px); } to { transform: translateY(-2.5px); } }',
        '@keyframes elchSchritt { from { transform: rotate(-14deg); } to { transform: rotate(14deg); } }',
        '@keyframes atemWolke { 0% { opacity: 0.9; transform: translate(0, 0) scale(0.5); } 100% { opacity: 0; transform: translate(18px, -12px) scale(1.6); } }'
    ].join('\n');
    document.head.appendChild(style);

    const elchSvg = [
        '<svg class="elch-svg-root" viewBox="0 0 110 105" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.28));">',
        '  <g class="boden-flip-wrap" style="transform-origin: 55px 52px;">',
        '    <g class="elch-body">',
        '      <!-- Hintere lange Elchbeine -->',
        '      <g class="elch-bein-2" fill="#451a03">',
        '        <rect x="26" y="64" width="6.5" height="32" rx="3" />',
        '        <rect x="58" y="64" width="6.5" height="32" rx="3" />',
        '      </g>',
        '      <!-- Kräftiger Körper mit Schulterbuckel -->',
        '      <path d="M 20 56 C 22 42, 46 38, 66 44 C 72 50, 68 65, 58 67 C 40 69, 24 67, 20 56 Z" fill="#5c3a21" stroke="#2e1c11" stroke-width="1.6" />',
        '      <!-- Vordere Beine -->',
        '      <g class="elch-bein-1" fill="#78350f" stroke="#2e1c11" stroke-width="1.3">',
        '        <rect x="22" y="65" width="7" height="32" rx="3.5" />',
        '        <rect x="54" y="65" width="7" height="32" rx="3.5" />',
        '      </g>',
        '      <!-- Kopf, Kehlbart & breites Schaufelgeweih -->',
        '      <g class="elch-kopf">',
        '        <!-- Schaufelgeweih -->',
        '        <path d="M 64 32 C 56 22, 46 16, 48 10 C 52 12, 54 10, 56 8 C 60 11, 62 9, 65 8 C 68 12, 72 18, 68 32 Z" fill="#fde68a" stroke="#b45309" stroke-width="1.3" />',
        '        <!-- Kehlbart (Wamme) -->',
        '        <path d="M 66 49 Q 68 58, 72 55 Q 72 49, 70 47 Z" fill="#3b2312" />',
        '        <!-- Lange Elchschnauze -->',
        '        <path d="M 62 34 C 70 32, 86 35, 90 42 C 90 48, 78 50, 62 46 Z" fill="#5c3a21" stroke="#2e1c11" stroke-width="1.5" />',
        '        <circle cx="71" cy="37" r="2" fill="#18181b" />',
        '        <circle cx="87" cy="41" r="1.6" fill="#2e1c11" />',
        '        <!-- Weiße Atemwolke beim Schnauben -->',
        '        <circle class="elch-atem" cx="93" cy="43" r="5" />',
        '      </g>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Elch',
        groesse: ELCH_GROESSE,
        tempo: ELCH_TEMPO,
        panikTempo: ELCH_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: elchSvg
    });

    function elchSchnaubt(event) {
        const svg = event.target.closest('.elch-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('elch-schnaubt')) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('elch-schnaubt');
        setTimeout(function() { krabbler.classList.remove('elch-schnaubt'); }, 1150);
    }

    document.addEventListener('mousedown', elchSchnaubt, true);
    document.addEventListener('touchstart', elchSchnaubt, { capture: true, passive: false });
})();

