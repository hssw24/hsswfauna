window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    const ASTRO_GROESSE = 78;
    const ASTRO_TEMPO = 56;

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.3s ease-out; }',
        '.astro-float { width: 100%; height: 100%; transform-origin: 50px 50px; animation: astroSchweben 2.4s infinite alternate ease-in-out; }',
        '.astro-salto .astro-float { animation: astroLooping 1.1s ease-in-out; }',
        '@keyframes astroSchweben { from { transform: translateY(-6px) rotate(-8deg); } to { transform: translateY(6px) rotate(8deg); } }',
        '@keyframes astroLooping { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    const astroSvg = [
        '<svg class="astro-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 5px 4px rgba(0,0,0,0.35));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="astro-float">',
        '      <!-- Jetpack auf dem Rücken -->',
        '      <rect x="28" y="38" width="12" height="28" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.5" />',
        '      <!-- Beine & Stiefel -->',
        '      <path d="M 42 66 L 36 86 L 44 88 M 54 66 L 60 84 L 68 84" stroke="#ffffff" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" />',
        '      <!-- Raumanzug -->',
        '      <rect x="38" y="42" width="22" height="26" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8" />',
        '      <rect x="44" y="48" width="10" height="8" rx="2" fill="#3b82f6" />',
        '      <!-- Winkende Arme -->',
        '      <path d="M 40 46 L 26 36 M 58 46 L 74 36" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round" />',
        '      <!-- Helm mit goldenem Visier -->',
        '      <circle cx="50" cy="28" r="15" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8" />',
        '      <ellipse cx="53" cy="28" rx="10" ry="8.5" fill="#f59e0b" />',
        '      <ellipse cx="50" cy="25" rx="5" ry="2.5" transform="rotate(-20 50 25)" fill="#fef9c3" opacity="0.8" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Astronaut',
        groesse: ASTRO_GROESSE,
        tempo: ASTRO_TEMPO,
        panikTempo: ASTRO_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        flugHoehe: 0.65,
        svg: astroSvg
    });

    function astroSalto(event) {
        const svg = event.target.closest('.astro-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('astro-salto')) return;
        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();
        krabbler.classList.add('astro-salto');
        setTimeout(function() { krabbler.classList.remove('astro-salto'); }, 1150);
        
    }

    document.addEventListener('mousedown', astroSalto, true);
    document.addEventListener('touchstart', astroSalto, { capture: true, passive: false });
})();

