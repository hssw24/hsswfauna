window.KrabblerTiere = window.KrabblerTiere || [];

window.KrabblerTiere.push({
    name: 'Spinne',
    groesse: 44,      // Spinne ist etwas größer
    tempo: 115,       // Huscht schneller als der Käfer
    panikTempo: 400,  // Sehr schnelle Flucht
    svg: `
        <svg viewBox="0 0 100 100" width="100%" height="100%">
            <g class="bein-gruppe-1" stroke="#1a1a1a" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="45,42 22,22 12,6" />
                <polyline points="55,45 84,35 95,22" />
                <polyline points="45,50 16,58 6,74" />
                <polyline points="55,53 78,76 86,95" />
            </g>
            <g class="bein-gruppe-2" stroke="#1a1a1a" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="55,42 78,22 88,6" />
                <polyline points="45,45 16,35 5,22" />
                <polyline points="55,50 84,58 94,74" />
                <polyline points="45,53 22,76 14,95" />
            </g>
            <path d="M 46 33 Q 42 22 45 17 M 54 33 Q 58 22 55 17" stroke="#1a1a1a" stroke-width="2.5" fill="none" stroke-linecap="round" />
            <circle cx="50" cy="43" r="9" fill="#1a1a1a" />
            <ellipse cx="50" cy="66" rx="13" ry="17" fill="#111111" />
            <polygon points="46,61 54,61 50,66 54,71 46,71 50,66" fill="#cc1111" />
        </svg>
    `
});

