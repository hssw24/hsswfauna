window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // HEXEN-EINSTELLUNGEN
    // ==========================================
    const HEXE_GROESSE = 125;         // 105 Größe des Besen-Gespanns in Pixeln
    const HEXE_TEMPO = 90;           // 110 Flottes Flugtempo
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.hexe-float { width: 100%; height: 100%; animation: hexeWellenflug 1.5s infinite alternate ease-in-out; }',
        '.hexe-umhang { transform-origin: 48px 42px; animation: umhangFlattern 0.35s infinite alternate ease-in-out; }',
        '.hexe-besen-borsten { transform-origin: 34px 62px; animation: umhangFlattern 0.4s infinite alternate-reverse ease-in-out; }',
        /* Zaubersterne beim Antippen */
        '.hexe-zauberstern {',
        '    position: absolute; font-size: 16px; pointer-events: none;',
        '    transform: translate(-50%, -50%); animation: sternZauber 1.4s forwards ease-out;',
        '}',
        '@keyframes hexeWellenflug { from { transform: translateY(-5px) rotate(-3deg); } to { transform: translateY(5px) rotate(3deg); } }',
        '@keyframes umhangFlattern { from { transform: rotate(-5deg); } to { transform: rotate(6deg); } }',
        '@keyframes sternZauber {',
        '    0%   { opacity: 1; transform: translate(-50%, -50%) scale(0.5) rotate(0deg); }',
        '    100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(1.3) rotate(180deg); }',
        '}'
    ].join('\n');
    document.head.appendChild(style);

    const hexeSvg = [
        '<svg class="hexe-svg-root" viewBox="0 0 110 90" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(3px 6px 4px rgba(0,0,0,0.28));">',
        '  <g class="boden-flip-wrap" style="transform-origin: 55px 45px;">',
        '    <g class="hexe-float">',
        '      <!-- Reisigbesen (vorne etwas länger für den Co-Piloten) -->',
        '      <line x1="24" y1="64" x2="104" y2="46" stroke="#78350f" stroke-width="3.2" stroke-linecap="round" />',
        '      <g class="hexe-besen-borsten">',
        '        <path d="M 32 63 L 8 58 L 12 65 L 6 70 L 14 73 L 10 78 L 33 67 Z" fill="#d97706" stroke="#92400e" stroke-width="1.2" stroke-linejoin="round" />',
        '        <line x1="32" y1="62" x2="34" y2="68" stroke="#dc2626" stroke-width="2.5" />',
        '      </g>',
        '      <!-- Wehender violetter Hexenumhang (jetzt komplett frei hinter der Hexe) -->',
        '      <path class="hexe-umhang" d="M 50 36 C 32 38, 18 46, 12 54 C 26 56, 42 52, 54 48 Z" fill="#6d28d9" stroke="#4c1d95" stroke-width="1.4" />',
        '      <!-- Hexenkleid & Stiefelchen -->',
        '      <path d="M 48 38 L 42 62 L 60 60 L 56 38 Z" fill="#1e1b4b" />',
        '      <path d="M 54 59 L 62 66 L 68 64" stroke="#18181b" stroke-width="3" fill="none" stroke-linecap="round" />',
        '      <!-- Kopf & spitzer Hexenhut -->',
        '      <circle cx="55" cy="29" r="6.5" fill="#bbf7d0" stroke="#166534" stroke-width="1.2" />',
        '      <path d="M 48 30 Q 42 38, 44 44" stroke="#f97316" stroke-width="3" fill="none" stroke-linecap="round" />',
        '      <ellipse cx="55" cy="24" rx="14" ry="3" fill="#312e81" />',
        '      <path d="M 46 24 L 52 6 L 62 24 Z" fill="#312e81" stroke="#1e1b4b" stroke-width="1.2" />',
        '      <rect x="49" y="21" width="11" height="2.5" fill="#facc15" />',
        '      <!-- Arme am Besenstiel -->',
        '      <path d="M 54 40 L 70 52" stroke="#1e1b4b" stroke-width="3.2" stroke-linecap="round" />',
        '      <!-- DIE KLEINE SCHWARZE KATZE ALS CO-PILOT VORNE AUF DEM BESEN! -->',
        '      <g transform="translate(80, 29)">',
        '        <!-- Geschwungener Katzenschwanz -->',
        '        <path d="M 5 17 Q -1 11, 2 5" stroke="#18181b" stroke-width="2" fill="none" stroke-linecap="round" />',
        '        <!-- Körper & Pfötchen auf dem Stiel -->',
        '        <ellipse cx="10" cy="15" rx="5.5" ry="6.5" fill="#18181b" />',
        '        <!-- Kopf, spitze Ohren & leuchtende Augen -->',
        '        <circle cx="11" cy="7" r="4.5" fill="#18181b" />',
        '        <polygon points="7.5,4 8.5,-1 11,3.5" fill="#18181b" />',
        '        <polygon points="12,3.5 14.5,-1 15,4" fill="#18181b" />',
        '        <circle cx="12.8" cy="6.5" r="1.1" fill="#facc15" />',
        '        <circle cx="14.8" cy="8" r="0.7" fill="#f472b6" />',
        '      </g>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Fliegende Katze',
        groesse: HEXE_GROESSE,
        tempo: HEXE_TEMPO,
        panikTempo: HEXE_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        flugHoehe: 0.55,
        svg: hexeSvg
    });

    // Zauberfunken-Explosion beim Antippen
    function hexenZauber(event) {
        const svg = event.target.closest('.hexe-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        const stage = krabbler.parentElement;
        if (!stage) return;

        const rect = krabbler.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const symbole = ['✨', '⭐', '🌟', '💫'];

        for (let i = 0; i < 8; i++) {
            const stern = document.createElement('div');
            stern.className = 'hexe-zauberstern';
            stern.textContent = symbole[i % symbole.length];
            stern.style.left = cx + 'px';
            stern.style.top = cy + 'px';
            const winkel = (Math.PI * 2 / 8) * i;
            const radius = 45 + Math.random() * 40;
            stern.style.setProperty('--dx', Math.round(Math.cos(winkel) * radius) + 'px');
            stern.style.setProperty('--dy', Math.round(Math.sin(winkel) * radius) + 'px');
            stage.appendChild(stern);
            setTimeout(function() { stern.remove(); }, 1450);
        }
    }

    document.addEventListener('mousedown', hexenZauber, true);
    document.addEventListener('touchstart', hexenZauber, { capture: true, passive: false });
})();

