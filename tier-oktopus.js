window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // OKTOPUS-EINSTELLUNGEN
    // ==========================================
    const OKTOPUS_GROESSE = 74;       // Größe in Pixeln
    const OKTOPUS_TEMPO = 78;         // Gemütliches Schweben
    const OKTOPUS_PANIK_TEMPO = 420;  // Rückstoß-Sprint nach Tintenwolke
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.okto-kopf { transform-origin: 50px 36px; }',
        '.laeuft .okto-kopf { animation: oktoPulsieren 0.9s infinite alternate ease-in-out; }',
        '.okto-tentakel-1 { transform-origin: 50px 44px; animation: oktoWellen 1.1s infinite alternate ease-in-out; }',
        '.okto-tentakel-2 { transform-origin: 50px 44px; animation: oktoWellen 1.1s infinite alternate-reverse ease-in-out; }',
        '.panik .okto-tentakel-1, .panik .okto-tentakel-2 { animation-duration: 0.25s; }',
        /* Tintenwolke bei Berührung */
        '.okto-tinte {',
        '    position: absolute; border-radius: 50%; pointer-events: none;',
        '    background: radial-gradient(circle, rgba(25, 15, 45, 0.88) 0%, rgba(45, 25, 75, 0.55) 55%, transparent 100%);',
        '    transform: translate(-50%, -50%) scale(0.2);',
        '    animation: tinteAusbreiten 2.8s forwards ease-out;',
        '}',
        '@keyframes oktoPulsieren { from { transform: scaleX(1.06) scaleY(0.94); } to { transform: scaleX(0.92) scaleY(1.1); } }',
        '@keyframes oktoWellen { from { transform: rotate(-9deg) scaleX(0.95); } to { transform: rotate(9deg) scaleX(1.05); } }',
        '@keyframes tinteAusbreiten {',
        '    0%   { opacity: 0.95; transform: translate(-50%, -50%) scale(0.2); }',
        '    30%  { opacity: 0.85; transform: translate(-50%, -50%) scale(1.1); }',
        '    100% { opacity: 0;    transform: translate(-50%, -50%) scale(1.6); }',
        '}'
    ].join('\n');
    document.head.appendChild(style);

    const oktoSvg = [
        '<svg class="okto-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(3px 5px 4px rgba(0,0,0,0.25));">',
        '  <!-- 8 geschwungene Tentakel in 2 Gruppen -->',
        '  <g class="okto-tentakel-1" stroke="#6d28d9" stroke-width="5.2" fill="none" stroke-linecap="round">',
        '    <path d="M 36 44 Q 16 54, 14 76 Q 13 88, 22 92" />',
        '    <path d="M 44 46 Q 34 68, 36 88 Q 37 96, 43 96" />',
        '    <path d="M 56 46 Q 66 68, 64 88 Q 63 96, 57 96" />',
        '    <path d="M 64 44 Q 84 54, 86 76 Q 87 88, 78 92" />',
        '  </g>',
        '  <g class="okto-tentakel-2" stroke="#7c3aed" stroke-width="4.6" fill="none" stroke-linecap="round">',
        '    <path d="M 33 41 Q 10 42, 8 60 Q 7 70, 15 73" />',
        '    <path d="M 40 46 Q 24 64, 24 84 Q 24 92, 30 94" />',
        '    <path d="M 60 46 Q 76 64, 76 84 Q 76 92, 70 94" />',
        '    <path d="M 67 41 Q 90 42, 92 60 Q 93 70, 85 73" />',
        '  </g>',
        '  <!-- Saugnäpfe (kleine helle Punkte) -->',
        '  <g fill="#ddd6fe" opacity="0.8">',
        '    <circle cx="20" cy="64" r="1.4" /><circle cx="16" cy="76" r="1.4" />',
        '    <circle cx="80" cy="64" r="1.4" /><circle cx="84" cy="76" r="1.4" />',
        '    <circle cx="38" cy="72" r="1.4" /><circle cx="62" cy="72" r="1.4" />',
        '  </g>',
        '  <!-- Großer, pulsierender Oktopus-Kopf -->',
        '  <g class="okto-kopf">',
        '    <path d="M 30 42 C 26 20, 36 8, 50 8 C 64 8, 74 20, 70 42 C 66 48, 34 48, 30 42 Z" fill="#8b5cf6" stroke="#4c1d95" stroke-width="2" />',
        '    <ellipse cx="42" cy="20" rx="5" ry="8" transform="rotate(-20 42 20)" fill="#a78bfa" opacity="0.5" />',
        '    <!-- Große Kulleraugen -->',
        '    <circle cx="41" cy="36" r="4.5" fill="#ffffff" stroke="#4c1d95" stroke-width="1.4" />',
        '    <circle cx="59" cy="36" r="4.5" fill="#ffffff" stroke="#4c1d95" stroke-width="1.4" />',
        '    <circle cx="41" cy="35" r="2.2" fill="#1e1b4b" />',
        '    <circle cx="59" cy="35" r="2.2" fill="#1e1b4b" />',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Oktopus',
        groesse: OKTOPUS_GROESSE,
        tempo: OKTOPUS_TEMPO,
        panikTempo: OKTOPUS_PANIK_TEMPO,
        svg: oktoSvg
    });

    // Tintenwolke ausstoßen, bevor die Engine den Oktopus wegschießen lässt!
    function tinteAusstossen(event) {
        const svg = event.target.closest('.okto-svg-root');
        if (!svg) return;

        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler) return;

        const stage = krabbler.parentElement;
        if (!stage) return;

        const rect = krabbler.getBoundingClientRect();
        const mitteX = rect.left + rect.width / 2;
        const mitteY = rect.top + rect.height / 2;

        // 3 überlappende Tinten-Wölkchen erzeugen
        for (let i = 0; i < 3; i++) {
            const wolke = document.createElement('div');
            wolke.className = 'okto-tinte';
            const d = (45 + Math.random() * 35);
            wolke.style.width = d + 'px';
            wolke.style.height = d + 'px';
            wolke.style.left = (mitteX + (Math.random() * 24 - 12)) + 'px';
            wolke.style.top = (mitteY + (Math.random() * 24 - 12)) + 'px';
            stage.insertBefore(wolke, krabbler);
            setTimeout(function() { wolke.remove(); }, 2850);
        }
    }

    document.addEventListener('mousedown', tinteAusstossen, true);
    document.addEventListener('touchstart', tinteAusstossen, { capture: true, passive: true });
})();

