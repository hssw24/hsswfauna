(function() {
    // ==========================================
    // NACHTHIMMEL-EINSTELLUNGEN
    // ==========================================
    const HIMMEL_CONFIG = {
        anzahlSterne: 95,         // Wie viele Sterne sollen funkeln?
        kometIntervallSek: 9,     // Alle wie viele Sekunden flitzt ein Komet/Sternschnuppe?
        issIntervallSek: 24,      // Alle wie viele Sekunden zieht die ISS vorbei?
        planetenTempoSek: 140     // Wie gemütlich wandern Saturn & Mars über den Himmel?
    };
    // ==========================================

    function baueNachthimmel() {
        // Alten statischen Himmel entfernen, falls vorhanden
        const alterHimmel = document.getElementById('nacht-himmel');
        if (alterHimmel) alterHimmel.remove();

        // 1. CSS-Styles für Planeten, Kometen, ISS und Sterne
        const style = document.createElement('style');
        style.textContent = [
            '#nacht-himmel {',
            '    position: fixed; inset: 0; pointer-events: none; z-index: 0;',
            '    opacity: 0; transition: opacity 0.9s ease; overflow: hidden;',
            '    background: radial-gradient(ellipse at 70% 15%, rgba(30, 58, 138, 0.35) 0%, transparent 65%);',
            '}',
            'body.nachtmodus #nacht-himmel { opacity: 1; }',

            /* Vollmond mit Kratern */
            '.himmel-mond {',
            '    position: absolute; top: 34px; right: 7%; width: 68px; height: 68px;',
            '    border-radius: 50%;',
            '    background: radial-gradient(circle at 35% 35%, #fef9c3, #fde047 65%, #ca8a04 100%);',
            '    box-shadow: 0 0 40px 12px rgba(253, 224, 71, 0.32);',
            '}',

            /* Funkelnde Sterne */
            '.himmel-stern {',
            '    position: absolute; background: #ffffff; border-radius: 50%;',
            '    animation: sternGlitzern 2.6s infinite alternate ease-in-out;',
            '}',
            '@keyframes sternGlitzern { from { opacity: 0.2; transform: scale(0.75); } to { opacity: 1; transform: scale(1.25); } }',

            /* Gemütlich wandernde Planeten (Saturn & Mars) */
            '.himmel-planet {',
            '    position: absolute; left: -90px; pointer-events: none;',
            '    animation: planetBahn linear infinite;',
            '}',
            '@keyframes planetBahn {',
            '    from { transform: translateX(0vw) translateY(0px); }',
            '    to   { transform: translateX(115vw) translateY(-25px); }',
            '}',

            /* Komet / Sternschnuppe mit leuchtendem Schweif */
            '.himmel-komet {',
            '    position: absolute; width: 140px; height: 3px; pointer-events: none;',
            '    background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(186,230,253,0.6) 60%, #ffffff 100%);',
            '    border-radius: 999px; filter: drop-shadow(0 0 6px #7dd3fc);',
            '    animation: kometFlug 1.6s cubic-bezier(0.2, 0.8, 0.4, 1) forwards;',
            '}',
            '.himmel-komet::after {',
            '    content: ""; position: absolute; right: -2px; top: -2.5px;',
            '    width: 8px; height: 8px; border-radius: 50%;',
            '    background: #ffffff; box-shadow: 0 0 12px 4px #38bdf8;',
            '}',
            '@keyframes kometFlug {',
            '    0%   { opacity: 0; transform: translate(0, 0) rotate(24deg) scaleX(0.4); }',
            '    15%  { opacity: 1; }',
            '    85%  { opacity: 1; }',
            '    100% { opacity: 0; transform: translate(55vw, 25vw) rotate(24deg) scaleX(1.1); }',
            '}',

            /* Raumstation ISS */
            '.himmel-iss {',
            '    position: absolute; top: 18%; left: -80px; width: 54px; height: 28px;',
            '    pointer-events: none; filter: drop-shadow(0 0 6px rgba(253, 224, 71, 0.8));',
            '    animation: issUmlaufbahn 16s linear forwards;',
            '}',
            '@keyframes issUmlaufbahn {',
            '    0%   { transform: translate(0, 20px) rotate(-8deg); opacity: 0; }',
            '    8%   { opacity: 1; }',
            '    92%  { opacity: 1; }',
            '    100% { transform: translate(112vw, -45px) rotate(-8deg); opacity: 0; }',
            '}'
        ].join('\n');
        document.head.appendChild(style);

        // 2. Himmels-Container + Mond + Sterne erzeugen
        const himmel = document.createElement('div');
        himmel.id = 'nacht-himmel';

        const mond = document.createElement('div');
        mond.className = 'himmel-mond';
        mond.innerHTML = [
            '<svg viewBox="0 0 100 100" width="100%" height="100%">',
            '  <circle cx="32" cy="36" r="8" fill="rgba(202, 138, 4, 0.25)" />',
            '  <circle cx="58" cy="54" r="11" fill="rgba(202, 138, 4, 0.2)" />',
            '  <circle cx="44" cy="70" r="6" fill="rgba(202, 138, 4, 0.22)" />',
            '</svg>'
        ].join('');
        himmel.appendChild(mond);

        for (let i = 0; i < HIMMEL_CONFIG.anzahlSterne; i++) {
            const stern = document.createElement('div');
            stern.className = 'himmel-stern';
            const d = 1.4 + Math.random() * 2.4;
            stern.style.width = d + 'px';
            stern.style.height = d + 'px';
            stern.style.left = (Math.random() * 100) + '%';
            stern.style.top = (Math.random() * 72) + '%';
            stern.style.animationDelay = (Math.random() * 3) + 's';
            himmel.appendChild(stern);
        }

        // 3. Planeten (Saturn mit Ringen & roter Mars) auf Umlaufbahn schicken
        const saturn = document.createElement('div');
        saturn.className = 'himmel-planet';
        saturn.style.top = '14%';
        saturn.style.width = '56px';
        saturn.style.height = '36px';
        saturn.style.animationDuration = HIMMEL_CONFIG.planetenTempoSek + 's';
        saturn.style.animationDelay = '-35s'; // Startet bereits sichtbar im ersten Drittel
        saturn.innerHTML = [
            '<svg viewBox="0 0 100 65" width="100%" height="100%">',
            '  <ellipse cx="50" cy="32" rx="44" ry="11" transform="rotate(-18 50 32)" fill="none" stroke="#fde68a" stroke-width="4.5" opacity="0.75" />',
            '  <circle cx="50" cy="32" r="16" fill="url(#saturnGrad)" />',
            '  <path d="M 10 42 Q 50 54, 90 22" fill="none" stroke="#fef08a" stroke-width="3.5" opacity="0.9" />',
            '  <defs><radialGradient id="saturnGrad" cx="35%" cy="35%"><stop offset="0%" stop-color="#fef08a"/><stop offset="100%" stop-color="#b45309"/></radialGradient></defs>',
            '</svg>'
        ].join('');
        himmel.appendChild(saturn);

        const mars = document.createElement('div');
        mars.className = 'himmel-planet';
        mars.style.top = '34%';
        mars.style.width = '24px';
        mars.style.height = '24px';
        mars.style.animationDuration = (HIMMEL_CONFIG.planetenTempoSek * 0.78) + 's';
        mars.style.animationDelay = '-75s';
        mars.innerHTML = [
            '<svg viewBox="0 0 50 50" width="100%" height="100%">',
            '  <circle cx="25" cy="25" r="20" fill="url(#marsGrad)" />',
            '  <defs><radialGradient id="marsGrad" cx="35%" cy="35%"><stop offset="0%" stop-color="#fb923c"/><stop offset="100%" stop-color="#9a3412"/></radialGradient></defs>',
            '</svg>'
        ].join('');
        himmel.appendChild(mars);

        document.body.insertBefore(himmel, document.body.firstChild);

        // 4. Regelmäßige Kometen / Sternschnuppen (nur wenn Nachtmodus aktiv ist)
        setInterval(function() {
            if (!document.body.classList.contains('nachtmodus')) return;
            const komet = document.createElement('div');
            komet.className = 'himmel-komet';
            komet.style.left = (Math.random() * 45) + '%';
            komet.style.top = (5 + Math.random() * 35) + '%';
            himmel.appendChild(komet);
            setTimeout(function() { komet.remove(); }, 1650);
        }, HIMMEL_CONFIG.kometIntervallSek * 1000);

        // 5. Regelmäßiger Überflug der Raumstation ISS
        function starteIssUeberflug() {
            if (!document.body.classList.contains('nachtmodus')) return;
            const iss = document.createElement('div');
            iss.className = 'himmel-iss';
            iss.style.top = (10 + Math.random() * 28) + '%';
            iss.innerHTML = [
                '<svg viewBox="0 0 100 50" width="100%" height="100%">',
                '  <!-- Zentraler Gittermast -->',
                '  <line x1="12" y1="25" x2="88" y2="25" stroke="#e2e8f0" stroke-width="2.5" />',
                '  <!-- Wohnmodule in der Mitte -->',
                '  <rect x="42" y="16" width="16" height="18" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" />',
                '  <circle cx="50" cy="25" r="3.5" fill="#fde047" />',
                '  <!-- 4 große gold-blaue Solarflügel -->',
                '  <rect x="14" y="6" width="10" height="15" fill="#d97706" stroke="#fef08a" stroke-width="0.8" />',
                '  <rect x="14" y="29" width="10" height="15" fill="#d97706" stroke="#fef08a" stroke-width="0.8" />',
                '  <rect x="76" y="6" width="10" height="15" fill="#d97706" stroke="#fef08a" stroke-width="0.8" />',
                '  <rect x="76" y="29" width="10" height="15" fill="#d97706" stroke="#fef08a" stroke-width="0.8" />',
                '</svg>'
            ].join('');
            himmel.appendChild(iss);
            setTimeout(function() { iss.remove(); }, 16200);
        }

        setInterval(starteIssUeberflug, HIMMEL_CONFIG.issIntervallSek * 1000);

        // Beim Einschalten des Nachtmodus sofort nach 2 Sekunden die erste ISS + Sternschnuppe zeigen
        const btnNacht = document.getElementById('btn-nacht');
        if (btnNacht) {
            btnNacht.addEventListener('click', function() {
                setTimeout(function() {
                    if (document.body.classList.contains('nachtmodus')) starteIssUeberflug();
                }, 1500);
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', baueNachthimmel);
    } else {
        baueNachthimmel();
    }
})();


