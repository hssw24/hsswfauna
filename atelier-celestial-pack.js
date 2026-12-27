// =====================================================
// CELESTIAL-PACK: 4 Himmels-Varianten mit Konturen,
// versetzten Zonen & Licht-Phasen
// =====================================================
(function () {
  const { registerStyle } = window.AtelierCore;

  // Leuchtende Himmels-Palette mit warmen & kühlen Kontrasten
  const CELESTIAL_PALETTE = [
    '#fde047', // Goldgelb
    '#fdba74', // Aprikose
    '#fb7185', // Korall-Rose
    '#c4b5fd', // Helles Violett
    '#7dd3fc', // Himmelblau
    '#86efac', // Nordlicht-Mint
    '#f9a8d4'  // Zartes Rosa
  ];

  // Helfer: zeichnet einen mehrstrahligen Stern um (0, 0)
  function traceStarPath(ctx, points, outerR, innerR) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const a = (i / (points * 2)) * Math.PI * 2;
      const r = i % 2 === 0 ? outerR : innerR;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  // Helfer: zeichnet eine Mondsichel ueber zwei versetzte Kreise
  function drawCrescentMoon(ctx, r, shiftX, fillStyle, strokeStyle) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.arc(shiftX, -r * 0.14, r * 0.86, 0, Math.PI * 2, true);
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------------------------------------------------
  // 1. Nordlicht-Bänder (weite Wellen ueber das Canvas)
  // ---------------------------------------------------
  registerStyle('celestial_aurora_ribbons', {
    label: 'Himmel – Nordlicht-Bänder',
    palette: CELESTIAL_PALETTE,
    defaultBg: '#0d1428',
    baseSteps: 1650,
    onSetup(recipe, state, randomRange) {
      state.auroraBands = Array.from({ length: 6 }, (_, i) => ({
        y: 120 + i * 95 + randomRange(-28, 28),
        amp: randomRange(32, 78),
        freq: randomRange(0.004, 0.009),
        phase: randomRange(0, Math.PI * 2)
      }));
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const bands = state.auroraBands || [];
      const b = bands[Math.floor(h.rng() * bands.length)] || { y: 360, amp: 50, freq: 0.006, phase: 0 };
      const startX = h.randomRange(-60, 420);
      const len = h.randomRange(340, 760);
      const zone = h.getZoneAt(startX + len * 0.4, b.y);

      ctx.save();
      ctx.globalCompositeOperation = progress > 0.45 ? 'screen' : 'source-over';
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        const x = startX + t * len;
        const y = b.y + Math.sin(x * b.freq + b.phase + progress * 4) * b.amp;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineCap = 'round';
      ctx.strokeStyle = h.randomColor(progress < 0.75 ? 0.24 : 0.42, zone);
      ctx.lineWidth = h.randomRange(10, 34);
      ctx.stroke();

      if (progress > 0.72 && h.rng() < 0.3) {
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 2. Mondphasen-Reigen (2 versetzte Reihen)
  // ---------------------------------------------------
  registerStyle('celestial_moon_phases', {
    label: 'Himmel – Mondphasen-Reigen',
    palette: CELESTIAL_PALETTE,
    defaultBg: '#141326',
    baseSteps: 1400,
    onSetup(recipe, state, randomRange) {
      const moons = [];
      for (let row = 0; row < 2; row++) {
        const yBase = row === 0 ? 225 : 495;
        for (let col = 0; col < 6; col++) {
          moons.push({
            x: 120 + col * 208 + (row === 1 ? 85 : 0) + randomRange(-24, 24),
            y: yBase + randomRange(-36, 36),
            r: randomRange(34, 68),
            shift: randomRange(10, 26)
          });
        }
      }
      state.moonSpots = moons;
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const moons = state.moonSpots || [];
      const m = moons[Math.floor(h.rng() * moons.length)] || { x: 640, y: 360, r: 52, shift: 16 };
      const cx = m.x + h.randomRange(-22, 22);
      const cy = m.y + h.randomRange(-18, 18);
      const zone = h.getZoneAt(cx, cy);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(h.randomRange(-0.35, 0.35));

      if (progress < 0.7) {
        const shift = h.rng() < 0.5 ? m.shift : -m.shift;
        drawCrescentMoon(
          ctx,
          m.r * h.randomRange(0.7, 1.15),
          shift,
          h.randomColor(0.56, zone),
          'rgba(15, 23, 42, 0.68)'
        );
      } else {
//        ctx.globalCompositeOperation = 'screen';
//        ctx.beginPath();
 //       ctx.arc(0, 0, m.r * h.randomRange(0.35, 0.8), 0, Math.PI * 2);
//        ctx.fillStyle = h.randomColor(0.35, zone);
 //       ctx.fill();
      }
      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 3. Sternbilder & Funken
  // ---------------------------------------------------
  registerStyle('celestial_star_constellations', {
    label: 'Himmel – Sternbilder & Funken',
    palette: CELESTIAL_PALETTE,
    defaultBg: '#101629',
    baseSteps: 1600,
    onSetup(recipe, state, randomRange) {
      state.starNodes = Array.from({ length: 16 }, (_, i) => ({
        x: 80 + ((i * 157) % 1130) + randomRange(-26, 26),
        y: 80 + ((i * 193) % 560) + randomRange(-26, 26),
        r: randomRange(18, 44)
      }));
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const nodes = state.starNodes || [];
      if (nodes.length < 2) return;

      const a = nodes[Math.floor(h.rng() * nodes.length)];
      const b = nodes[Math.floor(h.rng() * nodes.length)];
      const zone = h.getZoneAt(a.x, a.y);

      ctx.save();
      if (progress < 0.65) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.22)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      ctx.translate(a.x + h.randomRange(-18, 18), a.y + h.randomRange(-18, 18));
      ctx.rotate(h.randomRange(-Math.PI, Math.PI));
      ctx.globalCompositeOperation = progress > 0.72 ? 'screen' : 'source-over';

      const pts = 4 + Math.floor(h.rng() * 4);
      const outerR = a.r * h.randomRange(0.55, 1.25);
      traceStarPath(ctx, pts, outerR, outerR * 0.34);
      ctx.fillStyle = h.randomColor(progress > 0.7 ? 0.88 : 0.52, zone);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 4. Korona & Sonnenfinsternis
  // ---------------------------------------------------
  registerStyle('celestial_eclipse_halo', {
    label: 'Himmel – Korona & Finsternis',
    palette: CELESTIAL_PALETTE,
    defaultBg: '#191124',
    baseSteps: 1350,
    onSetup(recipe, state, randomRange) {
      state.eclipses = [
        { x: 340 + randomRange(-40, 40), y: 350 + randomRange(-35, 35), r: 105 },
        { x: 930 + randomRange(-40, 40), y: 370 + randomRange(-35, 35), r: 118 }
      ];
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const list = state.eclipses || [{ x: 640, y: 360, r: 115 }];
      const e = list[Math.floor(h.rng() * list.length)];
      const angle = h.rng() * Math.PI * 2;
      const dist = e.r * h.randomRange(0.65, 1.75);
      const x = e.x + Math.cos(angle) * dist;
      const y = e.y + Math.sin(angle) * dist;
      const zone = h.getZoneAt(x, y);

      ctx.save();
      ctx.globalCompositeOperation = progress < 0.78 ? 'screen' : 'source-over';

      if (progress < 0.78) {
        const rayR = h.randomRange(16, 56);
        const grad = ctx.createRadialGradient(x, y, 2, x, y, rayR);
        grad.addColorStop(0, h.randomColor(0.45, zone));
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, rayR, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r * 0.76, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(13, 12, 24, 0.72)';
        ctx.fill();
        ctx.strokeStyle = h.randomColor(0.85, zone);
        ctx.lineWidth = 2.4;
        ctx.stroke();
      }
      ctx.restore();
    }
  });
})();

