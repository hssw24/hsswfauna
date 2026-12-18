window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // WEIHNACHTSMANN-EINSTELLUNGEN
    // ==========================================
    const SCHLITTEN_GROESSE = 145;    // Breite des Gespanns (Schlitten + Rentiere) in Pixeln
    const FLUG_TEMPO = 95;            // Majestätisches Flugtempo
    const GESCHENK_BLEIBT_MS = 12000; // Wie lange liegen abgeworfene Geschenke auf der Wiese?
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.santa-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.3s ease-out; }',
        '.santa-float-wrap { width: 100%; height: 100%; animation: santaSchweben 1.8s infinite alternate ease-in-out; }',
        '.rentier-beine-1 { animation: rentierGalopp 0.28s infinite alternate ease-in-out; transform-origin: 72px 58px; }',
        '.rentier-beine-2 { animation: rentierGalopp 0.28s infinite alternate-reverse ease-in-out; transform-origin: 85px 56px; }',
        '.rudolph-nase { animation: naseBlinken 0.9s infinite alternate ease-in-out; }',
        /* Goldstaub-Sternchen hinter dem Schlitten */
        '.santa-goldstaub {',
        '    position: absolute; width: 6px; height: 6px; border-radius: 50%;',
        '    background: #fde047; box-shadow: 0 0 8px 2px #facc15;',
        '    pointer-events: none; transform: translate(-50%, -50%);',
        '    animation: goldVerblassen 1.4s forwards ease-out;',
        '}',
        /* Abgeworfenes Geschenk mit Fallschirm */
        '.santa-geschenk-drop {',
        '    position: absolute; width: 34px; height: 48px; pointer-events: none;',
        '    transform: translate(-50%, -50%); transition: top 2.6s cubic-bezier(0.25, 0.8, 0.4, 1);',
        '}',
        '@keyframes santaSchweben { from { transform: translateY(-4px) rotate(-2deg); } to { transform: translateY(4px) rotate(2deg); } }',
        '@keyframes rentierGalopp { from { transform: rotate(-16deg); } to { transform: rotate(16deg); } }',
        '@keyframes naseBlinken { from { opacity: 0.7; r: 2.2; } to { opacity: 1; r: 3.2; } }',
        '@keyframes goldVerblassen { 0% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); } 100% { opacity: 0; transform: translate(-50%, 10px) scale(0.1); } }'
    ].join('\n');
    document.head.appendChild(style);

    // SVG-Grafik: Schlitten mit Weihnachtsmann + 2 Rentiere (schaut nach rechts)
    const santaSvg = [
        '<svg class="santa-svg-root" viewBox="0 0 140 80" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(3px 6px 5px rgba(0,0,0,0.28));">',
        '  <g class="santa-flip-wrap" style="transform-origin: 70px 40px;">',
        '    <g class="santa-float-wrap">',
        '      <!-- Zügel vom Schlitten zu den Rentieren -->',
        '      <path d="M 46 44 Q 68 50, 96 36" stroke="#eab308" stroke-width="1.4" fill="none" />',
        '      <path d="M 46 46 Q 76 52, 114 35" stroke="#eab308" stroke-width="1.4" fill="none" />',
        '      <!-- HINTERES RENTIER -->',
        '      <g transform="translate(82, 26)">',
        '        <g class="rentier-beine-1" stroke="#78350f" stroke-width="2.4" stroke-linecap="round">',
        '          <line x1="6" y1="22" x2="1" y2="33" /><line x1="18" y1="22" x2="24" y2="33" />',
        '        </g>',
        '        <ellipse cx="12" cy="18" rx="10" ry="6" fill="#92400e" />',
        '        <path d="M 19 16 L 23 7 L 28 9 L 25 16 Z" fill="#92400e" />',
        '        <path d="M 22 7 L 20 1 M 22 4 L 25 2" stroke="#fde68a" stroke-width="1.4" stroke-linecap="round" />',
        '      </g>',
        '      <!-- VORDERES RENTIER (RUDOLPH MIT LEUCHTENDER ROTER NASE!) -->',
        '      <g transform="translate(104, 24)">',
        '        <g class="rentier-beine-2" stroke="#78350f" stroke-width="2.5" stroke-linecap="round">',
        '          <line x1="6" y1="22" x2="0" y2="34" /><line x1="18" y1="22" x2="25" y2="34" />',
        '        </g>',
        '        <ellipse cx="12" cy="18" rx="10.5" ry="6.2" fill="#a14812" />',
        '        <path d="M 19 16 L 23 6 L 29 9 L 25 16 Z" fill="#a14812" />',
        '        <path d="M 22 6 L 20 0 M 22 3 L 25 1" stroke="#fde68a" stroke-width="1.5" stroke-linecap="round" />',
        '        <circle class="rudolph-nase" cx="29.5" cy="9" r="2.6" fill="#ef4444" />',
        '      </g>',
        '      <!-- GESCHENKESACK IM SCHLITTEN -->',
        '      <circle cx="20" cy="40" r="11" fill="#b45309" stroke="#78350f" stroke-width="1.5" />',
        '      <rect x="13" y="29" width="7" height="7" fill="#22c55e" stroke="#15803d" stroke-width="1" />',
        '      <rect x="21" y="27" width="8" height="8" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1" />',
        '      <!-- WEIHNACHTSMANN -->',
        '      <ellipse cx="36" cy="40" rx="8" ry="10" fill="#dc2626" />',
        '      <circle cx="37" cy="27" r="6" fill="#fed7aa" />',
        '      <!-- Weißer Rauschebart -->',
        '      <path d="M 33 28 Q 38 38, 44 30 Q 40 27, 33 28 Z" fill="#ffffff" />',
        '      <!-- Rote Zipfelmütze mit Bommel -->',
        '      <path d="M 31 24 Q 36 13, 25 17 L 31 24 Z" fill="#dc2626" />',
        '      <rect x="31" y="22" width="12" height="3.2" rx="1.5" fill="#ffffff" />',
        '      <circle cx="24" cy="17" r="2.5" fill="#ffffff" />',
        '      <!-- ROTER SCHLITTEN MIT GOLDENEN KUFEN -->',
        '      <path d="M 8 42 L 48 42 C 52 42, 54 48, 50 54 L 12 54 C 8 54, 6 47, 8 42 Z" fill="#dc2626" stroke="#991b1b" stroke-width="1.6" />',
        '      <path d="M 8 43 L 49 43" stroke="#facc15" stroke-width="2" />',
        '      <path d="M 4 61 L 54 61 Q 62 61, 60 53" stroke="#eab308" stroke-width="2.6" fill="none" stroke-linecap="round" />',
        '      <line x1="16" y1="54" x2="16" y2="61" stroke="#eab308" stroke-width="2" />',
        '      <line x1="42" y1="54" x2="42" y2="61" stroke="#eab308" stroke-width="2" />',
        '      <!-- Unsichtbarer Anker für Goldstaub hinter den Kufen -->',
        '      <circle class="santa-gold-anker" cx="6" cy="58" r="1" fill="transparent" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Weihnachtsmann',
        groesse: SCHLITTEN_GROESSE,
        tempo: FLUG_TEMPO,
        panikTempo: FLUG_TEMPO,
        eigeneKlickReaktion: true,
        spezialChance: 1.0, // Steuert seinen sanften Tiefflug über den Himmel selbst
        svg: santaSvg,

        spezialAktion: function(ctx) {
            ctx.krabblerInner.style.transition = 'none';
            ctx.krabblerInner.style.transform = 'rotate(0deg)';

            const flipWrap = ctx.krabbler.querySelector('.santa-flip-wrap');
            // Fliegt bevorzugt in der oberen bis mittleren Bildschirmhälfte
            const maxFlugY = Math.max(80, window.innerHeight * 0.62);
            const zielX = 40 + Math.random() * Math.max(100, window.innerWidth - ctx.groesse - 80);
            const zielY = 30 + Math.random() * (maxFlugY - 40);

            let startX = ctx.x;
            let startY = ctx.y;
            let deltaX = zielX - startX;
            let deltaY = zielY - startY;
            let dauerMs = Math.max((Math.hypot(deltaX, deltaY) / FLUG_TEMPO) * 1000, 800);

            if (flipWrap) {
                flipWrap.style.transform = deltaX < 0 ? 'scaleX(-1)' : 'scaleX(1)';
            }

            ctx.krabbler.classList.add('laeuft');
            let startZeit = null;

            function flugSchritt(zeit) {
                if (!startZeit) startZeit = zeit;
                const p = Math.min((zeit - startZeit) / dauerMs, 1);
                // Sanftes Beschleunigen und Abbremsen (Ease-In-Out)
                const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

                ctx.x = startX + deltaX * ease;
                ctx.y = startY + deltaY * ease;
                ctx.setzePosition(ctx.x, ctx.y);

                if (p < 1) {
                    requestAnimationFrame(flugSchritt);
                } else {
                    ctx.krabbler.classList.remove('laeuft');
                    ctx.fertig();
                }
            }
            requestAnimationFrame(flugSchritt);
        }
    });

    // Goldstaub-Spur hinter dem Schlitten erzeugen
    setInterval(function() {
        const ankerListe = document.querySelectorAll('.santa-gold-anker');
        ankerListe.forEach(function(anker) {
            const krabbler = anker.closest('.web-krabbler-tier');
            if (!krabbler || !krabbler.classList.contains('laeuft')) return;

            const stage = krabbler.parentElement;
            if (!stage) return;

            const rect = anker.getBoundingClientRect();
            const stern = document.createElement('div');
            stern.className = 'santa-goldstaub';
            stern.style.left = (rect.left + (Math.random() * 10 - 5)) + 'px';
            stern.style.top = (rect.top + (Math.random() * 10 - 5)) + 'px';
            stage.appendChild(stern);
            setTimeout(function() { stern.remove(); }, 1450);
        });
    }, 110);

    // Geschenke-Abwurf am Fallschirm beim Antippen!
    function wirfGeschenkAb(event) {
        const svg = event.target.closest('.santa-svg-root');
        if (!svg) return;

        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        const stage = krabbler.parentElement;
        if (!stage) return;

        const rect = krabbler.getBoundingClientRect();
        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height * 0.7;

        const farben = [
            { box: '#ef4444', band: '#facc15' },
            { box: '#3b82f6', band: '#ffffff' },
            { box: '#22c55e', band: '#ef4444' },
            { box: '#a855f7', band: '#fde047' }
        ];
        const farbe = farben[Math.floor(Math.random() * farben.length)];

        const paket = document.createElement('div');
        paket.className = 'santa-geschenk-drop';
        paket.style.left = startX + 'px';
        paket.style.top = startY + 'px';
        paket.innerHTML = [
            '<svg viewBox="0 0 40 56" width="100%" height="100%">',
            '  <!-- Fallschirm -->',
            '  <path d="M 4 18 C 4 4, 36 4, 36 18 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />',
            '  <line x1="6" y1="18" x2="14" y2="32" stroke="#94a3b8" stroke-width="1" />',
            '  <line x1="34" y1="18" x2="26" y2="32" stroke="#94a3b8" stroke-width="1" />',
            '  <!-- Geschenkpaket mit Schleife -->',
            '  <rect x="10" y="32" width="20" height="18" rx="2" fill="' + farbe.box + '" />',
            '  <rect x="18" y="32" width="4" height="18" fill="' + farbe.band + '" />',
            '  <rect x="10" y="39" width="20" height="4" fill="' + farbe.band + '" />',
            '  <circle cx="18" cy="30" r="2.5" fill="none" stroke="' + farbe.band + '" stroke-width="1.8" />',
            '  <circle cx="22" cy="30" r="2.5" fill="none" stroke="' + farbe.band + '" stroke-width="1.8" />',
            '</svg>'
        ].join('');

        stage.appendChild(paket);

        // Sanft nach unten auf die Wiese schweben lassen
        requestAnimationFrame(function() {
            const landeY = Math.max(100, window.innerHeight - 36);
            paket.style.top = landeY + 'px';
        });

        setTimeout(function() { paket.remove(); }, GESCHENK_BLEIBT_MS);
    }

    document.addEventListener('mousedown', wirfGeschenkAb, true);
    document.addEventListener('touchstart', wirfGeschenkAb, { capture: true, passive: false });
})();

