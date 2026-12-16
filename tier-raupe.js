window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // 1. Eigene Ziehharmonika-Animation für die Raupe einfügen
    const style = document.createElement('style');
    style.innerHTML = `
        /* Drehpunkt am Kopf (oben bei y=18), damit sich der Körper nach vorn zieht */
        .raupe-koerper {
            transform-origin: 50px 18px;
        }

        /* Im Kriechen (.laeuft): Rhythmische Stauchung & leichte Schlängelbewegung */
        .laeuft .raupe-koerper {
            animation: raupeKriechen 0.75s infinite ease-in-out;
        }

        /* Bei Panik (.panik): Schnelles Zusammenrollen / Zappeln */
        .panik .raupe-koerper {
            animation: raupeKriechen 0.25s infinite ease-in-out;
        }

        @keyframes raupeKriechen {
            0%   { transform: scaleY(1) scaleX(1); }
            45%  { transform: scaleY(0.66) scaleX(1.22); } /* Buckel machen (Hinterteil nachziehen) */
            100% { transform: scaleY(1) scaleX(1); }       /* Kopf nach vorne strecken */
        }
    `;
    document.head.appendChild(style);

    // 2. Raupe im Baukasten registrieren
    window.KrabblerTiere.push({
        name: 'Raupe',
        groesse: 68,// 48
        tempo: 45,          // Gemütliches Raupentempo
        panikTempo: 220,    // Flottes Davonkugeln bei Berührung
        spezialChance: 1.0, // Nutzt immer ihre eigene Spannerraupen-Fortbewegung

        spezialAktion: function(ctx) {
            // Zufälliges Ziel auf dem Bildschirm wählen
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

            // Blickrichtung zum Ziel berechnen
            const winkel = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
            ctx.krabblerInner.style.transition = 'transform 0.3s ease-out';
            ctx.krabblerInner.style.transform = `rotate(${winkel}deg)`;

            let abgebrochen = false;
            let animId = null;

            // Falls der Nutzer die Raupe antippt -> sofort an Engine-Panik übergeben
            const panikAbbruch = () => {
                abgebrochen = true;
                cancelAnimationFrame(animId);
                ctx.krabbler.classList.remove('laeuft');
            };
            ctx.krabbler.addEventListener('mousedown', panikAbbruch, { once: true });
            ctx.krabbler.addEventListener('touchstart', panikAbbruch, { once: true });

            // Dauer passend zur 0.75s-Schrittfrequenz berechnen
            const schrittDauerMs = 750;
            const gesamtDauerMs = Math.max((distanz / 45) * 1000, schrittDauerMs);

            setTimeout(() => {
                if (abgebrochen) return;
                ctx.krabbler.classList.add('laeuft');
                let startZeit = null;

                function schritt(zeit) {
                    if (abgebrochen) return;
                    if (!startZeit) startZeit = zeit;
                    const vergangen = zeit - startZeit;
                    const linearP = Math.min(vergangen / gesamtDauerMs, 1);

                    // Pulsschlag-Kurve: In der ersten Hälfte (Buckel) kaum Vorwärtsbewegung,
                    // in der zweiten Hälfte (Strecken) schiebt sie sich deutlich nach vorn!
                    const zyklus = (vergangen % schrittDauerMs) / schrittDauerMs;
                    const schub = zyklus < 0.45 
                        ? 0.2 * (zyklus / 0.45) 
                        : 0.2 + 0.8 * ((zyklus - 0.45) / 0.55);

                    const anzahlZyklen = gesamtDauerMs / schrittDauerMs;
                    const aktuelleZyklusNr = Math.floor(vergangen / schrittDauerMs);
                    const echterFortschritt = Math.min((aktuelleZyklusNr + schub) / anzahlZyklen, 1);

                    const nx = startX + deltaX * echterFortschritt;
                    const ny = startY + deltaY * echterFortschritt;
                    ctx.setzePosition(nx, ny);

                    if (linearP < 1) {
                        animId = requestAnimationFrame(schritt);
                    } else {
                        ctx.krabbler.classList.remove('laeuft');
                        ctx.krabbler.removeEventListener('mousedown', panikAbbruch);
                        ctx.krabbler.removeEventListener('touchstart', panikAbbruch);
                        ctx.fertig(); // Zurück an die Engine (für Pausen oder Abgang)
                    }
                }
                animId = requestAnimationFrame(schritt);
            }, 310);
        },

        svg: `
            <svg viewBox="0 0 100 100" width="100%" height="100%">
                <g class="raupe-koerper">
                    <!-- Kleine Stummelbeinchen an den Seiten -->
                    <g stroke="#2d5a1e" stroke-width="3" stroke-linecap="round">
                        <line x1="42" y1="30" x2="36" y2="28" />
                        <line x1="58" y1="30" x2="64" y2="28" />
                        <line x1="41" y1="42" x2="35" y2="42" />
                        <line x1="59" y1="42" x2="65" y2="42" />
                        <line x1="41" y1="68" x2="35" y2="70" />
                        <line x1="59" y1="68" x2="65" y2="70" />
                        <line x1="43" y1="80" x2="37" y2="83" />
                        <line x1="57" y1="80" x2="63" y2="83" />
                    </g>

                    <!-- Körpersegmente von hinten nach vorn (grün mit gelben Punkten) -->
                    <circle cx="50" cy="82" r="7.5" fill="#4c9a2a" stroke="#2d5a1e" stroke-width="1.5" />
                    <circle cx="50" cy="70" r="8.5" fill="#5cb832" stroke="#2d5a1e" stroke-width="1.5" />
                    <circle cx="50" cy="57" r="9"   fill="#4c9a2a" stroke="#2d5a1e" stroke-width="1.5" />
                    <circle cx="50" cy="44" r="9"   fill="#5cb832" stroke="#2d5a1e" stroke-width="1.5" />
                    <circle cx="50" cy="31" r="8.5" fill="#4c9a2a" stroke="#2d5a1e" stroke-width="1.5" />

                    <!-- Gelbe Zierpunkte auf dem Rücken -->
                    <circle cx="50" cy="70" r="2.2" fill="#ffe600" />
                    <circle cx="50" cy="57" r="2.5" fill="#ffe600" />
                    <circle cx="50" cy="44" r="2.5" fill="#ffe600" />
                    <circle cx="50" cy="31" r="2.2" fill="#ffe600" />

                    <!-- Raupenkopf & kleine Fühler -->
                    <path d="M 46 13 L 42 7 M 54 13 L 58 7" stroke="#2d5a1e" stroke-width="2" stroke-linecap="round" />
                    <circle cx="50" cy="19" r="8" fill="#3a7d1e" stroke="#224712" stroke-width="1.5" />
                    <!-- Kleine Augen -->
                    <circle cx="46.5" cy="15.5" r="1.6" fill="#111" />
                    <circle cx="53.5" cy="15.5" r="1.6" fill="#111" />
                </g>
            </svg>
        `
    });
})();

