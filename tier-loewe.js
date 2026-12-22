window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // LÖWEN-EINSTELLUNGEN
    // ==========================================
    const LOEWE_GROESSE = 88;
    const LOEWE_TEMPO = 62;
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.loewe-body { width: 100%; height: 100%; transform-origin: 50px 88px; }',
        '.laeuft .loewe-body { animation: loeweSchreiten 0.42s infinite alternate ease-in-out; }',
        '.laeuft .loewe-bein-1 { animation: loeweSchritt 0.42s infinite alternate ease-in-out; transform-origin: 48px 66px; }',
        '.laeuft .loewe-bein-2 { animation: loeweSchritt 0.42s infinite alternate-reverse ease-in-out; transform-origin: 48px 66px; }',
        '.loewe-schwanz { transform-origin: 20px 56px; animation: loeweSchwanz 1.1s infinite alternate ease-in-out; }',
        '.loewe-maehne { transform-origin: 68px 40px; transition: transform 0.2s ease-out; }',
        /* Brüllen beim Antippen */
        '.loewe-bruellt .loewe-maehne { transform: scale(1.12) rotate(-6deg); }',
        '.loewe-roar { opacity: 0; font-family: system-ui, sans-serif; font-weight: 900; font-size: 13px; fill: #b45309; }',
        '.loewe-bruellt .loewe-roar { animation: roarFlug 1s ease-out forwards; }',
        '@keyframes loeweSchreiten { from { transform: translateY(0px); } to { transform: translateY(-2.5px); } }',
        '@keyframes loeweSchritt { from { transform: rotate(-15deg); } to { transform: rotate(15deg); } }',
        '@keyframes loeweSchwanz { from { transform: rotate(-12deg); } to { transform: rotate(16deg); } }',
        '@keyframes roarFlug { 0% { opacity: 1; transform: translate(0, 0) scale(0.8); } 100% { opacity: 0; transform: translate(12px, -22px) scale(1.25); } }'
    ].join('\n');
    document.head.appendChild(style);

    const loeweSvg = [
        '<svg class="loewe-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.25));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="loewe-body">',
        '      <!-- Schwanz mit dunkler Quaste -->',
        '      <g class="loewe-schwanz">',
        '        <path d="M 20 56 Q 8 46, 12 34" stroke="#d97706" stroke-width="3" fill="none" stroke-linecap="round" />',
        '        <ellipse cx="12" cy="32" rx="3.5" ry="5" fill="#78350f" />',
        '      </g>',
        '      <!-- Hintere Pranken -->',
        '      <g class="loewe-bein-2" fill="#d97706">',
        '        <rect x="24" y="64" width="8.5" height="25" rx="4" />',
        '        <rect x="56" y="64" width="8.5" height="25" rx="4" />',
        '      </g>',
        '      <!-- Goldener Löwenkörper -->',
        '      <path d="M 18 56 C 20 44, 46 44, 68 48 C 72 54, 68 66, 60 68 C 42 70, 24 68, 18 56 Z" fill="#f59e0b" stroke="#b45309" stroke-width="1.6" />',
        '      <!-- Vordere Pranken -->',
        '      <g class="loewe-bein-1" fill="#f59e0b" stroke="#b45309" stroke-width="1.4">',
        '        <rect x="20" y="65" width="9" height="25" rx="4.5" />',
        '        <rect x="52" y="65" width="9" height="25" rx="4.5" />',
        '      </g>',
        '      <!-- Prächtige Löwenmähne & Kopf -->',
        '      <g class="loewe-maehne">',
        '        <circle cx="67" cy="41" r="18" fill="#78350f" stroke="#451a03" stroke-width="1.6" />',
        '        <circle cx="71" cy="40" r="11.5" fill="#f59e0b" />',
        '        <!-- Rundes Ohr -->',
        '        <circle cx="63" cy="30" r="4" fill="#d97706" stroke="#78350f" stroke-width="1.2" />',
        '        <!-- Schnauze, Nase & Auge -->',
        '        <ellipse cx="81" cy="42" rx="5.5" ry="4.5" fill="#fde68a" />',
        '        <polygon points="84,39 87,39 85.5,41.5" fill="#451a03" />',
        '        <circle cx="73" cy="36" r="2" fill="#18181b" />',
        '        <circle cx="72.4" cy="35.4" r="0.7" fill="#ffffff" />',
        '      </g>',
        '      <text class="loewe-roar" x="78" y="22">ROAAR!</text>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Löwe',
        groesse: LOEWE_GROESSE,
        tempo: LOEWE_TEMPO,
        panikTempo: LOEWE_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: loeweSvg
    });

    function behandleLoeweKlick(event) {
        const svg = event.target.closest('.loewe-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('loewe-bruellt')) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.classList.add('loewe-bruellt');
        setTimeout(function() {
            krabbler.classList.remove('loewe-bruellt');
        }, 1050);
    }

    document.addEventListener('mousedown', behandleLoeweKlick, true);
    document.addEventListener('touchstart', behandleLoeweKlick, { capture: true, passive: false });
})();

