(function() {
    function baueUrwald() {
        const alt = document.getElementById('urwald-kulisse');
        if (alt) alt.remove();

        const style = document.createElement('style');
        style.textContent = [
            '#urwald-kulisse {',
            '    position: fixed; inset: 0; pointer-events: none; z-index: 0;',
            '    opacity: 0; transition: opacity 0.8s ease; overflow: hidden;',
            '    background: linear-gradient(180deg, #14532d 0%, #166534 25%, #86efac 78%, #bbf7d0 100%);',
            '}',
            'body.urwaldmodus #urwald-kulisse { opacity: 1; }',
            'body.urwaldmodus #tag-himmel, body.urwaldmodus #nacht-himmel { opacity: 0 !important; }',
            'body.urwaldmodus { --text: #052e16; --muted: #14532d; --card: rgba(255, 255, 255, 0.78); }',

            /* Sonnenstrahlen durch das Blätterdach */
            '.urwald-lichtstrahl {',
            '    position: absolute; top: -10%; left: 28%; width: 45%; height: 110%;',
            '    background: linear-gradient(180deg, rgba(254, 249, 195, 0.42) 0%, rgba(254, 249, 195, 0) 85%);',
            '    transform: rotate(-16deg); pointer-events: none;',
            '}',

            /* Schwingende Lianen von oben */
            '.urwald-liane {',
            '    position: absolute; top: -10px; transform-origin: top center;',
            '    animation: lianePendeln 3.6s infinite alternate ease-in-out;',
            '}',
            '@keyframes lianePendeln { from { transform: rotate(-5deg); } to { transform: rotate(6deg); } }',

            /* Urwaldbäume am linken und rechten Rand */
            '.urwald-baum-links { position: absolute; left: -15px; top: 0; bottom: 0; width: 150px; }',
            '.urwald-baum-rechts { position: absolute; right: -15px; top: 0; bottom: 0; width: 150px; transform: scaleX(-1); }'
        ].join('\n');
        document.head.appendChild(style);

        const kulisse = document.createElement('div');
        kulisse.id = 'urwald-kulisse';

        // Sonnenstrahlen
        const strahl = document.createElement('div');
        strahl.className = 'urwald-lichtstrahl';
        kulisse.appendChild(strahl);

        // 5 herabhängende Lianen
        const lianenPos = ['16%', '32%', '52%', '68%', '83%'];
        lianenPos.forEach(function(pos, idx) {
            const liane = document.createElement('div');
            liane.className = 'urwald-liane';
            liane.style.left = pos;
            liane.style.animationDelay = (idx * 0.5) + 's';
            const hoehe = 130 + (idx % 3) * 45;
            liane.innerHTML = [
                '<svg width="30" height="' + hoehe + '" viewBox="0 0 30 ' + hoehe + '" style="overflow: visible;">',
                '  <path d="M 15 0 Q 22 ' + (hoehe * 0.5) + ', 12 ' + hoehe + '" stroke="#15803d" stroke-width="3.5" fill="none" stroke-linecap="round" />',
                '  <ellipse cx="19" cy="' + (hoehe * 0.35) + '" rx="7" ry="3" transform="rotate(25 19 ' + (hoehe * 0.35) + ')" fill="#22c55e" />',
                '  <ellipse cx="11" cy="' + (hoehe * 0.68) + '" rx="7" ry="3" transform="rotate(-25 11 ' + (hoehe * 0.68) + ')" fill="#16a34a" />',
                '</svg>'
            ].join('');
            kulisse.appendChild(liane);
        });


        // Urwald-Bäume links & rechts als Rahmen der Lichtung
        const baumSvg = [
            '<svg viewBox="0 0 120 400" preserveAspectRatio="none" width="100%" height="100%">',
            '  <!-- Stamm -->',
            '  <path d="M 0 0 L 42 0 Q 34 200, 52 400 L 0 400 Z" fill="#451a03" />',
            '  <path d="M 12 0 Q 10 200, 18 400" stroke="#78350f" stroke-width="4" fill="none" opacity="0.5" />',
            '  <!-- Dichtes Blätterdach oben -->',
            '  <circle cx="30" cy="20" r="55" fill="#14532d" />',
            '  <circle cx="75" cy="15" r="45" fill="#166534" />',
            '  <circle cx="50" cy="48" r="42" fill="#15803d" />',
            '  <!-- Tropische Farnwedel unten -->',
            '  <path d="M 35 395 Q 75 350, 115 375 Q 75 375, 35 395 Z" fill="#16a34a" />',
            '  <path d="M 30 398 Q 65 330, 95 340 Q 65 358, 30 398 Z" fill="#22c55e" />',
            '</svg>'
        ].join('');

        const baumL = document.createElement('div');
        baumL.className = 'urwald-baum-links';
        baumL.innerHTML = baumSvg;
        kulisse.appendChild(baumL);

        const baumR = document.createElement('div');
        baumR.className = 'urwald-baum-rechts';
        baumR.innerHTML = baumSvg;
        kulisse.appendChild(baumR);

        document.body.insertBefore(kulisse, document.body.firstChild);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', baueUrwald);
    } else {
        baueUrwald();
    }
})();


