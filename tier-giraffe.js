window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // GIRAFFEN-EINSTELLUNGEN
    // ==========================================
    const GIRAFFE_GROESSE = 128;      // Stattliche Höhe für den langen Hals
    const GIRAFFE_TEMPO = 48;         // Gemütliches Schreiten
    const GRAS_ZUPF_MS = 2600;        // Dauer des Gras-Snacks beim Antippen
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 55px; transition: transform 0.28s ease-out; }',
        '.giraffe-body { width: 100%; height: 100%; transform-origin: 45px 96px; }',
        '.laeuft .giraffe-body { animation: giraffeWiegen 0.6s infinite alternate ease-in-out; }',
        '.laeuft .giraffe-bein-1 { animation: giraffeSchritt 0.6s infinite alternate ease-in-out; transform-origin: 45px 66px; }',
        '.laeuft .giraffe-bein-2 { animation: giraffeSchritt 0.6s infinite alternate-reverse ease-in-out; transform-origin: 45px 66px; }',
        '.giraffe-hals-gruppe { transform-origin: 60px 54px; transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1); }',
        '.laeuft .giraffe-hals-gruppe { animation: halsSchwingen 0.6s infinite alternate ease-in-out; }',
        /* Gras-Snack beim Antippen: Hals beugt sich weit nach vorn unten! */
        '.giraffe-frisst .giraffe-hals-gruppe { animation: none !important; transform: rotate(98deg) translate(6px, -6px); }',
        '.giraffe-schwanz { transform-origin: 24px 56px; animation: schwanzWedeln 1.2s infinite alternate ease-in-out; }',
        '@keyframes giraffeWiegen { from { transform: translateY(0px); } to { transform: translateY(-2px); } }',
        '@keyframes giraffeSchritt { from { transform: rotate(-14deg); } to { transform: rotate(14deg); } }',
        '@keyframes halsSchwingen { from { transform: rotate(-3deg); } to { transform: rotate(4deg); } }',
        '@keyframes schwanzWedeln { from { transform: rotate(-10deg); } to { transform: rotate(12deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const giraffeSvg = [
        '<svg class="giraffe-svg-root" viewBox="0 0 100 110" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.22));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="giraffe-body">',
        '      <!-- Quastenschwanz -->',
        '      <g class="giraffe-schwanz">',
        '        <path d="M 24 56 Q 17 68, 19 78" stroke="#eab308" stroke-width="2" fill="none" />',
        '        <ellipse cx="19" cy="80" rx="2.2" ry="4" fill="#78350f" />',
        '      </g>',
        '      <!-- Hintere lange Beine -->',
        '      <g class="giraffe-bein-2" fill="#eab308" stroke="#854d0e" stroke-width="1.2">',
        '        <rect x="28" y="64" width="5" height="36" rx="2.5" />',
        '        <rect x="54" y="64" width="5" height="36" rx="2.5" />',
        '      </g>',
        '      <!-- Körper mit Giraffenflecken -->',
        '      <path d="M 22 58 C 24 46, 48 46, 64 50 C 66 56, 62 66, 54 67 C 38 68, 25 66, 22 58 Z" fill="#facc15" stroke="#854d0e" stroke-width="1.5" />',
        '      <ellipse cx="34" cy="56" rx="4.5" ry="3.5" fill="#92400e" />',
        '      <ellipse cx="46" cy="54" rx="5" ry="4" fill="#92400e" />',
        '      <ellipse cx="55" cy="60" rx="3.8" ry="3" fill="#92400e" />',
        '      <ellipse cx="39" cy="63" rx="3.5" ry="2.5" fill="#92400e" />',
        '      <!-- Vordere lange Beine -->',
        '      <g class="giraffe-bein-1" fill="#facc15" stroke="#854d0e" stroke-width="1.2">',
        '        <rect x="24" y="65" width="5.5" height="36" rx="2.5" />',
        '        <rect x="50" y="65" width="5.5" height="36" rx="2.5" />',
        '        <rect x="24" y="98" width="5.5" height="3" fill="#451a03" />',
        '        <rect x="50" y="98" width="5.5" height="3" fill="#451a03" />',
        '      </g>',
        '      <!-- LANGER HALS & KOPF (beugt sich beim Antippen ins Gras) -->',
        '      <g class="giraffe-hals-gruppe">',
        '        <path d="M 55 54 L 63 14 L 71 15 L 64 56 Z" fill="#facc15" stroke="#854d0e" stroke-width="1.4" stroke-linejoin="round" />',
        '        <!-- Mähne & Halsflecken -->',
        '        <path d="M 55 52 L 62 15" stroke="#78350f" stroke-width="2.5" stroke-dasharray="3 2" />',
        '        <circle cx="62" cy="42" r="2.8" fill="#92400e" />',
        '        <circle cx="65" cy="30" r="2.5" fill="#92400e" />',
        '        <circle cx="67" cy="21" r="2" fill="#92400e" />',
        '        <!-- Hörnchen (Ossicones) & Ohren -->',
        '        <line x1="65" y1="11" x2="64" y2="5" stroke="#854d0e" stroke-width="2" stroke-linecap="round" />',
        '        <circle cx="64" cy="5" r="1.8" fill="#78350f" />',
        '        <line x1="69" y1="11" x2="70" y2="5" stroke="#854d0e" stroke-width="2" stroke-linecap="round" />',
        '        <circle cx="70" cy="5" r="1.8" fill="#78350f" />',
        '        <ellipse cx="61" cy="12" rx="4" ry="2" transform="rotate(-25 61 12)" fill="#facc15" stroke="#854d0e" stroke-width="1.1" />',
        '        <!-- Giraffenkopf & Schnauze -->',
        '        <path d="M 63 11 C 68 9, 78 12, 82 17 C 82 21, 74 22, 63 18 Z" fill="#facc15" stroke="#854d0e" stroke-width="1.4" />',
        '        <ellipse cx="79" cy="17" rx="3.5" ry="2.8" fill="#fde68a" />',
        '        <circle cx="70" cy="13.5" r="1.8" fill="#18181b" />',
        '        <circle cx="69.5" cy="13" r="0.6" fill="#ffffff" />',
        '      </g>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Giraffe',
        groesse: GIRAFFE_GROESSE,
        tempo: GIRAFFE_TEMPO,
        panikTempo: GIRAFFE_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: giraffeSvg
    });

    function behandleGiraffeKlick(event) {
        const svg = event.target.closest('.giraffe-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.dataset.pausiert === 'true') return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.dataset.pausiert = 'true';
        const warAmLaufen = krabbler.classList.contains('laeuft');
        krabbler.classList.remove('laeuft');
        krabbler.classList.add('giraffe-frisst');

        setTimeout(function() {
            krabbler.classList.remove('giraffe-frisst');
            setTimeout(function() {
                krabbler.dataset.pausiert = 'false';
                if (warAmLaufen) krabbler.classList.add('laeuft');
            }, 400);
        }, GRAS_ZUPF_MS);
    }

    document.addEventListener('mousedown', behandleGiraffeKlick, true);
    document.addEventListener('touchstart', behandleGiraffeKlick, { capture: true, passive: false });
})();

