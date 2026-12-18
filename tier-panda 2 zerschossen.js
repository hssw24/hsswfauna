window.KrabblerTiere = window.KrabblerTiere || [];

(function() {
    // ==========================================
    // PANDA-EINSTELLUNGEN
    // ==========================================
    const PANDA_GROESSE = 86;         // Stattliche Größe für gute Sichtbarkeit im hohen Gras
    const PANDA_TEMPO = 42;           // Gemütliches Watschel-Tempo (Pixel/Sekunde)
    const BAMBUS_SNACK_MS = 3400;     // Wie lange mampft er Bambus beim Antippen?
    const BODEN_ABSTAND_PX = 8;       // Abstand zum unteren Bildschirmrand
    // ==========================================

    // 1. CSS-Animationen für Watscheln, Aufrichten und Bambus-Mampfen
    const style = document.createElement('style');
    style.textContent = [
        '.panda-flip-wrap { width: 100%; height: 100%; transition: transform 0.25s ease-out; }',
        '.panda-wobble-wrap { width: 100%; height: 100%; transform-origin: 50px 88px; transition: transform 0.25s ease-out; }',
        '.laeuft .panda-wobble-wrap { animation: pandaWatscheln 0.65s infinite alternate ease-in-out; }',
        '.laeuft .panda-bein-1 { animation: pandaSchritt 0.65s infinite alternate ease-in-out; }',
        '.laeuft .panda-bein-2 { animation: pandaSchritt 0.65s infinite alternate-reverse ease-in-out; }',
        '.panda-mampft .panda-wobble-wrap { transform: translateY(-10px) rotate(-14deg); }',
        '.panda-mampft .panda-kopf { animation: kopfKauen 0.3s infinite alternate ease-in-out; transform-origin: 65px 38px; }',
        '.panda-greif-pfote { transform-origin: 56px 72px; transition: transform 0.22s ease-out; }',
        '.panda-mampft .panda-greif-pfote { transform: translate(10px, -16px) rotate(-42deg); }',
        '.panda-bambus { opacity: 0; transform-origin: 76px 55px; transform: scale(0.2); transition: opacity 0.18s, transform 0.25s cubic-bezier(0.18, 0.89, 0.32, 1.28); }',
        '.panda-mampft .panda-bambus { opacity: 1; transform: scale(1); animation: bambusKnabbern 0.3s infinite alternate ease-in-out; }',
        '.panda-kruemel { opacity: 0; }',
        '.panda-mampft .panda-kruemel-1 { animation: kruemelFlug 0.65s infinite ease-out; }',
        '.panda-mampft .panda-kruemel-2 { animation: kruemelFlug 0.65s infinite 0.32s ease-out; }',
        '@keyframes pandaWatscheln { from { transform: rotate(-6deg) translateY(0px); } to { transform: rotate(6deg) translateY(-2px); } }',
        '@keyframes pandaSchritt { from { transform: translateX(-4px); } to { transform: translateX(4px); } }',
        '@keyframes bambusKnabbern { from { transform: rotate(-4deg) translateY(0px); } to { transform: rotate(4deg) translateY(-2px); } }',
        '@keyframes kopfKauen { from { transform: rotate(10deg) translateY(0px); } to { transform: rotate(16deg) translateY(2px); } }',
        '@keyframes kruemelFlug { 0% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(14px, -22px) rotate(45deg) scale(0.4); } }'
    ].join('\n');
    document.head.appendChild(style);

    function getBodenY(groesse) {
        return Math.max(40, window.innerHeight - groesse - BODEN_ABSTAND_PX);
    }

    // 2. Panda-Grafik ohne Backticks zusammensetzen
    const pandaSvg = [
        '<svg class="panda-svg-root" viewBox="0 0 100 100" width="100%" height="100%" style="overflow: visible; filter: drop-shadow(2px 4px 4px rgba(0,0,0,0.25));">',
        '  <g class="panda-flip-wrap">',
        '    <g class="panda-wobble-wrap">',
        '      <g class="panda-bein-2" fill="#1a1a1a">',
        '        <rect x="24" y="68" width="13" height="22" rx="6.5" />',
        '        <rect x="52" y="68" width="13" height="22" rx="6.5" />',
        '      </g>',
        '      <circle cx="16" cy="64" r="6" fill="#ffffff" stroke="#1a1a1a" stroke-width="2" />',
        '      <ellipse cx="44" cy="62" rx="26" ry="20" fill="#ffffff" stroke="#1a1a1a" stroke-width="2.4" />',
        '      <path d="M 48 43 C 58 44, 64 54, 62 72 L 48 72 C 47 56, 47 48, 48 43 Z" fill="#1a1a1a" />',
        '      <g class="panda-bein-1" fill="#222222" stroke="#111" stroke-width="1.5">',
        '        <rect x="19" y="70" width="14" height="22" rx="7" />',
        '      </g>',
        '      <g class="panda-bambus">',
        '        <line x1="62" y1="74" x2="88" y2="22" stroke="#3d8c1c" stroke-width="6.5" stroke-linecap="round" />',
        '        <line x1="62" y1="74" x2="88" y2="22" stroke="#70d645" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="10 4" />',
        '        <line x1="67" y1="62" x2="73" y2="65" stroke="#1f4d0c" stroke-width="2.2" />',
        '        <line x1="74" y1="48" x2="80" y2="51" stroke="#1f4d0c" stroke-width="2.2" />',
        '        <line x1="81" y1="34" x2="87" y2="37" stroke="#1f4d0c" stroke-width="2.2" />',
        '        <ellipse cx="92" cy="20" rx="10" ry="3.5" transform="rotate(-25 92 20)" fill="#5ec433" stroke="#2d6614" stroke-width="1" />',
        '        <ellipse cx="86" cy="28" rx="9" ry="3" transform="rotate(20 86 28)" fill="#4ca825" stroke="#2d6614" stroke-width="1" />',
        '      </g>',
        '      <g class="panda-greif-pfote panda-bein-1" fill="#222222" stroke="#111" stroke-width="1.5">',
        '        <rect x="50" y="70" width="14" height="22" rx="7" />',
        '      </g>',
        '      <g class="panda-kopf">',
        '        <circle cx="54" cy="20" r="8" fill="#1a1a1a" />',
        '        <circle cx="80" cy="21" r="8" fill="#1a1a1a" />',
        '        <ellipse cx="67" cy="36" rx="19" ry="17" fill="#ffffff" stroke="#1a1a1a" stroke-width="2.4" />',
        '        <ellipse cx="61" cy="35" rx="5.5" ry="7" transform="rotate(-15 61 35)" fill="#1a1a1a" />',
        '        <ellipse cx="77" cy="35" rx="5.2" ry="6.8" transform="rotate(15 77 35)" fill="#1a1a1a" />',
        '        <circle cx="62" cy="34" r="2.2" fill="#ffffff" />',
        '        <circle cx="76" cy="34" r="2.2" fill="#ffffff" />',
        '        <circle cx="62.5" cy="34" r="1" fill="#111111" />',
        '        <circle cx="75.5" cy="34" r="1" fill="#111111" />',
        '        <ellipse cx="71" cy="42" rx="3.5" ry="2.2" fill="#1a1a1a" />',
        '        <path d="M 67 46 Q 71 49, 75 46" stroke="#1a1a1a" stroke-width="1.8" fill="none" stroke-linecap="round" />',
        '      </g>',
        '      <ellipse class="panda-kruemel panda-kruemel-1" cx="76" cy="44" rx="4" ry="2" fill="#5ec433" />',
        '      <ellipse class="panda-kruemel panda-kruemel-2" cx="78" cy="46" rx="3.5" ry="1.8" fill="#70d645" />',
        '    </g>',
        '  </g>',
        '</svg>'
    ].join('');

    // 3. Panda im Baukasten registrieren
    window.KrabblerTiere.push({
        name: 'Großer Panda',
        groesse: PANDA_GROESSE,
        tempo: PANDA_TEMPO,
        panikTempo: PANDA_TEMPO,
        eigeneKlickReaktion: true,
        spezialChance: 1.0,
        svg: pandaSvg,

        spezialAktion: function(ctx) {
            ctx.krabblerInner.style.transition = 'none';
            ctx.krabblerInner.style.transform = 'rotate(0deg)';

            const flipWrap = ctx.krabbler.querySelector('.panda-flip-wrap');
            const bodenY = getBodenY(ctx.groesse);

            if (!ctx.krabbler.dataset.pandaAmBoden) {
                ctx.krabbler.dataset.pandaAmBoden = 'true';
                const vonLinks = Math.random() < 0.5;
                ctx.x = vonLinks ? -(ctx.groesse + 20) : (window.innerWidth + 20);
                ctx.y = bodenY;
                ctx.setzePosition(ctx.x, ctx.y);
            }

            let zielX;
            do {
                zielX = 25 + Math.random() * (window.innerWidth - ctx.groesse - 50);
            } while (Math.abs(zielX - ctx.x) < 130 && window.innerWidth > 260);

            const startX = ctx.x;
            const startY = ctx.y;
            const deltaX = zielX - startX;
            const deltaY = bodenY - startY;
            const distanz = Math.hypot(deltaX, deltaY);

            if (flipWrap) {
                flipWrap.style.transform = deltaX < 0 ? 'scaleX(-1)' : 'scaleX(1)';
            }

            const dauerMs = Math.max((distanz / PANDA_TEMPO) * 1000, 400);
            ctx.krabbler.classList.add('laeuft');
            let startZeit = null;
            let animId = null;

            function schritt(zeit) {
                if (ctx.krabbler.dataset.pausiert === 'true') {
                    startZeit = null;
                    animId = requestAnimationFrame(schritt);
                    return;
                }

                if (!startZeit) startZeit = zeit;
                const vergangen = zeit - startZeit;
                const p = Math.min(vergangen / dauerMs, 1);

                ctx.x = startX + deltaX * p;
                ctx.y = startY + deltaY * p;
                ctx.setzePosition(ctx.x, ctx.y);

                if (p < 1) {
                    animId = requestAnimationFrame(schritt);
                } else {
                    ctx.krabbler.classList.remove('laeuft');
                    ctx.fertig();
                }
            }
            animId = requestAnimationFrame(schritt);
        }
    });

    // 4. Ein- und Abflug der Engine abfangen: Panda bleibt unten auf der Wiese
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(m) {
            m.addedNodes.forEach(function(node) {
                if (node.nodeType === 1 && node.querySelector && node.querySelector('.panda-svg-root')) {
                    const groesse = parseFloat(node.style.width) || PANDA_GROESSE;
                    const bodenY = getBodenY(groesse);
                    const vonLinks = Math.random() < 0.5;
                    const startX = vonLinks ? -(groesse + 25) : (window.innerWidth + 25);
                    node.style.transform = 'translate3d(' + startX + 'px, ' + bodenY + 'px, 0)';
                }
            });
        });
    });

observer.observe(document.body, { childList: true, subtree: true });
// 5. Bambus-Snack beim Antippen
function behandlePandaKlick(event) {
const svg = event.target.closest('.panda-svg-root');
if (!svg) return;
const krabbler = svg.closest('.web-krabbler-tier');
if (!krabbler || krabbler.dataset.pausiert === 'true') return;
event.stopPropagation();
if (event.type === 'touchstart') event.preventDefault();
krabbler.dataset.pausiert = 'true';
const warAmLaufen = krabbler.classList.contains('laeuft');
krabbler.classList.remove('laeuft');
krabbler.classList.add('panda-mampft');
setTimeout(function() {
krabbler.classList.remove('panda-mampft');
krabbler.dataset.pausiert = 'false';
if (warAmLaufen) krabbler.classList.add('laeuft');
}, BAMBUS_SNACK_MS);
}
document.addEventListener('mousedown', behandlePandaKlick, true);
document.addEventListener('touchstart', behandlePandaKlick, { capture: true, passive: false });
})();

