(function() {
    function baueWeihnachten() {
        const alt = document.getElementById('weihnachten-kulisse');
        if (alt) alt.remove();

        const style = document.createElement('style');
        style.textContent = [
            '#weihnachten-kulisse {',
            '    position: fixed; inset: 0; pointer-events: none; z-index: 0;',
            '    opacity: 0; transition: opacity 0.9s ease; overflow: hidden;',
            '    background: radial-gradient(ellipse at 30% 20%, #1e1b4b 0%, #0f172a 55%, #020617 100%);',
            '}',
            'body.weihnachtsmodus #weihnachten-kulisse { opacity: 1; }',
            'body.weihnachtsmodus #tag-himmel, body.weihnachtsmodus #nacht-himmel, body.weihnachtsmodus #urwald-kulisse, body.weihnachtsmodus #lappland-kulisse, body.weihnachtsmodus #tiefsee-kulisse, body.weihnachtsmodus #weltraum-kulisse, body.weihnachtsmodus #western-kulisse { opacity: 0 !important; }',
            'body.weihnachtsmodus { --text: #fef2f2; --muted: #fecaca; --card: rgba(30, 27, 75, 0.72); --card-border: rgba(250, 204, 21, 0.28); }',

            /* Interaktiver Baum-Container (nur im Weihnachtsmodus klickbar!) */
            '#xmas-baum-wrap {',
            '    position: absolute; right: 5%; bottom: 12px; width: 250px; height: 340px;',
            '    pointer-events: none; z-index: 1;',
            '}',
            'body.weihnachtsmodus #xmas-baum-wrap .xmas-hotspot { pointer-events: auto; cursor: pointer; }',

            /* Blinkende Lichterkette */
            '.xmas-licht-1 { animation: xmasBlink 1.1s infinite alternate; }',
            '.xmas-licht-2 { animation: xmasBlink 1.1s infinite alternate-reverse; }',
            '@keyframes xmasBlink { from { opacity: 0.4; } to { opacity: 1; filter: drop-shadow(0 0 6px #fde047); } }',

            /* AKTION 1: Spitze fällt herunter */
            '.xmas-spitze { transform-origin: 125px 32px; transition: transform 0.85s cubic-bezier(0.55, 0.05, 0.68, 0.19); }',
            '.spitze-faellt .xmas-spitze { transform: translate(62px, 272px) rotate(215deg); }',

            /* AKTION 2: Vogel fliegt aus dem Baum */
            '.xmas-vogel { opacity: 0; transform-origin: 115px 115px; }',
            '.vogel-fliegt .xmas-vogel { animation: xmasVogelFlug 4.6s ease-out forwards; }',//2.6
            '@keyframes xmasVogelFlug {',
            '    0%   { opacity: 1; transform: translate(0, 0) scale(0.7); }',
            '    30%  { opacity: 1; transform: translate(-60px, -65px) rotate(-15deg) scale(1); }',
            '    100% { opacity: 0; transform: translate(-280px, -260px) rotate(-25deg) scale(1.1); }',
            '}',

            /* AKTION 3: Baum brennt! */
            '.xmas-flammen { opacity: 0; transition: opacity 0.3s; pointer-events: none; }',
            '.baum-brennt .xmas-flammen { opacity: 1; }',
            '.xmas-flamme-zunge { transform-origin: center bottom; animation: feuerLodern 0.22s infinite alternate ease-in-out; }',
            '@keyframes feuerLodern { from { transform: scaleY(0.88) skewX(-5deg); } to { transform: scaleY(1.18) skewX(6deg); } }',

            /* AKTION 4: Baum kippt um! */
            '.xmas-baum-komplett { transform-origin: 125px 315px; transition: transform 0.75s cubic-bezier(0.6, -0.28, 0.74, 0.05); }',
            '.baum-kippt .xmas-baum-komplett { transform: rotate(-84deg) translate(-12px, 15px); }',

            /* Schneeboden */
            '.xmas-schnee { position: absolute; left: 0; right: 0; bottom: 0; height: 65px; background: linear-gradient(180deg, #f8fafc 0%, #cbd5e1 100%); border-radius: 50% 50% 0 0 / 18px 18px 0 0; }'
        ].join('\n');
        document.head.appendChild(style);

        const kulisse = document.createElement('div');
        kulisse.id = 'weihnachten-kulisse';

        // 70 Wintersterne am Abendhimmel
        for (let i = 0; i < 70; i++) {
            const s = document.createElement('div');
            s.style.cssText = 'position:absolute;background:#fff;border-radius:50%;width:2px;height:2px;left:' + (Math.random() * 100) + '%;top:' + (Math.random() * 65) + '%;opacity:' + (0.3 + Math.random() * 0.7) + ';';
            kulisse.appendChild(s);
        }

        const schnee = document.createElement('div');
        schnee.className = 'xmas-schnee';
        kulisse.appendChild(schnee);

        // Der große interaktive Weihnachtsbaum
        const baumWrap = document.createElement('div');
        baumWrap.id = 'xmas-baum-wrap';
        baumWrap.innerHTML = [
            '<svg viewBox="0 0 250 340" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(0 8px 12px rgba(0,0,0,0.45));">',
            '  <g class="xmas-baum-komplett">',
            '    <!-- Baumstamm -->',
            '    <rect x="111" y="275" width="28" height="42" rx="3" fill="#5c3a21" stroke="#2e1c11" stroke-width="2" />',
            '    <!-- 3 Etagen Tannenzweige -->',
            '    <polygon points="125,155 32,280 218,280" fill="#14532d" stroke="#052e16" stroke-width="2" stroke-linejoin="round" />',
            '    <polygon points="125,95 48,210 202,210" fill="#166534" stroke="#052e16" stroke-width="2" stroke-linejoin="round" />',
            '    <polygon points="125,40 66,140 184,140" fill="#15803d" stroke="#052e16" stroke-width="2" stroke-linejoin="round" />',
            '    <!-- Bunte Christbaumkugeln & Lichter -->',
            '    <circle cx="105" cy="115" r="6.5" fill="#ef4444" /><circle cx="145" cy="122" r="6.5" fill="#3b82f6" />',
            '    <circle cx="88" cy="180" r="7.5" fill="#facc15" /><circle cx="128" cy="172" r="7" fill="#ec4899" /><circle cx="164" cy="186" r="7.5" fill="#ef4444" />',
            '    <circle cx="72" cy="248" r="8" fill="#3b82f6" /><circle cx="114" cy="242" r="8" fill="#facc15" /><circle cx="152" cy="252" r="7.5" fill="#a855f7" /><circle cx="182" cy="245" r="8" fill="#ef4444" />',
            '    <circle class="xmas-licht-1" cx="122" cy="85" r="3.5" fill="#fef08a" /><circle class="xmas-licht-2" cx="102" cy="150" r="3.5" fill="#fef08a" />',
            '    <circle class="xmas-licht-1" cx="148" cy="155" r="3.5" fill="#fef08a" /><circle class="xmas-licht-2" cx="95" cy="218" r="3.5" fill="#fef08a" />',
            '    <circle class="xmas-licht-1" cx="158" cy="222" r="3.5" fill="#fef08a" />',
            '    <!-- Goldener Stern (Spitze) -->',
            '    <g class="xmas-spitze">',
            '      <polygon points="125,10 131,25 147,25 134,34 139,49 125,40 111,49 116,34 103,25 119,25" fill="#facc15" stroke="#ca8a04" stroke-width="1.5" />',
            '    </g>',
            '    <!-- FEUER-EFFEKT (wenn der Baum brennt!) -->',
            '    <g class="xmas-flammen">',
            '      <path class="xmas-flamme-zunge" d="M 75 265 Q 65 215, 92 195 Q 88 230, 105 265 Z" fill="#f97316" />',
            '      <path class="xmas-flamme-zunge" d="M 110 250 Q 125 160, 145 205 Q 155 175, 165 255 Z" fill="#ef4444" />',
            '      <path class="xmas-flamme-zunge" d="M 100 185 Q 125 105, 150 185 Z" fill="#facc15" opacity="0.9" />',
            '    </g>',
            '    <!-- UNSICHTBARE SENSIBLE TIPP-ZONEN -->',
            '    <!-- Zone 1: Spitze -->',
            '    <circle id="zone-spitze" class="xmas-hotspot" cx="125" cy="30" r="26" fill="transparent" />',
            '    <!-- Zone 2: Obere Zweige (Vogel) -->',
            '    <polygon id="zone-vogel" class="xmas-hotspot" points="125,58 72,138 178,138" fill="transparent" />',
            '    <!-- Zone 3: Untere Zweige (Feuer) -->',
            '    <polygon id="zone-feuer" class="xmas-hotspot" points="65,150 185,150 212,272 38,272" fill="transparent" />',
            '    <!-- Zone 4: Baumstamm (Umkippen) -->',
            '    <rect id="zone-stamm" class="xmas-hotspot" x="98" y="272" width="54" height="52" fill="transparent" />',
            '  </g>',
            '  <!-- Geschenke am Fuß des Baumes -->',
            '  <rect x="64" y="296" width="32" height="24" rx="2" fill="#dc2626" /><rect x="78" y="296" width="5" height="24" fill="#facc15" />',
            '  <rect x="150" y="300" width="28" height="20" rx="2" fill="#2563eb" /><rect x="162" y="300" width="4" height="20" fill="#ffffff" />',
            '  <!-- Versteckter roter Wintervogel -->',
            '  <g class="xmas-vogel">',
            '    <ellipse cx="115" cy="115" rx="11" ry="8" fill="#dc2626" />',
            '    <circle cx="106" cy="111" r="6" fill="#18181b" />',
            '    <polygon points="100,111 93,113 100,115" fill="#facc15" />',
            '    <path d="M 112 112 Q 124 98, 130 112 Z" fill="#475569" />',
            '  </g>',
            '</svg>'
        ].join('');

        kulisse.appendChild(baumWrap);
        document.body.insertBefore(kulisse, document.body.firstChild);

        // Interaktionen für die 4 sensiblen Bereiche verbinden
        function bindZone(id, klassenName, dauerMs) {
            const el = document.getElementById(id);
            if (!el) return;
            const ausloesen = function(e) {
                e.stopPropagation();
                if (e.type === 'touchstart') e.preventDefault();
                if (baumWrap.classList.contains(klassenName)) return;
                baumWrap.classList.add(klassenName);
                setTimeout(function() { baumWrap.classList.remove(klassenName); }, dauerMs);
            };
            el.addEventListener('mousedown', ausloesen);
            el.addEventListener('touchstart', ausloesen, { passive: false });
        }

        bindZone('zone-spitze', 'spitze-faellt', 4200);
        bindZone('zone-vogel', 'vogel-fliegt', 4800);//2800
        bindZone('zone-feuer', 'baum-brennt', 4200);
        bindZone('zone-stamm', 'baum-kippt', 4500);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', baueWeihnachten);
    } else {
        baueWeihnachten();
    }
})();

