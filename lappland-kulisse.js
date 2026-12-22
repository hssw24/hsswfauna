(function() {
    function baueLappland() {
        const alt = document.getElementById('lappland-kulisse');
        if (alt) alt.remove();

        const style = document.createElement('style');
        style.textContent = [
            '#lappland-kulisse {',
            '    position: fixed; inset: 0; pointer-events: none; z-index: 0;',
            '    opacity: 0; transition: opacity 0.9s ease; overflow: hidden;',
            '    background: linear-gradient(180deg, #07192f 0%, #0c3559 42%, #38bdf8 78%, #e0f2fe 100%);',
            '}',
            'body.lapplandmodus #lappland-kulisse { opacity: 1; }',
            'body.lapplandmodus #tag-himmel, body.lapplandmodus #nacht-himmel, body.lapplandmodus #urwald-kulisse { opacity: 0 !important; }',
            'body.lapplandmodus { --text: #f0f9ff; --muted: #bae6fd; --card: rgba(12, 45, 78, 0.72); --card-border: rgba(125, 211, 252, 0.25); }',

            /* Tanzendes Polarlicht (Aurora Borealis) */
            '.lappland-aurora {',
            '    position: absolute; top: 4%; left: -10%; width: 120%; height: 42%;',
            '    background: linear-gradient(90deg, transparent 0%, rgba(52, 211, 153, 0.35) 25%, rgba(45, 212, 191, 0.45) 50%, rgba(167, 139, 250, 0.3) 75%, transparent 100%);',
            '    filter: blur(22px); transform-origin: center;',
            '    animation: auroraWelle 8s infinite alternate ease-in-out;',
            '}',
            '@keyframes auroraWelle {',
            '    0%   { transform: skewX(-12deg) scaleY(0.85) translateX(-3%); opacity: 0.65; }',
            '    100% { transform: skewX(12deg) scaleY(1.15) translateX(3%); opacity: 0.95; }',
            '}',

            /* Blaueis-Gletscher & Schneeboden am unteren Rand */
            '.lappland-eis-landschaft {',
            '    position: absolute; left: 0; right: 0; bottom: 0; height: 260px;',
            '}'
        ].join('\n');
        document.head.appendChild(style);

        const kulisse = document.createElement('div');
        kulisse.id = 'lappland-kulisse';

        // Polarlicht
        const aurora = document.createElement('div');
        aurora.className = 'lappland-aurora';
        kulisse.appendChild(aurora);

        // Blaueis-Berge, verschneite Tannen & glitzernde Schneedecke
        const landschaft = document.createElement('div');
        landschaft.className = 'lappland-eis-landschaft';
        landschaft.innerHTML = [
            '<svg viewBox="0 0 1200 260" preserveAspectRatio="none" width="100%" height="100%">',
            '  <defs>',
            '    <linearGradient id="blaueisGrad" x1="0" y1="0" x2="0" y2="1">',
            '      <stop offset="0%" stop-color="#bae6fd" />',
            '      <stop offset="45%" stop-color="#0284c7" />',
            '      <stop offset="100%" stop-color="#0369a1" />',
            '    </linearGradient>',
            '    <linearGradient id="schneeBoden" x1="0" y1="0" x2="0" y2="1">',
            '      <stop offset="0%" stop-color="#f8fafc" />',
            '      <stop offset="100%" stop-color="#bae6fd" />',
            '    </linearGradient>',
            '  </defs>',
            '  <!-- Kristalline Blaueis-Gletscher im Hintergrund -->',
            '  <polygon points="0,240 130,65 260,180 390,45 550,210 720,75 890,195 1050,55 1200,220 1200,260 0,260" fill="url(#blaueisGrad)" opacity="0.88" />',
            '  <!-- Helle Eis-Facetten für 3D-Kristall-Effekt -->',
            '  <polygon points="130,65 185,220 260,180" fill="#e0f2fe" opacity="0.55" />',
            '  <polygon points="390,45 455,215 550,210" fill="#e0f2fe" opacity="0.5" />',
            '  <polygon points="720,75 790,210 890,195" fill="#e0f2fe" opacity="0.55" />',
            '  <polygon points="1050,55 1110,220 1200,220" fill="#e0f2fe" opacity="0.5" />',
            '  <!-- Verschneite Tannen links & rechts -->',
            '  <g fill="#0f766e">',
            '    <polygon points="75,145 45,225 105,225" /><polygon points="75,120 52,185 98,185" />',
            '    <polygon points="1120,140 1090,225 1150,225" /><polygon points="1120,115 1098,185 1142,185" />',
            '  </g>',
            '  <!-- Sanft geschwungene Schneedecke vorn -->',
            '  <path d="M 0 215 Q 320 190, 640 215 T 1200 205 L 1200 260 L 0 260 Z" fill="url(#schneeBoden)" />',
            '</svg>'
        ].join('');
        kulisse.appendChild(landschaft);

        document.body.insertBefore(kulisse, document.body.firstChild);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', baueLappland);
    } else {
        baueLappland();
    }
})();

