window.KrabblerTiere = window.KrabblerTiere || [];

window.KrabblerTiere.push({
    name: 'Kugelspinne',
    groesse: 46,
    tempo: 110,
    panikTempo: 410,
    spezialChance: 0.30, // 30% Chance nach einer Pause, sich am Faden abzuseilen

    // Gleiche Abseil-Mechanik inkl. Umdrehen beim Hochklettern
    spezialAktion: function(ctx) {
        if (ctx.y > window.innerHeight - 180) {
            ctx.fertig();
            return;
        }

        const startX = ctx.x;
        const startY = ctx.y;
        const abseilTiefe = Math.min(130 + Math.random() * 140, window.innerHeight - startY - 60);
        const zielY = startY + abseilTiefe;
        const fadenX = startX + ctx.groesse / 2;
        const fadenStartY = startY + ctx.groesse / 2;

        const faden = document.createElement('div');
        faden.style.position = 'absolute';
        faden.style.left = `${fadenX}px`;
        faden.style.top = `${fadenStartY}px`;
        faden.style.width = '1.5px';
        faden.style.height = '0px';
        faden.style.background = 'rgba(120, 120, 120, 0.55)';
        faden.style.pointerEvents = 'none';
        ctx.stage.insertBefore(faden, ctx.krabbler);

        ctx.krabblerInner.style.transition = 'transform 0.25s ease-out';
        ctx.krabblerInner.style.transform = 'rotate(180deg)';

        let abgebrochen = false;
        let animId = null;

        const panikAbbruch = () => {
            abgebrochen = true;
            cancelAnimationFrame(animId);
            faden.remove();
            ctx.krabbler.classList.remove('laeuft');
        };
        ctx.krabbler.addEventListener('mousedown', panikAbbruch, { once: true });
        ctx.krabbler.addEventListener('touchstart', panikAbbruch, { once: true });

        function gleite(vonY, nachY, dauerMs, callback) {
            let startZeit = null;
            ctx.krabbler.classList.add('laeuft');

            function step(zeit) {
                if (abgebrochen) return;
                if (!startZeit) startZeit = zeit;
                const p = Math.min((zeit - startZeit) / dauerMs, 1);
                const ease = 1 - Math.pow(1 - p, 2);
                const aktuelleY = vonY + (nachY - vonY) * ease;

                ctx.setzePosition(startX, aktuelleY);
                faden.style.height = `${Math.max(0, aktuelleY - startY)}px`;

                if (p < 1) {
                    animId = requestAnimationFrame(step);
                } else {
                    ctx.krabbler.classList.remove('laeuft');
                    if (callback) callback();
                }
            }
            animId = requestAnimationFrame(step);
        }

        setTimeout(() => {
            if (abgebrochen) return;
            gleite(startY, zielY, 1200, () => {
                setTimeout(() => {
                    if (abgebrochen) return;
                    ctx.krabblerInner.style.transition = 'transform 0.25s ease-out';
                    ctx.krabblerInner.style.transform = 'rotate(0deg)';
                    setTimeout(() => {
                        if (abgebrochen) return;
                        gleite(zielY, startY, 1500, () => {
                            faden.remove();
                            ctx.krabbler.removeEventListener('mousedown', panikAbbruch);
                            ctx.krabbler.removeEventListener('touchstart', panikAbbruch);
                            ctx.fertig();
                        });
                    }, 260);
                }, 800);
            });
        }, 260);
    },

    svg: `
        <svg viewBox="0 0 100 100" width="100%" height="100%" style="filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.28));">
            <defs>
                <!-- Plastischer 3D-Glanzverlauf wie in der Vorlage -->
                <radialGradient id="kugelspinne-glanz" cx="42%" cy="38%" r="60%">
                    <stop offset="0%" stop-color="#8c8c8c" />
                    <stop offset="45%" stop-color="#333333" />
                    <stop offset="100%" stop-color="#0d0d0d" />
                </radialGradient>
            </defs>

            <!-- 8 eng angewinkelte, mehrgliedrige Beine (Laufgruppe 1) -->
            <g class="bein-gruppe-1" stroke="#262626" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <!-- Vorne links (nach vorn gebogen) -->
                <polyline points="44,39 30,24 34,11" />
                <!-- Mitte-vorn rechts -->
                <polyline points="56,42 75,30 82,19" />
                <!-- Mitte-hinten links -->
                <polyline points="44,47 21,54 14,72" />
                <!-- Hinten rechts (weit nach hinten gestreckt) -->
                <polyline points="56,51 74,70 67,90" />
            </g>

            <!-- 8 eng angewinkelte, mehrgliedrige Beine (Laufgruppe 2) -->
            <g class="bein-gruppe-2" stroke="#262626" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <!-- Vorne rechts (nach vorn gebogen) -->
                <polyline points="56,39 70,24 66,11" />
                <!-- Mitte-vorn links -->
                <polyline points="44,42 25,30 18,19" />
                <!-- Mitte-hinten rechts -->
                <polyline points="56,47 79,54 86,72" />
                <!-- Hinten links (weit nach hinten gestreckt) -->
                <polyline points="44,51 26,70 33,90" />
            </g>

            <!-- Zwei kräftige vordere Beißwerkzeuge (Cheliceren) -->
            <path d="M 46 29 L 45 21 L 48 24 M 54 29 L 55 21 L 52 24" 
                  stroke="#1a1a1a" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round" />

            <!-- Kompakter Vorderkörper (Cephalothorax) -->
            <ellipse cx="50" cy="37" rx="8.5" ry="9.5" fill="url(#kugelspinne-glanz)" stroke="#111" stroke-width="1.2" />

            <!-- Großer, kugeliger Hinterleib (Abdomen) mit 3D-Schattierung -->
            <ellipse cx="50" cy="61" rx="15.5" ry="18.5" fill="url(#kugelspinne-glanz)" stroke="#111" stroke-width="1.4" />
        </svg>
    `
});

