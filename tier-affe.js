window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const AFFE_GROESSE = 68;
    const AFFE_TEMPO = 68;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.affe-body { width: 100%; height: 100%; transform-origin: 48px 86px; transition: transform 0.25s ease-out; }',
        '.laeuft .affe-body { animation: affeHuepfen 0.34s infinite alternate ease-in-out; }',
        '.affe-schwanz { transform-origin: 24px 62px; animation: affeSchwanz 0.9s infinite alternate ease-in-out; }',
        '.affe-bein-vorn { transform-origin: 57px 66px; transition: transform 0.25s ease-out; }',
        '.affe-bein-hinten { transform-origin: 31px 68px; transition: transform 0.25s ease-out; }',
        /* SITZ-POSE BEIM BANANEN-ESSEN */
        '.affe-isst .affe-body { transform: translateY(10px) rotate(-14deg); }',
        '.affe-isst .affe-bein-vorn { transform: rotate(-68deg) translate(-4px, 4px); }',
        '.affe-isst .affe-bein-hinten { transform: rotate(-35deg) translate(2px, 4px); }',
        '.affe-banane { opacity: 0; transform-origin: 68px 52px; transform: scale(0.2); transition: opacity 0.15s, transform 0.25s ease-out; }',
        '.affe-isst .affe-banane { opacity: 1; transform: scale(1) rotate(12deg); animation: bananeMampfen 0.28s infinite alternate ease-in-out; }',
        '@keyframes affeHuepfen { from { transform: translateY(0px) rotate(-3deg); } to { transform: translateY(-6px) rotate(4deg); } }',
        '@keyframes affeSchwanz { from { transform: rotate(-12deg); } to { transform: rotate(15deg); } }',
        '@keyframes bananeMampfen { from { transform: rotate(6deg); } to { transform: rotate(22deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const affeSvg = [
        '<svg class="affe-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.24));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="affe-body">',
        '      <!-- Kringelschwanz -->',
        '      <g class="affe-schwanz">',
        '        <path d="M 24 62 C 10 58, 8 38, 18 34 C 24 32, 26 38, 21 40" stroke="#5c3a21" stroke-width="3.5" fill="none" stroke-linecap="round" />',
        '      </g>',
        '      <!-- Hinteres Bein (winkelt sich im Sitzen an) -->',
        '      <g class="affe-bein-hinten">',
        '        <rect x="28" y="66" width="7.5" height="20" rx="3.8" fill="#451a03" />',
        '      </g>',
        '      <!-- Brauner Affenkörper -->',
        '      <ellipse cx="44" cy="60" rx="18" ry="14" fill="#5c3a21" stroke="#3b2312" stroke-width="1.5" />',
        '      <ellipse cx="47" cy="62" rx="11" ry="9" fill="#d9b38c" />',
        '      <!-- Vorderes Bein / Arm (streckt sich im Sitzen gemütlich nach vorn) -->',
        '      <g class="affe-bein-vorn">',
        '        <rect x="54" y="64" width="7.5" height="22" rx="3.8" fill="#5c3a21" stroke="#3b2312" stroke-width="1.2" />',
        '      </g>',
        '      <!-- Kopf mit großen runden Ohren -->',
        '      <circle cx="56" cy="40" r="6" fill="#d9b38c" stroke="#5c3a21" stroke-width="2" />',
        '      <circle cx="67" cy="42" r="12" fill="#5c3a21" stroke="#3b2312" stroke-width="1.5" />',
        '      <ellipse cx="70" cy="44" rx="8.5" ry="7.5" fill="#fde68a" />',
        '      <circle cx="68" cy="40" r="1.8" fill="#18181b" />',
        '      <circle cx="74" cy="40" r="1.8" fill="#18181b" />',
        '      <path d="M 67 47 Q 71 50, 75 47" stroke="#451a03" stroke-width="1.5" fill="none" stroke-linecap="round" />',
        '      <!-- Gelbe Banane beim Antippen -->',
        '      <g class="affe-banane">',
        '        <path d="M 70 54 Q 84 50, 82 34 Q 77 46, 68 50 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.2" />',
        '      </g>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Schimpanse',
        groesse: AFFE_GROESSE,
        tempo: AFFE_TEMPO,
        panikTempo: AFFE_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: affeSvg
    });

    function affeIsstBanane(event) {
        const svg = event.target.closest('.affe-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.dataset.pausiert === 'true') return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.dataset.pausiert = 'true';
        const warAmLaufen = krabbler.classList.contains('laeuft');
        krabbler.classList.remove('laeuft');
        krabbler.classList.add('affe-isst');

        setTimeout(function() {
            krabbler.classList.remove('affe-isst');
            setTimeout(function() {
                krabbler.dataset.pausiert = 'false';
                if (warAmLaufen) krabbler.classList.add('laeuft');
            }, 220);
        }, 2400);
    }

    document.addEventListener('mousedown', affeIsstBanane, true);
    document.addEventListener('touchstart', affeIsstBanane, { capture: true, passive: false });
})();

