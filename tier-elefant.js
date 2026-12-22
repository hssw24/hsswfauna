window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // ELEFANTEN-EINSTELLUNGEN
    // ==========================================
    const ELEFANT_GROESSE = 104;
    const ELEFANT_TEMPO = 42;
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 55px; transition: transform 0.28s ease-out; }',
        '.elefant-body { width: 100%; height: 100%; transform-origin: 45px 90px; }',
        '.laeuft .elefant-body { animation: elefantStampfen 0.55s infinite alternate ease-in-out; }',
        '.laeuft .elefant-bein-1 { animation: elefantSchritt 0.55s infinite alternate ease-in-out; transform-origin: 45px 66px; }',
        '.laeuft .elefant-bein-2 { animation: elefantSchritt 0.55s infinite alternate-reverse ease-in-out; transform-origin: 45px 66px; }',
        '.elefant-ohr { transform-origin: 64px 42px; animation: ohrWedeln 1.6s infinite alternate ease-in-out; }',
        '.elefant-ruessel { transform-origin: 76px 48px; transition: transform 0.25s ease-out; }',
        /* Trompeten & Wasserfontäne beim Antippen */
        '.elefant-troetet .elefant-ruessel { transform: rotate(-68deg) translate(-4px, -6px); }',
        '.elefant-troetet .elefant-ohr { animation-duration: 0.2s; }',
        '.elefant-wasser {',
        '    position: absolute; width: 6px; height: 6px; border-radius: 50%;',
        '    background: #38bdf8; box-shadow: 0 0 6px #bae6fd; pointer-events: none;',
        '    animation: wasserSpritzen 1.1s cubic-bezier(0.2, 0.8, 0.4, 1) forwards;',
        '}',
        '@keyframes elefantStampfen { from { transform: translateY(0px); } to { transform: translateY(-2.5px); } }',
        '@keyframes elefantSchritt { from { transform: rotate(-12deg); } to { transform: rotate(12deg); } }',
        '@keyframes ohrWedeln { from { transform: rotate(-4deg); } to { transform: rotate(8deg); } }',
        '@keyframes wasserSpritzen {',
        '    0%   { opacity: 1; transform: translate(0, 0) scale(1); }',
        '    100% { opacity: 0; transform: translate(var(--wx), var(--wy)) scale(0.3); }',
        '}'
    ].join('\n');
    document.head.appendChild(style);

    const elefantSvg = [
        '<svg class="elefant-svg-root" viewBox="0 0 110 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 4px rgba(0,0,0,0.26));">',
        '  <g class="boden-flip-wrap" style="transform-origin: 55px 50px;">',
        '    <g class="elefant-body">',
        '      <!-- Dünnes Schwänzchen -->',
        '      <path d="M 18 54 Q 11 64, 13 73" stroke="#64748b" stroke-width="2" fill="none" />',
        '      <!-- Hintere Säulenbeine -->',
        '      <g class="elefant-bein-2" fill="#64748b">',
        '        <rect x="24" y="64" width="11" height="26" rx="4" />',
        '        <rect x="54" y="64" width="11" height="26" rx="4" />',
        '      </g>',
        '      <!-- Massiger grauer Körper -->',
        '      <path d="M 18 56 C 18 34, 52 32, 74 42 C 80 50, 76 68, 66 70 C 46 72, 22 70, 18 56 Z" fill="#94a3b8" stroke="#475569" stroke-width="1.8" />',
        '      <!-- Vordere Säulenbeine mit Zehennägeln -->',
        '      <g class="elefant-bein-1" fill="#94a3b8" stroke="#475569" stroke-width="1.6">',
        '        <rect x="20" y="65" width="12" height="26" rx="4.5" />',
        '        <rect x="50" y="65" width="12" height="26" rx="4.5" />',
        '      </g>',
        '      <!-- Rüssel & weißer Stoßzahn -->',
        '      <g class="elefant-ruessel">',
        '        <path d="M 74 46 C 88 48, 94 64, 88 76 C 85 80, 80 78, 82 73 C 85 64, 80 55, 72 54 Z" fill="#94a3b8" stroke="#475569" stroke-width="1.6" />',
        '        <circle class="elefant-anker" cx="85" cy="76" r="1" fill="transparent" />',
        '      </g>',
        '      <path d="M 73 54 Q 84 58, 90 52 Q 83 54, 74 51 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />',
        '      <!-- Kopf & großes Afrikanisches Segelohr -->',
        '      <circle cx="69" cy="44" r="14" fill="#94a3b8" stroke="#475569" stroke-width="1.6" />',
        '      <path class="elefant-ohr" d="M 64 33 C 48 30, 44 50, 56 58 C 64 60, 68 48, 64 33 Z" fill="#78889c" stroke="#475569" stroke-width="1.5" />',
        '      <circle cx="75" cy="41" r="2.2" fill="#1e293b" />',
        '      <circle cx="74.4" cy="40.4" r="0.7" fill="#ffffff" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Elefant',
        groesse: ELEFANT_GROESSE,
        tempo: ELEFANT_TEMPO,
        panikTempo: ELEFANT_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: elefantSvg
    });

    function elefantFontaene(event) {
        const svg = event.target.closest('.elefant-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('elefant-troetet')) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        const stage = krabbler.parentElement;
        if (!stage) return;

        krabbler.classList.add('elefant-troetet');

        // Nach dem Hochheben des Rüssels eine Wasserfontäne sprühen
        setTimeout(function() {
            const rect = krabbler.getBoundingClientRect();
            const flipWrap = krabbler.querySelector('.boden-flip-wrap');
            const links = flipWrap && flipWrap.style.transform.indexOf('-1') !== -1;
            const startX = rect.left + (links ? rect.width * 0.15 : rect.width * 0.85);
            const startY = rect.top + rect.height * 0.25;

            for (let i = 0; i < 14; i++) {
                const tropfen = document.createElement('div');
                tropfen.className = 'elefant-wasser';
                tropfen.style.left = startX + 'px';
                tropfen.style.top = startY + 'px';
                const winkel = -Math.PI / 2 + (Math.random() * 1.1 - 0.55);
                const weite = 45 + Math.random() * 55;
                tropfen.style.setProperty('--wx', Math.round(Math.cos(winkel) * weite) + 'px');
                tropfen.style.setProperty('--wy', Math.round(Math.sin(winkel) * weite) + 'px');
                stage.appendChild(tropfen);
                setTimeout(function() { tropfen.remove(); }, 1150);
            }
        }, 200);

        setTimeout(function() {
            krabbler.classList.remove('elefant-troetet');
        }, 1250);
    }

    document.addEventListener('mousedown', elefantFontaene, true);
    document.addEventListener('touchstart', elefantFontaene, { capture: true, passive: false });
})();

