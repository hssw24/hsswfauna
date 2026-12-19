window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // BRETONEN-EINSTELLUNGEN
    // ==========================================
    const HUND_GROESSE = 102;  //82        // Stattliche Hundegröße
    const HUND_TEMPO = 78;            // Lebhaftes Traben
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.bretone-body { width: 100%; height: 100%; transform-origin: 50px 85px; }',
        '.laeuft .bretone-body { animation: hundTraben 0.28s infinite alternate ease-in-out; }',
        '.laeuft .bretone-bein-1 { animation: hundSchritt 0.28s infinite alternate ease-in-out; transform-origin: 50px 66px; }',
        '.laeuft .bretone-bein-2 { animation: hundSchritt 0.28s infinite alternate-reverse ease-in-out; transform-origin: 50px 66px; }',
        '.bretone-schwanz { transform-origin: 20px 56px; animation: hundWedeln 0.22s infinite alternate ease-in-out; }',
        '.bretone-ohr { transform-origin: 65px 28px; }',
        '.laeuft .bretone-ohr { animation: ohrWippen 0.28s infinite alternate ease-in-out; }',
        /* Freudensprung & Bellen beim Antippen */
        '.bretone-bellt .bretone-body { animation: hundFreudensprung 0.45s ease-out; }',
        '.bretone-wuff { opacity: 0; font-family: system-ui, sans-serif; font-weight: 800; font-size: 13px; fill: #d97706; }',
        '.bretone-bellt .bretone-wuff { animation: wuffAufsteigen 0.9s ease-out forwards; }',
        '@keyframes hundTraben { from { transform: translateY(0px); } to { transform: translateY(-3px); } }',
        '@keyframes hundSchritt { from { transform: rotate(-16deg); } to { transform: rotate(16deg); } }',
        '@keyframes hundWedeln { from { transform: rotate(-18deg); } to { transform: rotate(22deg); } }',
        '@keyframes ohrWippen { from { transform: rotate(-4deg); } to { transform: rotate(8deg); } }',
        '@keyframes hundFreudensprung { 0% { transform: translateY(0); } 40% { transform: translateY(-16px) rotate(-6deg); } 100% { transform: translateY(0); } }',
        '@keyframes wuffAufsteigen { 0% { opacity: 1; transform: translate(0, 0) scale(0.8); } 100% { opacity: 0; transform: translate(10px, -22px) scale(1.15); } }'
    ].join('\n');
    document.head.appendChild(style);

    const bretoneSvg = [
        '<svg class="bretone-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.22));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="bretone-body">',
        '      <!-- Wedelndes Stummelschwänzchen (typisch für Bretonen!) -->',
        '      <g class="bretone-schwanz">',
        '        <ellipse cx="16" cy="54" rx="6" ry="3.8" transform="rotate(-25 16 54)" fill="#d95d1e" stroke="#7c2d12" stroke-width="1.4" />',
        '      </g>',
        '      <!-- Hintere Beine -->',
        '      <g class="bretone-bein-2" fill="#f8fafc" stroke="#7c2d12" stroke-width="1.5">',
        '        <rect x="26" y="64" width="7" height="24" rx="3.5" />',
        '        <rect x="58" y="64" width="7" height="24" rx="3.5" />',
        '      </g>',
        '      <!-- Weißer Grundkörper mit großen rötlich-orangenen Schecken -->',
        '      <path d="M 20 56 C 20 44, 42 42, 68 44 C 74 45, 76 58, 68 66 C 54 70, 26 70, 20 56 Z" fill="#ffffff" stroke="#7c2d12" stroke-width="1.8" />',
        '      <!-- Rötlich-orange Scheckung auf Rücken & Flanke -->',
        '      <path d="M 22 54 C 24 44, 46 43, 56 46 C 54 57, 38 62, 22 54 Z" fill="#d95d1e" />',
        '      <ellipse cx="63" cy="53" rx="7" ry="6" fill="#e06624" />',
        '      <!-- Vordere Beine mit rötlicher Tüpfelung -->',
        '      <g class="bretone-bein-1" fill="#ffffff" stroke="#7c2d12" stroke-width="1.5">',
        '        <rect x="22" y="65" width="7.5" height="24" rx="3.8" />',
        '        <rect x="54" y="65" width="7.5" height="24" rx="3.8" />',
        '        <circle cx="25.5" cy="76" r="1.4" fill="#d95d1e" stroke="none" />',
        '        <circle cx="57.5" cy="74" r="1.5" fill="#d95d1e" stroke="none" />',
        '      </g>',
        '      <!-- Kopf des Bretonen (rötlich-orange mit weißer Blesse & Tüpfel-Schnauze) -->',
        '      <g>',
        '        <ellipse cx="72" cy="34" rx="14" ry="12" fill="#d95d1e" stroke="#7c2d12" stroke-width="1.8" />',
        '        <!-- Weiße Schnauze & Stirnblesse -->',
        '        <path d="M 76 23 L 79 31 L 91 33 C 92 40, 84 44, 74 43 L 74 23 Z" fill="#ffffff" />',
        '        <!-- Rötliche Sommersprossen auf der Schnauze -->',
        '        <circle cx="82" cy="36" r="1" fill="#d95d1e" /><circle cx="86" cy="38" r="1.1" fill="#d95d1e" />',
        '        <!-- Fransiges, rötliches Schlappohr -->',
        '        <path class="bretone-ohr" d="M 63 26 C 56 28, 54 44, 60 48 C 66 50, 70 40, 68 28 Z" fill="#b84710" stroke="#7c2d12" stroke-width="1.5" />',
        '        <!-- Treues braunes Auge & Nase -->',
        '        <circle cx="75" cy="31" r="2.2" fill="#291509" />',
        '        <circle cx="74.4" cy="30.4" r="0.8" fill="#ffffff" />',
        '        <circle cx="91.5" cy="34.5" r="2.6" fill="#3b1d0e" />',
        '      </g>',
        '      <text class="bretone-wuff" x="78" y="18">Wuff!</text>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Bretone',
        groesse: HUND_GROESSE,
        tempo: HUND_TEMPO,
        panikTempo: HUND_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: bretoneSvg
    });

    function behandleHundKlick(event) {
        const svg = event.target.closest('.bretone-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('bretone-bellt')) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.classList.add('bretone-bellt');
        setTimeout(function() { krabbler.classList.remove('bretone-bellt'); }, 950);
    }

    document.addEventListener('mousedown', behandleHundKlick, true);
    document.addEventListener('touchstart', behandleHundKlick, { capture: true, passive: false });
})();

