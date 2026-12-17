window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const style = document.createElement('style');
    style.innerHTML = `
        .maus-schwanz {
            transform-origin: 50px 72px;
        }
        .laeuft .maus-schwanz {
            animation: mausSchwanzWedeln 0.22s infinite alternate ease-in-out;
        }
        .panik .maus-schwanz {
            animation: mausSchwanzWedeln 0.08s infinite alternate ease-in-out;
        }
        .maus-schnurrhaare {
            transform-origin: 50px 22px;
            animation: mausSchnueffeln 1.2s infinite alternate ease-in-out;
        }
        @keyframes mausSchwanzWedeln {
            from { transform: rotate(-16deg); }
            to   { transform: rotate(16deg); }
        }
        @keyframes mausSchnueffeln {
            from { transform: scaleX(0.92); }
            to   { transform: scaleX(1.08); }
        }
    `;
    document.head.appendChild(style);

    window.KrabblerTiere.push({
        name: 'Spitzmaus',
        groesse: 58,
        tempo: 155,       // Sehr flinkes Huschen
        panikTempo: 520,  // Blitzschneller Sprint bei Berührung
        svg: `
            <svg viewBox="0 0 100 100" width="100%" height="100%" style="filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.2));">
                <!-- Langer, geschwungener rosa Mäuseschwanz -->
                <g class="maus-schwanz">
                    <path d="M 50 72 Q 42 84, 52 92 T 48 100" stroke="#f2a6b8" stroke-width="2.6" fill="none" stroke-linecap="round" />
                </g>

                <!-- Kleine rosa Pfötchen -->
                <g fill="#f2a6b8">
                    <ellipse cx="38" cy="44" rx="3.5" ry="2" />
                    <ellipse cx="62" cy="44" rx="3.5" ry="2" />
                    <ellipse cx="37" cy="64" rx="4" ry="2.5" />
                    <ellipse cx="63" cy="64" rx="4" ry="2.5" />
                </g>

                <!-- Tropfenförmiger grauer Mäusekörper -->
                <path d="M 50 16 C 62 32, 65 56, 58 70 C 54 75, 46 75, 42 70 C 35 56, 38 32, 50 16 Z" 
                      fill="#8c8c8c" stroke="#595959" stroke-width="1.8" />
                <!-- Hellerer Rückenstreifen -->
                <ellipse cx="50" cy="48" rx="6" ry="18" fill="#a6a6a6" opacity="0.5" />

                <!-- Große runde Mäuseohren mit rosa Innenohr -->
                <circle cx="38" cy="30" r="7.5" fill="#7a7a7a" stroke="#595959" stroke-width="1.6" />
                <circle cx="38" cy="30" r="4.5" fill="#f2a6b8" />
                <circle cx="62" cy="30" r="7.5" fill="#7a7a7a" stroke="#595959" stroke-width="1.6" />
                <circle cx="62" cy="30" r="4.5" fill="#f2a6b8" />

                <!-- Schnurrhaare -->
                <g class="maus-schnurrhaare" stroke="#444" stroke-width="1.1" stroke-linecap="round">
                    <line x1="45" y1="20" x2="28" y2="17" />
                    <line x1="45" y1="22" x2="29" y2="23" />
                    <line x1="55" y1="20" x2="72" y2="17" />
                    <line x1="55" y1="22" x2="71" y2="23" />
                </g>

                <!-- Knopfaugen & rosa Nasenspitze -->
                <circle cx="44.5" cy="24" r="2" fill="#111" />
                <circle cx="55.5" cy="24" r="2" fill="#111" />
                <circle cx="50" cy="15.5" r="2.2" fill="#f2a6b8" />
            </svg>
        `
    });
})();

