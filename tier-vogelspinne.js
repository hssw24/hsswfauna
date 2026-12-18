window.KrabblerTiere = window.KrabblerTiere || [];

window.KrabblerTiere.push({
    name: 'Vogelspinne',
    groesse: 68,      // Beeindruckende Größe!
    tempo: 65,        // Gemütliches, schweres Schreiten
    panikTempo: 290,  // Plötzlicher Sprint bei Berührung

    svg: `
        <svg viewBox="0 0 100 100" width="100%" height="100%" style="filter: drop-shadow(3px 5px 4px rgba(0,0,0,0.35));">
            <!-- Kräftige, pelzige Beine (dicker Außenstrich + heller Haar-Innenstrich) -->
            <g class="bein-gruppe-1" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <g stroke="#29170b" stroke-width="5.5">
                    <polyline points="43,40 24,22 28,6" />
                    <polyline points="57,43 80,28 88,15" />
                    <polyline points="43,49 16,56 9,76" />
                    <polyline points="57,53 78,74 71,95" />
                </g>
                <g stroke="#7a4928" stroke-width="2.2" stroke-dasharray="2 3">
                    <polyline points="43,40 24,22 28,6" />
                    <polyline points="57,43 80,28 88,15" />
                    <polyline points="43,49 16,56 9,76" />
                    <polyline points="57,53 78,74 71,95" />
                </g>
            </g>

            <g class="bein-gruppe-2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <g stroke="#29170b" stroke-width="5.5">
                    <polyline points="57,40 76,22 72,6" />
                    <polyline points="43,43 20,28 12,15" />
                    <polyline points="57,49 84,56 91,76" />
                    <polyline points="43,53 22,74 29,95" />
                </g>
                <g stroke="#7a4928" stroke-width="2.2" stroke-dasharray="2 3">
                    <polyline points="57,40 76,22 72,6" />
                    <polyline points="43,43 20,28 12,15" />
                    <polyline points="57,49 84,56 91,76" />
                    <polyline points="43,53 22,74 29,95" />
                </g>
            </g>

            <!-- Zwei beinförmige Taster vorn (Pedipalpen) -->
            <polyline points="45,30 39,16 42,8" stroke="#3b2110" stroke-width="4" fill="none" stroke-linecap="round" />
            <polyline points="55,30 61,16 58,8" stroke="#3b2110" stroke-width="4" fill="none" stroke-linecap="round" />

            <!-- Breiter, pelziger Vorderkörper -->
            <ellipse cx="50" cy="39" rx="11.5" ry="12" fill="#4a2a14" stroke="#241307" stroke-width="1.6" />
            <circle cx="50" cy="38" r="5" fill="#6b3e1f" opacity="0.6" />

            <!-- Großer, behaarter Hinterleib -->
            <ellipse cx="50" cy="66" rx="15" ry="19" fill="#3b200e" stroke="#1f1006" stroke-width="1.8" />
            <!-- Typische rötlich-braune Brennhaare auf dem Hinterleib -->
            <ellipse cx="50" cy="67" rx="10" ry="13" fill="#8c421c" opacity="0.75" />
        </svg>
    `
});

