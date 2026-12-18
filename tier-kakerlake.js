// Sicherstellen, dass das globale Array existiert (falls dieses Skript vor der Engine lädt)
window.KrabblerTiere = window.KrabblerTiere || [];

window.KrabblerTiere.push({
    name: 'Kakerlake',
    groesse: 146,      // 46 Etwas länglicher und größer für den Schreck-Effekt
    tempo: 130,       // Ziemlich flott unterwegs
    panikTempo: 460,  // Extrem schneller Sprint bei Klick/Touch!
    svg: `
        <svg viewBox="0 0 100 100" width="100%" height="100%">
            <!-- 6 borstige, nach hinten gerichtete Schabenbeine (2 Lauf-Gruppen) -->
            <g class="bein-gruppe-1" stroke="#3b1e08" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="45,36 25,28 16,18" />
                <polyline points="55,48 80,52 90,64" />
                <polyline points="45,62 22,74 14,90" />
            </g>
            <g class="bein-gruppe-2" stroke="#3b1e08" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="55,36 75,28 84,18" />
                <polyline points="45,48 20,52 10,64" />
                <polyline points="55,62 78,74 86,90" />
            </g>

            <!-- Lange, gebogene Fühler (Antennen) -->
            <path d="M 47 24 Q 36 8 22 4 M 53 24 Q 64 8 78 4" stroke="#4a250a" stroke-width="1.6" fill="none" stroke-linecap="round" />

            <!-- Zwei kleine Hinterleib-Anhänge (Cerci) -->
            <path d="M 46 84 L 42 93 M 54 84 L 58 93" stroke="#3b1e08" stroke-width="2" stroke-linecap="round" />

            <!-- Länglicher, ovaler Körper (Hinterleib / Flügeldecken) -->
            <ellipse cx="50" cy="57" rx="14" ry="28" fill="#5c2e0e" />
            
            <!-- Dezenter Glanz & Flügelnaht auf dem Rücken -->
            <ellipse cx="47" cy="56" rx="6" ry="21" fill="#733b14" opacity="0.6" />
            <line x1="50" y1="36" x2="50" y2="84" stroke="#361905" stroke-width="1.4" />

            <!-- Halsschild (Pronotum) über dem Kopf -->
            <ellipse cx="50" cy="31" rx="11" ry="8" fill="#421f07" />
        </svg>
    `
});

