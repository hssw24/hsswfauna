window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const BAER_GROESSE = 98;
    const BAER_TEMPO = 44;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 55px; transition: transform 0.28s ease-out; }',
        '.eisbaer-body { width: 100%; height: 100%; transform-origin: 36px 86px; transition: transform 0.3s ease-out; }',
        '.laeuft .eisbaer-body { animation: baerTrotten 0.55s infinite alternate ease-in-out; }',
        '.laeuft .baer-b1 { animation: baerSchritt 0.55s infinite alternate ease-in-out; transform-origin: 48px 66px; }',
        '.laeuft .baer-b2 { animation: baerSchritt 0.55s infinite alternate-reverse ease-in-out; transform-origin: 48px 66px; }',
        /* Aufrichten auf die Hinterbeine beim Antippen */
        '.eisbaer-steht .eisbaer-body { transform: rotate(-52deg) translate(8px, -10px); }',
        '@keyframes baerTrotten { from { transform: translateY(0px); } to { transform: translateY(-2.5px); } }',
        '@keyframes baerSchritt { from { transform: rotate(-12deg); } to { transform: rotate(12deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const eisbaerSvg = [
        '<svg class="eisbaer-svg-root" viewBox="0 0 110 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 4px rgba(0,0,0,0.24));">',
        '  <g class="boden-flip-wrap" style="transform-origin: 55px 50px;">',
        '    <g class="eisbaer-body">',
        '      <circle cx="18" cy="54" r="4.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.3" />',
        '      <g class="baer-b2" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.3">',
        '        <rect x="24" y="64" width="12" height="24" rx="5" />',
        '        <rect x="58" y="64" width="12" height="24" rx="5" />',
        '      </g>',
        '      <!-- Kräftiger weißer Eisbärenkörper -->',
        '      <path d="M 18 56 C 20 38, 52 38, 74 44 C 80 50, 76 68, 66 70 C 44 72, 22 70, 18 56 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6" />',
        '      <g class="baer-b1" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5">',
        '        <rect x="20" y="65" width="13" height="24" rx="5.5" />',
        '        <rect x="54" y="65" width="13" height="24" rx="5.5" />',
        '      </g>',
        '      <!-- Langer Eisbärenhals, runde Ohren & schwarze Nase -->',
        '      <circle cx="71" cy="34" r="4.5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4" />',
        '      <path d="M 66 44 C 72 34, 86 35, 95 43 C 95 50, 82 53, 68 50 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="1.6" />',
        '      <circle cx="80" cy="40" r="2" fill="#18181b" />',
        '      <circle cx="95" cy="43" r="2.8" fill="#18181b" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Eisbär',
        groesse: BAER_GROESSE,
        tempo: BAER_TEMPO,
        panikTempo: BAER_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: eisbaerSvg
    });

    function baerAufrichten(event) {
        const svg = event.target.closest('.eisbaer-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.dataset.pausiert === 'true') return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.dataset.pausiert = 'true';
        const warAmLaufen = krabbler.classList.contains('laeuft');
        krabbler.classList.remove('laeuft');
        krabbler.classList.add('eisbaer-steht');

        setTimeout(function() {
            krabbler.classList.remove('eisbaer-steht');
            setTimeout(function() {
                krabbler.dataset.pausiert = 'false';
                if (warAmLaufen) krabbler.classList.add('laeuft');
            }, 300);
        }, 1600);
    }

    document.addEventListener('mousedown', baerAufrichten, true);
    document.addEventListener('touchstart', baerAufrichten, { capture: true, passive: false });
})();

