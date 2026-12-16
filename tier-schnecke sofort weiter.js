window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // 1. CSS-Animationen für Schleimfuß, Fühler-Tasten und Einzieh-Reflex
    const style = document.createElement('style');
    style.innerHTML = `
        /* Sanftes Strecken und Zusammenziehen des weichen Schneckenkörpers */
        .schnecke-koerper {
            transform-origin: 50px 56px;
            transition: transform 0.35s ease-out;
        }
        .laeuft .schnecke-koerper {
            animation: schneckeGleiten 1.6s infinite ease-in-out;
        }

        /* Fühler tasten während des Kriechens suchend hin und her */
        .schnecke-fuehler-links {
            transform-origin: 46px 24px;
        }
        .schnecke-fuehler-rechts {
            transform-origin: 54px 24px;
        }
        .laeuft .schnecke-fuehler-links {
            animation: fuehlerTastenLinks 1.4s infinite ease-in-out;
        }
        .laeuft .schnecke-fuehler-rechts {
            animation: fuehlerTastenRechts 1.4s infinite ease-in-out;
        }

        /* ECHTES EINIGELN: Der gesamte weiche Körper zieht sich in die Mitte des Hauses zurück */
        .schnecke-eingezogen .schnecke-koerper {
            animation: none !important;
            transform: scale(0.15) !important;
            transition: transform 0.22s ease-in;
        }

        @keyframes schneckeGleiten {
            0%, 100% { transform: scaleY(1) scaleX(1); }
            50%      { transform: scaleY(0.88) scaleX(1.06); }
        }

        @keyframes fuehlerTastenLinks {
            0%, 100% { transform: rotate(0deg) scaleY(1); }
            50%      { transform: rotate(-14deg) scaleY(0.85); }
        }

        @keyframes fuehlerTastenRechts {
            0%, 100% { transform: rotate(0deg) scaleY(1); }
            50%      { transform: rotate(14deg) scaleY(0.85); }
        }
    `;
    document.head.appendChild(style);

    // 2. Schnecke im Baukasten registrieren
    window.KrabblerTiere.push({
        name: 'Schnecke',
        groesse: 52,
        tempo: 28,
        panikTempo: 28,
        spezialChance: 1.0, // Schnecke übernimmt ihre eigene Kriech- und Einigel-Logik

        spezialAktion: function(ctx) {
            // Zufälliges Ziel wählen
            const zielX = Math.random() * (window.innerWidth - 80) + 40;
            const zielY = Math.random() * (window.innerHeight - 80) + 40;

            const startX = ctx.x;
            const startY = ctx.y;
            const deltaX = zielX - startX;
            const deltaY = zielY - startY;
            const distanz = Math.hypot(deltaX, deltaY);

            if (distanz < 20) {
                ctx.fertig();
                return;
            }

            // Gemütlich in Richtung Ziel drehen
            const winkel = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
            ctx.krabblerInner.style.transition = 'transform 0.5s ease-out';
            ctx.krabblerInner.style.transform = `rotate(${winkel}deg)`;

            let istEingezogen = false;
            let animId = null;

            // Eigene Schreck-Reaktion abfangen (verhindert das Wegrennen der Engine!)
            const einigeln = (event) => {
                event.stopImmediatePropagation(); // Stoppt den Flucht-Reflex der Haupt-Engine!
                if (event.type === 'touchstart') event.preventDefault();
                if (istEingezogen) return;

                istEingezogen = true;
                cancelAnimationFrame(animId);

                // Sofort anhalten und ins Haus zurückziehen
                ctx.krabbler.classList.remove('laeuft', 'panik');
                ctx.krabbler.classList.add('schnecke-eingezogen');

                // Nach 2,5 Sekunden vorsichtig wieder herauskommen und weiterkriechen
                setTimeout(() => {
                    ctx.krabbler.classList.remove('schnecke-eingezogen');
                    setTimeout(() => {
                        aufraeumen();
                        ctx.fertig();
                    }, 400); // Kurz warten, bis der Kopf wieder komplett draußen ist
                }, 2500);
            };

            const aufraeumen = () => {
                ctx.krabbler.removeEventListener('mousedown', einigeln, true);
                ctx.krabbler.removeEventListener('touchstart', einigeln, true);
            };

            // Event in der Capture-Phase (true) abfangen, noch bevor die Engine es sieht
            ctx.krabbler.addEventListener('mousedown', einigeln, true);
            ctx.krabbler.addEventListener('touchstart', einigeln, true);

            const dauerMs = (distanz / 28) * 1000;

            setTimeout(() => {
                if (istEingezogen) return;
                ctx.krabbler.classList.add('laeuft');
                let startZeit = null;

                function schritt(zeit) {
                    if (istEingezogen) return;
                    if (!startZeit) startZeit = zeit;
                    const p = Math.min((zeit - startZeit) / dauerMs, 1);

                    ctx.setzePosition(startX + deltaX * p, startY + deltaY * p);

                    if (p < 1) {
                        animId = requestAnimationFrame(schritt);
                    } else {
                        ctx.krabbler.classList.remove('laeuft');
                        aufraeumen();
                        ctx.fertig();
                    }
                }
                animId = requestAnimationFrame(schritt);
            }, 520);
        },

        svg: `
            <svg viewBox="0 0 100 100" width="100%" height="100%">
                <!-- Weicher Schneckenfuß & Kopf (zieht sich bei .schnecke-eingezogen komplett ins Haus) -->
                <g class="schnecke-koerper">
                    <path d="M 43 22 C 41 42, 41 68, 50 93 C 59 68, 59 42, 57 22 Z" 
                          fill="#d8b98a" stroke="#8c6d46" stroke-width="1.8" stroke-linejoin="round" />
                    
                    <!-- Zwei lange obere Augenfühler -->
                    <g class="schnecke-fuehler-links">
                        <path d="M 46 24 Q 41 12 37 6" stroke="#b59363" stroke-width="2.4" fill="none" stroke-linecap="round" />
                        <circle cx="37" cy="6" r="2.2" fill="#2b2116" />
                    </g>
                    <g class="schnecke-fuehler-rechts">
                        <path d="M 54 24 Q 59 12 63 6" stroke="#b59363" stroke-width="2.4" fill="none" stroke-linecap="round" />
                        <circle cx="63" cy="6" r="2.2" fill="#2b2116" />
                    </g>

                    <!-- Zwei kurze untere Tastfühler -->
                    <path d="M 46 21 L 42 15 M 54 21 L 58 15" stroke="#9e7d50" stroke-width="1.8" stroke-linecap="round" />

                    <!-- Abgerundeter Schneckenkopf -->
                    <ellipse cx="50" cy="23" rx="7.5" ry="7" fill="#d8b98a" stroke="#8c6d46" stroke-width="1.6" />
                </g>

                <!-- Das Schneckenhaus (bleibt beim Einziehen sichtbar liegen) -->
                <g transform="rotate(-14 51 56)">
                    <ellipse cx="51" cy="56" rx="17" ry="20" fill="#a66838" stroke="#593315" stroke-width="2.2" />
                    <ellipse cx="50" cy="55" rx="13" ry="15.5" fill="#bf7b45" />
                    <path d="M 51 56 
                             C 54 56, 55 52, 51 50 
                             C 45 48, 43 56, 48 61 
                             C 55 66, 62 58, 58 48 
                             C 53 39, 40 42, 39 54 
                             C 38 66, 49 73, 60 68" 
                          fill="none" stroke="#593315" stroke-width="2.2" stroke-linecap="round" />
                </g>
            </svg>
        `
    });
})();
