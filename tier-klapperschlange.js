window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const SCHLANGE_GROESSE = 76;
    const SCHLANGE_TEMPO = 64;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.laeuft .schlange-body { animation: schlangeSchlaengeln 0.35s infinite alternate ease-in-out; transform-origin: 50px 85px; }',
        '.schlange-rassel { transform-origin: 18px 72px; }',
        '.schlange-zisch .schlange-rassel { animation: rasselVibrieren 0.06s infinite alternate; }',
        '.schlange-zunge { opacity: 0; }',
        '.schlange-zisch .schlange-zunge { opacity: 1; }',
        '@keyframes schlangeSchlaengeln { from { transform: scaleX(0.95); } to { transform: scaleX(1.06); } }',
        '@keyframes rasselVibrieren { from { transform: rotate(-18deg); } to { transform: rotate(18deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const schlangeSvg = [
        '<svg class="schlange-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.24));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="schlange-body">',
        '      <!-- Klapper-Rassel hinten -->',
        '      <g class="schlange-rassel">',
        '        <ellipse cx="14" cy="66" rx="3" ry="4.5" fill="#fde68a" stroke="#78350f" stroke-width="1.2" />',
        '        <ellipse cx="11" cy="60" rx="2.5" ry="4" fill="#fde68a" stroke="#78350f" stroke-width="1.2" />',
        '      </g>',
        '      <!-- Geschwungener Schlangenkörper mit Rautenmuster -->',
        '      <path d="M 16 70 Q 28 86, 44 74 T 74 72 Q 82 64, 80 54" fill="none" stroke="#a16207" stroke-width="7.5" stroke-linecap="round" />',
        '      <path d="M 22 76 L 34 80 L 48 72 L 64 76" fill="none" stroke="#451a03" stroke-width="3" stroke-dasharray="4 6" />',
        '      <!-- Schlangenkopf & gespaltene rote Zunge -->',
        '      <ellipse cx="81" cy="52" rx="7" ry="4.5" fill="#854d0e" stroke="#451a03" stroke-width="1.4" />',
        '      <circle cx="82" cy="50.5" r="1.4" fill="#facc15" />',
        '      <path class="schlange-zunge" d="M 88 52 L 96 50 M 93 51 L 96 54" stroke="#ef4444" stroke-width="1.6" stroke-linecap="round" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Klapperschlange',
        groesse: SCHLANGE_GROESSE,
        tempo: SCHLANGE_TEMPO,
        panikTempo: SCHLANGE_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: schlangeSvg
    });

    function schlangeRasselt(event) {
        const svg = event.target.closest('.schlange-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('schlange-zisch');
        setTimeout(function() { krabbler.classList.remove('schlange-zisch'); }, 1500);
    }

    document.addEventListener('mousedown', schlangeRasselt, true);
    document.addEventListener('touchstart', schlangeRasselt, { capture: true, passive: false });
})();

