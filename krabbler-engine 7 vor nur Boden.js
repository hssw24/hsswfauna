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

        // Zufälliges Tier-Modul aus den eingebundenen Skripten wählen
        const index = Math.floor(Math.random() * window.KrabblerTiere.length);
        const tier = window.KrabblerTiere[index];
        const anzahl = tier.anzahl || 1; // Standard = 1 (Einzelgänger), bei Schwarm z. B. 12

        // 1. Gemeinsame CSS-Styles für Bühne und Animationen einfügen
        const style = document.createElement('style');
        style.innerHTML = `
            #web-krabbler-stage {
                position: fixed;
                inset: 0;
                width: 100vw;
                height: 100lvh;
                pointer-events: none;
                z-index: 999999;
                overflow: hidden;
            }
            .web-krabbler-tier {
                position: absolute;
                top: 0;
                left: 0;
                pointer-events: auto;
                user-select: none;
                display: none;
                cursor: pointer;
                will-change: transform;
                -webkit-tap-highlight-color: transparent;
            }
            .web-krabbler-inner {
                width: 100%;
                height: 100%;
                transform-origin: center center;
            }
            .laeuft .bein-gruppe-1 { animation: strampeln 0.14s infinite alternate; }
            .laeuft .bein-gruppe-2 { animation: strampeln 0.14s infinite alternate-reverse; }

            .panik .bein-gruppe-1 { animation: strampeln 0.05s infinite alternate; }
            .panik .bein-gruppe-2 { animation: strampeln 0.05s infinite alternate-reverse; }

            @keyframes strampeln {
                from { transform: rotate(-12deg); }
                to { transform: rotate(12deg); }
            }
            .bein-gruppe-1, .bein-gruppe-2 {
                transform-origin: 50px 50px;
            }
        `;
        document.head.appendChild(style);

        // 2. Eine gemeinsame Bühne für alle Tiere erzeugen
        const stage = document.createElement('div');
        stage.id = 'web-krabbler-stage';
        document.body.appendChild(stage);

        // 3. Fabrik-Funktion: Erzeugt und steuert ein einzelnes Individuum
        function erzeugeIndividuum(startVerzoegerungMs) {
            // Leichte Variation in Größe (+/- 10%) und Tempo (+/- 15%) bei Schwärmen
            const variation = anzahl > 1 ? (0.9 + Math.random() * 0.2) : 1;
            const groesse = (tier.groesse || CONFIG.standardGroesse) * variation;
            const basisTempo = (tier.tempo || 90) * variation;
            const panikTempo = tier.panikTempo || 350;

            const krabbler = document.createElement('div');
            krabbler.className = 'web-krabbler-tier';
            krabbler.style.width = `${groesse}px`;
            krabbler.style.height = `${groesse}px`;
            krabbler.innerHTML = `<div class="web-krabbler-inner">${tier.svg}</div>`;
            
            stage.appendChild(krabbler);
            const krabblerInner = krabbler.querySelector('.web-krabbler-inner');

            let aktuelleX = 0;
            let aktuelleY = 0;
            let sollGehen = false;
            let istWeg = false;
            let animFrameId = null;
            let pausenTimer = null;

            function renderPosition() {
                krabbler.style.transform = `translate3d(${aktuelleX}px, ${aktuelleY}px, 0)`;
            }

            // Frame-genaue Bewegungsberechnung
            function bewegeZu(zielX, zielY, options = {}) {
                if (istWeg) return;

                cancelAnimationFrame(animFrameId);
                clearTimeout(pausenTimer);

                const {
                    sofortDrehen = false,
                    geschwindigkeit = basisTempo,
                    istPanik = false,
                    verlasseBildschirm = false
                } = options;

                let startX = aktuelleX;
                let startY = aktuelleY;
                let deltaX = zielX - startX;
                let deltaY = zielY - startY;
                const distanz = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
                const winkel = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
                let dauerMs = Math.max((distanz / geschwindigkeit) * 1000, 140);

                const loslaufen = () => {
                    krabbler.classList.remove('laeuft', 'panik');
                    krabbler.classList.add(istPanik ? 'panik' : 'laeuft');

                    let startZeit = null;

                    function schritt(zeitstempel) {
                        // Falls das Tier pausiert (z. B. Schnecke zieht sich ins Haus zurück), Bewegung einfrieren
                        if (krabbler.dataset.pausiert === 'true') {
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

                if (sofortDrehen) {
                    krabblerInner.style.transition = 'none';
                    krabblerInner.style.transform = `rotate(${winkel}deg)`;
                    loslaufen();
                } else {
                    const drehZeit = istPanik ? 0.07 : 0.25;
                    krabblerInner.style.transition = `transform ${drehZeit}s ease-out`;
                    krabblerInner.style.transform = `rotate(${winkel}deg)`;
                    pausenTimer = setTimeout(loslaufen, drehZeit * 1000);
                }
            }

            // Nächste Aktion oder Zielpunkt wählen
            function naechsterZug() {
                if (sollGehen) {
                    abgangStarten();
                    return;
                }

                // Falls das Tier pausiert ist, kurz abwarten
                if (krabbler.dataset.pausiert === 'true') {
                    pausenTimer = setTimeout(naechsterZug, 500);
                    return;
                }

                // Prüfen, ob das Tier eine eigene Spezial-Aktion ausführt (z. B. Spinne abseilen, Raupe kriechen)
                if (typeof tier.spezialAktion === 'function' && Math.random() < (tier.spezialChance || 0.25)) {
                    tier.spezialAktion({
                        x: aktuelleX,
                        y: aktuelleY,
                        groesse: groesse,
                        krabbler: krabbler,
                        krabblerInner: krabblerInner,
                        stage: stage,
                        setzePosition: (nx, ny) => { aktuelleX = nx; aktuelleY = ny; renderPosition(); },
                        fertig: () => { pausenTimer = setTimeout(naechsterZug, 1200); }
                    });
                    return;
                }

                const zielX = Math.random() * (window.innerWidth - 60) + 30;
                const zielY = Math.random() * (window.innerHeight - 60) + 30;
                bewegeZu(zielX, zielY);
            }

            // Standard-Flucht-Reaktion bei Klick oder Fingertipp
            function erschrecken(event) {
                event.stopPropagation();
                if (event.type === 'touchstart') event.preventDefault();
                if (istWeg) return;

                let zielX, zielY, distanz;
                do {
                    zielX = Math.random() * (window.innerWidth - 80) + 40;
                    zielY = Math.random() * (window.innerHeight - 80) + 40;
                    distanz = Math.hypot(zielX - aktuelleX, zielY - aktuelleY);
                } while (distanz < 150);

                bewegeZu(zielX, zielY, {

geschwindigkeit: panikTempo,
istPanik: true
});
}
// Standard-Flucht nur aktivieren, wenn das Tier keine eigene Klick-Logik mitbringt
if (!tier.eigeneKlickReaktion) {
krabbler.addEventListener('mousedown', erschrecken);
krabbler.addEventListener('touchstart', erschrecken, { passive: false });
}
// Verlassen des Bildschirms über den nächsten Rand
            // Verlassen des Bildschirms über den nächsten Rand
function abgangStarten() {
const abstandAussen = groesse + 25; // Passt sich automatisch an große Tiere an!
//function abgangStarten() {
//const abstandAussen = 60;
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

// Start von außerhalb des Bildschirms
function auftrittStarten() {
    const rand = Math.floor(Math.random() * 4);
    const abstandAussen = groesse + 25; // Startet immer komplett außerhalb des Bildes!
// Start von außerhalb des Bildschirms
//function auftrittStarten() {
//const rand = Math.floor(Math.random() * 4);
//const abstandAussen = 50;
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
setTimeout(() => {
sollGehen = true;
}, CONFIG.bleibedauerSekunden * 1000);
}
setTimeout(auftrittStarten, startVerzoegerungMs);
}
// 4. Alle Tiere des gewählten Moduls leicht zeitversetzt starten
for (let i = 0; i < anzahl; i++) {
const versatz = i * (Math.random() * 800);
erzeugeIndividuum((CONFIG.wartezeitSekunden * 1000) + versatz);
}
}
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', starteEngine);
} else {
starteEngine();
}

    // NEU: Erlaubt das gezielte Starten eines bestimmten Tieres per Button-Klick
    window.starteKrabblerTier = function(tierIndex, sofortStarten = true) {
        if (!window.KrabblerTiere[tierIndex]) return;
        const alteWartezeit = CONFIG.wartezeitSekunden;
        if (sofortStarten) CONFIG.wartezeitSekunden = 0.05;
        
        // Temporär nur das gewünschte Tier aktivieren und Engine starten
        const alleTiere = [...window.KrabblerTiere];
        window.KrabblerTiere = [alleTiere[tierIndex]];
        starteEngine();
        
        // Liste und Wartezeit wiederherstellen
        window.KrabblerTiere = alleTiere;
        CONFIG.wartezeitSekunden = alteWartezeit;
    };

})();
