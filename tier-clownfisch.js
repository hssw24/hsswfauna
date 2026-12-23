window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const FISCH_ANZAHL = 4;
    const FISCH_GROESSE = 48;
    const FISCH_TEMPO = 95;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.fisch-schwanz { transform-origin: 26px 50px; animation: fischWedeln 0.24s infinite alternate ease-in-out; }',
        '.fisch-blub { opacity: 0; fill: #e0f2fe; }',
        '.fisch-blubbert .fisch-blub { animation: blubFlug 0.9s ease-out forwards; }',
        '@keyframes fischWedeln { from { transform: rotate(-18deg); } to { transform: rotate(18deg); } }',
        '@keyframes blubFlug { 0% { opacity: 1; transform: translate(0, 0) scale(0.5); } 100% { opacity: 0; transform: translate(6px, -28px) scale(1.4); } }'
    ].join('\n');
    document.head.appendChild(style);

    const fischSvg = [
        '<svg class="fisch-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.22));">',
        '  <g class="boden-flip-wrap">',
        '    <!-- Schwanzflosse -->',
        '    <g class="fisch-schwanz">',
        '      <polygon points="28,50 10,36 10,64" fill="#f97316" stroke="#18181b" stroke-width="1.6" stroke-linejoin="round" />',
        '    </g>',
        '    <!-- Rücken- & Bauchflosse -->',
        '    <path d="M 38 35 Q 50 22, 62 36 Z" fill="#f97316" stroke="#18181b" stroke-width="1.5" />',
        '    <path d="M 42 64 Q 50 75, 58 64 Z" fill="#f97316" stroke="#18181b" stroke-width="1.5" />',
        '    <!-- Orangefarbener Fischkörper -->',
        '    <ellipse cx="54" cy="50" rx="28" ry="17" fill="#f97316" stroke="#18181b" stroke-width="1.8" />',
        '    <!-- Typische weiße Clownfisch-Streifen mit schwarzem Rand -->',
        '    <path d="M 42 35 Q 45 50, 42 65" stroke="#18181b" stroke-width="7.5" fill="none" />',
        '    <path d="M 42 35 Q 45 50, 42 65" stroke="#ffffff" stroke-width="4.5" fill="none" />',
        '    <path d="M 63 34 Q 66 50, 63 66" stroke="#18181b" stroke-width="7.5" fill="none" />',
        '    <path d="M 63 34 Q 66 50, 63 66" stroke="#ffffff" stroke-width="4.5" fill="none" />',
        '    <!-- Auge & Luftblase -->',
        '    <circle cx="72" cy="46" r="3" fill="#ffffff" />',
        '    <circle cx="72.8" cy="46" r="1.6" fill="#18181b" />',
        '    <circle class="fisch-blub" cx="85" cy="48" r="4.5" />',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Clownfische',
        anzahl: FISCH_ANZAHL,
        groesse: FISCH_GROESSE,
        tempo: FISCH_TEMPO,
        panikTempo: 340,
        nurBoden: true,
        flugHoehe: 0.78, // Schwimmt frei durch das ganze Wasser bis über das Riff!
        svg: fischSvg
    });

    function fischBlubbert(event) {
        const svg = event.target.closest('.fisch-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler) return;
        krabbler.classList.remove('fisch-blubbert');
        void krabbler.offsetWidth;
        krabbler.classList.add('fisch-blubbert');
    }

    document.addEventListener('mousedown', fischBlubbert, true);
    document.addEventListener('touchstart', fischBlubbert, { capture: true, passive: true });
})();

