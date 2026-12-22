window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const TARZAN_GROESSE = 92;
    const TARZAN_TEMPO = 115;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.28s ease-out; }',
        '.tarzan-swing { width: 100%; height: 100%; transform-origin: 55px -500px; animation: tarzanSchwung 1.6s infinite alternate ease-in-out; }',
        /* Lange Liane ist auf der Kachel unsichtbar und erscheint nur im echten Flug! */
        '.tarzan-liane-lang { display: none; }',
        '.web-krabbler-tier .tarzan-liane-lang { display: inline; }',
        '.web-krabbler-tier .tarzan-liane-kurz { display: none; }',
        '.tarzan-ruf { opacity: 0; font-family: system-ui, sans-serif; font-weight: 900; font-size: 13px; fill: #15803d; }',

/*
        '.tarzan-swing { width: 100%; height: 100%; transform-origin: 55px -500px; animation: tarzanSchwung 1.6s infinite alternate ease-in-out; }',*/ 
/*
        '.tarzan-swing { width: 100%; height: 100%; transform-origin: 55px -180px; animation: tarzanSchwung 1.4s infinite alternate ease-in-out; }',
        '.tarzan-ruf { opacity: 0; font-family: system-ui, sans-serif; font-weight: 900; font-size: 13px; fill: #15803d; }',*/
        '.tarzan-schreit .tarzan-ruf { animation: tarzanSchrei 1.2s ease-out forwards; }',
        '@keyframes tarzanSchwung {from { transform: rotate(-6deg); } to { transform: rotate(6deg); }  }',
/*            from { transform: rotate(-10deg); } to { transform: rotate(10deg); } }',*/
        '@keyframes tarzanSchrei { 0% { opacity: 1; transform: translate(0, 0) scale(0.8); } 100% { opacity: 0; transform: translate(10px, -24px) scale(1.25); } }'
    ].join('\n');
    document.head.appendChild(style);

    const tarzanSvg = [
        '      <!-- Kurze Liane für die Vorschau-Kachel -->',
        '      <path class="tarzan-liane-kurz" d="M 55 4 Q 53 24, 56 44" stroke="#15803d" stroke-width="3.5" fill="none" stroke-linecap="round" />',
        '      <!-- Lange Liane für den echten Flug bis zum oberen Bildschirmrand -->',
        '      <path class="tarzan-liane-lang" d="M 55 -900 Q 45 -350, 56 44" stroke="#15803d" stroke-width="3.5" fill="none" stroke-linecap="round" />',


        '<svg class="tarzan-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 5px 4px rgba(0,0,0,0.28));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="tarzan-swing">',
        '      <!-- Lange Liane bis weit über den oberen Bildschirmrand hinaus -->',
        '      <path d="M 55 -900 Q 45 -350, 56 44" stroke="#15803d" stroke-width="3.5" fill="none" stroke-linecap="round" />',
/*
        '      <!-- Lange Liane bis weit nach oben -->',
        '      <path d="M 55 -240 Q 50 -80, 56 44" stroke="#15803d" stroke-width="3.5" fill="none" stroke-linecap="round" />',*/
        '      <!-- Nach hinten gestreckte Beine -->',
        '      <path d="M 42 64 L 22 72 L 14 68" stroke="#d97706" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />',
        '      <path d="M 44 68 L 26 80 L 18 78" stroke="#b45309" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />',
        '      <!-- Oberkörper & Leoparden-Lendenschurz -->',
        '      <path d="M 40 66 L 44 42 L 56 42 L 52 66 Z" fill="#d97706" />',
        '      <path d="M 39 58 L 53 58 L 51 68 L 38 66 Z" fill="#facc15" stroke="#78350f" stroke-width="1.2" />',
        '      <circle cx="43" cy="62" r="1.4" fill="#78350f" /><circle cx="48" cy="64" r="1.4" fill="#78350f" />',
        '      <!-- Arm greift hoch zur Liane -->',
        '      <path d="M 52 44 L 56 22" stroke="#d97706" stroke-width="5" stroke-linecap="round" />',
        '      <!-- Kopf & wilde braune Mähne -->',
        '      <circle cx="50" cy="34" r="7.5" fill="#d97706" />',
        '      <path d="M 48 27 C 38 26, 32 34, 34 44 C 40 42, 44 38, 48 34 Z" fill="#451a03" />',
        '      <circle cx="53" cy="33" r="1.3" fill="#18181b" />',
        '      <text class="tarzan-ruf" x="62" y="24">Aaa-aaa-aaa!</text>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');


    window.KrabblerTiere.push({
        name: 'Tarzan',
        groesse: TARZAN_GROESSE,
        tempo: TARZAN_TEMPO,
        panikTempo: TARZAN_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        flugHoehe: 0.42,
        svg: tarzanSvg
    });

    function tarzanSchreit(event) {
        const svg = event.target.closest('.tarzan-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('tarzan-schreit')) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.classList.add('tarzan-schreit');
        setTimeout(function() { krabbler.classList.remove('tarzan-schreit'); }, 1250);
    }

    document.addEventListener('mousedown', tarzanSchreit, true);
    document.addEventListener('touchstart', tarzanSchreit, { capture: true, passive: false });
})();


