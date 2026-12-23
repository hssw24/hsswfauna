window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const ALIEN_GROESSE = 74;
    const ALIEN_TEMPO = 64;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.alien-body { width: 100%; height: 100%; transform-origin: 50px 88px; }',
        '.laeuft .alien-body { animation: alienHuepfen 0.42s infinite alternate ease-in-out; }',
        '.alien-antenne-l { transform-origin: 42px 24px; animation: antenneWackeln 0.6s infinite alternate ease-in-out; }',
        '.alien-antenne-r { transform-origin: 58px 24px; animation: antenneWackeln 0.6s infinite alternate-reverse ease-in-out; }',
        /* Schweben & Funkspruch beim Antippen */
        '.alien-funkt .alien-body { animation: alienSchweben 1.2s ease-in-out; }',
        '.alien-funkt .alien-punkt { fill: #ffffff; -webkit-filter: drop-shadow(0 0 8px #fde047); filter: drop-shadow(0 0 8px #fde047); }',
        '.alien-text { opacity: 0; font-family: monospace; font-weight: 800; font-size: 12px; fill: #a3e635; }',
        '.alien-funkt .alien-text { animation: alienFunkFlug 1.2s ease-out forwards; }',
        '@keyframes alienHuepfen { from { transform: translateY(0px) scaleY(0.95); } to { transform: translateY(-9px) scaleY(1.04); } }',
        '@keyframes antenneWackeln { from { transform: rotate(-12deg); } to { transform: rotate(12deg); } }',
        '@keyframes alienSchweben { 0% { transform: translateY(0); } 50% { transform: translateY(-28px) rotate(8deg); } 100% { transform: translateY(0); } }',
        '@keyframes alienFunkFlug { 0% { opacity: 1; transform: translate(0, 0); } 100% { opacity: 0; transform: translate(8px, -24px); } }'
    ].join('\n');
    document.head.appendChild(style);

    const alienSvg = [
        '<svg class="alien-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 4px rgba(0,0,0,0.35));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="alien-body">',
        '      <!-- 3 kleine Alien-Beinchen -->',
        '      <path d="M 38 72 L 32 90 M 50 74 L 50 92 M 62 72 L 68 90" stroke="#65a30d" stroke-width="4" stroke-linecap="round" />',
        '      <!-- Kleiner grüner Körper & winkende Ärmchen -->',
        '      <ellipse cx="50" cy="62" rx="14" ry="15" fill="#84cc16" stroke="#3f6212" stroke-width="1.6" />',
        '      <path d="M 36 58 L 24 48 M 64 58 L 76 48" stroke="#84cc16" stroke-width="3.8" stroke-linecap="round" />',
        '      <!-- Zwei wackelnde Leucht-Antennen -->',
        '      <g class="alien-antenne-l">',
        '        <line x1="42" y1="24" x2="34" y2="9" stroke="#65a30d" stroke-width="2.5" stroke-linecap="round" />',
        '        <circle class="alien-punkt" cx="34" cy="9" r="3.5" fill="#facc15" />',
        '      </g>',
        '      <g class="alien-antenne-r">',
        '        <line x1="58" y1="24" x2="66" y2="9" stroke="#65a30d" stroke-width="2.5" stroke-linecap="round" />',
        '        <circle class="alien-punkt" cx="66" cy="9" r="3.5" fill="#facc15" />',
        '      </g>',
        '      <!-- Großer Alien-Kopf mit schwarzen Mandelaugen -->',
        '      <path d="M 50 18 C 68 18, 72 34, 62 46 C 56 52, 44 52, 38 46 C 28 34, 32 18, 50 18 Z" fill="#a3e635" stroke="#3f6212" stroke-width="1.6" />',
        '      <ellipse cx="42" cy="34" rx="5.5" ry="7.5" transform="rotate(-18 42 34)" fill="#09090b" />',
        '      <ellipse cx="58" cy="34" rx="5.5" ry="7.5" transform="rotate(18 58 34)" fill="#09090b" />',
        '      <circle cx="40.5" cy="31.5" r="1.6" fill="#ffffff" />',
        '      <circle cx="56.5" cy="31.5" r="1.6" fill="#ffffff" />',
        '      <path d="M 46 44 Q 50 47, 54 44" stroke="#3f6212" stroke-width="1.6" fill="none" stroke-linecap="round" />',
        '      <text class="alien-text" x="66" y="20">Beep-Borp!</text>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Mond-Alien',
        groesse: ALIEN_GROESSE,
        tempo: ALIEN_TEMPO,
        panikTempo: ALIEN_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: alienSvg
    });

    function alienFunkt(event) {
        const svg = event.target.closest('.alien-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('alien-funkt')) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('alien-funkt');
        setTimeout(function() { krabbler.classList.remove('alien-funkt'); }, 1250);
    }

    document.addEventListener('mousedown', alienFunkt, true);
    document.addEventListener('touchstart', alienFunkt, { capture: true, passive: false });
})();

