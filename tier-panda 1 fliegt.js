window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // PANDA-EINSTELLUNGEN
    // ==========================================
    const PANDA_GROESSE = 78;         // Knuffige Panda-Größe in Pixeln
    const PANDA_TEMPO = 42;           // Gemütliches Watschel-Tempo (Pixel/Sekunde)
    const BAMBUS_SNACK_MS = 3200;     // Wie lange mampft er Bambus beim Antippen?
    // ==========================================

    // 1. CSS-Animationen für Watscheln, Beinchen und Bambus-Mampfen
    const style = document.createElement('style');
    style.innerHTML = `
        .panda-flip-wrap {
            width: 100%;
            height: 100%;
            transition: transform 0.25s ease-out;
        }
        .panda-wobble-wrap {
            width: 100%;
            height: 100%;
            transform-origin: 50px 85px;
        }

        /* Gemütliches Watscheln beim Laufen */
        .laeuft .panda-wobble-wrap {
            animation: pandaWatscheln 0.65s infinite alternate ease-in-out;
        }
        .laeuft .panda-bein-1 {
            animation: pandaSchritt 0.65s infinite alternate ease-in-out;
        }
        .laeuft .panda-bein-2 {
            animation: pandaSchritt 0.65s infinite alternate-reverse ease-in-out;
        }

        /* Bambus-Snack beim Antippen */
        .panda-bambus {
            opacity: 0;
            transform-origin: 65px 65px;
            transform: scale(0.2) rotate(-25deg);
            transition: opacity 0.2s, transform 0.25s cubic-bezier(0.18, 0.89, 0.32, 1.28);
        }
        .panda-mampft .panda-bambus {
            opacity: 1;
            transform: scale(1) rotate(0deg);
            animation: bambusKnabbern 0.35s infinite alternate ease-in-out;
        }
        .panda-mampft .panda-kopf {
            animation: kopfKauen 0.35s infinite alternate ease-in-out;
            transform-origin: 50px 42px;
        }

        @keyframes pandaWatscheln {
            from { transform: rotate(-6deg) translateY(0px); }
            to   { transform: rotate(6deg) translateY(-2px); }
        }
        @keyframes pandaSchritt {
            from { transform: translateX(-4px); }
            to   { transform: translateX(4px); }
        }
        @keyframes bambusKnabbern {
            from { transform: rotate(-5deg); }
            to   { transform: rotate(5deg); }
        }
        @keyframes kopfKauen {
            from { transform: translateY(0px) rotate(-2deg); }
            to   { transform: translateY(2px) rotate(2deg); }
        }
    `;
    document.head.appendChild(style);

    // 2. Panda im Baukasten registrieren
    window.KrabblerTiere.push({
        name: 'Großer Panda',
        groesse: PANDA_GROESSE,
        tempo: PANDA_TEMPO,
        panikTempo: PANDA_TEMPO,
        eigeneKlickReaktion: true, // Eigene Bambus-Mampf-Reaktion statt Wegrennen
        spezialChance: 1.0,        // Watschelt immer unten auf der Wiese entlang!

        // Spezial-Bewegung: Watschelt unten am Bildschirmrand (auf der Wiese) hin und her
        spezialAktion: function(ctx) {
            // Die Engine dreht krabblerInner normal nach Flugrichtung -> für den Panda setzen wir das zurück
            ctx.krabblerInner.style.transition = 'none';
            ctx.krabblerInner.style.transform = 'rotate(0deg)';

            const flipWrap = ctx.krabbler.querySelector('.panda-flip-wrap');

            // Ziel-Höhe ist immer unten auf der Wiese (ca. 15px über dem unteren Bildschirmrand)
            const wiesenY = Math.max(40, window.innerHeight - ctx.groesse - 12);
            // Neues Ziel links oder rechts auf der Wiese wählen (mind. 120px entfernt)
            let zielX;
            do {
                zielX = 30 + Math.random() * (window.innerWidth - ctx.groesse - 60);
            } while (Math.abs(zielX - ctx.x) < 120 && window.innerWidth > 260);

            const startX = ctx.x;
            const startY = ctx.y;
            const deltaX = zielX - startX;
            const deltaY = wiesenY - startY;
            const distanz = Math.hypot(deltaX, deltaY);

            // Panda in Laufrichtung spiegeln (Standard-Grafik schaut nach rechts)
            if (flipWrap) {
                flipWrap.style.transform = deltaX < 0 ? 'scaleX(-1)' : 'scaleX(1)';
            }

            const dauerMs = Math.max((distanz / PANDA_TEMPO) * 1000, 400);
            ctx.krabbler.classList.add('laeuft');
            let startZeit = null;
            let animId = null;

            function schritt(zeit) {
                // Falls der Panda gerade Bambus mampft, kurz warten
                if (ctx.krabbler.dataset.pausiert === 'true') {
                    startZeit = null;
                    animId = requestAnimationFrame(schritt);
                    return;
                }

                if (!startZeit) startZeit = zeit;
                const vergangen = zeit - startZeit;
                const p = Math.min(vergangen / dauerMs, 1);

                ctx.x = startX + deltaX * p;
                ctx.y = startY + deltaY * p;
                ctx.setzePosition(ctx.x, ctx.y);

                if (p < 1) {
                    animId = requestAnimationFrame(schritt);
                } else {
                    ctx.krabbler.classList.remove('laeuft');
                    ctx.fertig();
                }
            }
            animId = requestAnimationFrame(schritt);
        },

        svg: `
            <svg class="panda-svg-root" viewBox="0 0 100 100" width="100%" height="100%" 
                 style="overflow: visible; filter: drop-shadow(2px 4px 4px rgba(0,0,0,0.22));">
                <g class="panda-flip-wrap">
                    <g class="panda-wobble-wrap">
                        <!-- Hintere Beine (dunkler für Tiefe) -->
                        <g class="panda-bein-2" fill="#1a1a1a">
                            <rect x="24" y="68" width="13" height="22" rx="6.5" />
                            <rect x="52" y="68" width="13" height="22" rx="6.5" />
                        </g>

                        <!-- Stummelschwänzchen hinten links -->
                        <circle cx="16" cy="64" r="6" fill="#ffffff" stroke="#1a1a1a" stroke-width="2" />

                        <!-- Knuffiger weißer Panda-Körper -->
                        <ellipse cx="44" cy="62" rx="26" ry="20" fill="#ffffff" stroke="#1a1a1a" stroke-width="2.4" />

                        <!-- Schwarzer Schultergürtel (typisch für Pandas!) -->
                        <path d="M 48 43 C 58 44, 64 54, 62 72 L 48 72 C 47 56, 47 48, 48 43 Z" fill="#1a1a1a" />

                        <!-- Vordere Beine -->
                        <g class="panda-bein-1" fill="#222222" stroke="#111" stroke-width="1.5">
                            <rect x="19" y="70" width="14" height="22" rx="7" />
                            <rect x="50" y="70" width="14" height="22" rx="7" />
                        </g>

                        <!-- Panda-Kopf (schaut leicht schräg nach rechts vorn) -->
                        <g class="panda-kopf">
                            <!-- Runde schwarze Panda-Ohren -->
                            <circle cx="54" cy="20" r="8" fill="#1a1a1a" />
                            <circle cx="80" cy="21" r="8" fill="#1a1a1a" />

                            <!-- Weißer Kopf -->
                            <ellipse cx="67" cy="36" rx="19" ry="17" fill="#ffffff" stroke="#1a1a1a" stroke-width="2.4" />

                            <!-- Typische schwarze Augenringe -->
                            <ellipse cx="61" cy="35" rx="5.5" ry="7" transform="rotate(-15 61 35)" fill="#1a1a1a" />
                            <ellipse cx="77" cy="35" rx="5.2" ry="6.8" transform="rotate(15 77 35)" fill="#1a1a1a" />

                            <!-- Glänzende Augen -->
                            <circle cx="62" cy="34" r="2.2" fill="#ffffff" />
                            <circle cx="76" cy="34" r="2.2" fill="#ffffff" />
                            <circle cx="62.5" cy="34" r="1" fill="#111111" />
                            <circle cx="75.5" cy="34" r="1" fill="#111111" />

                            <!-- Schwarze Stupsnase & freundliches Mäulchen -->
                            <ellipse cx="71" cy="42" rx="3.5" ry="2.2" fill="#1a1a1a" />
                            <path d="M 67 46 Q 71 49, 75 46" stroke="#1a1a1a" stroke-width="1.8" fill="none" stroke-linecap="round" />
                        </g>

                        <!-- Frischer Bambuszweig (erscheint beim Antippen zum Mampfen) -->
                        <g class="panda-bambus">
                            <line x1="66" y1="78" x2="86" y2="36" stroke="#4d9e2a" stroke-width="4" stroke-linecap="round" />
                            <line x1="72" y1="65" x2="75" y2="67" stroke="#2d6614" stroke-width="1.5" />
                            <line x1="79" y1="51" x2="82" y2="53" stroke="#2d6614" stroke-width="1.5" />
                            <!-- Bambusblätter -->
                            <ellipse cx="88" cy="35" rx="7" ry="2.5" transform="rotate(-25 88 35)" fill="#65c43b" />
                            <ellipse cx="83" cy="42" rx="6.5" ry="2.2" transform="rotate(20 83 42)" fill="#52ad2a" />
                        </g>
                    </g>
                </g>
            </svg>
        `
    });

    // 3. Bambus-Snack beim Antippen
    function behandlePandaKlick(event) {
        const svg = event.target.closest('.panda-svg-root');
        if (!svg) return;

        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.dataset.pausiert === 'true') return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.dataset.pausiert = 'true';
        const warAmLaufen = krabbler.classList.contains('laeuft');
        krabbler.classList.remove('laeuft');
        krabbler.classList.add('panda-mampft');

        setTimeout(() => {

krabbler.classList.remove('panda-mampft');
krabbler.dataset.pausiert = 'false';
if (warAmLaufen) krabbler.classList.add('laeuft');
}, BAMBUS_SNACK_MS);
}
document.addEventListener('mousedown', behandlePandaKlick, true);
document.addEventListener('touchstart', behandlePandaKlick, { capture: true, passive: false });
})();
