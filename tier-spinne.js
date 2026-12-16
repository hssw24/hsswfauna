window.KrabblerTiere = window.KrabblerTiere || [];

window.KrabblerTiere.push({
    name: 'Spinne',
    groesse: 84, // 44
    tempo: 115,
    panikTempo: 400,
    spezialChance: 0.30, // 30% Wahrscheinlichkeit nach einer Pause, dass sie sich abseilt

    // Spezial-Bewegung: Abseilen am Spinnenfaden
    spezialAktion: function(ctx) {
        // Nur abseilen, wenn noch genug Platz nach unten ist (mind. 180px)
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

        // 1. Feinen Spinnenfaden auf der Bühne erzeugen
        const faden = document.createElement('div');
        faden.style.position = 'absolute';
        faden.style.left = `${fadenX}px`;
        faden.style.top = `${fadenStartY}px`;
        faden.style.width = '1.5px';
        faden.style.height = '0px';
        faden.style.background = 'rgba(120, 120, 120, 0.55)';
        faden.style.pointerEvents = 'none';
        ctx.stage.insertBefore(faden, ctx.krabbler); // Faden liegt optisch unter der Spinne

        // 2. Spinne kopfüber nach unten drehen (180 Grad)
        ctx.krabblerInner.style.transition = 'transform 0.25s ease-out';
        ctx.krabblerInner.style.transform = 'rotate(180deg)';

        let abgebrochen = false;
        let animId = null;

        // Falls der Nutzer die Spinne am Faden antippt -> Faden reißt sofort!
        const panikAbbruch = () => {
            abgebrochen = true;
            cancelAnimationFrame(animId);
            faden.remove();
            ctx.krabbler.classList.remove('laeuft');
        };
        ctx.krabbler.addEventListener('mousedown', panikAbbruch, { once: true });
        ctx.krabbler.addEventListener('touchstart', panikAbbruch, { once: true });

        // Hilfsfunktion für das Gleiten am Faden
        function gleite(vonY, nachY, dauerMs, callback) {
            let startZeit = null;
            ctx.krabbler.classList.add('laeuft'); // Beine zappeln leicht beim Abseilen

            function step(zeit) {
                if (abgebrochen) return;
                if (!startZeit) startZeit = zeit;
                const p = Math.min((zeit - startZeit) / dauerMs, 1);
                // Sanftes Abbremsen am Ende (Ease-Out)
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

        // Ablauf: Nach Drehung abseilen -> kurz baumeln -> umdrehen -> wieder hochklettern
        setTimeout(() => {
            if (abgebrochen) return;
            // 1. Kopfüber runter gleiten (1,2 Sekunden)
            gleite(startY, zielY, 1200, () => {
                // 2. Kurz unten baumeln (0,8 Sekunden)
                setTimeout(() => {
                    if (abgebrochen) return;

                    // 3. NATURGETREU: Kopf nach oben drehen (0 Grad), bevor sie hochklettert!
                    ctx.krabblerInner.style.transition = 'transform 0.25s ease-out';
                    ctx.krabblerInner.style.transform = 'rotate(0deg)';

                    // 4. Nach der Drehung (260ms) wieder hochklettern (1,5 Sekunden)
                    setTimeout(() => {
                        if (abgebrochen) return;
                        gleite(zielY, startY, 1500, () => {
                            faden.remove();
                            ctx.krabbler.removeEventListener('mousedown', panikAbbruch);
                            ctx.krabbler.removeEventListener('touchstart', panikAbbruch);
                            ctx.fertig(); // Zurück an die normale Lauf-Engine übergeben
                        });
                    }, 260);

                }, 800);
            });
        }, 260);



        // Ablauf: Nach Drehung abseilen -> kurz baumeln -> wieder hochklettern
/*        setTimeout(() => {
            if (abgebrochen) return;
            // Runter gleiten (1,2 Sekunden)
            gleite(startY, zielY, 1200, () => {
                // 1 Sekunde unten baumeln
                setTimeout(() => {
                    if (abgebrochen) return;
                    // Wieder hochklettern (1,5 Sekunden)
                    gleite(zielY, startY, 1500, () => {
                        faden.remove();
                        ctx.krabbler.removeEventListener('mousedown', panikAbbruch);
                        ctx.krabbler.removeEventListener('touchstart', panikAbbruch);
                        ctx.fertig(); // Zurück an die normale Lauf-Engine übergeben
                    });
                }, 1000);
            });
        }, 260);*/
    },

    svg: `
        <svg viewBox="0 0 100 100" width="100%" height="100%">
            <g class="bein-gruppe-1" stroke="#1a1a1a" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="45,42 22,22 12,6" />
                <polyline points="55,45 84,35 95,22" />
                <polyline points="45,50 16,58 6,74" />
                <polyline points="55,53 78,76 86,95" />
            </g>
            <g class="bein-gruppe-2" stroke="#1a1a1a" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="55,42 78,22 88,6" />
                <polyline points="45,45 16,35 5,22" />
                <polyline points="55,50 84,58 94,74" />
                <polyline points="45,53 22,76 14,95" />
            </g>
            <path d="M 46 33 Q 42 22 45 17 M 54 33 Q 58 22 55 17" stroke="#1a1a1a" stroke-width="2.5" fill="none" stroke-linecap="round" />
            <circle cx="50" cy="43" r="9" fill="#1a1a1a" />
            <ellipse cx="50" cy="66" rx="13" ry="17" fill="#111111" />
            <polygon points="46,61 54,61 50,66 54,71 46,71 50,66" fill="#cc1111" />
        </svg>
    `
});

