window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // MAULWURF-EINSTELLUNGEN
    // ==========================================
    const MAULWURF_GROESSE = 64;
    const MAULWURF_TEMPO = 52;
    const BUDDEL_DAUER_MS = 2400;     // Wie lange bleibt er im Erdhügel abgetaucht?
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.maulwurf-body { width: 100%; height: 100%; transform-origin: 50px 85px; transition: transform 0.3s ease-in-out, opacity 0.25s; }',
        '.laeuft .maulwurf-body { animation: maulwurfWuseln 0.26s infinite alternate ease-in-out; }',
        '.laeuft .maulwurf-schaufel-1 { animation: grabSchaufel 0.22s infinite alternate ease-in-out; transform-origin: 64px 66px; }',
        '.laeuft .maulwurf-schaufel-2 { animation: grabSchaufel 0.22s infinite alternate-reverse ease-in-out; transform-origin: 36px 68px; }',
        /* BUDDEL-MODUS: Maulwurf taucht ab, Erdhügel wächst aus dem Boden! */
        '.maulwurf-buddelt .maulwurf-body { transform: translateY(38px) scaleY(0.4); opacity: 0; }',
        '.maulwurf-huegel {',
        '    opacity: 0; transform-origin: 50px 90px; transform: scaleY(0.1);',
        '    transition: opacity 0.2s, transform 0.35s cubic-bezier(0.18, 0.89, 0.32, 1.28);',
        '}',
        '.maulwurf-buddelt .maulwurf-huegel { opacity: 1; transform: scaleY(1); }',
        '@keyframes maulwurfWuseln { from { transform: translateY(0px) rotate(-2deg); } to { transform: translateY(-2px) rotate(2deg); } }',
        '@keyframes grabSchaufel { from { transform: rotate(-18deg); } to { transform: rotate(22deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const maulwurfSvg = [
        '<svg class="maulwurf-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.28));">',
        '  <!-- ERDHÜGEL (erscheint beim Buddeln / Antippen) -->',
        '  <g class="maulwurf-huegel">',
        '    <path d="M 14 90 C 24 62, 76 62, 86 90 Z" fill="#5c3a21" stroke="#3b2312" stroke-width="1.8" />',
        '    <circle cx="34" cy="76" r="2.5" fill="#3b2312" /><circle cx="52" cy="70" r="3" fill="#3b2312" /><circle cx="66" cy="78" r="2.2" fill="#3b2312" />',
        '    <!-- Kleine Erdbröckchen obenauf -->',
        '    <circle cx="44" cy="56" r="2.2" fill="#5c3a21" /><circle cx="57" cy="54" r="2.5" fill="#5c3a21" />',
        '  </g>',
        '  <g class="boden-flip-wrap">',
        '    <g class="maulwurf-body">',
        '      <!-- Kurzes Schwänzchen -->',
        '      <path d="M 20 68 L 11 64" stroke="#f4a2b8" stroke-width="3" stroke-linecap="round" />',
        '      <!-- Hintere Grabpfote -->',
        '      <ellipse class="maulwurf-schaufel-2" cx="34" cy="78" rx="8" ry="5" fill="#f4a2b8" stroke="#be6b84" stroke-width="1.3" />',
        '      <!-- Walzenförmiger, samt-schwarzer Maulwurfkörper -->',
        '      <path d="M 18 68 C 18 46, 56 44, 82 62 C 86 66, 84 74, 76 78 C 56 82, 24 82, 18 68 Z" fill="#27272a" stroke="#09090b" stroke-width="1.8" />',
        '      <!-- Glänzender Fellschimmer -->',
        '      <path d="M 28 54 Q 48 48, 66 56" stroke="#52525b" stroke-width="2.5" fill="none" stroke-linecap="round" />',
        '      <!-- Große rosa Grabschaufel-Pfote vorn mit Krallen -->',
        '      <g class="maulwurf-schaufel-1">',
        '        <ellipse cx="64" cy="76" rx="9.5" ry="6" transform="rotate(15 64 76)" fill="#f4a2b8" stroke="#be6b84" stroke-width="1.4" />',
        '        <path d="M 72 74 L 77 73 M 72 77 L 77 77 M 70 80 L 75 81" stroke="#e2e8f0" stroke-width="1.5" stroke-linecap="round" />',
        '      </g>',
        '      <!-- Spitzes rosa Schnüffelnäschen & Tasthaare -->',
        '      <ellipse cx="85" cy="66" rx="4.5" ry="3.2" fill="#f472b6" />',
        '      <path d="M 78 62 L 85 57 M 78 68 L 85 72" stroke="#71717a" stroke-width="1.1" stroke-linecap="round" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Maulwurf',
        groesse: MAULWURF_GROESSE,
        tempo: MAULWURF_TEMPO,
        panikTempo: MAULWURF_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: maulwurfSvg
    });

    function behandleMaulwurfKlick(event) {
        const svg = event.target.closest('.maulwurf-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.dataset.pausiert === 'true') return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.dataset.pausiert = 'true';
        const warAmLaufen = krabbler.classList.contains('laeuft');
        krabbler.classList.remove('laeuft');
        krabbler.classList.add('maulwurf-buddelt');

        setTimeout(function() {
            krabbler.classList.remove('maulwurf-buddelt');
            setTimeout(function() {
                krabbler.dataset.pausiert = 'false';
                if (warAmLaufen) krabbler.classList.add('laeuft');
            }, 300);
        }, BUDDEL_DAUER_MS);
    }

    document.addEventListener('mousedown', behandleMaulwurfKlick, true);
    document.addEventListener('touchstart', behandleMaulwurfKlick, { capture: true, passive: false });
})();

