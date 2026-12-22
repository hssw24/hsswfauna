(function() {
    // ==========================================
    // TAGHIMMEL-EINSTELLUNGEN
    // ==========================================
    const TAG_CONFIG = {
        anzahlWolken: 6,          // Wie viele Schäfchenwolken ziehen vorbei?
        wolkenTempoSek: 95,       // Wie gemütlich ziehen die Wolken?
        vogelIntervallSek: 18,    // Alle wie viele Sekunden fliegt ein Vogelschwarm vorbei?
        ballonIntervallSek: 32,   // Alle wie viele Sekunden schwebt ein Heißluftballon vorbei?
        regenbogenZeigen: true    // Zarter Regenbogen am Horizont?
    };
    // ==========================================

    function baueTaghimmel() {
        const alterTag = document.getElementById('tag-himmel');
        if (alterTag) alterTag.remove();

        // 1. CSS-Styles für Sommerhimmel, Sonne, Wolken, Regenbogen, Vögel & Heißluftballon
        const style = document.createElement('style');
        style.textContent = [
            '#tag-himmel {',
            '    position: fixed; inset: 0; pointer-events: none; z-index: 0;',
            '    opacity: 1; transition: opacity 0.9s ease; overflow: hidden;',
            '    background: linear-gradient(180deg, #7dd3fc 0%, #bae6fd 45%, #e0f2fe 82%, #dcfce7 100%);',
            '}',
            /* Im Nachtmodus blendet sich der Taghimmel sanft aus */
            'body.nachtmodus #tag-himmel { opacity: 0; }',

            /* Strahlende Sonne mit sanft drehendem Strahlenkranz */
            '.tag-sonne-wrap {',
            '    position: absolute; top: 28px; left: 7%; width: 84px; height: 84px;',
            '}',
            '.tag-sonne-strahlen {',
            '    width: 100%; height: 100%; animation: sonneDrehen 45s linear infinite;',
            '}',
            '@keyframes sonneDrehen { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }',

            /* Zarter Regenbogen in der Ferne */
            '.tag-regenbogen {',
            '    position: absolute; right: 4%; top: 14%; width: 320px; height: 160px;',
            '    border-radius: 320px 320px 0 0; opacity: 0.28; pointer-events: none;',
            '    background: radial-gradient(circle at 50% 100%,',
            '        transparent 52%,',
            '        rgba(168, 85, 247, 0.7) 56%,',
            '        rgba(59, 130, 246, 0.7) 61%,',
            '        rgba(34, 197, 94, 0.7) 66%,',
            '        rgba(234, 179, 8, 0.7) 71%,',
            '        rgba(249, 115, 22, 0.7) 76%,',
            '        rgba(239, 68, 68, 0.7) 81%,',
            '        transparent 85%);',
            '    filter: blur(3px);',
            '}',

            /* Vorbeiziehende Schäfchenwolken */
            '.tag-wolke {',
            '    position: absolute; left: -180px; opacity: 0.88;',
            '    filter: drop-shadow(0 4px 6px rgba(14, 116, 144, 0.08));',
            '    animation: wolkenZug linear infinite;',
            '}',
            '@keyframes wolkenZug {',
            '    0%   { opacity: 0; transform: translateX(0px); }',
            '    4%   { opacity: 0.88; }',
            '    96%  { opacity: 0.88; }',
            '    100% { opacity: 0; transform: translateX(calc(100vw + 340px)); }',
            '}',

            /* Kleiner Vogelschwarm in der Ferne */
            '.tag-voegel {',
            '    position: absolute; left: -90px; width: 70px; height: 35px;',
            '    animation: vogelFlug 18s linear forwards;',
            '}',
            '.vogel-fluegel { animation: vogelSchlag 0.45s infinite alternate ease-in-out; transform-origin: center; }',
            '@keyframes vogelFlug {',
            '    0%   { opacity: 0; transform: translate(0, 15px); }',
            '    8%   { opacity: 0.75; }',
            '    92%  { opacity: 0.75; }',
            '    100% { opacity: 0; transform: translate(calc(100vw + 200px), -35px); }',
            '}',
            '@keyframes vogelSchlag { from { transform: scaleY(1); } to { transform: scaleY(0.45); } }',

            /* Bunter Heißluftballon */
            '.tag-ballon {',
            '    position: absolute; left: -80px; width: 52px; height: 68px;',
            '    filter: drop-shadow(2px 5px 4px rgba(0,0,0,0.12));',
            '    animation: ballonFahrt 38s linear forwards;',
            '}',
            '@keyframes ballonFahrt {',
            '    0%   { opacity: 0; transform: translate(0, 20px) rotate(-3deg); }',
            '    5%   { opacity: 0.95; }',
            '    50%  { transform: translate(55vw, -18px) rotate(3deg); }',
            '    95%  { opacity: 0.95; }',
            '    100% { opacity: 0; transform: translate(calc(100vw + 200px), 10px) rotate(-2deg); }',
            '}'
        ].join('\n');
        document.head.appendChild(style);

        const himmel = document.createElement('div');
        himmel.id = 'tag-himmel';

        // Regenbogen
        if (TAG_CONFIG.regenbogenZeigen) {
            const rb = document.createElement('div');
            rb.className = 'tag-regenbogen';
            himmel.appendChild(rb);
        }

        // Strahlende Sonne
        const sonne = document.createElement('div');
        sonne.className = 'tag-sonne-wrap';
        sonne.innerHTML = [
            '<svg class="tag-sonne-strahlen" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible;">',
            '  <g stroke="#facc15" stroke-width="3.5" stroke-linecap="round" opacity="0.85">',
            '    <line x1="50" y1="4" x2="50" y2="16" /><line x1="50" y1="84" x2="50" y2="96" />',
            '    <line x1="4" y1="50" x2="16" y2="50" /><line x1="84" y1="50" x2="96" y2="50" />',
            '    <line x1="17" y1="17" x2="26" y2="26" /><line x1="74" y1="74" x2="83" y2="83" />',
            '    <line x1="83" y1="17" x2="74" y2="26" /><line x1="26" y1="74" x2="17" y2="83" />',
            '  </g>',
            '  <circle cx="50" cy="50" r="26" fill="url(#sonnenGrad)" style="filter: drop-shadow(0 0 18px rgba(250, 204, 21, 0.75));" />',
            '  <defs><radialGradient id="sonnenGrad" cx="40%" cy="40%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="65%" stop-color="#fde047"/><stop offset="100%" stop-color="#f59e0b"/></radialGradient></defs>',
            '</svg>'
        ].join('');
        himmel.appendChild(sonne);

        // 2. Schäfchenwolken erzeugen
        const wolkenSvg = [
            '<svg viewBox="0 0 140 70" width="100%" height="100%">',
            '  <path d="M 28 54 C 14 54, 8 44, 14 34 C 16 24, 28 20, 38 24 C 46 12, 68 10, 78 22 C 90 16, 108 22, 110 34 C 122 36, 126 52, 112 54 Z" fill="#ffffff" />',
            '</svg>'
        ].join('');

        for (let i = 0; i < TAG_CONFIG.anzahlWolken; i++) {
            const wolke = document.createElement('div');
            wolke.className = 'tag-wolke';
            const breite = 95 + Math.random() * 75;
            const dauer = TAG_CONFIG.wolkenTempoSek * (0.8 + Math.random() * 0.45);
            wolke.style.width = breite + 'px';
            wolke.style.height = Math.round(breite * 0.5) + 'px';
            wolke.style.top = (6 + i * 7 + Math.random() * 4) + '%';
            wolke.style.animationDuration = Math.round(dauer) + 's';
            // Startet bereits verteilt über den Himmel
            wolke.style.animationDelay = '-' + Math.round((dauer / TAG_CONFIG.anzahlWolken) * i) + 's';
            wolke.innerHTML = wolkenSvg;
            himmel.appendChild(wolke);
        }

        document.body.insertBefore(himmel, document.body.firstChild);

        // 3. Kleiner Vogelschwarm in der Ferne
        function starteVoegel() {
            if (document.body.classList.contains('nachtmodus')) return;
            const schwarm = document.createElement('div');
            schwarm.className = 'tag-voegel';
            schwarm.style.top = (12 + Math.random() * 24) + '%';
            schwarm.innerHTML = [
                '<svg viewBox="0 0 80 40" width="100%" height="100%">',
                '  <g stroke="#334155" stroke-width="2" fill="none" stroke-linecap="round">',
                '    <path class="vogel-fluegel" d="M 10 15 Q 15 9, 20 15 Q 25 9, 30 15" />',
                '    <path class="vogel-fluegel" d="M 35 10 Q 40 4, 45 10 Q 50 4, 55 10" />',
                '    <path class="vogel-fluegel" d="M 24 26 Q 29 20, 34 26 Q 39 20, 44 26" />',
                '  </g>',
                '</svg>'
            ].join('');
            himmel.appendChild(schwarm);
            setTimeout(function() { schwarm.remove(); }, 18200);
        }

        // 4. Bunter Heißluftballon
        function starteHeissluftballon() {
            if (document.body.classList.contains('nachtmodus')) return;
            const farben = [
                { haupt: '#ef4444', streifen: '#facc15' },
                { haupt: '#3b82f6', streifen: '#ffffff' },
                { haupt: '#ec4899', streifen: '#fde047' }
            ];
            const f = farben[Math.floor(Math.random() * farben.length)];

            const ballon = document.createElement('div');
            ballon.className = 'tag-ballon';
            ballon.style.top = (14 + Math.random() * 22) + '%';
            ballon.innerHTML = [
                '<svg viewBox="0 0 60 80" width="100%" height="100%">',
                '  <path d="M 30 4 C 12 4, 6 22, 14 38 C 19 47, 23 52, 24 56 L 36 56 C 37 52, 41 47, 46 38 C 54 22, 48 4, 30 4 Z" fill="' + f.haupt + '" />',
                '  <path d="M 30 4 C 22 4, 20 25, 26 56 L 34 56 C 40 25, 38 4, 30 4 Z" fill="' + f.streifen + '" opacity="0.85" />',
                '  <line x1="25" y1="56" x2="26" y2="63" stroke="#78350f" stroke-width="1.2" />',
                '  <line x1="35" y1="56" x2="34" y2="63" stroke="#78350f" stroke-width="1.2" />',
                '  <rect x="24" y="63" width="12" height="8" rx="1.5" fill="#92400e" />',
                '</svg>'
            ].join('');
            himmel.appendChild(ballon);
            setTimeout(function() { ballon.remove(); }, 38200);
        }

        // Kurz nach dem Laden direkt einen ersten Vogelschwarm und Ballon losschicken
        setTimeout(starteVoegel, 2000);
        setTimeout(starteHeissluftballon, 5000);

        setInterval(starteVoegel, TAG_CONFIG.vogelIntervallSek * 1000);
        setInterval(starteHeissluftballon, TAG_CONFIG.ballonIntervallSek * 1000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', baueTaghimmel);
    } else {
        baueTaghimmel();
    }
})();

