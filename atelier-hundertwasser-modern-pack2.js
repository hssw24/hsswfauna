// =====================================================
// HUNDERTWASSER-MODERN-PACK: 3 neue Varianten mit
// Spiralen, tanzenden Fenstern, Zwiebeltuermen,
// leuchtendem Rot & vollerer Canvas-Abdeckung
// =====================================================
(function () {
  const { registerStyle } = window.AtelierCore;

  // Helle Hundertwasser-Palette + leuchtendes Rot
  const MODERN_HW_PALETTE = [
    '#4ade80', // Frisches Gruen
    '#a3e635', // Limette
    '#fde047', // Leuchtgelb
    '#fb923c', // Orange
    '#ef4444', // Leuchtendes Rot
    '#fdba74', // Aprikose
    '#f9a8d4', // Rose
    '#c4b5fd', // Helles Violett
    '#7dd3fc'  // Himmelblau als Kontrastpunkt
  ];

  // Helfer: zeichnet eine leicht verwackelte, "lebendige" Spirale
  function drawOrganicSpiral(ctx, x, y, maxR, turns, lineWidth, strokeColor, outlineColor, rng) {
    const steps = 44;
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

    ctx.lineCap = 'round';
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = lineWidth + 2.4;
    ctx.stroke();

    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  // Breites Raster ueber alle Ecken & Ränder (1280x720)
  function createWideHwZones(canvas, randomRange) {
    const cols = 3;
    const rows = 2;
    const zones = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const baseX = canvas.width * (0.16 + c * 0.34);
        const baseY = canvas.height * (0.26 + r * 0.48);
        zones.push({
          x: Math.max(60, Math.min(canvas.width - 60, baseX + randomRange(-70, 70))),
          y: Math.max(60, Math.min(canvas.height - 60, baseY + randomRange(-55, 55))),
          radius: randomRange(230, 310)
        });
      }
    }
    return zones;
  }

  // ---------------------------------------------------
  // 1. Hundertwasser Modern – Spiralen & Bänder
  // ---------------------------------------------------
  registerStyle('hw_modern_spirals_v2', {
    label: 'Hundertwasser Modern – Spiralen & Bänder v2',
    palette: MODERN_HW_PALETTE,
    defaultBg: '#1b1829',
    baseSteps: 1750,
    onSetup(recipe, state, randomRange) {
      state.hwModernZones = createWideHwZones(window.AtelierCore.canvas, randomRange);
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const zones = state.hwModernZones || [{ x: canvas.width * 0.5, y: canvas.height * 0.5, radius: 340 }];
      // Phasen wandern leicht versetzt ueber die 6 Zonen, damit kein Rand leer bleibt
      const offset = progress < 0.4 ? 0 : progress < 0.78 ? 2 : 4;
      const pickIdx = h.rng() < 0.65
        ? (offset + Math.floor(h.rng() * 3)) % zones.length
        : Math.floor(h.rng() * zones.length);
      const anchor = zones[pickIdx];

      const angle = h.rng() * Math.PI * 2;
      const dist = Math.pow(h.rng(), 0.62) * anchor.radius;
      const cx = Math.max(24, Math.min(canvas.width - 24, anchor.x + Math.cos(angle) * dist));
      const cy = Math.max(24, Math.min(canvas.height - 24, anchor.y + Math.sin(angle) * dist));
      const zone = h.getZoneAt(cx, cy);

      ctx.save();
      ctx.globalCompositeOperation = progress > 0.8 && h.rng() < 0.35 ? 'screen' : 'source-over';

      if (progress < 0.58) {
        const len = h.randomRange(110, 260);
        const bend = h.randomRange(-70, 70);
        ctx.translate(cx, cy);
        ctx.rotate(h.randomRange(-0.85, 0.85));
        ctx.beginPath();
        ctx.moveTo(-len * 0.5, 0);
        ctx.quadraticCurveTo(0, bend, len * 0.5, h.randomRange(-24, 24));
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(17, 24, 39, 0.54)';
        ctx.lineWidth = h.randomRange(11, 22);
        ctx.stroke();

        ctx.strokeStyle = h.randomColor(0.76, zone);
        ctx.lineWidth = h.randomRange(6, 14);
        ctx.stroke();
      } else {
        const maxR = h.randomRange(22, 64);
        const turns = h.randomRange(1.7, 3.3);
        const lw = h.randomRange(3.4, 6.8);
        drawOrganicSpiral(
          ctx,
          cx,
          cy,
          maxR,
          turns,
          lw,
          h.randomColor(0.88, zone),
          'rgba(15, 23, 42, 0.68)',
          h.rng
        );
      }

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 2. Hundertwasser Modern – Tanzende Fenster (2 Reihen)
  // ---------------------------------------------------
  registerStyle('hw_modern_windows_v2', {
    label: 'Hundertwasser Modern – Tanzende Fenster v2',
    palette: MODERN_HW_PALETTE,
    defaultBg: '#161b26',
    baseSteps: 1650,
    onSetup(recipe, state, randomRange) {
      const blocks = [];
      const cols = 12;
      const stepX = 1280 / cols;

      // Obere & untere Fensterreihe mit leichtem Versatz und Ueberlapp baseY 250 470
      for (let row = 0; row < 2; row++) {
        const baseY = row === 0 ? 225 : 495;
        for (let c = 0; c < cols; c++) {
          blocks.push({
            row,
            x: c * stepX + stepX * 0.5 + randomRange(-24, 24),
            y: baseY + randomRange(-42, 42),
            w: randomRange(96, 134),
            h: randomRange(220, 320),
            tilt: randomRange(-0.08, 0.08)
          });
        }
      }
      state.hwWindowBlocks = blocks;
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const blocks = state.hwWindowBlocks || [];
      const rowBias = progress < 0.5 ? 0 : 1;
      const candidates = blocks.filter((b) => h.rng() < 0.72 ? b.row === rowBias : true);
      const b = candidates[Math.floor(h.rng() * candidates.length)] || {
        x: canvas.width * 0.5,
        y: canvas.height * 0.5,
        w: 112,
        h: 260,
        tilt: 0
      };
      const zone = h.getZoneAt(b.x, b.y);

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.tilt + h.randomRange(-0.035, 0.035));
      ctx.globalCompositeOperation = 'source-over';

      if (progress < 0.42) {
        ctx.beginPath();
        ctx.roundRect(-b.w * 0.5, -b.h * 0.5, b.w, b.h, h.randomRange(10, 26));
        ctx.fillStyle = h.randomColor(0.38, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.66)';
        ctx.lineWidth = 2.0;
        ctx.stroke();
      } else {
        // Einen Tuk groessere Fenster + klarer dunkler Rahmen
        const wx = h.randomRange(-b.w * 0.36, b.w * 0.36);
        const wy = h.randomRange(-b.h * 0.38, b.h * 0.38);
        const ww = h.randomRange(18, 38);
        const wh = h.randomRange(22, 46);

        ctx.beginPath();
        ctx.roundRect(wx - ww * 0.5, wy - wh * 0.5, ww, wh, h.randomRange(4, 13));
        ctx.fillStyle = h.randomColor(0.9, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(10, 12, 18, 0.82)';
        ctx.lineWidth = 1.9;
        ctx.stroke();
      }

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 3. Hundertwasser Modern – Zwiebeltürme (2 Reihen)
  // ---------------------------------------------------
  registerStyle('hw_modern_onions_v2', {
    label: 'Hundertwasser Modern – Zwiebeltürme v2',
    palette: MODERN_HW_PALETTE,
    defaultBg: '#121c1d',
    baseSteps: 1550,
    onSetup(recipe, state, randomRange) {
      const spots = [];
      const cols = 9;
      const stepX = 1280 / cols;

      // Zwei gestaffelte Reihen (oben & unten), damit der gesamte Canvas lebt baseY 250 470
      for (let row = 0; row < 2; row++) {
        const baseY = row === 0 ? 230 : 515;
        const shiftX = row === 1 ? stepX * 0.5 : 0;
        for (let c = 0; c < cols; c++) {
          spots.push({
            row,
            x: Math.max(45, Math.min(1235, c * stepX + shiftX + randomRange(-28, 28))),
            y: baseY + randomRange(-45, 45),
            r: randomRange(52, 96)
          });
        }
      }
      state.hwOnionSpots = spots;
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const spots = state.hwOnionSpots || [];
      const targetRow = progress < 0.52 ? 0 : 1;
      const pool = spots.filter((s) => h.rng() < 0.7 ? s.row === targetRow : true);
      const s = pool[Math.floor(h.rng() * pool.length)] || { x: 640, y: 360, r: 70 };

      const cx = Math.max(24, Math.min(canvas.width - 24, s.x + h.randomRange(-68, 68)));
      const cy = Math.max(24, Math.min(canvas.height - 24, s.y + h.randomRange(-58, 58)));
      const zone = h.getZoneAt(cx, cy);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(h.randomRange(-0.16, 0.16));

      if (progress < 0.68) {
        const r = h.randomRange(28, s.r * 0.92);
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.48);
        ctx.bezierCurveTo(r * 0.95, -r * 0.52, r * 1.15, r * 0.68, 0, r * 1.05);
        ctx.bezierCurveTo(-r * 1.15, r * 0.68, -r * 0.95, -r * 0.52, 0, -r * 1.48);
        ctx.closePath();

        ctx.fillStyle = h.randomColor(0.54, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.76)';
        ctx.lineWidth = 2.0;
        ctx.stroke();
      } else {
        const isGold = h.rng() < 0.45;
        ctx.globalCompositeOperation = isGold ? 'screen' : 'source-over';
        const r = h.randomRange(10, 26);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fillStyle = isGold ? 'rgba(253, 224, 71, 0.85)' : h.randomColor(0.84, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(17, 24, 39, 0.72)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      ctx.restore();
    }
  });
})();

