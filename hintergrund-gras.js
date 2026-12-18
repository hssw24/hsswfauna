(function() {
    // ==========================================
    // PROMINENTE GRAS-EINSTELLUNGEN
    // ==========================================
    const GRAS_CONFIG = {
        anzahlHalme: 160,         // Wie dicht soll die Wiese werden? (z. B. 80 = locker, 250 = dichter Rasen)
        minHoehePx: 45,           // Minimale Halmhöhe in Pixeln
        maxHoehePx: 445,          // 45 Maximale Halmhöhe in Pixeln
        halmBreitePx: 5,          // Dicke der Grashalme an der Basis
        wachstumsDauerSek: 38,    // 18 Über wie viele Sekunden verteilt sprießen alle Halme?
        einzelWachstumSek: 12.8,   // 2.8 Wie lange braucht ein einzelner Halm vom Keimen bis zur vollen Höhe?
        windStaerkeGrad: 9,       // Wie stark wiegt sich das Gras im Wind? (0 = windstill, 18 = stürmisch)
        windGeschwindigkeitSek: 4,// Dauer einer Windwelle in Sekunden
        blumenChance: 0.08        // Anteil kleiner Gänseblümchen/Löwenzahn (0.0 = nur Gras, 0.15 = viele Blumen)
    };
    // ==========================================

    function starteGrasWachstum() {
        // 1. CSS-Styles für Wiese, Wachstum und Wind-Animation
        const style = document.createElement('style');
        style.innerHTML = `
            #zoo-wiese-container {
                position: fixed;
                left: 0;
                right: 0;
                bottom: 0;
                height: ${GRAS_CONFIG.maxHoehePx + 30}px;
                pointer-events: none; /* Klicks gehen komplett durch das Gras hindurch */
                z-index: 2;           /* 0 Liegt hinter den Karten und weit unter den Tieren */
                overflow: hidden;
            }
            /* Sorgt dafür, dass die Zoo-Karten leicht transparent darüber schweben */
            .container {
                position: relative;
                z-index: 1;
            }
            .gras-halm {
                position: absolute;
                bottom: -4px;
                transform-origin: bottom center;
                transform: scaleY(0); /* Startet unsichtbar im Boden */
                animation: 
                    grasWachsen ${GRAS_CONFIG.einzelWachstumSek}s cubic-bezier(0.22, 1, 0.36, 1) forwards,
                    grasWind ${GRAS_CONFIG.windGeschwindigkeitSek}s ease-in-out infinite alternate;
            }
            @keyframes grasWachsen {
                from { transform: scaleY(0) rotate(var(--neigung)); }
                to   { transform: scaleY(1) rotate(var(--neigung)); }
            }
            @keyframes grasWind {
                from { rotate: calc(var(--wind) * -1); }
                to   { rotate: var(--wind); }
            }
        `;
        document.head.appendChild(style);

        // 2. Wiesen-Container am unteren Bildschirmrand einfügen
        const wiese = document.createElement('div');
        wiese.id = 'zoo-wiese-container';
        document.body.appendChild(wiese);

        // Verschiedene natürliche Grüntöne für Tiefe
        const gruenToene = ['#4ade80', '#22c55e', '#16a34a', '#15803d', '#65a30d', '#84cc16'];
        const blumenFarben = ['#ffffff', '#fde047', '#f472b6']; // Gänseblümchen, Löwenzahn, Klee

        // 3. Halme erzeugen und zeitversetzt wachsen lassen
        for (let i = 0; i < GRAS_CONFIG.anzahlHalme; i++) {
            const halm = document.createElement('div');
            halm.className = 'gras-halm';

            const posProzent = Math.random() * 100;
            const hoehe = GRAS_CONFIG.minHoehePx + Math.random() * (GRAS_CONFIG.maxHoehePx - GRAS_CONFIG.minHoehePx);
            const breite = GRAS_CONFIG.halmBreitePx * (0.7 + Math.random() * 0.6);
            const farbe = gruenToene[Math.floor(Math.random() * gruenToene.length)];
            const grundNeigung = (Math.random() * 16 - 8).toFixed(1) + 'deg';
            const windWinkel = (GRAS_CONFIG.windStaerkeGrad * (0.6 + Math.random() * 0.6)).toFixed(1) + 'deg';
            
            // Zeitversetztes Sprießen über die eingestellte Wachstumsdauer
            const startVerzoegerung = (Math.random() * GRAS_CONFIG.wachstumsDauerSek).toFixed(2);
            // Leicht versetzter Wind-Takt, damit eine natürliche Welle entsteht
            const windVersatz = (posProzent * 0.03).toFixed(2);

            halm.style.left = `${posProzent}%`;
            halm.style.width = `${breite}px`;
            halm.style.height = `${hoehe}px`;
            halm.style.setProperty('--neigung', grundNeigung);
            halm.style.setProperty('--wind', windWinkel);
            halm.style.animationDelay = `${startVerzoegerung}s, ${windVersatz}s`;

            // Optional kleine Blüte auf die Halmspitze setzen
            const hatBlume = Math.random() < GRAS_CONFIG.blumenChance;
            const blumenFarbe = blumenFarben[Math.floor(Math.random() * blumenFarben.length)];
            const blumeSVG = hatBlume ? `
                <circle cx="5" cy="6" r="4.5" fill="${blumenFarbe}" />
                <circle cx="5" cy="6" r="1.8" fill="#eab308" />
            ` : '';

            // Leicht gebogener Grashalm als SVG
            const biegung = Math.random() > 0.5 ? 10 : 0;
            halm.innerHTML = `
                <svg viewBox="0 0 10 100" preserveAspectRatio="none" width="100%" height="100%" style="overflow: visible;">
                    <path d="M 1 100 Q 3 50, ${biegung} 2 Q 7 50, 9 100 Z" fill="${farbe}" />
                    ${blumeSVG}
                </svg>
            `;

            wiese.appendChild(halm);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', starteGrasWachstum);
    } else {
        starteGrasWachstum();
    }
})();

