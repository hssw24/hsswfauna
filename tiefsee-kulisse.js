(function() {
    function baueTiefsee() {
        const alt = document.getElementById('tiefsee-kulisse');
        if (alt) alt.remove();

        const style = document.createElement('style');
        style.textContent = [
            '#tiefsee-kulisse {',
            '    position: fixed; inset: 0; pointer-events: none; z-index: 0;',
            '    opacity: 0; transition: opacity 0.9s ease; overflow: hidden;',
            '    background: linear-gradient(180deg, #0284c7 0%, #0369a1 28%, #075985 65%, #082f49 100%);',
            '}',
            'body.tiefseemodus #tiefsee-kulisse { opacity: 1; }',
            'body.tiefseemodus #tag-himmel, body.tiefseemodus #nacht-himmel, body.tiefseemodus #urwald-kulisse, body.tiefseemodus #lappland-kulisse { opacity: 0 !important; }',
            'body.tiefseemodus { --text: #f0f9ff; --muted: #bae6fd; --card: rgba(7, 89, 133, 0.72); --card-border: rgba(56, 189, 248, 0.28); }',

            /* Lichtkegel von der Wasseroberfläche */
            '.tiefsee-strahl {',
            '    position: absolute; top: -10%; width: 22%; height: 95%;',
            '    background: linear-gradient(180deg, rgba(186, 230, 253, 0.28) 0%, rgba(186, 230, 253, 0) 85%);',
            '    transform-origin: top center; animation: wasserLicht 6s infinite alternate ease-in-out;',
            '}',
            '@keyframes wasserLicht { from { transform: rotate(-8deg) scaleX(0.9); } to { transform: rotate(8deg) scaleX(1.1); } }',

            /* Aufsteigende Luftblasen */
            '.tiefsee-blase {',
            '    position: absolute; bottom: -20px; border-radius: 50%;',
            '    border: 1.5px solid rgba(224, 242, 254, 0.75); background: rgba(255, 255, 255, 0.18);',
            '    animation: blaseSteigt linear infinite;',
            '}',
            '@keyframes blaseSteigt {',
            '    0%   { transform: translateY(0) translateX(0); opacity: 0; }',
            '    10%  { opacity: 0.85; }',
            '    90%  { opacity: 0.85; }',
            '    100% { transform: translateY(-105vh) translateX(var(--wobble)); opacity: 0; }',
            '}',

            '.tiefsee-riff { position: absolute; left: 0; right: 0; bottom: 0; height: 220px; }'
        ].join('\n');
        document.head.appendChild(style);

        const kulisse = document.createElement('div');
        kulisse.id = 'tiefsee-kulisse';

        // 3 Lichtstrahlen von oben
        ['18%', '46%', '72%'].forEach(function(pos, i) {
            const s = document.createElement('div');
            s.className = 'tiefsee-strahl';
            s.style.left = pos;
            s.style.animationDelay = (i * 1.4) + 's';
            kulisse.appendChild(s);
        });

        // 28 aufsteigende Luftblasen
        for (let i = 0; i < 28; i++) {
            const b = document.createElement('div');
            b.className = 'tiefsee-blase';
            const d = 5 + Math.random() * 11;
            const dauer = 7 + Math.random() * 9;
            b.style.width = d + 'px';
            b.style.height = d + 'px';
            b.style.left = (Math.random() * 100) + '%';
            b.style.setProperty('--wobble', (Math.random() * 50 - 25) + 'px');
            b.style.animationDuration = dauer + 's';
            b.style.animationDelay = '-' + (Math.random() * dauer) + 's';
            kulisse.appendChild(b);
        }

        // Korallenriff & Meeresboden
        const riff = document.createElement('div');
        riff.className = 'tiefsee-riff';
        riff.innerHTML = [
            '<svg viewBox="0 0 1200 220" preserveAspectRatio="none" width="100%" height="100%">',
            '  <!-- Sandiger Meeresboden -->',
            '  <path d="M 0 175 Q 350 150, 700 175 T 1200 165 L 1200 220 L 0 220 Z" fill="#0c4a6e" />',
            '  <path d="M 0 190 Q 400 175, 800 192 T 1200 185 L 1200 220 L 0 220 Z" fill="#082f49" />',
            '  <!-- Bunte Korallen links & rechts -->',
            '  <path d="M 65 185 L 65 130 M 65 155 L 45 140 M 65 145 L 85 132" stroke="#f43f5e" stroke-width="8" stroke-linecap="round" />',
            '  <circle cx="140" cy="175" r="24" fill="#fb7185" opacity="0.85" />',
            '  <path d="M 1080 185 L 1080 125 M 1080 150 L 1058 135 M 1080 142 L 1102 128" stroke="#f59e0b" stroke-width="8" stroke-linecap="round" />',
            '  <circle cx="1010" cy="178" r="22" fill="#a855f7" opacity="0.8" />',
            '  <!-- Grünes Seegras -->',
            '  <path d="M 210 190 Q 195 145, 215 105 Q 230 145, 210 190 Z" fill="#10b981" opacity="0.75" />',
            '  <path d="M 940 190 Q 925 140, 945 100 Q 960 140, 940 190 Z" fill="#14b8a6" opacity="0.75" />',
            '</svg>'
        ].join('');
        kulisse.appendChild(riff);

        document.body.insertBefore(kulisse, document.body.firstChild);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', baueTiefsee);
    } else {
        baueTiefsee();
    }
})();

