window.KrabblerTiere = window.KrabblerTiere || [];

window.KrabblerTiere.push({
    name: 'Ameisenschwarm',
    anzahl: 24,       //12 Schwarmgröße (1 = Einzelgänger, 12 = wuseliger Schwarm)
    groesse: 33,      // 22 Ameisen sind deutlich kleiner als Käfer oder Spinnen
    tempo: 105,       // Flottes Wuseln
    panikTempo: 380,  // Sprint bei Berührung
    svg: `
        <svg viewBox="0 0 100 100" width="100%" height="100%">
            <!-- 6 Ameisenbeine in 2 Lauf-Gruppen -->
            <g class="bein-gruppe-1" stroke="#1f1209" stroke-width="3" fill="none" stroke-linecap="round">
                <polyline points="47,42 26,30 18,18" />
                <polyline points="53,50 76,50 86,58" />
                <polyline points="47,58 26,72 18,88" />
            </g>
            <g class="bein-gruppe-2" stroke="#1f1209" stroke-width="3" fill="none" stroke-linecap="round">
                <polyline points="53,42 74,30 82,18" />
                <polyline points="47,50 24,50 14,58" />
                <polyline points="53,58 74,72 82,88" />
            </g>

            <!-- Geknickte Ameisen-Fühler -->
            <polyline points="47,26 38,16 32,8" stroke="#1f1209" stroke-width="2" fill="none" stroke-linecap="round" />
            <polyline points="53,26 62,16 68,8" stroke="#1f1209" stroke-width="2" fill="none" stroke-linecap="round" />

            <!-- Typischer dreiteiliger Ameisenkörper: Kopf, Brust (Thorax), Hinterleib (Gaster) -->
            <ellipse cx="50" cy="29" rx="7" ry="8" fill="#2b180a" /><!--&2b180a-->
            <ellipse cx="50" cy="48" rx="5.5" ry="10" fill="#3d220e" />
            <ellipse cx="50" cy="72" rx="10" ry="14" fill="#241307" />
        </svg>
    `
});
