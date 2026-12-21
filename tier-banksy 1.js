window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // BANKSY-MÄDCHEN – EINSTELLUNGEN
    // ==========================================
    const BANKSY_GROESSE = 108;       // Etwas höher, damit Platz für den Ballon bleibt
    const BANKSY_TEMPO = 38;          // Ruhiges Schlendern
    const BALLON_PAUSE_MS = 3600;     // Nach wie vielen ms erscheint ein neuer Herzballon?
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 55px; transition: transform 0.25s ease-out; }',
        '.banksy-girl { width: 100%; height: 100%; transform-origin: 42px 92px; }',
        '.laeuft .banksy-girl { animation: banksyGehen 0.55s infinite alternate ease-in-out; }',
        '.banksy-kleid { transform-origin: 42px 62px; animation: kleidWehen 1.2s infinite alternate ease-in-out; }',
        '.banksy-ballon-hand { transform-origin: 64px 48px; animation: ballonSchaukeln 1.6s infinite alternate ease-in-out; transition: opacity 0.2s; }',
        '.banksy-ohne-ballon .banksy-ballon-hand { opacity: 0; pointer-events: none; }',
        /* Der davonfliegende Herzballon */
        '.banksy-fly-ballon {',
        '    position: absolute; width: 42px; height: 64px; pointer-events: none;',
        '    transform: translate(-50%, -50%);',
        '    animation: herzBallonSteigt 4.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;',
        '}',
        '@keyframes banksyGehen { from { transform: rotate(-2deg) translateY(0px); } to { transform: rotate(2deg) translateY(-2px); } }',
        '@keyframes kleidWehen { from { transform: skewX(0deg); } to { transform: skewX(-6deg); } }',
        '@keyframes ballonSchaukeln { from { transform: rotate(-6deg); } to { transform: rotate(8deg); } }',
        '@keyframes herzBallonSteigt {',
        '    0%   { opacity: 1; transform: translate(-50%, -50%) rotate(0deg) scale(1); }',
        '    35%  { opacity: 1; transform: translate(calc(-50% + 22px), -35vh) rotate(12deg) scale(1.05); }',
        '    70%  { opacity: 0.95; transform: translate(calc(-50% - 14px), -72vh) rotate(-8deg) scale(1.08); }',
        '    100% { opacity: 0; transform: translate(calc(-50% + 18px), -115vh) rotate(10deg) scale(1.1); }',
        '}'
    ].join('\n');
    document.head.appendChild(style);

    const banksySvg = [
        '<svg class="banksy-svg-root" viewBox="0 0 100 110" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.22));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="banksy-girl">',
        '      <!-- Stencil-Silhouetten-Mädchen (schaut nach rechts, Arm ausgestreckt) -->',
        '      <!-- Beine -->',
        '      <path d="M 38 76 L 35 96 L 40 96 M 45 76 L 49 96 L 54 96" stroke="#18181b" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />',
        '      <!-- Im Wind wehendes Kleid -->',
        '      <path class="banksy-kleid" d="M 38 56 L 26 77 L 52 77 L 46 56 Z" fill="#18181b" />',
        '      <!-- Oberkörper & nach oben ausgestreckter Arm -->',
        '      <path d="M 38 58 L 40 44 L 46 44 L 46 58 Z" fill="#18181b" />',
        '      <path d="M 45 46 L 64 48" stroke="#18181b" stroke-width="3" stroke-linecap="round" />',
        '      <path d="M 39 47 L 32 58" stroke="#18181b" stroke-width="2.8" stroke-linecap="round" />',
        '      <!-- Kopf & im Wind wehender Pferdeschwanz -->',
        '      <circle cx="43" cy="36" r="6.5" fill="#18181b" />',
        '      <path d="M 37 35 Q 24 32, 20 40 Q 28 41, 37 38 Z" fill="#18181b" />',
        '      <!-- DER ROTE HERZBALLON AN DER SCHNUR (verschwindet beim Loslassen) -->',
        '      <g class="banksy-ballon-hand">',
        '        <!-- Schnur von der Hand zum Ballon -->',
        '        <path d="M 64 48 Q 68 34, 72 22" stroke="#52525b" stroke-width="1.2" fill="none" />',
        '        <!-- Unsichtbarer Anker für Startposition beim Wegfliegen -->',
        '        <circle class="banksy-ballon-anker" cx="72" cy="8" r="1" fill="transparent" />',
        '        <!-- Leuchtend rotes Herz -->',
        '        <path d="M 72 22 C 72 22, 57 12, 57 3 C 57 -3, 66 -5, 72 2 C 78 -5, 87 -3, 87 3 C 87 12, 72 22, 72 22 Z" fill="#dc2626" stroke="#991b1b" stroke-width="1" />',
        '        <!-- Kleiner Glanzpunkt auf dem Ballon -->',
        '        <ellipse cx="64" cy="2" rx="2.2" ry="3.8" transform="rotate(-25 64 2)" fill="#fca5a5" opacity="0.75" />',
        '      </g>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Banksy-Mädchen',
        groesse: BANKSY_GROESSE,
        tempo: BANKSY_TEMPO,
        panikTempo: BANKSY_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        svg: banksySvg
    });

    function ballonLoslassen(event) {
        const svg = event.target.closest('.banksy-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('banksy-ohne-ballon')) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        const stage = krabbler.parentElement;
        const anker = krabbler.querySelector('.banksy-ballon-anker');
        if (!stage || !anker) return;

        // Exakte aktuelle Position des Ballons auslesen
        const rect = anker.getBoundingClientRect();
        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height / 2;

        // Ballon in der Hand ausblenden
        krabbler.classList.add('banksy-ohne-ballon');

        // Eigenständigen, nach oben steigenden Herzballon auf der Bühne erzeugen
        const flieger = document.createElement('div');
        flieger.className = 'banksy-fly-ballon';
        flieger.style.left = startX + 'px';
        flieger.style.top = startY + 'px';
        flieger.innerHTML = [
            '<svg viewBox="0 0 40 60" width="100%" height="100%" style="overflow: visible;">',
            '  <path d="M 20 26 Q 17 42, 22 58" stroke="#52525b" stroke-width="1.3" fill="none" />',
            '  <path d="M 20 26 C 20 26, 4 15, 4 6 C 4 0, 13 -2, 20 5 C 27 -2, 36 0, 36 6 C 36 15, 20 26, 20 26 Z" fill="#dc2626" stroke="#991b1b" stroke-width="1" />',
            '  <ellipse cx="12" cy="5" rx="2.2" ry="3.8" transform="rotate(-25 12 5)" fill="#fca5a5" opacity="0.8" />',
            '</svg>'
        ].join('');

        stage.appendChild(flieger);
        setTimeout(function() { flieger.remove(); }, 4300);

        // Nach kurzer Pause hält sie wieder einen neuen Herzballon in der Hand
        setTimeout(function() {
            krabbler.classList.remove('banksy-ohne-ballon');
        }, BALLON_PAUSE_MS);
    }

    document.addEventListener('mousedown', ballonLoslassen, true);
    document.addEventListener('touchstart', ballonLoslassen, { capture: true, passive: false });
})();
