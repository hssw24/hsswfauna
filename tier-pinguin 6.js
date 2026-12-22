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
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: pinguinSvg
    });

    function behandlePinguinKlick(event) {
        const svg = event.target.closest('.pinguin-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        // Verhindert Doppel-Klicks während des Rutschens
        if (!krabbler || krabbler.dataset.pausiert === 'true') return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        // 1. Engine sofort einfrieren
        krabbler.dataset.pausiert = 'true';
        krabbler.classList.remove('laeuft');
        krabbler.classList.add('pinguin-rutscht');

        // 2. Aktuelle Blickrichtung & exakte Pixel-Position sicher auslesen
        const flipWrap = krabbler.querySelector('.boden-flip-wrap');
        const richtung = (flipWrap && flipWrap.style.transform.indexOf('-1') !== -1) ? -1 : 1;

        const matrix = new DOMMatrixReadOnly(window.getComputedStyle(krabbler).transform);
        const startX = isNaN(matrix.m41) ? 0 : matrix.m41;
        const startY = isNaN(matrix.m42) ? 0 : matrix.m42;
        const breite = parseFloat(krabbler.style.width) || PINGUIN_GROESSE;

        // 3. Zielpunkt berechnen (innerhalb der Bildschirmränder bleiben)
        const rohZielX = startX + (richtung * SCHLITTER_STRECKE);
        const zielX = Math.max(15, Math.min(window.innerWidth - breite - 15, rohZielX));
        const deltaX = zielX - startX;

        let startZeit = null;

        function schlitterFrame(zeit) {
            if (!startZeit) startZeit = zeit;
            const p = Math.min((zeit - startZeit) / SCHLITTER_DAUER_MS, 1);
            const ease = 1 - Math.pow(1 - p, 2.5);
            const aktuelleX = startX + deltaX * ease;

            krabbler.style.transform = 'translate3d(' + aktuelleX + 'px, ' + startY + 'px, 0)';

            if (p < 1) {
                requestAnimationFrame(schlitterFrame);
            } else {
                // Exakte Endposition festschreiben & wieder aufrichten
                krabbler.style.transform = 'translate3d(' + zielX + 'px, ' + startY + 'px, 0)';
                krabbler.classList.remove('pinguin-rutscht');

                // Kurze Verschnaufpause nach dem Aufstehen, bevor die Engine wieder übernimmt
                setTimeout(function() {
                    krabbler.dataset.pausiert = 'false';
                }, 320);
            }
        }

        requestAnimationFrame(schlitterFrame);
    }

    document.addEventListener('mousedown', behandlePinguinKlick, true);
    document.addEventListener('touchstart', behandlePinguinKlick, { capture: true, passive: false });
})();


