// =====================================================
// JOHNS-PACK: 4 Varianten inspiriert von Jasper Johns
// (Zielscheiben, Schraffur-Lasuren, Zahlen & Felder)
// =====================================================
(function () {
  const { registerStyle } = window.AtelierCore;

  // Helle Atelier-Palette mit Kontrastpunkten fuer grafische Strukturen
  const JOHNS_PALETTE = [
    '#fde047', // Gelb
    '#fb923c', // Orange
    '#fdba74', // Aprikose
    '#f472b6', // Rose
    '#c4b5fd', // Helles Violett
    '#4ade80', // Gruen
    '#7dd3fc'  // Hellblau als Gegenpol
  ];

  // Helfer: zeichnet eine kompakte Schablonen-Ziffer (0-9) aus Liniensegmenten
  function drawStencilDigit(ctx, digit, w, h, strokeColor, lineWidth) {
    const segs = {
      0: [[0,0,1,0],[1,0,1,1],[1,1,0,1],[0,1,0,0]],
      1: [[0.5,0,0.5,1]],
      2: [[0,0,1,0],[1,0,1,0.5],[1,0.5,0,0.5],[0,0.5,0,1],[0,1,1,1]],
      3: [[0,0,1,0],[1,0,1,1],[0,0.5,1,0.5],[0,1,1,1]],
      4: [[0,0,0,0.5],[0,0.5,1,0.5],[1,0,1,1]],
      5: [[1,0,0,0],[0,0,0,0.5],[0,0.5,1,0.5],[1,0.5,1,1],[0,1,1,1]],
      6: [[1,0,0,0],[0,0,0,1],[0,1,1,1],[1,0.5,1,1],[0,0.5,1,0.5]],
      7: [[0,0,1,0],[1,0,1,1]],
      8: [[0,0,1,0],[1,0,1,1],[0,1,1,1],[0,0,0,1],[0,0.5,1,0.5]],
      9: [[1,1,1,0],[1,0,0,0],[0,0,0,0.5],[0,0.5,1,0.5],[0,1,1,1]]
    };
    const list = segs[digit] || segs[0];

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (const [x1, y1, x2, y2] of list) {
      ctx.moveTo(-w * 0.5 + x1 * w, -h * 0.5 + y1 * h);
      ctx.lineTo(-w * 0.5 + x2 * w, -h * 0.5 + y2 * h);
    }
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.lineWidth = lineWidth + 3;
    ctx.stroke();

    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
    ctx.restore();
  }

  // ---------------------------------------------------
  // 1. Konzentrische Zielscheiben (Targets)
  // ---------------------------------------------------
  registerStyle('johns_targets', {
    label: 'Johns – Konzentrische Scheiben',
    palette: JOHNS_PALETTE,
    defaultBg: '#161722',
    baseSteps: 1550,
    onSetup(recipe, state, randomRange) {
      state.johnsTargets = [
        { x: 260 + randomRange(-35, 35), y: 245 + randomRange(-30, 30), r: 135, rings: 5 },
        { x: 645 + randomRange(-40, 40), y: 380 + randomRange(-35, 35), r: 165, rings: 6 },
        { x: 1015 + randomRange(-35, 35), y: 270 + randomRange(-30, 30), r: 140, rings: 5 },
        { x: 430 + randomRange(-35, 35), y: 555 + randomRange(-25, 25), r: 105, rings: 4 },
        { x: 895 + randomRange(-35, 35), y: 540 + randomRange(-25, 25), r: 115, rings: 4 }
      ];
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const targets = state.johnsTargets || [];
      const t = targets[Math.floor(h.rng() * targets.length)] || { x: 640, y: 360, r: 140, rings: 5 };
      const ringIdx = Math.floor(h.rng() * t.rings);
      const outerR = t.r * (1 - ringIdx / (t.rings + 0.4));
      const innerR = Math.max(8, outerR - t.r / (t.rings + 0.8));
      const zone = h.getZoneAt(t.x, t.y);

      ctx.save();
      ctx.translate(t.x + h.randomRange(-6, 6), t.y + h.randomRange(-6, 6));
      ctx.globalCompositeOperation = progress > 0.82 && h.rng() < 0.25 ? 'screen' : 'source-over';

      ctx.beginPath();
      ctx.arc(0, 0, outerR, 0, Math.PI * 2);
      ctx.arc(0, 0, innerR, 0, Math.PI * 2, true);
      ctx.closePath();

      ctx.fillStyle = h.randomColor(progress < 0.7 ? 0.52 : 0.86, zone);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.lineWidth = 2.0;
      ctx.stroke();

      // Feines Fadenkreuz im letzten Viertel
      if (progress > 0.76 && h.rng() < 0.35) {
        ctx.beginPath();
        ctx.moveTo(-t.r * 0.9, 0);
        ctx.lineTo(t.r * 0.9, 0);
        ctx.moveTo(0, -t.r * 0.9);
        ctx.lineTo(0, t.r * 0.9);
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 2. Enkaustik-Schraffuren (Crosshatch)
  // ---------------------------------------------------
  registerStyle('johns_crosshatch_veils', {
    label: 'Johns – Schraffur-Lasuren',
    palette: JOHNS_PALETTE,
    defaultBg: '#191820',
    baseSteps: 1750,
    onSetup(recipe, state, randomRange) {
      const angles = [0, Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75];
      state.hatchPatches = Array.from({ length: 18 }, (_, i) => ({
        x: 90 + ((i * 217) % 1120) + randomRange(-28, 28),
        y: 90 + ((i * 173) % 550) + randomRange(-28, 28),
        w: randomRange(140, 270),
        h: randomRange(110, 220),
        angle: angles[i % angles.length] + randomRange(-0.14, 0.14)
      }));
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const patches = state.hatchPatches || [];
      const p = patches[Math.floor(h.rng() * patches.length)] || { x: 640, y: 360, w: 200, h: 160, angle: 0.4 };
      const zone = h.getZoneAt(p.x, p.y);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalCompositeOperation = progress > 0.78 && h.rng() < 0.3 ? 'screen' : 'source-over';

      const lines = 6;
      const gap = p.h / lines;
      const color = h.randomColor(progress < 0.65 ? 0.38 : 0.72, zone);

      for (let i = 0; i < lines; i++) {
        const y = -p.h * 0.5 + i * gap + h.randomRange(-4, 4);
        ctx.beginPath();
        ctx.moveTo(-p.w * 0.5, y);
        ctx.quadraticCurveTo(0, y + h.randomRange(-10, 10), p.w * 0.5, y + h.randomRange(-6, 6));
        ctx.lineCap = 'round';
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.lineWidth = 8.5;
        ctx.stroke();

        ctx.strokeStyle = color;
        ctx.lineWidth = 5.5;
        ctx.stroke();
      }
      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 3. Schablonen-Zahlen & Raster
  // ---------------------------------------------------
  registerStyle('johns_number_stencils', {
    label: 'Johns – Zahlen-Schablonen',
    palette: JOHNS_PALETTE,
    defaultBg: '#141923',
    baseSteps: 1450,
    onSetup(recipe, state, randomRange) {
      state.stencilCells = Array.from({ length: 15 }, (_, i) => ({
        x: 110 + (i % 5) * 265 + randomRange(-24, 24),
        y: 145 + Math.floor(i / 5) * 215 + randomRange(-20, 20),
        w: randomRange(130, 195),
        h: randomRange(130, 175),
        digit: (i * 3 + Math.floor(randomRange(0, 9))) % 10
      }));
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const cells = state.stencilCells || [];
      const c = cells[Math.floor(h.rng() * cells.length)] || { x: 640, y: 360, w: 160, h: 150, digit: 7 };
      const zone = h.getZoneAt(c.x, c.y);

      ctx.save();
      ctx.translate(c.x + h.randomRange(-10, 10), c.y + h.randomRange(-10, 10));
      ctx.rotate(h.randomRange(-0.08, 0.08));

      if (progress < 0.45) {
        ctx.fillStyle = h.randomColor(0.28, zone);
        ctx.fillRect(-c.w * 0.5, -c.h * 0.5, c.w, c.h);
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.65)';
        ctx.lineWidth = 2.0;
        ctx.strokeRect(-c.w * 0.5, -c.h * 0.5, c.w, c.h);
      } else {
        drawStencilDigit(
          ctx,
          c.digit,
          c.w * 0.56,
          c.h * 0.68,
          h.randomColor(progress > 0.75 ? 0.92 : 0.7, zone),
          h.randomRange(5, 9)
        );
      }
      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 4. Streifen- & Feld-Collage (Flag-Variante)
  // ---------------------------------------------------
  registerStyle('johns_flag_bands', {
    label: 'Johns – Streifen- & Feld-Collage',
    palette: JOHNS_PALETTE,
    defaultBg: '#1b1522',
    baseSteps: 1400,
    step(ctx, canvas, recipe, state, progress, h) {
      const stripeCount = 12;
      const stripeH = canvas.height / stripeCount;
      const idx = Math.floor(h.rng() * stripeCount);
      const y = idx * stripeH;
      const isCanton = h.rng() < 0.28;
      const zone = h.getZoneAt(isCanton ? 240 : 780, y + stripeH * 0.5);

      ctx.save();
      ctx.globalCompositeOperation = progress > 0.8 && h.rng() < 0.25 ? 'screen' : 'source-over';

      if (!isCanton) {
        const x = h.randomRange(0, canvas.width * 0.45);
        const w = canvas.width - x;
        ctx.fillStyle = h.randomColor(progress < 0.6 ? 0.42 : 0.76, zone);
        ctx.fillRect(x, y, w, stripeH * 0.92);
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(x, y, w, stripeH * 0.92);
      } else {
        const cw = canvas.width * 0.44;
        const ch = canvas.height * 0.56;
        const px = h.randomRange(16, cw - 16);
        const py = h.randomRange(16, ch - 16);
        ctx.beginPath();
        ctx.arc(px, py, h.randomRange(6, 16), 0, Math.PI * 2);
        ctx.fillStyle = h.randomColor(0.88, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
      ctx.restore();
    }
  });
})();

