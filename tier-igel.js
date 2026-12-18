window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // IGEL-EINSTELLUNGEN
    // ==========================================
    const IGEL_GROESSE = 64;          // Kompakte Igelgröße in Pixeln
    const IGEL_TEMPO = 62;            // Flinkes Trippeln durchs Gras
    const EINIGEL_DAUER_MS = 2600;    // Wie lange bleibt er als Stachelkugel eingerollt?
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.22s ease-out; }',
        '.igel-body-wrap { width: 100%; height: 100%; transform-origin: 50px 68px; transition: transform 0.25s ease-out; }',
        '.laeuft .igel-body-wrap { animation: igelTrippeln 0.22s infinite alternate ease-in-out; }',
        '.laeuft .igel-bein-1 { animation: igelBein 0.16s infinite alternate ease-in-out; }',
        '.laeuft .igel-bein-2 { animation: igelBein 0.16s infinite alternate-reverse ease-in-out; }',
        '.laeuft .igel-schnauze { animation: igelSchnueffeln 0.4s infinite alternate ease-in-out; transform-origin: 70px 65px; }',
        /* EINIGEL-MODUS: Kopf & Beine verschwinden, Stachelkugel erscheint */
        '.igel-eingerollt .igel-normal { opacity: 0; transform: scale(0.4); transition: opacity 0.15s, transform 0.2s ease-in; }',
        '.igel-kugel { opacity: 0; transform-origin: 50px 66px; transform: scale(0.5); transition: opacity 0.18s, transform 0.25s cubic-bezier(0.18, 0.89, 0.32, 1.28); }',
        '.igel-eingerollt .igel-kugel { opacity: 1; transform: scale(1); }',
        '@keyframes igelTrippeln { from { transform: translateY(0px) rotate(-2deg); } to { transform: translateY(-2px) rotate(2deg); } }',
        '@keyframes igelBein { from { transform: translateX(-3px); } to { transform: translateX(3px); } }',
        '@keyframes igelSchnueffeln { from { transform: rotate(-4deg); } to { transform: rotate(4deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const igelSvg = [
        '<svg class="igel-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.25));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="igel-body-wrap">',
        '      <!-- NORMALER IGEL (Beine, Gesicht, Stachelkleid) -->',
        '      <g class="igel-normal" style="transform-origin: 50px 66px;">',
        '        <!-- Hintere Beinchen -->',
        '        <g class="igel-bein-2" fill="#5c4033">',
        '          <ellipse cx="32" cy="84" rx="5" ry="3.5" />',
        '          <ellipse cx="62" cy="84" rx="5" ry="3.5" />',
        '        </g>',
        '        <!-- Heller Bauch & spitzes Gesicht (schaut nach rechts) -->',
        '        <path d="M 24 72 C 24 55, 58 50, 88 66 C 76 78, 52 82, 24 78 Z" fill="#d9b38c" stroke="#735138" stroke-width="1.8" stroke-linejoin="round" />',
        '        <!-- Stachelkleid auf dem Rücken -->',
        '        <path d="M 18 74 L 12 66 L 20 62 L 15 52 L 25 50 L 24 39 L 34 41 L 37 31 L 46 37 L 52 29 L 58 38 L 66 34 L 68 45 L 74 48 L 68 58 C 54 68, 34 74, 18 74 Z" fill="#593a27" stroke="#2e1c11" stroke-width="1.8" stroke-linejoin="round" />',
        '        <!-- Helle Stachelspitzen-Struktur -->',
        '        <path d="M 28 56 L 23 47 M 38 52 L 35 41 M 48 50 L 49 38 M 58 52 L 62 41 M 34 64 L 26 60 M 46 62 L 42 54" stroke="#c2a385" stroke-width="2" stroke-linecap="round" />',
        '        <!-- Vordere Beinchen -->',
        '        <g class="igel-bein-1" fill="#4a3226" stroke="#2e1c11" stroke-width="1.2">',
        '          <ellipse cx="28" cy="85" rx="5.5" ry="3.5" />',
        '          <ellipse cx="58" cy="85" rx="5.5" ry="3.5" />',
        '        </g>',
        '        <!-- Kleines rundes Ohr, Knopfauge & schnüffelnde Nasenspitze -->',
        '        <circle cx="67" cy="54" r="4.5" fill="#c69c72" stroke="#735138" stroke-width="1.5" />',
        '        <circle cx="74" cy="60" r="2.4" fill="#111111" />',
        '        <circle cx="73.3" cy="59.3" r="0.8" fill="#ffffff" />',
        '        <g class="igel-schnauze">',
        '          <circle cx="88.5" cy="66" r="2.8" fill="#1a1a1a" />',
        '        </g>',
        '      </g>',
        '      <!-- STACHELKUGEL (erscheint beim Antippen) -->',
        '      <g class="igel-kugel">',
        '        <polygon points="50,36 56,43 66,39 67,49 77,50 72,59 80,66 71,72 74,82 64,81 60,90 50,84 40,90 36,81 26,82 29,72 20,66 28,59 23,50 33,49 34,39 44,43" fill="#593a27" stroke="#2e1c11" stroke-width="1.8" stroke-linejoin="round" />',
        '        <circle cx="50" cy="64" r="14" fill="#472d1e" />',
        '        <path d="M 42 56 L 37 50 M 50 53 L 50 45 M 58 56 L 63 50 M 40 66 L 32 66 M 60 66 L 68 66 M 44 74 L 39 80 M 56 74 L 61 80" stroke="#c2a385" stroke-width="2" stroke-linecap="round" />',
        '      </g>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Wiesen-Igel',
        groesse: IGEL_GROESSE,
        tempo: IGEL_TEMPO,
        panikTempo: IGEL_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: igelSvg
    });

    function behandleIgelKlick(event) {
        const svg = event.target.closest('.igel-svg-root');
        if (!svg) return;

        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.dataset.pausiert === 'true') return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.dataset.pausiert = 'true';
        const warAmLaufen = krabbler.classList.contains('laeuft');
        krabbler.classList.remove('laeuft');
        krabbler.classList.add('igel-eingerollt');

        setTimeout(function() {
            krabbler.classList.remove('igel-eingerollt');
            setTimeout(function() {
                krabbler.dataset.pausiert = 'false';
                if (warAmLaufen) krabbler.classList.add('laeuft');
            }, 250);
        }, EINIGEL_DAUER_MS);
    }

    document.addEventListener('mousedown', behandleIgelKlick, true);
    document.addEventListener('touchstart', behandleIgelKlick, { capture: true, passive: false });
})();

