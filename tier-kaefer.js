window.KrabblerTiere = window.KrabblerTiere || [];

window.KrabblerTiere.push({
    name: 'Marienkäfer',
    groesse: 144,      // 36 Größe in Pixeln
    tempo: 25,        // 85 Normale Geschwindigkeit (Pixel/Sekunde)
    panikTempo: 340,  // Fluchtgeschwindigkeit bei Klick
    svg: `
        <svg viewBox="0 0 100 100" width="100%" height="100%">
            <g class="bein-gruppe-1" stroke="#222" stroke-width="5" stroke-linecap="round">
                <line x1="50" y1="35" x2="15" y2="20" />
                <line x1="50" y1="50" x2="88" y2="50" />
                <line x1="50" y1="68" x2="18" y2="85" />
            </g>
            <g class="bein-gruppe-2" stroke="#222" stroke-width="5" stroke-linecap="round">
                <line x1="50" y1="35" x2="85" y2="20" />
                <line x1="50" y1="50" x2="12" y2="50" />
                <line x1="50" y1="68" x2="82" y2="85" />
            </g>
            <path d="M 43 20 Q 38 8 30 10 M 57 20 Q 62 8 70 10" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>
            <circle cx="50" cy="24" r="12" fill="#222" />
            <ellipse cx="50" cy="56" rx="28" ry="33" fill="#e61919" />
            <line x1="50" y1="25" x2="50" y2="89" stroke="#222" stroke-width="3" />
            <circle cx="36" cy="45" r="5" fill="#222" />
            <circle cx="64" cy="45" r="5" fill="#222" />
            <circle cx="33" cy="65" r="6" fill="#222" />
            <circle cx="67" cy="65" r="6" fill="#222" />
            <circle cx="42" cy="78" r="4" fill="#222" />
            <circle cx="58" cy="78" r="4" fill="#222" />
        </svg>
    `
});
