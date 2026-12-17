window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // 1. CSS-Animationen für Schleimfuß, Fühler-Tasten und Einzieh-Reflex
    const style = document.createElement('style');
    style.innerHTML = `
        .schnecke-koerper {
            transform-origin: 50px 56px;
            transition: transform 0.35s ease-out;
        }
        .laeuft .schnecke-koerper {
            animation: schneckeGleiten 1.6s infinite ease-in-out;
        }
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

        /* ECHTES EINIGELN: Der weiche Körper zieht sich komplett ins Haus zurück */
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
        groesse: 92, //52
        tempo: 8, // 28
        panikTempo: 28,
        eigeneKlickReaktion: true, // Deaktiviert den Wegrenn-Reflex der Engine

        svg: `
            <svg class="schnecke-svg-root" viewBox="0 0 100 100" width="100%" height="100%">
                <g class="schnecke-koerper">
                    <path d="M 43 22 C 41 42, 41 68, 50 93 C 59 68, 59 42, 57 22 Z" 
                          fill="#d8b98a" stroke="#8c6d46" stroke-width="1.8" stroke-linejoin="round" />
                    <g class="schnecke-fuehler-links">
                        <path d="M 46 24 Q 41 12 37 6" stroke="#b59363" stroke-width="2.4" fill="none" stroke-linecap="round" />
                        <circle cx="37" cy="6" r="2.2" fill="#2b2116" />
                    </g>
                    <g class="schnecke-fuehler-rechts">
                        <path d="M 54 24 Q 59 12 63 6" stroke="#b59363" stroke-width="2.4" fill="none" stroke-linecap="round" />
                        <circle cx="63" cy="6" r="2.2" fill="#2b2116" />
                    </g>
                    <path d="M 46 21 L 42 15 M 54 21 L 58 15" stroke="#9e7d50" stroke-width="1.8" stroke-linecap="round" />
                    <ellipse cx="50" cy="23" rx="7.5" ry="7" fill="#d8b98a" stroke="#8c6d46" stroke-width="1.6" />
                </g>
                <g transform="rotate(-14 51 56)">
                    <ellipse cx="51" cy="56" rx="17" ry="20" fill="#a66838" stroke="#593315" stroke-width="2.2" />
                    <ellipse cx="50" cy="55" rx="13" ry="15.5" fill="#bf7b45" />
                    <path d="M 51 56 C 54 56, 55 52, 51 50 C 45 48, 43 56, 48 61 C 55 66, 62 58, 58 48 C 53 39, 40 42, 39 54 C 38 66, 49 73, 60 68" 
                          fill="none" stroke="#593315" stroke-width="2.2" stroke-linecap="round" />
                </g>
            </svg>
        `
    });

    // 3. Einziger dauerhafter Event-Listener für Einlaufen, Kriechen UND Auslaufen!
    function behandleSchneckenKlick(event) {
        const svg = event.target.closest('.schnecke-svg-root');
        if (!svg) return;

        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.dataset.pausiert === 'true') return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        // Engine einfrieren & Schnecke ins Haus zurückziehen
        krabbler.dataset.pausiert = 'true';
        const warAmLaufen = krabbler.classList.contains('laeuft');
        krabbler.classList.remove('laeuft');
        krabbler.classList.add('schnecke-eingezogen');

        // Nach 2,5 Sekunden wieder herauskommen und die Engine weiterlaufen lassen
        setTimeout(() => {
            krabbler.classList.remove('schnecke-eingezogen');
            setTimeout(() => {
                krabbler.dataset.pausiert = 'false';
                if (warAmLaufen) krabbler.classList.add('laeuft');
            }, 400);
        }, 2500);
    }

    document.addEventListener('mousedown', behandleSchneckenKlick, true);
    document.addEventListener('touchstart', behandleSchneckenKlick, { capture: true, passive: false });
})();

