window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // DRACHEN-EINSTELLUNGEN
    // ==========================================
    const DRACHEN_GROESSE = 88;       // Stattliche Drachengröße in Pixeln
    const DRACHEN_TEMPO = 95;         // Majestätisches Flugtempo
    const FEUER_DAUER_MS = 1400;      // Wie lange spuckt er Feuer (in ms)?
    // ==========================================

    // 1. CSS-Animationen für Flügelschlag, Schwanzwedeln und Feuerstrahl
    const style = document.createElement('style');
    style.innerHTML = `
        .drache-fluegel-links, .drache-fluegel-rechts {
            transform-origin: 50px 44px;
        }
        .drache-schwanz {
            transform-origin: 50px 66px;
        }

        /* Im Flug (.laeuft) oder beim Feuerspeien: Kräftiger Flügelschlag */
        .laeuft .drache-fluegel-links,
        .drache-speit-feuer .drache-fluegel-links {
            animation: dracheFluegelLinks 0.35s infinite alternate ease-in-out;
        }
        .laeuft .drache-fluegel-rechts,
        .drache-speit-feuer .drache-fluegel-rechts {
            animation: dracheFluegelRechts 0.35s infinite alternate ease-in-out;
        }

        /* Sanftes Wedeln des Drachenschwanzes */
        .laeuft .drache-schwanz {
            animation: dracheSchwanz 0.7s infinite alternate ease-in-out;
        }

        /* Feuerstrahl-Animation (standardmäßig unsichtbar) */
        .drache-feuer-gruppe {
            opacity: 0;
            transform-origin: 50px 18px;
            transform: scaleY(0.1) scaleX(0.3);
            transition: opacity 0.12s ease-out, transform 0.18s ease-out;
            pointer-events: none;
        }

        /* Aktiviert beim Antippen */
        .drache-speit-feuer .drache-feuer-gruppe {
            opacity: 1;
            transform: scaleY(1) scaleX(1);
            animation: feuerFlackern 0.1s infinite alternate;
        }

        @keyframes dracheFluegelLinks {
            from { transform: scaleX(1) rotate(0deg); }
            to   { transform: scaleX(0.45) rotate(14deg); }
        }
        @keyframes dracheFluegelRechts {
            from { transform: scaleX(1) rotate(0deg); }
            to   { transform: scaleX(0.45) rotate(-14deg); }
        }
        @keyframes dracheSchwanz {
            from { transform: rotate(-10deg); }
            to   { transform: rotate(10deg); }
        }
        @keyframes feuerFlackern {
            from { transform: scaleY(0.92) scaleX(0.95); filter: brightness(1); }
            to   { transform: scaleY(1.08) scaleX(1.06); filter: brightness(1.25); }
        }
    `;
    document.head.appendChild(style);

    // 2. Drachen im Baukasten registrieren
    window.KrabblerTiere.push({
        name: 'Grüner Drache',
        groesse: DRACHEN_GROESSE,
        tempo: DRACHEN_TEMPO,
        panikTempo: DRACHEN_TEMPO,
        eigeneKlickReaktion: true, // Verhindert Wegrennen -> stattdessen wird Feuer gespuckt!

        svg: `
            <!-- overflow="visible" erlaubt es der Flamme, weit über die SVG-Box hinauszuschießen! -->
            <svg class="drache-svg-root" viewBox="0 0 100 100" width="100%" height="100%" 
                 style="overflow: visible; filter: drop-shadow(4px 8px 5px rgba(0,0,0,0.28));">
                
                <!-- FEUERSTRAHL (schießt nach oben aus dem Maul, wenn .drache-speit-feuer aktiv ist) -->
                <g class="drache-feuer-gruppe">
                    <!-- Äußere rote Flammenzunge -->
                    <path d="M 50 18 C 36 -10, 26 -35, 38 -58 C 44 -48, 47 -62, 50 -72 C 53 -62, 56 -48, 62 -58 C 74 -35, 64 -10, 50 18 Z" 
                          fill="#ff3300" opacity="0.85" />
                    <!-- Mittlere orange Flamme -->
                    <path d="M 50 18 C 40 -4, 34 -24, 43 -44 C 47 -36, 50 -48, 50 -55 C 50 -48, 53 -36, 57 -44 C 66 -24, 60 -4, 50 18 Z" 
                          fill="#ff9900" opacity="0.92" />
                    <!-- Heißer gelb-weißer Kern -->
                    <path d="M 50 18 C 44 4, 42 -12, 47 -26 C 50 -20, 50 -30, 50 -34 C 50 -30, 50 -20, 53 -26 C 58 -12, 56 4, 50 18 Z" 
                          fill="#ffffaa" />
                    <!-- Fliegende Glut-Funken -->
                    <circle cx="34" cy="-42" r="2.2" fill="#ffcc00" />
                    <circle cx="66" cy="-46" r="2" fill="#ff5500" />
                    <circle cx="42" cy="-66" r="1.8" fill="#ffff66" />
                    <circle cx="58" cy="-64" r="2.4" fill="#ffaa00" />
                    <circle cx="50" cy="-80" r="1.6" fill="#ff4400" />
                </g>

                <!-- Linker Drachenflügel -->
                <g class="drache-fluegel-links">
                    <path d="M 45 38 L 6 24 L 14 42 L 4 50 L 22 56 L 16 66 L 45 54 Z" 
                          fill="#2e8b57" stroke="#144529" stroke-width="2" stroke-linejoin="round" />
                    <!-- Flügelknochen / Rippen -->
                    <path d="M 45 40 L 6 24 M 45 44 L 4 50 M 45 48 L 16 66" 
                          stroke="#1b5e38" stroke-width="1.8" stroke-linecap="round" />
                </g>

                <!-- Rechter Drachenflügel -->
                <g class="drache-fluegel-rechts">
                    <path d="M 55 38 L 94 24 L 86 42 L 96 50 L 78 56 L 84 66 L 55 54 Z" 
                          fill="#2e8b57" stroke="#144529" stroke-width="2" stroke-linejoin="round" />
                    <!-- Flügelknochen / Rippen -->
                    <path d="M 55 40 L 94 24 M 55 44 L 96 50 M 55 48 L 84 66" 
                          stroke="#1b5e38" stroke-width="1.8" stroke-linecap="round" />
                </g>

                <!-- Geschwungener Schwanz mit Pfeilspitze -->
                <g class="drache-schwanz">
                    <path d="M 46 64 Q 45 80, 50 94 Q 55 80, 54 64 Z" fill="#227043" stroke="#144529" stroke-width="1.8" />
                    <!-- Schwanzspitze -->
                    <polygon points="50,98 44,89 50,92 56,89" fill="#1b5e38" />
                </g>

                <!-- Muskulöser Drachenkörper & Hals -->
                <ellipse cx="50" cy="48" rx="8.5" ry="17" fill="#28804e" stroke="#144529" stroke-width="2" />
                <ellipse cx="50" cy="30" rx="5" ry="9" fill="#28804e" stroke="#144529" stroke-width="1.8" />

                <!-- Goldene Rückenzacken -->
                <polygon points="50,34 48,38 52,38" fill="#e6b800" />
                <polygon points="50,43 47.5,48 52.5,48" fill="#e6b800" />
                <polygon points="50,53 48,58 52,58" fill="#e6b800" />

                <!-- Goldene Hörner -->
                <path d="M 46 21 Q 41 26, 39 31 M 54 21 Q 59 26, 61 31" 
                      stroke="#e6b800" stroke-width="2.6" fill="none" stroke-linecap="round" />

                <!-- Drachenkopf & Schnauze -->
                <path d="M 45 24 L 46 14 L 50 11 L 54 14 L 55 24 Z" 
                      fill="#227043" stroke="#144529" stroke-width="1.8" stroke-linejoin="round" />
                
                <!-- Glühende gelbe Drachenaugen & Nüstern -->
                <circle cx="46.5" cy="19" r="1.5" fill="#ffee00" />
                <circle cx="53.5" cy="19" r="1.5" fill="#ffee00" />
                <circle cx="48" cy="13.5" r="0.8" fill="#111" />
                <circle cx="52" cy="13.5" r="0.8" fill="#111" />
            </svg>
        `
    });

    // 3. Feuer-Reaktion beim Antippen
    function behandleDrachenKlick(event) {
        const svg = event.target.closest('.drache-svg-root');
        if (!svg) return;

        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.dataset.pausiert === 'true') return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        // Drache bleibt auf der Stelle in der Luft stehen und speit Feuer!
        krabbler.dataset.pausiert = 'true';
        const warAmFliegen = krabbler.classList.contains('laeuft');
        krabbler.classList.add('drache-speit-feuer');

        setTimeout(() => {
            krabbler.classList.remove('drache-speit-feuer');
            krabbler.dataset.pausiert = 'false';
            if (warAmFliegen) krabbler.classList.add('laeuft');
        }, FEUER_DAUER_MS);
    }

    document.addEventListener('mousedown', behandleDrachenKlick, true);
    document.addEventListener('touchstart', behandleDrachenKlick, { capture: true, passive: false });
})();
