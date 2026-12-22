window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // CHEETA-EINSTELLUNGEN
    // ==========================================
    const CHEETA_GROESSE = 68;
    const CHEETA_TEMPO = 110;
    // ==========================================

    const style = document.createElement('style');
    style.textContent = [
        '.boden-flip-wrap { width: 100%; height: 100%; transform-origin: 50px 50px; transition: transform 0.22s ease-out; }',
        '.cheeta-body { width: 100%; height: 100%; transform-origin: 50px 55px; transition: transform 0.2s ease-out; }',
        /* Im Sprung: Arme & Beine strecken */
        '.cheeta-springt .cheeta-body { transform: rotate(-18deg) scale(1.06); }',
        /* Am Baumstamm klettern */
        '.cheeta-klettert .cheeta-body { transform: rotate(-78deg); animation: cheetaHangeln 0.24s infinite alternate ease-in-out; }',
        /* Lianen-Schwung beim Antippen */
        '.cheeta-liane-lang { display: none; }',
        '.cheeta-schwingt .cheeta-liane-lang { display: inline; }',
        '.cheeta-schwingt .cheeta-body { transform-origin: 55px -450px; animation: cheetaLiane 0.55s infinite alternate ease-in-out; }',
        '.cheeta-ruf { opacity: 0; font-family: system-ui, sans-serif; font-weight: 900; font-size: 12px; fill: #d97706; }',
        '.cheeta-schwingt .cheeta-ruf { animation: cheetaSchrei 1.3s ease-out forwards; }',
        '@keyframes cheetaHangeln { from { transform: rotate(-78deg) translateY(-3px); } to { transform: rotate(-78deg) translateY(3px); } }',
        '@keyframes cheetaLiane { from { transform: rotate(-9deg); } to { transform: rotate(9deg); } }',
        '@keyframes cheetaSchrei { 0% { opacity: 1; transform: translate(0, 0); } 100% { opacity: 0; transform: translate(10px, -22px); } }'
    ].join('\n');
    document.head.appendChild(style);

    const cheetaSvg = [
        '<svg class="cheeta-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.28));">',
        '  <g class="boden-flip-wrap">',
        '    <g class="cheeta-body">',
        '      <!-- Liane für den Schwung beim Antippen -->',
        '      <path class="cheeta-liane-lang" d="M 55 -900 Q 48 -350, 58 26" stroke="#15803d" stroke-width="3.2" fill="none" stroke-linecap="round" />',
        '      <!-- Langer Kringelschwanz -->',
        '      <path d="M 28 60 C 12 56, 10 34, 22 30 C 28 28, 30 35, 24 37" stroke="#5c3a21" stroke-width="3.8" fill="none" stroke-linecap="round" />',
        '      <!-- Beine -->',
        '      <path d="M 34 66 L 26 84 L 32 86 M 44 68 L 40 86 L 46 88" stroke="#451a03" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" />',
        '      <!-- Schimpansen-Körper -->',
        '      <ellipse cx="46" cy="56" rx="15" ry="17" transform="rotate(18 46 56)" fill="#5c3a21" stroke="#3b2312" stroke-width="1.5" />',
        '      <ellipse cx="50" cy="58" rx="9" ry="11" transform="rotate(18 50 58)" fill="#d9b38c" />',
        '      <!-- Hochgereckte Kletter- & Schwung-Arme -->',
        '      <path d="M 50 44 L 60 22 M 44 46 L 68 34" stroke="#5c3a21" stroke-width="4.8" fill="none" stroke-linecap="round" />',
        '      <!-- Kopf & große runde Ohren -->',
        '      <circle cx="52" cy="34" r="6" fill="#d9b38c" stroke="#5c3a21" stroke-width="2" />',
        '      <circle cx="62" cy="36" r="11.5" fill="#5c3a21" stroke="#3b2312" stroke-width="1.5" />',
        '      <ellipse cx="65" cy="38" rx="8" ry="7" fill="#fde68a" />',
        '      <circle cx="63" cy="34" r="1.8" fill="#18181b" />',
        '      <circle cx="69" cy="34" r="1.8" fill="#18181b" />',
        '      <path d="M 62 41 Q 66 44, 70 41" stroke="#451a03" stroke-width="1.5" fill="none" stroke-linecap="round" />',
        '      <text class="cheeta-ruf" x="68" y="20">Uga-Uga!</text>',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    window.KrabblerTiere.push({
        name: 'Cheeta',
        groesse: CHEETA_GROESSE,
        tempo: CHEETA_TEMPO,
        panikTempo: CHEETA_TEMPO,
        eigeneKlickReaktion: true,
        nurBoden: true,
        flugHoehe: 0.32,     // Hält sich immer oben in den Baumkronen auf!
        spezialChance: 1.0,  // Steuert Baumkronen-Sprünge & Stammklettern selbst
        svg: cheetaSvg,

        spezialAktion: function(ctx) {
            ctx.krabblerInner.style.transition = 'none';
            ctx.krabblerInner.style.transform = 'rotate(0deg)';
            const flipWrap = ctx.krabbler.querySelector('.boden-flip-wrap');

            // Zufällige Wahl: 35% Klettern am linken/rechten Baumstamm, 65% Bogen-Sprung durch die Baumkronen!
            const willKlettern = Math.random() < 0.35;

            if (willKlettern) {
                const links = Math.random() < 0.5;
                const stammX = links ? 28 : (window.innerWidth - ctx.groesse - 28);
                const startY = ctx.y;
                const zielY = 30 + Math.random() * Math.max(120, window.innerHeight * 0.45);

                if (flipWrap) flipWrap.style.transform = links ? 'scaleX(-1)' : 'scaleX(1)';
                ctx.krabbler.classList.add('cheeta-klettert');

                const startX = ctx.x;
                const dx = stammX - startX;
                const dy = zielY - startY;
                const dauer = Math.max((Math.hypot(dx, dy) / 95) * 1000, 600);
                let startZeit = null;

                function kletterSchritt(zeit) {
                    if (!startZeit) startZeit = zeit;
                    const p = Math.min((zeit - startZeit) / dauer, 1);
                    ctx.x = startX + dx * p;
                    ctx.y = startY + dy * p;
                    ctx.setzePosition(ctx.x, ctx.y);

                    if (p < 1) {
                        requestAnimationFrame(kletterSchritt);
                    } else {
                        ctx.krabbler.classList.remove('cheeta-klettert');
                        ctx.fertig();
                    }
                }
                requestAnimationFrame(kletterSchritt);
            } else {
                // Bogenförmiger Sprung von Krone zu Krone im oberen Bildschirmbereich
                const zielX = 50 + Math.random() * Math.max(100, window.innerWidth - ctx.groesse - 100);
                const zielY = 25 + Math.random() * Math.max(80, window.innerHeight * 0.30);

                const startX = ctx.x;
                const startY = ctx.y;
                const dx = zielX - startX;
                const dy = zielY - startY;
                const sprungBogen = 45 + Math.random() * 40; // Höhe des Sprungbogens nach oben

                if (flipWrap) flipWrap.style.transform = dx < 0 ? 'scaleX(-1)' : 'scaleX(1)';
                ctx.krabbler.classList.add('cheeta-springt');

                const dauer = Math.max((Math.hypot(dx, dy) / 160) * 1000, 650);
                let startZeit = null;

                function sprungSchritt(zeit) {
                    if (!startZeit) startZeit = zeit;
                    const p = Math.min((zeit - startZeit) / dauer, 1);
                    // Parabel-Bogen für realistischen Ast-zu-Ast-Sprung
                    const bogenOffset = Math.sin(p * Math.PI) * sprungBogen;

                    ctx.x = startX + dx * p;
                    ctx.y = Math.max(10, (startY + dy * p) - bogenOffset);
                    ctx.setzePosition(ctx.x, ctx.y);

                    if (p < 1) {
                        requestAnimationFrame(sprungSchritt);
                    } else {
                        ctx.krabbler.classList.remove('cheeta-springt');
                        ctx.fertig();
                    }
                }
                requestAnimationFrame(sprungSchritt);
            }
        }
    });

    // Beim Antippen schnappt sich Cheeta eine Liane und schwingt los!
    function cheetaLianenSchwung(event) {
        const svg = event.target.closest('.cheeta-svg-root');
        if (!svg) return;
        const krabbler = svg.closest('.web-krabbler-tier');
        if (!krabbler || krabbler.classList.contains('cheeta-schwingt')) return;

        event.stopPropagation();
        if (event.type === 'touchstart') event.preventDefault();

        krabbler.classList.remove('cheeta-springt', 'cheeta-klettert');
        krabbler.classList.add('cheeta-schwingt');

        setTimeout(function() {
            krabbler.classList.remove('cheeta-schwingt');
        }, 1600);
    }

    document.addEventListener('mousedown', cheetaLianenSchwung, true);
    document.addEventListener('touchstart', cheetaLianenSchwung, { capture: true, passive: false });
})();

