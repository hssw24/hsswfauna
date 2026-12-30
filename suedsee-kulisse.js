(function() {
    function baueSuedsee() {
        const alt = document.getElementById('suedsee-kulisse');
        if (alt) alt.remove();

        const style = document.createElement('style');
        style.textContent = [
            '#suedsee-kulisse {',
            '    position: fixed; inset: 0; pointer-events: none; z-index: 0;',
            '    opacity: 0; transition: opacity 0.9s ease; overflow: hidden;',
            '    background: linear-gradient(180deg, #38bdf8 0%, #7dd3fc 42%, #bae6fd 62%, #0284c7 63%, #0369a1 100%);',
            '}',
            'body.suedseemodus #suedsee-kulisse { opacity: 1; }',
            'body.suedseemodus #tag-himmel, body.suedseemodus #nacht-himmel, body.suedseemodus #urwald-kulisse, body.suedseemodus #lappland-kulisse, body.suedseemodus #tiefsee-kulisse, body.suedseemodus #weltraum-kulisse, body.suedseemodus #western-kulisse, body.suedseemodus #weihnachten-kulisse { opacity: 0 !important; }',
            'body.suedseemodus { --text: #0f172a; --muted: #334155; --card: rgba(255, 255, 255, 0.76); }',

            /* Warme Südsee-Sonne */
            '.suedsee-sonne {',
            '    position: absolute; top: 34px; left: 9%; width: 78px; height: 78px; border-radius: 50%;',
            '    background: radial-gradient(circle, #fef9c3 0%, #fde047 70%, #f59e0b 100%);',
            '    box-shadow: 0 0 38px 12px rgba(253, 224, 71, 0.55);',
            '}',

            /* Kleine Palmeninsel am Horizont */
            '.suedsee-insel {',
            '    position: absolute; right: 7%; bottom: 26%; width: 220px; height: 150px;',
            '}',
            '.suedsee-palme { transform-origin: bottom center; animation: palmeWiegen 3.8s infinite alternate ease-in-out; }',
            '@keyframes palmeWiegen { from { transform: rotate(-3deg); } to { transform: rotate(4deg); } }',

            /* Rollende Meereswellen vorn */
            '.suedsee-meer { position: absolute; left: 0; right: 0; bottom: 0; height: 38%; }',
            '.meer-welle { animation: welleSchaukeln 4.5s infinite alternate ease-in-out; }',
            '@keyframes welleSchaukeln { from { transform: translateX(-18px); } to { transform: translateX(18px); } }'
        ].join('\n');
        document.head.appendChild(style);

        const kulisse = document.createElement('div');
        kulisse.id = 'suedsee-kulisse';

        const sonne = document.createElement('div');
        sonne.className = 'suedsee-sonne';
        kulisse.appendChild(sonne);

        // Kleine Sandinsel mit zwei Kokospalmen
        const insel = document.createElement('div');
        insel.className = 'suedsee-insel';
        insel.innerHTML = [
            '<svg viewBox="0 0 220 150" width="100%" height="100%" style="overflow: visible;">',
            '  <!-- Palme 1 (groß) -->',
            '  <g class="suedsee-palme" style="transform-origin: 95px 115px;">',
            '    <path d="M 95 115 Q 86 75, 76 42" stroke="#78350f" stroke-width="6" fill="none" stroke-linecap="round" />',
            '    <path d="M 76 42 Q 48 32, 34 48 Q 56 44, 76 42 Z" fill="#16a34a" />',
            '    <path d="M 76 42 Q 55 16, 40 24 Q 60 28, 76 42 Z" fill="#22c55e" />',
            '    <path d="M 76 42 Q 102 18, 118 28 Q 98 30, 76 42 Z" fill="#15803d" />',
            '    <path d="M 76 42 Q 106 36, 116 54 Q 96 46, 76 42 Z" fill="#22c55e" />',
            '    <circle cx="74" cy="45" r="3" fill="#451a03" /><circle cx="79" cy="45" r="3" fill="#451a03" />',
            '  </g>',
            '  <!-- Palme 2 (kleiner rechts) -->',
            '  <g class="suedsee-palme" style="transform-origin: 125px 118px; animation-delay: -1.5s;">',
            '    <path d="M 125 118 Q 134 88, 144 62" stroke="#92400e" stroke-width="5" fill="none" stroke-linecap="round" />',
            '    <path d="M 144 62 Q 122 54, 112 66 Q 128 63, 144 62 Z" fill="#15803d" />',
            '    <path d="M 144 62 Q 166 52, 178 64 Q 160 62, 144 62 Z" fill="#22c55e" />',
            '    <path d="M 144 62 Q 152 40, 166 44 Q 154 50, 144 62 Z" fill="#16a34a" />',
            '  </g>',
            '  <!-- Goldener Sandhügel der Insel -->',
            '  <path d="M 20 128 Q 110 92, 200 128 Z" fill="#fde047" stroke="#eab308" stroke-width="1.5" />',
            '</svg>'
        ].join('');
        kulisse.appendChild(insel);

        // Glitzernde Meereswellen im Vordergrund
        const meer = document.createElement('div');
        meer.className = 'suedsee-meer';
        meer.innerHTML = [
            '<svg viewBox="0 0 1200 260" preserveAspectRatio="none" width="100%" height="100%">',
            '  <path class="meer-welle" d="M -40 35 Q 160 15, 360 35 T 760 35 T 1160 35 L 1260 35 L 1260 260 L -40 260 Z" fill="#0ea5e9" />',
            '  <path class="meer-welle" style="animation-delay: -1.8s;" d="M -40 85 Q 200 65, 440 85 T 920 85 T 1260 85 L 1260 260 L -40 260 Z" fill="#0284c7" />',
            '  <path class="meer-welle" style="animation-delay: -3.1s;" d="M -40 145 Q 180 128, 400 145 T 840 145 T 1260 145 L 1260 260 L -40 260 Z" fill="#0369a1" />',
            '</svg>'
        ].join('');
        kulisse.appendChild(meer);

        document.body.insertBefore(kulisse, document.body.firstChild);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', baueSuedsee);
    } else {
        baueSuedsee();
    }
})();

