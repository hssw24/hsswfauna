window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // PINGUIN-EINSTELLUNGEN
    // ==========================================
    const PINGUIN_GROESSE = 74;
    const PINGUIN_TEMPO = 50;
    const SCHLITTER_STRECKE = 135;    // Wie weit rutscht er auf dem Bauch?
    const SCHLITTER_DAUER_MS = 950;   // Dauer der Rutschpartie
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.pinguin-body { width: 100%; height: 100%; transform-origin: 50px 88px; transition: transform 0.22s ease-out; }',
        '.laeuft .pinguin-body { animation: pinguinWatscheln 0.36s infinite alternate ease-in-out; }',
        '.laeuft .pinguin-fuss-1 { animation: pinguinFuss 0.36s infinite alternate ease-in-out; transform-origin: 46px 76px; }',
        '.laeuft .pinguin-fuss-2 { animation: pinguinFuss 0.36s infinite alternate-reverse ease-in-out; transform-origin: 54px 76px; }',
        '.pinguin-flosse { transform-origin: 48px 46px; }',
        '.laeuft .pinguin-flosse { animation: pinguinFlosse 0.36s infinite alternate ease-in-out; }',
        /* Bauch-Rutscher & Flossenklatschen */
        '.pinguin-rutscht .pinguin-body { transform: translateY(14px) rotate(74deg); }',
        '.pinguin-rutscht .pinguin-flosse { animation: pinguinFlosse 0.12s infinite alternate ease-in-out; }',
        '@keyframes pinguinWatscheln { from { transform: rotate(-7deg); } to { transform: rotate(7deg); } }',
        '@keyframes pinguinFuss { from { transform: rotate(-16deg); } to { transform: rotate(16deg); } }',
        '@keyframes pinguinFlosse { from { transform: rotate(-12deg); } to { transform: rotate(22deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const pinguinSvg = [
        '<svg class="pinguin-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.25));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="pinguin-body">',
        '      <g class="pinguin-fuss-2" fill="#ea580c">',
        '        <ellipse cx="53" cy="87" rx="8" ry="3.5" />',
        '      </g>',
        '      <g class="pinguin-fuss-1" fill="#f97316" stroke="#c2410c" stroke-width="1.2">',
        '        <ellipse cx="47" cy="88" rx="8.5" ry="3.8" />',
        '      </g>',
        '      <polygon points="33,74 25,78 35,80" fill="#1e293b" />',
        '      <ellipse cx="48" cy="58" rx="18" ry="27" fill="#1e293b" stroke="#0f172a" stroke-width="1.6" />',
        '      <circle cx="51" cy="28" r="12.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.5" />',
        '      <path d="M 49 38 C 60 38, 65 48, 64 69 C 62 80, 54 83, 48 82 C 52 67, 52 49, 49 38 Z" fill="#ffffff" />',
        '      <path d="M 52 28 C 58 29, 60 35, 55 40 C 51 38, 50 32, 52 28 Z" fill="#facc15" />',
        '      <path class="pinguin-flosse" d="M 44 44 C 39 56, 40 70, 46 74 C 50 68, 50 54, 44 44 Z" fill="#0f172a" stroke="#334155" stroke-width="1.2" />',
        '      <circle cx="55.5" cy="25.5" r="2.4" fill="#ffffff" />',
        '      <circle cx="56.2" cy="25.5" r="1.2" fill="#09090b" />',
        '      <polygon points="61,25 75,28 61,31" fill="#f97316" stroke="#c2410c" stroke-width="1.1" stroke-linejoin="round" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');
    window.KrabblerTiere.push({
        name: 'Kaiserpinguin',
        groesse: PINGUIN_GROESSE,
        tempo: PINGUIN_TEMPO,
        panikTempo: PINGUIN_TEMPO,
        nurBoden: true,
        spezialChance: 1.0, // Steuert alle Schritte selbst -> kein Konflikt mit der Engine!
        svg: pinguinSvg,

        spezialAktion: function(ctx) {
            const flipWrap = ctx.krabbler.querySelector('.boden-flip-wrap');
            const bodenY = Math.max(40, window.innerHeight - ctx.groesse - 8);

            // Neues Ziel auf der Wiese wählen
            let zielX;
            do {
                zielX = 30 + Math.random() * Math.max(80, window.innerWidth - ctx.groesse - 60);
            } while (Math.abs(zielX - ctx.x) < 110 && window.innerWidth > 260);

            let startX = ctx.x;
            let startY = ctx.y;
            let deltaX = zielX - startX;
            let deltaY = bodenY - startY;
            let dauerMs = Math.max((Math.hypot(deltaX, deltaY) / PINGUIN_TEMPO) * 1000, 400);
            let richtung = deltaX < 0 ? -1 : 1;

            if (flipWrap) {
                flipWrap.style.transform = richtung === -1 ? 'scaleX(-1)' : 'scaleX(1)';
            }

            ctx.krabbler.classList.add('laeuft');
            let startZeit = null;
            let istAmSchlittern = false;

            // Klick-Reaktion direkt in der aktuellen Bewegung verankert
            function starteSchlittern(event) {
                event.stopPropagation();
                if (event.type === 'touchstart') event.preventDefault();
                if (istAmSchlittern) return;

                istAmSchlittern = true;
                ctx.krabbler.classList.remove('laeuft');
                ctx.krabbler.classList.add('pinguin-rutscht');

                const rutschStartX = ctx.x;
                const rohZielX = rutschStartX + (richtung * SCHLITTER_STRECKE);
                const rutschZielX = Math.max(15, Math.min(window.innerWidth - ctx.groesse - 15, rohZielX));
                const rutschDeltaX = rutschZielX - rutschStartX;
                let rutschStartZeit = null;

                function rutschFrame(zeit) {
                    if (!rutschStartZeit) rutschStartZeit = zeit;
                    const p = Math.min((zeit - rutschStartZeit) / SCHLITTER_DAUER_MS, 1);
                    const ease = 1 - Math.pow(1 - p, 2.5);

                    ctx.x = rutschStartX + rutschDeltaX * ease;
                    ctx.setzePosition(ctx.x, ctx.y);

                    if (p < 1) {
                        requestAnimationFrame(rutschFrame);
                    } else {
                        // Wieder aufrichten & sauberen neuen Zug starten
                        ctx.krabbler.classList.remove('pinguin-rutscht');
                        aufraeumen();
                        setTimeout(function() {
                            ctx.fertig();
                        }, 250);
                    }
                }
                requestAnimationFrame(rutschFrame);
            }

            function aufraeumen() {
                ctx.krabbler.removeEventListener('mousedown', starteSchlittern);
                ctx.krabbler.removeEventListener('touchstart', starteSchlittern);
            }

            ctx.krabbler.addEventListener('mousedown', starteSchlittern);
            ctx.krabbler.addEventListener('touchstart', starteSchlittern, { passive: false });

            function watschelFrame(zeit) {
                if (istAmSchlittern) return;
                if (!startZeit) startZeit = zeit;
                const p = Math.min((zeit - startZeit) / dauerMs, 1);

                ctx.x = startX + deltaX * p;
                ctx.y = startY + deltaY * p;
                ctx.setzePosition(ctx.x, ctx.y);

                if (p < 1) {
                    requestAnimationFrame(watschelFrame);
                } else {
                    ctx.krabbler.classList.remove('laeuft');
                    aufraeumen();
                    ctx.fertig();
                }
            }
            requestAnimationFrame(watschelFrame);
        }
    });
})();
