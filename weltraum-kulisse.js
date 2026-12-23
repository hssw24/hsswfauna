(function() {
    function baueWeltraum() {
        const alt = document.getElementById('weltraum-kulisse');
        if (alt) alt.remove();

        const style = document.createElement('style');
        style.textContent = [
            '#weltraum-kulisse {',
            '    position: fixed; inset: 0; pointer-events: none; z-index: 0;',
            '    opacity: 0; transition: opacity 0.9s ease; overflow: hidden;',
            '    background: radial-gradient(ellipse at 25% 20%, #311042 0%, #0f172a 48%, #020617 100%);',
            '}',
            'body.weltraummodus #weltraum-kulisse { opacity: 1; }',
            'body.weltraummodus #tag-himmel, body.weltraummodus #nacht-himmel, body.weltraummodus #urwald-kulisse, body.weltraummodus #lappland-kulisse, body.weltraummodus #tiefsee-kulisse { opacity: 0 !important; }',
            'body.weltraummodus { --text: #f8fafc; --muted: #cbd5e1; --card: rgba(30, 27, 75, 0.72); --card-border: rgba(192, 132, 252, 0.28); }',

            /* Bunter Galaxie-Nebel */
            '.weltraum-nebel {',
            '    position: absolute; top: 8%; right: 10%; width: 420px; height: 260px;',
            '    background: radial-gradient(circle, rgba(168, 85, 247, 0.28) 0%, rgba(56, 189, 248, 0.18) 45%, transparent 72%);',
            '    filter: blur(24px); transform: rotate(-18deg);',
            '}',
            '.weltraum-stern {',
            '    position: absolute; background: #ffffff; border-radius: 50%;',
            '    animation: kosmosFunkeln 2.4s infinite alternate ease-in-out;',
            '}',
            '@keyframes kosmosFunkeln { from { opacity: 0.25; transform: scale(0.8); } to { opacity: 1; transform: scale(1.25); } }',

            '.weltraum-mondboden { position: absolute; left: 0; right: 0; bottom: 0; height: 175px; }'
        ].join('\n');
        document.head.appendChild(style);

        const kulisse = document.createElement('div');
        kulisse.id = 'weltraum-kulisse';

        const nebel = document.createElement('div');
        nebel.className = 'weltraum-nebel';
        kulisse.appendChild(nebel);

        // 90 Sterne
        for (let i = 0; i < 90; i++) {
            const s = document.createElement('div');
            s.className = 'weltraum-stern';
            const d = 1.4 + Math.random() * 2.4;
            s.style.width = d + 'px';
            s.style.height = d + 'px';
            s.style.left = (Math.random() * 100) + '%';
            s.style.top = (Math.random() * 82) + '%';
            s.style.animationDelay = (Math.random() * 3) + 's';
            kulisse.appendChild(s);
        }

        // Kraterübersäte Mondoberfläche am unteren Bildschirmrand
        const mond = document.createElement('div');
        mond.className = 'weltraum-mondboden';
        mond.innerHTML = [
            '<svg viewBox="0 0 1200 175" preserveAspectRatio="none" width="100%" height="100%">',
            '  <path d="M 0 95 Q 300 55, 600 85 T 1200 75 L 1200 175 L 0 175 Z" fill="#64748b" />',
            '  <path d="M 0 115 Q 400 90, 800 115 T 1200 105 L 1200 175 L 0 175 Z" fill="#475569" />',
            '  <!-- Mondkrater -->',
            '  <ellipse cx="180" cy="128" rx="42" ry="11" fill="#334155" stroke="#94a3b8" stroke-width="2" />',
            '  <ellipse cx="520" cy="118" rx="58" ry="14" fill="#334155" stroke="#94a3b8" stroke-width="2" />',
            '  <ellipse cx="880" cy="132" rx="48" ry="12" fill="#334155" stroke="#94a3b8" stroke-width="2" />',
            '  <ellipse cx="1060" cy="112" rx="30" ry="8" fill="#334155" stroke="#94a3b8" stroke-width="1.5" />',
            '</svg>'
        ].join('');
        kulisse.appendChild(mond);

        document.body.insertBefore(kulisse, document.body.firstChild);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', baueWeltraum);
    } else {
        baueWeltraum();
    }
})();

