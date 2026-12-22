(function() {
    // ==========================================
    // ZENTRALE EINSTELLUNGEN
    // ==========================================
    const CONFIG = {
        wartezeitSekunden: 5,     // Wann startet der Auftritt?
        bleibedauerSekunden: 30,  // Wann krabbeln alle wieder weg?
        standardGroesse: 40       // Fallback-Größe in Pixeln
    };
    // ==========================================

    window.KrabblerTiere = window.KrabblerTiere || [];

    function starteEngine() {
        if (window.KrabblerTiere.length === 0) return;

        const index = Math.floor(Math.random() * window.KrabblerTiere.length);
        const tier = window.KrabblerTiere[index];
        const anzahl = tier.anzahl || 1;

        const style = document.createElement('style');
        style.textContent = [
            '#web-krabbler-stage {',
            '    position: fixed; inset: 0; width: 100vw; height: 100lvh;',
            '    pointer-events: none; z-index: 999999; overflow: hidden;',
            '}',
            '.web-krabbler-tier {',
            '    position: absolute; top: 0; left: 0; pointer-events: auto;',
            '    user-select: none; display: none; cursor: pointer;',
            '    will-change: transform; -webkit-tap-highlight-color: transparent;',
            '}',
            '.web-krabbler-inner { width: 100%; height: 100%; transform-origin: center center; }',
            '.laeuft .bein-gruppe-1 { animation: strampeln 0.14s infinite alternate; }',
            '.laeuft .bein-gruppe-2 { animation: strampeln 0.14s infinite alternate-reverse; }',
            '.panik .bein-gruppe-1 { animation: strampeln 0.05s infinite alternate; }',
            '.panik .bein-gruppe-2 { animation: strampeln 0.05s infinite alternate-reverse; }',
            '@keyframes strampeln { from { transform: rotate(-12deg); } to { transform: rotate(12deg); } }',
            '.bein-gruppe-1, .bein-gruppe-2 { transform-origin: 50px 50px; }'
        ].join('\n');
        document.head.appendChild(style);

        const stage = document.createElement('div');
        stage.id = 'web-krabbler-stage';
        document.body.appendChild(stage);

        function erzeugeIndividuum(startVerzoegerungMs) {
            const variation = anzahl > 1 ? (0.9 + Math.random() * 0.2) : 1;
            const groesse = (tier.groesse || CONFIG.standardGroesse) * variation;
            const basisTempo = (tier.tempo || 90) * variation;
            const panikTempo = tier.panikTempo || 350;

            const krabbler = document.createElement('div');
            krabbler.className = 'web-krabbler-tier';
            krabbler.style.width = groesse + 'px';
            krabbler.style.height = groesse + 'px';
            krabbler.innerHTML = '<div class="web-krabbler-inner">' + tier.svg + '</div>';
            
            stage.appendChild(krabbler);
            const krabblerInner = krabbler.querySelector('.web-krabbler-inner');

            let aktuelleX = 0;
            let aktuelleY = 0;
            let sollGehen = false;
            let istWeg = false;
            let animFrameId = null;
            let pausenTimer = null;

            function renderPosition() {
                krabbler.style.transform = 'translate3d(' + aktuelleX + 'px, ' + aktuelleY + 'px, 0)';
            }

            function bewegeZu(zielX, zielY, options) {
                if (istWeg) return;
                options = options || {};

                cancelAnimationFrame(animFrameId);
                clearTimeout(pausenTimer);

                const sofortDrehen = options.sofortDrehen || false;
                const geschwindigkeit = options.geschwindigkeit || basisTempo;
                const istPanik = options.istPanik || false;
                const verlasseBildschirm = options.verlasseBildschirm || false;

                let startX = aktuelleX;
                let startY = aktuelleY;
                let deltaX = zielX - startX;
                let deltaY = zielY - startY;
                const distanz = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                const winkel = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
                let dauerMs = Math.max((distanz / geschwindigkeit) * 1000, 140);

                const loslaufen = function() {
                    krabbler.classList.remove('laeuft', 'panik');
                    krabbler.classList.add(istPanik ? 'panik' : 'laeuft');

                    let startZeit = null;

                    function schritt(zeitstempel) {
                       /* if (krabbler.set.pausiert === 'true') {
                            startZeit = null;
                            startX = aktuelleX;
                            startY = aktuelleY;
                            deltaX = zielX - startX;
                            deltaY = zielY - startY;
                            const restDistanz = Math.hypot(deltaX, deltaY);
                            dauerMs = Math.max((restDistanz / geschwindigkeit) * 1000, 140);
                            animFrameId = requestAnimationFrame(schritt);
                            return;
                        }
                        if (krabbler.dataset.pausiert === 'true') {
                            const matrix = new DOMMatrixReadOnly(window.getComputedStyle(krabbler).transform);
                            aktuelleX = matrix.m41;
                            aktuelleY = matrix.m42;
                            startZeit = null;
                            startX = aktuelleX;
                            startY = aktuelleY;
                            deltaX = zielX - startX;
                            deltaY = zielY - startY;
                            const restDistanz = Math.hypot(deltaX, deltaY);
                            dauerMs = Math.max((restDistanz / geschwindigkeit) * 1000, 140);
                            animFrameId = requestAnimationFrame(schritt);
                            return;
                        }*/
                        if (krabbler.dataset.pausiert === 'true') {
                            const matrix = new DOMMatrixReadOnly(window.getComputedStyle(krabbler).transform);
                            aktuelleX = matrix.m41;
                            aktuelleY = matrix.m42;
                            startZeit = null;
                            startX = aktuelleX;
                            startY = aktuelleY;
                            deltaX = zielX - startX;
                            deltaY = zielY - startY;
                            const restDistanz = Math.hypot(deltaX, deltaY);
                            dauerMs = Math.max((restDistanz / geschwindigkeit) * 1000, 140);
                            if (tier.nurBoden) {
                                const flipWrap = krabbler.querySelector('.boden-flip-wrap, .panda-flip-wrap');
                                if (flipWrap) flipWrap.style.transform = deltaX < 0 ? 'scaleX(-1)' : 'scaleX(1)';
                            }
                            animFrameId = requestAnimationFrame(schritt);
                            return;
                        }

                        if (!startZeit) startZeit = zeitstempel;
                        const vergangen = zeitstempel - startZeit;
                        const fortschritt = Math.min(vergangen / dauerMs, 1);

                        aktuelleX = startX + deltaX * fortschritt;
                        aktuelleY = startY + deltaY * fortschritt;
                        renderPosition();

                        if (fortschritt < 1) {
                            animFrameId = requestAnimationFrame(schritt);
                        } else {
                            krabbler.classList.remove('laeuft', 'panik');

                            if (verlasseBildschirm) {
                                krabbler.remove();
                                istWeg = true;
                            } else if (sollGehen) {
                                abgangStarten();
                            } else {
                                const maxPause = anzahl > 1 ? 1800 : 4000;
                                const zufallsPause = istPanik 
                                    ? (Math.random() * 1000) + 300 
                                    : (Math.random() * maxPause) + 500;
                                pausenTimer = setTimeout(naechsterZug, zufallsPause);
                            }
                        }
                    }
                    animFrameId = requestAnimationFrame(schritt);
                };

                if (tier.nurBoden) {
                    krabblerInner.style.transition = 'none';
                    krabblerInner.style.transform = 'rotate(0deg)';
                    const flipWrap = krabbler.querySelector('.boden-flip-wrap, .panda-flip-wrap');
                    if (flipWrap) {
                        flipWrap.style.transform = deltaX < 0 ? 'scaleX(-1)' : 'scaleX(1)';
                    }
                    loslaufen();
                } else if (sofortDrehen) {
                    krabblerInner.style.transition = 'none';
                    krabblerInner.style.transform = 'rotate(' + winkel + 'deg)';
                    loslaufen();
                } else {
                    const drehZeit = istPanik ? 0.07 : 0.25;
                    krabblerInner.style.transition = 'transform ' + drehZeit + 's ease-out';
                    krabblerInner.style.transform = 'rotate(' + winkel + 'deg)';
                    pausenTimer = setTimeout(loslaufen, drehZeit * 1000);
                }
            }

            function naechsterZug() {
                if (sollGehen) {
                    abgangStarten();
                    return;
                }

                        if (krabbler.dataset.pausiert === 'true') {
                            const matrix = new DOMMatrixReadOnly(window.getComputedStyle(krabbler).transform);
                            aktuelleX = matrix.m41;
                            aktuelleY = matrix.m42;
                            startZeit = null;
                            startX = aktuelleX;
                            startY = aktuelleY;
                            deltaX = zielX - startX;
                            deltaY = zielY - startY;
                            const restDistanz = Math.hypot(deltaX, deltaY);
                            dauerMs = Math.max((restDistanz / geschwindigkeit) * 1000, 140);
                            if (tier.nurBoden) {
                                const flipWrap = krabbler.querySelector('.boden-flip-wrap, .panda-flip-wrap');
                                if (flipWrap) flipWrap.style.transform = deltaX < 0 ? 'scaleX(-1)' : 'scaleX(1)';
                            }
                            animFrameId = requestAnimationFrame(schritt);
                            return;
                        }

                if (krabbler.dataset.pausiert === 'true') {
                    pausenTimer = setTimeout(naechsterZug, 500);
                    return;
                }

                if (typeof tier.spezialAktion === 'function' && Math.random() < (tier.spezialChance || 0.25)) {
                    tier.spezialAktion({
                        x: aktuelleX,
                        y: aktuelleY,
                        groesse: groesse,
                        krabbler: krabbler,
                        krabblerInner: krabblerInner,
                        stage: stage,
                        setzePosition: function(nx, ny) { aktuelleX = nx; aktuelleY = ny; renderPosition(); },
                        fertig: function() { pausenTimer = setTimeout(naechsterZug, 1200); }
                    });
                    return;
                }

                const zielX = Math.random() * (window.innerWidth - 60) + 30;
                const zielY = tier.nurBoden 
                    ? (tier.flugHoehe ? (40 + Math.random() * (window.innerHeight * tier.flugHoehe)) : Math.max(40, window.innerHeight - groesse - 8))
                    : Math.random() * (window.innerHeight - 60) + 30;
                bewegeZu(zielX, zielY);
            }

            function erschrecken(event) {
                event.stopPropagation();
                if (event.type === 'touchstart') event.preventDefault();
                if (istWeg) return;

                let zielX, zielY, distanz;
                do {
                    zielX = Math.random() * (window.innerWidth - 80) + 40;
                    zielY = tier.nurBoden 
                        ? (tier.flugHoehe ? (40 + Math.random() * (window.innerHeight * tier.flugHoehe)) : Math.max(40, window.innerHeight - groesse - 8))
                        : Math.random() * (window.innerHeight - 80) + 40;
                    distanz = Math.hypot(zielX - aktuelleX, zielY - aktuelleY);
                } while (distanz < 150);

                bewegeZu(zielX, zielY, {
                    geschwindigkeit: panikTempo,
                    istPanik: true
                });
            }

            if (!tier.eigeneKlickReaktion) {
                krabbler.addEventListener('mousedown', erschrecken);
                krabbler.addEventListener('touchstart', erschrecken, { passive: false });
            }

            function abgangStarten() {
                const abstandAussen = groesse + 25;

                if (tier.nurBoden) {
                    const zielX = (aktuelleX < window.innerWidth / 2) ? -abstandAussen : window.innerWidth + abstandAussen;
                    bewegeZu(zielX, aktuelleY, { verlasseBildschirm: true });
                    return;
                }

                const distOben = aktuelleY;
                const distUnten = window.innerHeight - aktuelleY;
                const distLinks = aktuelleX;
                const distRechts = window.innerWidth - aktuelleX;

                const min = Math.min(distOben, distUnten, distLinks, distRechts);
                let zielX = aktuelleX;
                let zielY = aktuelleY;

                if (min === distOben) zielY = -abstandAussen;
                else if (min === distUnten) zielY = window.innerHeight + abstandAussen;
                else if (min === distLinks) zielX = -abstandAussen;
                else zielX = window.innerWidth + abstandAussen;

                bewegeZu(zielX, zielY, { verlasseBildschirm: true });
            }

            function auftrittStarten() {
                const abstandAussen = groesse + 25;

                if (tier.nurBoden) {
                    const bodenY = tier.flugHoehe 
                        ? (40 + Math.random() * (window.innerHeight * tier.flugHoehe))
                        : Math.max(40, window.innerHeight - groesse - 8);
                    const vonLinks = Math.random() < 0.5;
                    aktuelleX = vonLinks ? -abstandAussen : window.innerWidth + abstandAussen;
                    aktuelleY = bodenY;

                    renderPosition();
                    krabbler.style.display = 'block';

                    const zielX = 50 + Math.random() * (window.innerWidth - groesse - 100);
                    bewegeZu(zielX, bodenY, { sofortDrehen: true });

                    setTimeout(function() {
                        sollGehen = true;
                    }, CONFIG.bleibedauerSekunden * 1000);
                    return;
                }

                const rand = Math.floor(Math.random() * 4);
                if (rand === 0) {
                    aktuelleX = Math.random() * window.innerWidth;
                    aktuelleY = -abstandAussen;
                } else if (rand === 1) {
                    aktuelleX = window.innerWidth + abstandAussen;
                    aktuelleY = Math.random() * window.innerHeight;
                } else if (rand === 2) {
                    aktuelleX = Math.random() * window.innerWidth;
                    aktuelleY = window.innerHeight + abstandAussen;
                } else {
                    aktuelleX = -abstandAussen;
                    aktuelleY = Math.random() * window.innerHeight;
                }

                renderPosition();
                krabbler.style.display = 'block';

                const zielX = Math.random() * (window.innerWidth - 160) + 80;
                const zielY = Math.random() * (window.innerHeight - 160) + 80;
                
                bewegeZu(zielX, zielY, { sofortDrehen: true });

                setTimeout(function() {
                    sollGehen = true;
                }, CONFIG.bleibedauerSekunden * 1000);
            }

            setTimeout(auftrittStarten, startVerzoegerungMs);
        }

        for (let i = 0; i < anzahl; i++) {
            const versatz = i * (Math.random() * 800);
            erzeugeIndividuum((CONFIG.wartezeitSekunden * 1000) + versatz);
        }
    }

    window.starteKrabblerTier = function(tierIndex, sofortStarten) {
        if (!window.KrabblerTiere[tierIndex]) return;
        const alteWartezeit = CONFIG.wartezeitSekunden;
        if (sofortStarten) CONFIG.wartezeitSekunden = 0.05;

        const alleTiere = window.KrabblerTiere.slice();
        window.KrabblerTiere = [alleTiere[tierIndex]];
        starteEngine();

        window.KrabblerTiere = alleTiere;
        CONFIG.wartezeitSekunden = alteWartezeit;
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', starteEngine);
    } else {
        starteEngine();
    }
})();

