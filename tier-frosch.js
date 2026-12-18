window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // FROSCH-EINSTELLUNGEN
    // ==========================================
    const FROSCH_GROESSE = 78;   //58     // Größe in Pixeln
    const ZUNGEN_DAUER_MS = 450;      // Wie schnell schnellt die Zunge raus und rein?
    // ==========================================

    // 1. CSS-Animationen für Sprung-Beine, Blinzeln und Zungenschlag
    const style = document.createElement('style');
    style.innerHTML = `
        .frosch-hinterbeine {
            transform-origin: 50px 66px;
            transition: transform 0.15s ease-out;
        }
        /* Im Sprung (.laeuft): Hinterbeine strecken sich kraftvoll nach hinten durch */
        .laeuft .frosch-hinterbeine {
            transform: scaleY(1.45) scaleX(0.85);
        }
        /* Im Sprung wird der ganze Frosch optisch kurz etwas größer (hebt vom Boden ab) */
        .frosch-svg-root {
            transition: transform 0.18s ease-out, filter 0.18s ease-out;
            filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.22));
            overflow: visible;
        }
        .laeuft .frosch-svg-root {
            transform: scale(1.16);
            filter: drop-shadow(6px 14px 8px rgba(0,0,0,0.18));
        }

        /* Augen-Blinzeln in den Pausen */
        .frosch-augenlid {
            opacity: 0;
            animation: froschBlinzeln 4.5s infinite;
        }
        @keyframes froschBlinzeln {
            0%, 94%, 100% { opacity: 0; }
            96%, 98%      { opacity: 1; }
        }

        /* Die klebrige Froschzunge (schießt beim Antippen blitzschnell nach vorn) */
        .frosch-zunge {
            transform-origin: 50px 22px;
            transform: scaleY(0);
            opacity: 0;
            transition: transform ${ZUNGEN_DAUER_MS / 2}ms cubic-bezier(0.18, 0.89, 0.32, 1.28), opacity 0.05s;
        }
        .frosch-schnappt .frosch-zunge {
            transform: scaleY(1);
            opacity: 1;
        }
    `;
    document.head.appendChild(style);

    // 2. Frosch im Baukasten registrieren
    window.KrabblerTiere.push({
        name: 'Laubfrosch',
        groesse: FROSCH_GROESSE,
        tempo: 280,//110
        panikTempo: 110,
        eigeneKlickReaktion: true, // Eigene Zungen-Attacke beim Antippen
        spezialChance: 1.0,        // Hüpft in einzelnen Sprüngen statt zu gleiten

        // Hüpfende Fortbewegung (immer 1 bis 3 kleine Sprünge pro Zug)
        spezialAktion: function(ctx) {
            const anzahlSpruenge = Math.floor(Math.random() * 3) + 1;
            let aktuellerSprung = 0;
            let abgebrochen = false;

            const stoppBeiKlick = () => { abgebrochen = true; };
            ctx.krabbler.addEventListener('mousedown', stoppBeiKlick, { once: true });
            ctx.krabbler.addEventListener('touchstart', stoppBeiKlick, { once: true });

            function naechsterSprung() {
                if (abgebrochen || aktuellerSprung >= anzahlSpruenge) {
                    ctx.krabbler.classList.remove('laeuft');
                    ctx.krabbler.removeEventListener('mousedown', stoppBeiKlick);
                    ctx.krabbler.removeEventListener('touchstart', stoppBeiKlick);
                    ctx.fertig();
                    return;
                }

                // Kurze Sprungdistanz (70 bis 150 Pixel) innerhalb des Bildschirms wählen
                const sprungWeite = 70 + Math.random() * 80;
                const zufallsWinkel = Math.random() * Math.PI * 2;
                let zielX = ctx.x + Math.cos(zufallsWinkel) * sprungWeite;
                let zielY = ctx.y + Math.sin(zufallsWinkel) * sprungWeite;

                // Am Bildschirmrand abprallen (nach innen lenken)
                zielX = Math.max(40, Math.min(window.innerWidth - 70, zielX));
                zielY = Math.max(40, Math.min(window.innerHeight - 70, zielY));

                const startX = ctx.x;
                const startY = ctx.y;
                const deltaX = zielX - startX;
                const deltaY = zielY - startY;

                // In Sprungrichtung drehen
                const grad = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
                ctx.krabblerInner.style.transition = 'transform 0.16s ease-out';
                ctx.krabblerInner.style.transform = `rotate(${grad}deg)`;

                // Nach kurzer Drehung abspringen
                setTimeout(() => {
                    if (abgebrochen) return;
                    ctx.krabbler.classList.add('laeuft');
                    const sprungDauerMs = 280;
                    let startZeit = null;

                    function flugPhase(zeit) {
                        if (abgebrochen) return;
                        if (!startZeit) startZeit = zeit;
                        const p = Math.min((zeit - startZeit) / sprungDauerMs, 1);
                        // Kraftvoller Absprung, sanfte Landung
                        const ease = 1 - Math.pow(1 - p, 2);

                        ctx.x = startX + deltaX * ease;
                        ctx.y = startY + deltaY * ease;
                        ctx.setzePosition(ctx.x, ctx.y);

                        if (p < 1) {
                            requestAnimationFrame(flugPhase);
                        } else {
                            // Gelandet!
                            ctx.krabbler.classList.remove('laeuft');
                            aktuellerSprung++;
                            // Kurze Verschnaufpause vor dem nächsten Hüpfer
                            setTimeout(naechsterSprung, 350 + Math.random() * 400);
                        }
                    }
                    requestAnimationFrame(flugPhase);
                }, 170);
            }

            naechsterSprung();
        },

        svg: `
            <svg class="frosch-svg-root" viewBox="0 0 100 100" width="100%" height="100%">
                <!-- Lange rosafarbene Froschzunge (schießt nach oben aus dem Maul) -->
                <g class="frosch-zunge">
                    <path d="M 48 22 L 47 -45 C 47 -52, 53 -52, 53 -45 L 52 22 Z" fill="#ff5c8a" stroke="#c92a58" stroke-width="1.5" />
                    <!-- Kleine eingerollte Spitze -->
                    <circle cx="50" cy="-47" r="4.5" fill="#ff5c8a" stroke="#c92a58" stroke-width="1.5" />
                </g>

                <!-- Angezogene Hinterbeine (strecken sich im Sprung durch) -->
                <g class="frosch-hinterbeine" fill="#38b000" stroke="#1b5e00" stroke-width="2" stroke-linejoin="round">
                    <!-- Linkes Hinterbein -->
                    <path d="M 38 62 C 20 55, 18 76, 34 78 L 22 86 L 28 88 L 36 81 L 40 72 Z" />
                    <!-- Rechtes Hinterbein -->
                    <path d="M 62 62 C 80 55, 82 76, 66 78 L 78 86 L 72 88 L 64 81 L 60 72 Z" />
                </g>

                <!-- Vorderbeine -->
                <g fill="#38b000" stroke="#1b5e00" stroke-width="2" stroke-linejoin="round">
                    <path d="M 36 38 L 22 30 L 18 24 M 22 30 L 16 30 M 22 30 L 20 35" stroke-linecap="round" />
                    <path d="M 64 38 L 78 30 L 82 24 M 78 30 L 84 30 M 78 30 L 80 35" stroke-linecap="round" />
                </g>

                <!-- Rundlicher Laubfrosch-Körper -->
                <ellipse cx="50" cy="50" rx="18" ry="22" fill="#4ad600" stroke="#1b5e00" stroke-width="2.2" />
                <!-- Hellerer Rückenstreifen & Flecken -->
                <ellipse cx="50" cy="52" rx="11" ry="15" fill="#70e000" opacity="0.7" />
                <circle cx="43" cy="48" r="2.2" fill="#2b8a00" />
                <circle cx="57" cy="54" r="2.5" fill="#2b8a00" />
                <circle cx="46" cy="60" r="1.8" fill="#2b8a00" />

                <!-- Breiter Froschkopf -->
                <ellipse cx="50" cy="30" rx="16" ry="11" fill="#4ad600" stroke="#1b5e00" stroke-width="2.2" />

                <!-- Große goldene Glubschaugen -->
                <circle cx="38" cy="25" r="5.5" fill="#ffdd00" stroke="#1b5e00" stroke-width="1.8" />
                <circle cx="62" cy="25" r="5.5" fill="#ffdd00" stroke="#1b5e00" stroke-width="1.8" />
                <!-- Pupillen -->
                <ellipse cx="38" cy="24" rx="2.2" ry="3.2" fill="#111" />
                <ellipse cx="62" cy="24" rx="2.2" ry="3.2" fill="#111" />
                <!-- Glanzpunkte -->
                <circle cx="37" cy="22.5" r="1" fill="#fff" />
                <circle cx="61" cy="22.5" r="1" fill="#fff" />

                <!-- Grüne Augenlider für das Blinzeln -->
                <circle class="frosch-augenlid" cx="38" cy="25" r="5.2" fill="#38b000" />
                <circle class="frosch-augenlid" cx="62" cy="25" r="5.2" fill="#38b000" />
            </svg>
        `
    });

    // 3. Zungen-Attacke beim Antippen
    function behandleFroschKlick(event) {
        const svg = event.target.closest('.frosch-svg-root');
        if (!svg) return;

        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.dataset.pausiert === 'true') return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        // Frosch bleibt sitzen und schießt blitzschnell seine Zunge heraus!
        krabbler.dataset.pausiert = 'true';
        krabbler.classList.remove('laeuft');
        krabbler.classList.add('frosch-schnappt');

        // Nach halber Zeit zieht sich die Zunge wieder ein
        setTimeout(() => {
            krabbler.classList.remove('frosch-schnappt');
            setTimeout(() => {
                krabbler.dataset.pausiert = 'false';
            }, ZUNGEN_DAUER_MS / 2 + 100);
        }, ZUNGEN_DAUER_MS / 2);
    }

    document.addEventListener('mousedown', behandleFroschKlick, true);
    document.addEventListener('touchstart', behandleFroschKlick, { capture: true, passive: false });
})();

