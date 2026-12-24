window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const ISS_GROESSE = 104;
    const ISS_TEMPO = 58;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.3s ease-out; }',
        '.iss-schweben { animation: issOrbit 2.6s infinite alternate ease-in-out; transform-origin: 55px 35px; }',
        '.iss-signal { opacity: 0; }',
        '.iss-funkt .iss-signal { animation: issPing 0.55s infinite alternate; }',
        '@keyframes issOrbit { from { transform: rotate(-5deg) translateY(-3px); } to { transform: rotate(5deg) translateY(3px); } }',
        '@keyframes issPing { from { opacity: 0.2; r: 4; } to { opacity: 1; r: 10; } }'
    ].join('\n');
    document.head.appendChild(style);

    const issSvg = [
        '<svg class="iss-svg-root" viewBox="0 0 110 70" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(0 0 6px rgba(253, 224, 71, 0.45));">',
        '  <g class="boden-flip-wrap" style="transform-origin: 55px 35px;">',
        '    <g class="iss-schweben">',
        '      <!-- Haupt-Gittermast -->',
        '      <line x1="8" y1="35" x2="102" y2="35" stroke="#cbd5e1" stroke-width="3" />',
        '      <!-- 4 große goldene Solar-Arrays -->',
        '      <rect x="12" y="10" width="14" height="21" rx="1.5" fill="#d97706" stroke="#fef08a" stroke-width="1.2" />',
        '      <rect x="12" y="39" width="14" height="21" rx="1.5" fill="#d97706" stroke="#fef08a" stroke-width="1.2" />',
        '      <rect x="84" y="10" width="14" height="21" rx="1.5" fill="#d97706" stroke="#fef08a" stroke-width="1.2" />',
        '      <rect x="84" y="39" width="14" height="21" rx="1.5" fill="#d97706" stroke="#fef08a" stroke-width="1.2" />',
        '      <!-- Wohn- und Forschungsmodule -->',
        '      <rect x="44" y="22" width="22" height="26" rx="4" fill="#ffffff" stroke="#64748b" stroke-width="1.6" />',
        '      <rect x="34" y="29" width="42" height="12" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4" />',
        '      <!-- Funk-Leuchte -->',
        '      <circle class="iss-signal" cx="55" cy="35" r="5" fill="#fde047" />',
        '      <circle cx="55" cy="35" r="3.5" fill="#38bdf8" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Raumstation ISS',
        groesse: ISS_GROESSE,
        tempo: ISS_TEMPO,
        panikTempo: ISS_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        flugHoehe: 0.32,
        svg: issSvg
    });

    function issSignal(event) {
        const svg = event.target.closest('.iss-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('iss-funkt');
        setTimeout(function() { krabbler.classList.remove('iss-funkt'); }, 1800);
    }

    document.addEventListener('mousedown', issSignal, true);
    document.addEventListener('touchstart', issSignal, { capture: true, passive: false });
})();

