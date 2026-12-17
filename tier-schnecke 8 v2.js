window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // SCHNECKEN-EINSTELLUNGEN
    // ==========================================
    const SCHNECKEN_GROESSE = 152;    // Größe der Schnecke in Pixeln
    const SCHNECKEN_TEMPO = 28;        // Gemütliche 8 Pixel pro Sekunde
    // ==========================================

    // Spur-Breite und Trocknungszeit passen sich jetzt automatisch an Größe & Tempo an!
    const SPUR_BREITE = Math.round(SCHNECKEN_GROESSE * 0.22); // ca. 25px bei 112px Größe
    const SPUR_LEBENSDAUER_MS = Math.max(7500, Math.round((SCHNECKEN_GROESSE * 1.4 / SCHNECKEN_TEMPO) * 1000));

    // 1. CSS-Animationen für Schleimfuß, Einigeln und funkelnde Schleimspur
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

        /* Einzieh-Reflex ins Schneckenhaus */
        .schnecke-eingezogen .schnecke-koerper {
            animation: none !important;
            transform: scale(0.15) !important;
            transition: transform 0.22s ease-in;
        }

        /* Die funkelnde Schleimspur auf dem Bildschirm */
        .schnecken-schleim-punkt {
            position: absolute;
            border-radius: 50%;
            pointer-events: none;
            background: radial-gradient(circle, rgba(210, 240, 255, 0.8) 0%, rgba(175, 215, 235, 0.45) 55%, transparent 100%);
            box-shadow: 0 0 6px rgba(255, 255, 255, 0.85);
            transform: translate(-50%, -50%);
            animation: schleimVerdunsten ${SPUR_LEBENSDAUER_MS}ms forwards ease-out;
        }

        /* Kleine Funkel-Sternchen in der Spur */
        .schnecken-glitzer {
            position: absolute;
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: #ffffff;
            box-shadow: 0 0 8px 2px rgba(200, 240, 255, 0.95);
            pointer-events: none;
            transform: translate(-50%, -50%) scale(0);
            animation: glitzerFunkeln 1.6s ease-in-out forwards;
        }

        @keyframes schleimVerdunsten {
            0%   { opacity: 0.9;  transform: translate(-50%, -50%) scale(1); }
            75%  { opacity: 0.65; transform: translate(-50%, -50%) scale(0.96); }
            100% { opacity: 0;    transform: translate(-50%, -50%) scale(0.75); }
        }

        @keyframes glitzerFunkeln {
            0%   { transform: translate(-50%, -50%) scale(0); opacity: 0; }
            40%  { transform: translate(-50%, -50%) scale(1.4); opacity: 1; }
            100% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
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
        groesse: SCHNECKEN_GROESSE,
        tempo: SCHNECKEN_TEMPO,
        panikTempo: SCHNECKEN_TEMPO,
        eigeneKlickReaktion: true,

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
                    <!-- Unsichtbarer Ankerpunkt genau an der Schwanzspitze für die Schleimspur -->
                    <circle class="schnecke-schwanz-anker" cx="50" cy="84" r="1" fill="transparent" />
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

    // 3. Einigel-Reaktion beim Antippen
    function behandleSchneckenKlick(event) {
        const svg = event.target.closest('.schnecke-svg-root');
        if (!svg) return;

        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.dataset.pausiert === 'true') return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.dataset.pausiert = 'true';
        const warAmLaufen = krabbler.classList.contains('laeuft');
        krabbler.classList.remove('laeuft');
        krabbler.classList.add('schnecke-eingezogen');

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

/*
    // 4. Schleimspur-Generator direkt an der Schwanzspitze
    let letzteSpurX = null;
    let letzteSpurY = null;

    setInterval(() => {
        const anker = document.querySelector('.schnecke-schwanz-anker');
        if (!anker) return;

        const krabbler = anker.closest('.web-krabbler-tier');
        const stage = document.getElementById('web-krabbler-stage');
        if (!krabbler || !stage || !krabbler.classList.contains('laeuft')) return;

        // Exakte Position der Schwanzspitze auf dem Bildschirm auslesen
        const rect = anker.getBoundingClientRect();
        const posX = rect.left + rect.width / 2;
        const posY = rect.top + rect.height / 2;

        // Tropfenabstand proportional zur Spurbreite setzen, damit eine lückenlose Bahn entsteht
        const mindestAbstand = Math.max(3, SPUR_BREITE * 0.25);
        if (letzteSpurX !== null && Math.hypot(posX - letzteSpurX, posY - letzteSpurY) < mindestAbstand) {
            return;
        }
        letzteSpurX = posX;
        letzteSpurY = posY;

        // Schleim-Tropfen genau an der Schwanzspitze platzieren
        const tropfen = document.createElement('div');
        tropfen.className = 'schnecken-schleim-punkt';
        const breite = SPUR_BREITE + (Math.random() * 4 - 2);
        tropfen.style.width = `${breite}px`;
        tropfen.style.height = `${breite}px`;
        tropfen.style.left = `${posX}px`;
        tropfen.style.top = `${posY}px`;

        stage.insertBefore(tropfen, krabbler);
        setTimeout(() => tropfen.remove(), SPUR_LEBENSDAUER_MS);

        // Glitzer-Funkeln über die volle Breite der Spur verteilen
        if (Math.random() < 0.45) {
            const glitzer = document.createElement('div');
            glitzer.className = 'schnecken-glitzer';
            const streuung = SPUR_BREITE * 0.7;
            glitzer.style.left = `${posX + (Math.random() * streuung - streuung / 2)}px`;
            glitzer.style.top = `${posY + (Math.random() * streuung - streuung / 2)}px`;
            stage.insertBefore(glitzer, krabbler);
            setTimeout(() => glitzer.remove(), 1650);
        }
    }, 180);*/

    // 4. Schleimspur-Generator direkt an der Schwanzspitze (unterstützt jetzt auch mehrere Schnecken & Vorschau-Karten!)
    const letzteSpuren = new WeakMap();

    setInterval(() => {
        const ankerListe = document.querySelectorAll('.schnecke-schwanz-anker');
        const stage = document.getElementById('web-krabbler-stage');
        if (!stage || ankerListe.length === 0) return;

        ankerListe.forEach((anker) => {
            const krabbler = anker.closest('.web-krabbler-tier');
            // Ignoriert die statische Vorschau-Karte und prüft nur echte kriechende Schnecken
            if (!krabbler || !krabbler.classList.contains('laeuft')) return;

            const rect = anker.getBoundingClientRect();
            const posX = rect.left + rect.width / 2;
            const posY = rect.top + rect.height / 2;

            const letzte = letzteSpuren.get(anker);
            const mindestAbstand = Math.max(3, SPUR_BREITE * 0.25);
            if (letzte && Math.hypot(posX - letzte.x, posY - letzte.y) < mindestAbstand) {
                return;
            }
            letzteSpuren.set(anker, { x: posX, y: posY });

            // Schleim-Tropfen genau an der Schwanzspitze platzieren
            const tropfen = document.createElement('div');
            tropfen.className = 'schnecken-schleim-punkt';
            const breite = SPUR_BREITE + (Math.random() * 4 - 2);
            tropfen.style.width = `${breite}px`;
            tropfen.style.height = `${breite}px`;
            tropfen.style.left = `${posX}px`;
            tropfen.style.top = `${posY}px`;

            stage.insertBefore(tropfen, krabbler);
            setTimeout(() => tropfen.remove(), SPUR_LEBENSDAUER_MS);

            // Glitzer-Funkeln über die volle Breite der Spur verteilen
            if (Math.random() < 0.45) {
                const glitzer = document.createElement('div');
                glitzer.className = 'schnecken-glitzer';
                const streuung = SPUR_BREITE * 0.7;
                glitzer.style.left = `${posX + (Math.random() * streuung - streuung / 2)}px`;
                glitzer.style.top = `${posY + (Math.random() * streuung - streuung / 2)}px`;
                stage.insertBefore(glitzer, krabbler);
                setTimeout(() => glitzer.remove(), 1650);
            }
        });
    }, 180);

})();

