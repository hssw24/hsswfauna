(function() {
    function baueWestern() {
        const alt = document.getElementById('western-kulisse');
        if (alt) alt.remove();

        const style = document.createElement('style');
        style.textContent = [
            '#western-kulisse {',
            '    position: fixed; inset: 0; pointer-events: none; z-index: 0;',
            '    opacity: 0; transition: opacity 0.9s ease; overflow: hidden;',
            '    background: linear-gradient(180deg, #f59e0b 0%, #fb923c 38%, #fde68a 75%, #fcd34d 100%);',
            '}',
            'body.westernmodus #western-kulisse { opacity: 1; }',
            'body.westernmodus #tag-himmel, body.westernmodus #nacht-himmel, body.westernmodus #urwald-kulisse, body.westernmodus #lappland-kulisse, body.westernmodus #tiefsee-kulisse, body.westernmodus #weltraum-kulisse { opacity: 0 !important; }',
            'body.westernmodus { --text: #451a03; --muted: #78350f; --card: rgba(255, 251, 235, 0.78); }',

            '.western-sonne {',
            '    position: absolute; bottom: 155px; left: 50%; transform: translateX(-50%);',
            '    width: 120px; height: 120px; border-radius: 50%;',
            '    background: radial-gradient(circle, #fef9c3 0%, #fde047 65%, #f97316 100%);',
            '    box-shadow: 0 0 45px 15px rgba(251, 146, 60, 0.5);',
            '}',
            '.western-steppe { position: absolute; left: 0; right: 0; bottom: 0; height: 230px; }'
        ].join('\n');
        document.head.appendChild(style);

        const kulisse = document.createElement('div');
        kulisse.id = 'western-kulisse';

        const sonne = document.createElement('div');
        sonne.className = 'western-sonne';
        kulisse.appendChild(sonne);

        const steppe = document.createElement('div');
        steppe.className = 'western-steppe';
        steppe.innerHTML = [
            '<svg viewBox="0 0 1200 230" preserveAspectRatio="none" width="100%" height="100%">',
            '  <!-- Rote Tafelberge (Monument Valley) -->',
            '  <polygon points="60,180 95,85 190,85 225,180" fill="#c2410c" opacity="0.8" />',
            '  <polygon points="880,185 925,75 1040,75 1085,185" fill="#9a3412" opacity="0.82" />',
            '  <!-- Wüstenboden -->',
            '  <path d="M 0 175 Q 400 155, 800 178 T 1200 168 L 1200 230 L 0 230 Z" fill="#d97706" />',
            '  <path d="M 0 192 Q 350 180, 750 195 T 1200 188 L 1200 230 L 0 230 Z" fill="#b45309" />',
            '  <!-- Saguaro-Kakteen links & rechts -->',
            '  <g fill="#15803d" stroke="#052e16" stroke-width="1.5">',
            '    <rect x="145" y="105" width="12" height="82" rx="6" />',
            '    <path d="M 145 142 L 131 142 L 131 122" fill="none" stroke="#15803d" stroke-width="8" stroke-linecap="round" />',
            '    <path d="M 157 132 L 171 132 L 171 114" fill="none" stroke="#15803d" stroke-width="8" stroke-linecap="round" />',
            '    <rect x="1030" y="100" width="12" height="86" rx="6" />',
            '    <path d="M 1030 138 L 1016 138 L 1016 118" fill="none" stroke="#15803d" stroke-width="8" stroke-linecap="round" />',
            '  </g>',
            '</svg>'
        ].join('');
        kulisse.appendChild(steppe);

        document.body.insertBefore(kulisse, document.body.firstChild);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', baueWestern);
    } else {
        baueWestern();
    }
})();
