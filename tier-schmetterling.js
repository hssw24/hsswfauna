window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // 1. Eigene Flügelschlag-Animationen für den Schmetterling einfügen
    const style = document.createElement('style');
    style.innerHTML = `
        /* Flügel-Drehpunkte genau an der Körpermitte (x=50) */
        .schmetterling-fluegel-links, .schmetterling-fluegel-rechts {
            transform-origin: 50px 50px;
        }

        /* Im Sitzen (Pause): Langsames, entspanntes Sonnenbaden der Flügel */
        .schmetterling-fluegel-links {
            animation: fluegelRuhe 2.2s infinite ease-in-out;
        }
        .schmetterling-fluegel-rechts {
            animation: fluegelRuhe 2.2s infinite ease-in-out;
        }

        /* Im Flug (.laeuft): Kräftiger, schneller Flügelschlag */
        .laeuft .schmetterling-fluegel-links,
        .laeuft .schmetterling-fluegel-rechts {
            animation: fluegelFlug 0.16s infinite alternate ease-in-out;
        }

        /* Bei Panik (.panik): Hektisches Flattern */
        .panik .schmetterling-fluegel-links,
        .panik .schmetterling-fluegel-rechts {
            animation: fluegelFlug 0.07s infinite alternate ease-in-out;
        }

        @keyframes fluegelRuhe {
            0%, 100% { transform: scaleX(1); }
            50% { transform: scaleX(0.45); }
        }

        @keyframes fluegelFlug {
            from { transform: scaleX(1); }
            to { transform: scaleX(0.18); }
        }
    `;
    document.head.appendChild(style);

    // 2. Schmetterling im Baukasten registrieren
    window.KrabblerTiere.push({
        name: 'Schmetterling',
        groesse: 52,      // Etwas größere Spannweite, damit die Muster wirken
        tempo: 105,       // Sanftes, zügiges Gleiten
        panikTempo: 380,  // Schnelles Davonflattern bei Berührung
        svg: `
            <svg viewBox="0 0 100 100" width="100%" height="100%" style="filter: drop-shadow(3px 6px 4px rgba(0,0,0,0.22));">
                <!-- Linker Vorder- und Hinterflügel (Monarch-Falter-Optik) -->
                <g class="schmetterling-fluegel-links">
                    <!-- Oberflügel -->
                    <path d="M 48 44 C 25 12, 4 18, 8 44 C 10 54, 30 54, 48 50 Z" fill="#ff7b00" stroke="#1a1a1a" stroke-width="2.5" />
                    <!-- Unterflügel -->
                    <path d="M 48 52 C 28 54, 12 68, 22 84 C 32 94, 46 78, 48 58 Z" fill="#ff9500" stroke="#1a1a1a" stroke-width="2.5" />
                    <!-- Flügeladern & weiße Punkte -->
                    <path d="M 46 45 L 16 30 M 46 48 L 14 43 M 46 55 L 25 76" stroke="#1a1a1a" stroke-width="1.5" />
                    <circle cx="13" cy="26" r="1.8" fill="#ffffff" />
                    <circle cx="11" cy="34" r="1.5" fill="#ffffff" />
                    <circle cx="20" cy="80" r="1.6" fill="#ffffff" />
                </g>

                <!-- Rechter Vorder- und Hinterflügel -->
                <g class="schmetterling-fluegel-rechts">
                    <!-- Oberflügel -->
                    <path d="M 52 44 C 75 12, 96 18, 92 44 C 90 54, 70 54, 52 50 Z" fill="#ff7b00" stroke="#1a1a1a" stroke-width="2.5" />
                    <!-- Unterflügel -->
                    <path d="M 52 52 C 72 54, 88 68, 78 84 C 68 94, 54 78, 52 58 Z" fill="#ff9500" stroke="#1a1a1a" stroke-width="2.5" />
                    <!-- Flügeladern & weiße Punkte -->
                    <path d="M 54 45 L 84 30 M 54 48 L 86 43 M 54 55 L 75 76" stroke="#1a1a1a" stroke-width="1.5" />
                    <circle cx="87" cy="26" r="1.8" fill="#ffffff" />
                    <circle cx="89" cy="34" r="1.5" fill="#ffffff" />
                    <circle cx="80" cy="80" r="1.6" fill="#ffffff" />
                </g>

                <!-- Fühler mit kleinen Verdickungen am Ende -->
                <path d="M 48 34 Q 42 20 36 16 M 52 34 Q 58 20 64 16" stroke="#1a1a1a" stroke-width="1.6" fill="none" stroke-linecap="round" />
                <circle cx="36" cy="16" r="1.8" fill="#1a1a1a" />
                <circle cx="64" cy="16" r="1.8" fill="#1a1a1a" />

                <!-- Schlanker Schmetterlingskörper -->
                <ellipse cx="50" cy="52" rx="3.2" ry="20" fill="#1a1a1a" />
                <circle cx="50" cy="34" r="3.5" fill="#1a1a1a" />
            </svg>
        `
    });
})();

