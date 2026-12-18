window.KrabblerTiere = window.KrabblerTiere || [];

window.KrabblerTiere.push({
    name: 'Springspinne',
    groesse: 34,      // Klein und wendig
    tempo: 120,
    panikTempo: 480,
    spezialChance: 1.0, // Bewegt sich immer in schnellen kleinen Sprüngen!

    spezialAktion: function(ctx) {
        const spruenge = Math.floor(Math.random() * 3) + 1;
        let count = 0;
        let abgebrochen = false;

        const stopp = () => { abgebrochen = true; };
        ctx.krabbler.addEventListener('mousedown', stopp, { once: true });
        ctx.krabbler.addEventListener('touchstart', stopp, { once: true });

        function huepfen() {
            if (abgebrochen || count >= spruenge) {
                ctx.krabbler.classList.remove('laeuft');
                ctx.krabbler.removeEventListener('mousedown', stopp);
                ctx.krabbler.removeEventListener('touchstart', stopp);
                ctx.fertig();
                return;
            }

            const weite = 55 + Math.random() * 75;
            const winkel = Math.random() * Math.PI * 2;
            const zielX = Math.max(35, Math.min(window.innerWidth - 65, ctx.x + Math.cos(winkel) * weite));
            const zielY = Math.max(35, Math.min(window.innerHeight - 65, ctx.y + Math.sin(winkel) * weite));

            const startX = ctx.x, startY = ctx.y;
            const dx = zielX - startX, dy = zielY - startY;
            const grad = Math.atan2(dy, dx) * (180 / Math.PI) + 90;

            // Blitzschnelles Zucken in Blickrichtung (typisch für Springspinnen!)
            ctx.krabblerInner.style.transition = 'transform 0.08s ease-out';
            ctx.krabblerInner.style.transform = `rotate(${grad}deg)`;

            setTimeout(() => {
                if (abgebrochen) return;
                ctx.krabbler.classList.add('laeuft');
                let startZeit = null;
                const dauer = 180;

                function flug(zeit) {
                    if (abgebrochen) return;
                    if (!startZeit) startZeit = zeit;
                    const p = Math.min((zeit - startZeit) / dauer, 1);
                    ctx.x = startX + dx * p;
                    ctx.y = startY + dy * p;
                    ctx.setzePosition(ctx.x, ctx.y);

                    if (p < 1) requestAnimationFrame(flug);
                    else {
                        ctx.krabbler.classList.remove('laeuft');
                        count++;
                        setTimeout(huepfen, 280 + Math.random() * 450);
                    }
                }
                requestAnimationFrame(flug);
            }, 95);
        }
        huepfen();
    },

    svg: `
        <svg viewBox="0 0 100 100" width="100%" height="100%" style="filter: drop-shadow(1px 3px 2px rgba(0,0,0,0.25));">
            <!-- Kurze, kräftige Sprungbeine (schwarz-weiß geringelt) -->
            <g class="bein-gruppe-1" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <g stroke="#1a1a1a" stroke-width="3.8">
                    <polyline points="43,38 28,24 31,13" />
                    <polyline points="57,43 75,32 82,22" />
                    <polyline points="43,49 23,56 17,71" />
                    <polyline points="57,53 74,71 69,88" />
                </g>
                <g stroke="#ffffff" stroke-width="3.8" stroke-dasharray="3 4">
                    <polyline points="43,38 28,24 31,13" />
                    <polyline points="57,43 75,32 82,22" />
                    <polyline points="43,49 23,56 17,71" />
                    <polyline points="57,53 74,71 69,88" />
                </g>
            </g>

            <g class="bein-gruppe-2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <g stroke="#1a1a1a" stroke-width="3.8">
                    <polyline points="57,38 72,24 69,13" />
                    <polyline points="43,43 25,32 18,22" />
                    <polyline points="57,49 77,56 83,71" />
                    <polyline points="43,53 26,71 31,88" />
                </g>
                <g stroke="#ffffff" stroke-width="3.8" stroke-dasharray="3 4">
                    <polyline points="57,38 72,24 69,13" />
                    <polyline points="43,43 25,32 18,22" />
                    <polyline points="57,49 77,56 83,71" />
                    <polyline points="43,53 26,71 31,88" />
                </g>
            </g>

            <!-- Weiße flauschige Taster vorn -->
            <circle cx="45" cy="24" r="2.8" fill="#f0f0f0" stroke="#222" stroke-width="1" />
            <circle cx="55" cy="24" r="2.8" fill="#f0f0f0" stroke="#222" stroke-width="1" />

            <!-- Kantiger Springspinnen-Kopf -->
            <rect x="40" y="27" width="20" height="17" rx="5" fill="#1a1a1a" />
            <!-- Weißer Querstreifen am Kopf -->
            <rect x="42" y="37" width="16" height="3" rx="1.5" fill="#ffffff" />

            <!-- Zwei große Frontaugen (typisch für Springspinnen!) -->
            <circle cx="45.5" cy="27.5" r="3.2" fill="#111" stroke="#555" stroke-width="0.8" />
            <circle cx="54.5" cy="27.5" r="3.2" fill="#111" stroke="#555" stroke-width="0.8" />
            <circle cx="44.8" cy="26.8" r="1" fill="#ffffff" />
            <circle cx="53.8" cy="26.8" r="1" fill="#ffffff" />

            <!-- Zebra-gestreifter Hinterleib -->
            <ellipse cx="50" cy="61" rx="12" ry="16" fill="#1a1a1a" />
            <path d="M 40 54 Q 50 51 60 54" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" />
            <path d="M 39 62 Q 50 59 61 62" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" />
            <path d="M 42 70 Q 50 67 58 70" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round" />
        </svg>
    `
});

