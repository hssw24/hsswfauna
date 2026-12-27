// =====================================================
// HUNDERTWASSER-MODERN-PACK: 3 neue Varianten mit
// Spiralen, tanzenden Fenstern, Zwiebeltuermen und
// hellen Farben (Gruen, Gelb, Orange, Aprikose, Rose, Violett)
// =====================================================
(function () {
  const { registerStyle } = window.AtelierCore;

  // Gemeinsame, helle Farbpalette mit Hundertwasser-Waerme
  const MODERN_HW_PALETTE = [
    '#4ade80', // Frisches Gruen
    '#a3e635', // Limette
    '#fde047', // Leuchtgelb
    '#fb923c', // Orange
    '#fdba74', // Aprikose
    '#f9a8d4', // Rose
    '#c4b5fd', // Helles Violett
    '#7dd3fc'  // Himmelblau als Kontrastpunkt
  ];

  // Helfer: zeichnet eine leicht verwackelte, "lebentige" Spirale
  function drawOrganicSpiral(ctx, x, y, maxR, turns, lineWidth, strokeColor, outlineColor, rng) {
    const steps = 42;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 2 * turns;
      const wobble = 1 + (rng() - 0.5) * 0.14;
      const r = t * maxR * wobble;
      const px = x + Math.cos(angle) * r;
      const py = y + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }

    // Dunkle Unter-Kontur fuer den typischen Hundertwasser-Look
    ctx.lineCap = 'round';
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = lineWidth + 2.4;
    ctx.stroke();

    // Eigentliche Farbe obendrauf
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  // Helfer: erzeugt 3 versetzte Zonen-Bereiche (links, mitte, rechts)
  function createHwZones(randomRange) {
    return [
      { x: 240 + randomRange(-50, 50), y: 260 + randomRange(-70, 70), r: 220 },
      { x: 640 + randomRange(-60, 60), y: 360 + randomRange(-80, 80), r: 250 },
      { x: 1020 + randomRange(-50, 50), y: 290 + randomRange(-70, 70), r: 220 }
    ];
  }

  // ---------------------------------------------------
  // 1. Hundertwasser Modern – Spiralen & Bänder
  // ---------------------------------------------------
  registerStyle('hw_modern_spirals', {
    label: 'Hundertwasser Modern – Spiralen & Bänder',
    palette: MODERN_HW_PALETTE,
    defaultBg: '#1b1829',
    baseSteps: 1450,
    onSetup(recipe, state, randomRange) {
      state.hwModernZones = createHwZones(randomRange);
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const zones = state.hwModernZones || [{ x: 640, y: 360, r: 300 }];
      const zIdx = progress < 0.4 ? 0 : progress < 0.78 ? 1 : 2;
      const anchor = h.rng() < 0.7 ? zones[zIdx] : zones[Math.floor(h.rng() * zones.length)];

      const angle = h.rng() * Math.PI * 2;
      const dist = Math.pow(h.rng(), 0.7) * anchor.r;
      const cx = Math.max(40, Math.min(canvas.width - 40, anchor.x + Math.cos(angle) * dist));
      const cy = Math.max(40, Math.min(canvas.height - 40, anchor.y + Math.sin(angle) * dist));
      const zone = h.getZoneAt(cx, cy);

      ctx.save();
      ctx.globalCompositeOperation = progress > 0.8 && h.rng() < 0.35 ? 'screen' : 'source-over';

      if (progress < 0.55) {
        // Geschwungene Farb-Bänder (nie ganz gerade)
        const len = h.randomRange(90, 210);
        const bend = h.randomRange(-55, 55);
        ctx.translate(cx, cy);
        ctx.rotate(h.randomRange(-0.6, 0.6));
        ctx.beginPath();
        ctx.moveTo(-len * 0.5, 0);
        ctx.quadraticCurveTo(0, bend, len * 0.5, h.randomRange(-16, 16));
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(17, 24, 39, 0.52)';
        ctx.lineWidth = h.randomRange(10, 20);
        ctx.stroke();

        ctx.strokeStyle = h.randomColor(0.72, zone);
        ctx.lineWidth = h.randomRange(5, 13);
        ctx.stroke();
      } else {
        // Typische organische Spiralen mit heller Leuchtkraft
        const maxR = h.randomRange(18, 52);
        const turns = h.randomRange(1.6, 3.1);
        const lw = h.randomRange(3.0, 6.2);
        drawOrganicSpiral(
          ctx,
          cx,
          cy,
          maxR,
          turns,
          lw,
          h.randomColor(0.85, zone),
          'rgba(15, 23, 42, 0.65)',
          h.rng
        );
      }

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 2. Hundertwasser Modern – Tanzende Fenster
  // ---------------------------------------------------
  registerStyle('hw_modern_windows', {
    label: 'Hundertwasser Modern – Tanzende Fenster',
    palette: MODERN_HW_PALETTE,
    defaultBg: '#161b26',
    baseSteps: 1300,
    onSetup(recipe, state, randomRange) {
      state.hwWindowBlocks = Array.from({ length: 14 }, (_, i) => ({
        x: 60 + i * 88 + randomRange(-18, 18),
        y: randomRange(190, 510),
        w: randomRange(52, 86),
        h: randomRange(120, 280),
        tilt: randomRange(-0.07, 0.07)
      }));
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const blocks = state.hwWindowBlocks || [];
      const b = blocks[Math.floor(h.rng() * blocks.length)] || { x: 640, y: 360, w: 68, h: 180, tilt: 0 };
      const zone = h.getZoneAt(b.x, b.y);

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.tilt + h.randomRange(-0.03, 0.03));
      ctx.globalCompositeOperation = 'source-over';

      if (progress < 0.45) {
        // Leicht verzogene Fassaden-Flächen
        ctx.beginPath();
        ctx.roundRect(-b.w * 0.5, -b.h * 0.5, b.w, b.h, h.randomRange(8, 22));
        ctx.fillStyle = h.randomColor(0.32, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.62)';
        ctx.lineWidth = 1.9;
        ctx.stroke();
      } else {
        // Unregelmaessige, bunte Fenster mit dunklem Rahmen
        const wx = h.randomRange(-b.w * 0.34, b.w * 0.34);
        const wy = h.randomRange(-b.h * 0.38, b.h * 0.38);
        const ww = h.randomRange(10, 24);
        const wh = h.randomRange(12, 28);

        ctx.beginPath();
        ctx.roundRect(wx - ww * 0.5, wy - wh * 0.5, ww, wh, h.randomRange(3, 10));
        ctx.fillStyle = h.randomColor(0.86, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(10, 12, 18, 0.78)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 3. Hundertwasser Modern – Zwiebeltürme & Dachgärten
  // ---------------------------------------------------
  registerStyle('hw_modern_onions', {
    label: 'Hundertwasser Modern – Zwiebeltürme',
    palette: MODERN_HW_PALETTE,
    defaultBg: '#121c1d',
    baseSteps: 1100,
    onSetup(recipe, state, randomRange) {
      state.hwOnionSpots = Array.from({ length: 10 }, (_, i) => ({
        x: 90 + i * 120 + randomRange(-35, 35),
        y: randomRange(170, 520),
        r: randomRange(28, 62)
      }));
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const spots = state.hwOnionSpots || [];
      const s = spots[Math.floor(h.rng() * spots.length)] || { x: 640, y: 360, r: 44 };
      const cx = s.x + h.randomRange(-42, 42);
      const cy = s.y + h.randomRange(-36, 36);
      const zone = h.getZoneAt(cx, cy);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(h.randomRange(-0.12, 0.12));

      if (progress < 0.65) {
        // Stilisierte Zwiebelturm-Kuppel
        const r = h.randomRange(16, s.r * 0.75);
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.45);
        ctx.bezierCurveTo(r * 0.85, -r * 0.5, r * 1.05, r * 0.65, 0, r);
        ctx.bezierCurveTo(-r * 1.05, r * 0.65, -r * 0.85, -r * 0.5, 0, -r * 1.45);
        ctx.closePath();

        ctx.fillStyle = h.randomColor(0.48, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.lineWidth = 1.8;
        ctx.stroke();
      } else {
        // Gold-gelbe Spitzen & gruene Dachgarten-Tupfer
        const isGold = h.rng() < 0.55;
        ctx.globalCompositeOperation = isGold ? 'screen' : 'source-over';
        const r = h.randomRange(6, 18);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fillStyle = isGold ? 'rgba(253, 224, 71, 0.82)' : h.randomColor(0.75, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(17, 24, 39, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      ctx.restore();
    }
  });
})();

