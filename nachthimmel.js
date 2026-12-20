(function() {
    // ==========================================
    // NACHTHIMMEL- & SONNENSYSTEM-EINSTELLUNGEN
    // ==========================================
    const HIMMEL_CONFIG = {
        anzahlSterne: 105,        // Wie viele Sterne sollen funkeln?
        kometIntervallSek: 8,     // Alle wie viele Sekunden flitzt ein Komet/Sternschnuppe?
        issIntervallSek: 22,      // Alle wie viele Sekunden zieht die ISS vorbei?
        basisUmlaufSek: 130       // Grundgeschwindigkeit der Planeten (innere schneller, äußere langsamer!)
    };
    // ==========================================

    function baueNachthimmel() {
        const alterHimmel = document.getElementById('nacht-himmel');
        if (alterHimmel) alterHimmel.remove();

        // 1. CSS-Styles für sanfte Planetenbahnen, Kometen, ISS und Sterne
        const style = document.createElement('style');
        style.textContent = [
            '#nacht-himmel {',
            '    position: fixed; inset: 0; pointer-events: none; z-index: 0;',
            '    opacity: 0; transition: opacity 0.9s ease; overflow: hidden;',
            '    background: radial-gradient(ellipse at 70% 15%, rgba(30, 58, 138, 0.35) 0%, transparent 65%);',
            '}',
            'body.nachtmodus #nacht-himmel { opacity: 1; }',

            '.himmel-mond {',
            '    position: absolute; top: 34px; right: 6%; width: 66px; height: 66px;',
            '    border-radius: 50%;',
            '    background: radial-gradient(circle at 35% 35%, #fef9c3, #fde047 65%, #ca8a04 100%);',
            '    box-shadow: 0 0 40px 12px rgba(253, 224, 71, 0.3);',
            '}',

            '.himmel-stern {',
            '    position: absolute; background: #ffffff; border-radius: 50%;',
            '    animation: sternGlitzern 2.6s infinite alternate ease-in-out;',
            '}',
            '@keyframes sternGlitzern { from { opacity: 0.2; transform: scale(0.75); } to { opacity: 1; transform: scale(1.25); } }',

            /* Ruckelfreie Planetenbahn weit über beide Bildschirmränder hinaus */
            '.himmel-planet {',
            '    position: absolute; left: -120px; pointer-events: none;',
            '    animation: planetBahnSanft linear infinite;',
            '}',
            '@keyframes planetBahnSanft {',
            '    0%   { opacity: 0; transform: translateX(0px) translateY(0px); }',
            '    3%   { opacity: 1; }',
            '    97%  { opacity: 1; }',
            '    100% { opacity: 0; transform: translateX(calc(100vw + 260px)) translateY(-28px); }',
            '}',

            /* Komet / Sternschnuppe */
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
            '    position: absolute; top: 18%; left: -90px; width: 54px; height: 28px;',
            '    pointer-events: none; filter: drop-shadow(0 0 6px rgba(253, 224, 71, 0.8));',
            '    animation: issUmlaufbahn 16s linear forwards;',
            '}',
            '@keyframes issUmlaufbahn {',
            '    0%   { transform: translate(0, 20px) rotate(-8deg); opacity: 0; }',
            '    6%   { opacity: 1; }',
            '    94%  { opacity: 1; }',
            '    100% { transform: translate(calc(100vw + 200px), -45px) rotate(-8deg); opacity: 0; }',
            '}'
        ].join('\n');
        document.head.appendChild(style);

        const himmel = document.createElement('div');
        himmel.id = 'nacht-himmel';

        // Vollmond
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

        // Sterne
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

        // 2. ALLE 8 PLANETEN (Kepler-inspiriert: innere Planeten ziehen schneller als äußere!)
        const planeten = [
            {
                name: 'Merkur', top: '8%', w: 15, h: 15, faktor: 0.55, versatz: -12,
                svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#9ca3af"/><circle cx="15" cy="15" r="3" fill="#6b7280"/><circle cx="24" cy="24" r="4" fill="#6b7280"/></svg>'
            },
            {
                name: 'Venus', top: '15%', w: 22, h: 22, faktor: 0.68, versatz: -45,
                svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#fde68a"/><path d="M 6 16 Q 20 12, 34 16 M 5 24 Q 20 28, 35 24" stroke="#f59e0b" stroke-width="2.5" fill="none" opacity="0.6"/></svg>'
            },
            {
                name: 'Erde', top: '23%', w: 24, h: 24, faktor: 0.80, versatz: -82,
                svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#2563eb"/><path d="M 12 10 Q 18 14, 15 22 Q 10 24, 10 15 Z M 22 14 Q 30 16, 28 26 Q 21 28, 22 14 Z" fill="#22c55e"/><path d="M 8 18 Q 20 15, 32 19" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.7"/></svg>'
            },
            {
                name: 'Mars', top: '31%', w: 20, h: 20, faktor: 0.92, versatz: -25,
                svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#ea580c"/><ellipse cx="20" cy="6" rx="6" ry="2" fill="#ffffff" opacity="0.8"/><circle cx="16" cy="22" r="5" fill="#9a3412" opacity="0.6"/></svg>'
            },
            {
                name: 'Jupiter', top: '12%', w: 46, h: 46, faktor: 1.15, versatz: -68,
                svg: '<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#fed7aa"/><rect x="6" y="18" width="48" height="4" rx="2" fill="#c2410c" opacity="0.75"/><rect x="4" y="28" width="52" height="5" rx="2" fill="#9a3412" opacity="0.8"/><rect x="7" y="38" width="46" height="4" rx="2" fill="#d97706" opacity="0.7"/><ellipse cx="38" cy="36" rx="5.5" ry="3.5" fill="#dc2626"/></svg>'
            },
            {
                name: 'Saturn', top: '26%', w: 62, h: 40, faktor: 1.32, versatz: -105,
                svg: '<svg viewBox="0 0 100 65"><ellipse cx="50" cy="32" rx="44" ry="11" transform="rotate(-18 50 32)" fill="none" stroke="#fde68a" stroke-width="4.5" opacity="0.75"/><circle cx="50" cy="32" r="16" fill="#f59e0b"/><path d="M 10 42 Q 50 54, 90 22" fill="none" stroke="#fef08a" stroke-width="3.5" opacity="0.9"/></svg>'
            },
            {
                name: 'Uranus', top: '39%', w: 34, h: 34, faktor: 1.50, versatz: -50,
                svg: '<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="16" fill="#67e8f9"/><ellipse cx="30" cy="30" rx="8" ry="26" transform="rotate(15 30 30)" fill="none" stroke="#cffafe" stroke-width="2" opacity="0.75"/></svg>'
            },
            {
                name: 'Neptun', top: '45%', w: 28, h: 28, faktor: 1.70, versatz: -135,
                svg: '<svg viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="#1d4ed8"/><path d="M 8 20 Q 25 16, 42 20 M 10 31 Q 25 35, 40 31" stroke="#60a5fa" stroke-width="2.5" fill="none" opacity="0.75"/></svg>'
            }
        ];

        planeten.forEach(function(p) {
            const el = document.createElement('div');
            el.className = 'himmel-planet';
            el.title = p.name;
            el.style.top = p.top;
            el.style.width = p.w + 'px';
            el.style.height = p.h + 'px';
            el.style.animationDuration = Math.round(HIMMEL_CONFIG.basisUmlaufSek * p.faktor) + 's';
            el.style.animationDelay = p.versatz + 's';
            el.innerHTML = p.svg;
            himmel.appendChild(el);
        });

        document.body.insertBefore(himmel, document.body.firstChild);

        // 3. Regelmäßige Kometen / Sternschnuppen
        setInterval(function() {
            if (!document.body.classList.contains('nachtmodus')) return;
            const komet = document.createElement('div');
            komet.className = 'himmel-komet';
            komet.style.left = (Math.random() * 45) + '%';
            komet.style.top = (5 + Math.random() * 35) + '%';
            himmel.appendChild(komet);
            setTimeout(function() { komet.remove(); }, 1650);
        }, HIMMEL_CONFIG.kometIntervallSek * 1000);

        // 4. Regelmäßiger Überflug der Raumstation ISS
        function starteIssUeberflug() {
            if (!document.body.classList.contains('nachtmodus')) return;
            const iss = document.createElement('div');
            iss.className = 'himmel-iss';
            iss.style.top = (10 + Math.random() * 28) + '%';
            iss.innerHTML = [
                '<svg viewBox="0 0 100 50" width="100%" height="100%">',
                '  <line x1="12" y1="25" x2="88" y2="25" stroke="#e2e8f0" stroke-width="2.5" />',
                '  <rect x="42" y="16" width="16" height="18" rx="3" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" />',
                '  <circle cx="50" cy="25" r="3.5" fill="#fde047" />',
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


