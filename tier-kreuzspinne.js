window.KrabblerTiere = window.KrabblerTiere || [];

window.KrabblerTiere.push({
    name: 'Kreuzspinne',
    groesse: 50,
    tempo: 95,
    panikTempo: 380,
    spezialChance: 0.35, // Seilt sich als klassische Netzspinne gerne mal ab

    spezialAktion: function(ctx) {
        if (ctx.y > window.innerHeight - 180) { ctx.fertig(); return; }
        const startX = ctx.x, startY = ctx.y;
        const zielY = startY + Math.min(130 + Math.random() * 140, window.innerHeight - startY - 60);

        const faden = document.createElement('div');
        Object.assign(faden.style, {
            position: 'absolute', left: `${startX + ctx.groesse / 2}px`, top: `${startY + ctx.groesse / 2}px`,
            width: '1.5px', height: '0px', background: 'rgba(130, 120, 100, 0.55)', pointerEvents: 'none'
        });
        ctx.stage.insertBefore(faden, ctx.krabbler);

        ctx.krabblerInner.style.transition = 'transform 0.25s ease-out';
        ctx.krabblerInner.style.transform = 'rotate(180deg)';

        let abgebrochen = false, animId = null;
        const panikAbbruch = () => {
            abgebrochen = true; cancelAnimationFrame(animId); faden.remove(); ctx.krabbler.classList.remove('laeuft');
        };
        ctx.krabbler.addEventListener('mousedown', panikAbbruch, { once: true });
        ctx.krabbler.addEventListener('touchstart', panikAbbruch, { once: true });

        function gleite(vonY, nachY, dauerMs, cb) {
            let startZeit = null;
            ctx.krabbler.classList.add('laeuft');
            function step(zeit) {
                if (abgebrochen) return;
                if (!startZeit) startZeit = zeit;
                const p = Math.min((zeit - startZeit) / dauerMs, 1);
                const aktY = vonY + (nachY - vonY) * (1 - Math.pow(1 - p, 2));
                ctx.setzePosition(startX, aktY);
                faden.style.height = `${Math.max(0, aktY - startY)}px`;
                if (p < 1) animId = requestAnimationFrame(step);
                else { ctx.krabbler.classList.remove('laeuft'); if (cb) cb(); }
            }
            animId = requestAnimationFrame(step);
        }

        setTimeout(() => {
            if (abgebrochen) return;
            gleite(startY, zielY, 1200, () => {
                setTimeout(() => {
                    if (abgebrochen) return;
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
        <svg viewBox="0 0 100 100" width="100%" height="100%" style="filter: drop-shadow(2px 4px 3px rgba(0,0,0,0.25));">
            <!-- Geringelte braune Beine (dunkler Grundton + helle Ringelung darüber) -->
            <g class="bein-gruppe-1" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <g stroke="#4a2c11" stroke-width="3.6">
                    <polyline points="44,38 26,20 30,7" />
                    <polyline points="56,42 78,28 86,16" />
                    <polyline points="44,47 18,55 10,74" />
                    <polyline points="56,51 77,72 70,93" />
                </g>
                <g stroke="#b8844c" stroke-width="3.6" stroke-dasharray="4 5">
                    <polyline points="44,38 26,20 30,7" />
                    <polyline points="56,42 78,28 86,16" />
                    <polyline points="44,47 18,55 10,74" />
                    <polyline points="56,51 77,72 70,93" />
                </g>
            </g>

            <g class="bein-gruppe-2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <g stroke="#4a2c11" stroke-width="3.6">
                    <polyline points="56,38 74,20 70,7" />
                    <polyline points="44,42 22,28 14,16" />
                    <polyline points="56,47 82,55 90,74" />
                    <polyline points="44,51 23,72 30,93" />
                </g>
                <g stroke="#b8844c" stroke-width="3.6" stroke-dasharray="4 5">
                    <polyline points="56,38 74,20 70,7" />
                    <polyline points="44,42 22,28 14,16" />
                    <polyline points="56,47 82,55 90,74" />
                    <polyline points="44,51 23,72 30,93" />
                </g>
            </g>

            <!-- Taster vorn -->
            <path d="M 46 28 L 44 21 M 54 28 L 56 21" stroke="#4a2c11" stroke-width="2.4" stroke-linecap="round" />

            <!-- Braun behaarter Vorderkörper -->
            <ellipse cx="50" cy="36" rx="8.5" ry="9" fill="#6e4219" stroke="#3b210a" stroke-width="1.4" />

            <!-- Breiterer, tropfenförmiger Hinterleib der Gartenkreuzspinne -->
            <path d="M 50 43 C 64 43, 69 54, 65 68 C 62 78, 55 83, 50 83 C 45 83, 38 78, 35 68 C 31 54, 36 43, 50 43 Z" 
                  fill="#8c5420" stroke="#3b210a" stroke-width="1.5" />
            <!-- Dunkleres Rückenblatt (Folium) -->
            <path d="M 50 46 C 58 46, 61 55, 58 67 C 56 75, 52 79, 50 79 C 48 79, 44 75, 42 67 C 39 55, 42 46, 50 46 Z" 
                  fill="#5e3612" opacity="0.75" />

            <!-- Das berühmte weiße Kreuz auf dem Rücken (aus 5 einzelnen Flecken) -->
            <g fill="#fff8eb">
                <!-- Senkrechter Balken (3 Tropfen) -->
                <ellipse cx="50" cy="52" rx="1.8" ry="3" />
                <ellipse cx="50" cy="59.5" rx="2.1" ry="3.2" />
                <ellipse cx="50" cy="67" rx="1.6" ry="2.8" />
                <!-- Querbalken (links und rechts) -->
                <ellipse cx="44" cy="59.5" rx="3" ry="1.8" />
                <ellipse cx="56" cy="59.5" rx="3" ry="1.8" />
            </g>
        </svg>
    `
});

