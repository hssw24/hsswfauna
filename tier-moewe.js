window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const MOEWE_GROESSE = 72;
    const MOEWE_TEMPO = 115;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.25s ease-out; }',
        '.moewe-fluegel { transform-origin: 50px 44px; animation: moeweSegeln 0.65s infinite alternate ease-in-out; }',
        '.moewe-ruf { opacity: 0; font-family: system-ui, sans-serif; font-weight: 800; font-size: 12px; fill: #0369a1; }',
        '.moewe-schreit .moewe-ruf { animation: moeweText 1s ease-out forwards; }',
        '@keyframes moeweSegeln { from { transform: scaleY(1) rotate(-6deg); } to { transform: scaleY(0.55) rotate(12deg); } }',
        '@keyframes moeweText { 0% { opacity: 1; transform: translate(0, 0); } 100% { opacity: 0; transform: translate(8px, -20px); } }'
    ].join('\n');
    document.head.appendChild(style);

    const moeweSvg = [
        '<svg class="moewe-svg-root" viewBox="0 0 100 80" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 5px 3px rgba(0,0,0,0.2));">',
        '  <g class="boden-flip-wrap" style="transform-origin: 50px 40px;">',
        '    <polygon points="22,42 10,37 12,46" fill="#e2e8f0" />',
        '    <ellipse cx="48" cy="43" rx="22" ry="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4" />',
        '    <circle cx="70" cy="40" r="6.5" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4" />',
        '    <polygon points="76,39 88,42 76,44" fill="#facc15" stroke="#ca8a04" stroke-width="1.1" />',
        '    <circle cx="71" cy="39" r="1.5" fill="#09090b" />',
        '    <path class="moewe-fluegel" d="M 42 42 Q 30 14, 14 22 Q 34 28, 56 42 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1.4" />',
        '    <text class="moewe-ruf" x="74" y="26">Krah!</text>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Silbermöwe',
        groesse: MOEWE_GROESSE,
        tempo: MOEWE_TEMPO,
        panikTempo: 360,
        eigeneKlickReaktion: true,
        nurBoden: true,
        flugHoehe: 0.35,
        svg: moeweSvg
    });

    function moeweSchreit(event) {
        const svg = event.target.closest('.moewe-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('moewe-schreit');
        setTimeout(function() { krabbler.classList.remove('moewe-schreit'); }, 1050);
    }

    document.addEventListener('mousedown', moeweSchreit, true);
    document.addEventListener('touchstart', moeweSchreit, { capture: true, passive: false });
})();

