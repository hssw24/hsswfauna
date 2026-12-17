window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // 1. CSS-Animationen für Schleimfuß, Fühler-Tasten und Einzieh-Reflex
    const style = document.createElement('style');
    style.innerHTML = `
        /* Sanftes Strecken und Zusammenziehen des weichen Schneckenkörpers */
        .schnecke-koerper {
            transform-origin: 50px 58px;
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

        /* Schreck-Reaktion (.panik): Kopf und Fühler ziehen sich komplett ins Haus zurück! */
        .panik .schnecke-koerper,
        .panik .schnecke-kopf-gruppe {
            transform: translateY(22px) scaleY(0.45);
            transition: transform 0.25s ease-in;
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
        groesse: 52,      // Schön detailliertes Schneckenhaus
        tempo: 8,        //28 Gemütliches Schneckentempo (Pixel pro Sekunde)
        panikTempo: 15,   // Bewegt sich bei Schreck kaum vorwärts, da sie sich ins Haus zurückzieht

        svg: `
            <svg viewBox="0 0 100 100" width="100%" height="100%">
                <!-- Weicher Schneckenfuß (Körper & Schwanzspitze) -->
                <g class="schnecke-koerper">
                    <path d="M 43 22 C 41 42, 41 68, 50 93 C 59 68, 59 42, 57 22 Z" 
                          fill="#d8b98a" stroke="#8c6d46" stroke-width="1.8" stroke-linejoin="round" />
                    
                    <!-- Kopf- und Fühlergruppe (zieht sich bei Berührung ins Haus ein) -->
                    <g class="schnecke-kopf-gruppe">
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
                </g>

                <!-- Das Schneckenhaus (sitzt leicht schräg auf dem Rücken, mit Spirale) -->
                <g transform="rotate(-14 51 56)">
                    <!-- Äußere Schale -->
                    <ellipse cx="51" cy="56" rx="17" ry="20" fill="#a66838" stroke="#593315" stroke-width="2.2" />
                    <!-- Schattierung / Wachstumsringe -->
                    <ellipse cx="50" cy="55" rx="13" ry="15.5" fill="#bf7b45" />
                    <!-- Klassische Schneckenhaus-Spirale -->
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

