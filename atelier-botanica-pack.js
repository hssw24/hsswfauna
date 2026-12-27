// =====================================================
// BOTANICA-PACK: 4 Pflanzen- & Blueten-Varianten
// mit Konturen, versetzten Phasen-Zonen & hellen Farben
// =====================================================
(function () {
  const { registerStyle } = window.AtelierCore;

  // Frische Garten- & Bluetenpalette (Gruen, Gelb, Orange, Aprikose, Rose, Violett)
  const BOTANICA_PALETTE = [
    '#4ade80', // Wiesengrün
    '#a3e635', // Limette
    '#fde047', // Sonnenblumengelb
    '#fb923c', // Ringelblumen-Orange
    '#fdba74', // Aprikose
    '#f472b6', // Wildrose
    '#c4b5fd'  // Lavendel / Helles Violett
  ];

  // Gemeinsamer Helfer: zeichnet eine Bluetenkrone mit leichtem Schwung
  function traceBlossom(ctx, petals, radius, wobble, rng) {
    ctx.beginPath();
    const steps = petals * 2;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const isTip = i % 2 === 0;
      const r = isTip
        ? radius * (0.9 + rng() * wobble)
        : radius * (0.36 + rng() * 0.16);
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  // Gemeinsamer Helfer: zeichnet ein langgestrecktes Blatt mit Mittelrippe
  function drawLeaf(ctx, len, width, fillColor, strokeColor) {
    ctx.beginPath();
    ctx.moveTo(0, -len * 0.5);
    ctx.quadraticCurveTo(width, 0, 0, len * 0.5);
    ctx.quadraticCurveTo(-width, 0, 0, -len * 0.5);
    ctx.closePath();
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -len * 0.42);
    ctx.lineTo(0, len * 0.42);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 1.0;
    ctx.stroke();
  }

  // Helfer: 3 versetzte Zonen-Gruppen fuer volle Canvas-Abdeckung
  function createBotanicaZones(canvas, randomRange) {
    const w = canvas ? canvas.width : 1280;
    const h = canvas ? canvas.height : 720;
    return [
      [
        { x: w * 0.16, y: h * 0.30, r: 195 },
        { x: w * 0.34, y: h * 0.72, r: 185 }
      ],
      [
        { x: w * 0.52, y: h * 0.26, r: 215 },
        { x: w * 0.56, y: h * 0.68, r: 210 }
      ],
      [
        { x: w * 0.84, y: h * 0.34, r: 200 },
        { x: w * 0.79, y: h * 0.74, r: 185 }
      ]
    ];
  }

  // ---------------------------------------------------
  // 1. Wiesen-Blüten & Knospen
  // ---------------------------------------------------
  registerStyle('botanica_meadow_blossoms', {
    label: 'Botanik – Wiesen-Blüten',
    palette: BOTANICA_PALETTE,
    defaultBg: '#122019',
    baseSteps: 1700,
    onSetup(recipe, state, randomRange) {
      state.botanicaZones = createBotanicaZones(window.AtelierCore.canvas, randomRange);
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const groups = state.botanicaZones || [];
      const gIdx = progress < 0.45 ? 0 : progress < 0.8 ? 1 : 2;
      const group = groups[gIdx] || [{ x: canvas.width * 0.5, y: canvas.height * 0.5, r: 200 }];
      const anchor = group[Math.floor(h.rng() * group.length)];

      const angle = h.rng() * Math.PI * 2;
      const dist = Math.pow(h.rng(), 0.68) * anchor.r;
      const cx = Math.max(30, Math.min(canvas.width - 30, anchor.x + Math.cos(angle) * dist));
      const cy = Math.max(30, Math.min(canvas.height - 30, anchor.y + Math.sin(angle) * dist));
      const zone = h.getZoneAt(cx, cy);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(h.randomRange(-Math.PI, Math.PI));
      ctx.globalCompositeOperation = progress > 0.82 && h.rng() < 0.3 ? 'screen' : 'source-over';

      if (progress < 0.45) {
        drawLeaf(
          ctx,
          h.randomRange(68, 138),
          h.randomRange(20, 40),
          h.randomColor(0.42, zone),
          'rgba(12, 28, 20, 0.68)'
        );
      } else {
        const petals = 5 + Math.floor(h.rng() * 5);
        const r = progress < 0.8 ? h.randomRange(24, 58) : h.randomRange(14, 34);
        traceBlossom(ctx, petals, r, 0.22, h.rng);
        ctx.fillStyle = h.randomColor(progress < 0.8 ? 0.58 : 0.88, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(254, 240, 138, 0.9)';
        ctx.fill();
      }

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 2. Farn-Spiralen & Ranken
  // ---------------------------------------------------
  registerStyle('botanica_fern_spirals', {
    label: 'Botanik – Farn-Spiralen',
    palette: BOTANICA_PALETTE,
    defaultBg: '#101d1c',
    baseSteps: 1600,
    onSetup(recipe, state, randomRange) {
      state.fernRoots = Array.from({ length: 12 }, (_, i) => ({
        x: 70 + i * 102 + randomRange(-24, 24),
        y: randomRange(420, 660),
        height: randomRange(220, 420),
        lean: randomRange(-0.45, 0.45)
      }));
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const roots = state.fernRoots || [];
      const f = roots[Math.floor(h.rng() * roots.length)] || { x: 640, y: 560, height: 320, lean: 0 };
      const t = Math.min(1, progress * 1.15 + h.randomRange(-0.18, 0.18));
      const x = f.x + Math.sin(t * Math.PI) * 95 * f.lean + h.randomRange(-24, 24);
      const y = f.y - t * f.height + h.randomRange(-22, 22);
      const zone = h.getZoneAt(x, y);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(h.randomRange(-1.2, 1.2));

      if (progress < 0.72) {
        drawLeaf(
          ctx,
          h.randomRange(38, 86),
          h.randomRange(11, 24),
          h.randomColor(0.56, zone),
          'rgba(10, 25, 22, 0.7)'
        );
      } else {
        // Kleiner eingerollter Wedel-Kopf
        ctx.beginPath();
        ctx.arc(0, 0, h.randomRange(10, 24), 0, Math.PI * 1.65);
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.lineWidth = 5.2;
        ctx.stroke();
        ctx.strokeStyle = h.randomColor(0.88, zone);
        ctx.lineWidth = 2.8;
        ctx.stroke();
      }

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 3. Pusteblumen & Samenstände
  // ---------------------------------------------------
  registerStyle('botanica_seed_lanterns', {
    label: 'Botanik – Pusteblumen',
    palette: BOTANICA_PALETTE,
    defaultBg: '#171926',
    baseSteps: 1450,
    onSetup(recipe, state, randomRange) {
      state.seedHeads = [
        { x: 270 + randomRange(-40, 40), y: 290 + randomRange(-35, 35), r: 88 },
        { x: 645 + randomRange(-45, 45), y: 395 + randomRange(-35, 35), r: 108 },
        { x: 1010 + randomRange(-40, 40), y: 280 + randomRange(-35, 35), r: 92 }
      ];
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const heads = state.seedHeads || [{ x: 640, y: 360, r: 95 }];
      const head = heads[Math.floor(h.rng() * heads.length)];
      const angle = h.rng() * Math.PI * 2;
      const len = head.r * h.randomRange(0.35, 1.35);
      const ex = head.x + Math.cos(angle) * len;
      const ey = head.y + Math.sin(angle) * len;
      const zone = h.getZoneAt(ex, ey);

      ctx.save();
      ctx.globalCompositeOperation = progress > 0.7 ? 'screen' : 'source-over';
      ctx.beginPath();
      ctx.moveTo(head.x, head.y);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = h.randomColor(0.45, zone);
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ex, ey, h.randomRange(3.5, 9.5), 0, Math.PI * 2);
      ctx.fillStyle = h.randomColor(0.86, zone);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.65)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 4. Herbarium-Collage (2 Ebenen, satt gefuellt)
  // ---------------------------------------------------
  registerStyle('botanica_herbarium_collage', {
    label: 'Botanik – Herbarium-Collage',
    palette: BOTANICA_PALETTE,
    defaultBg: '#1c1821',
    baseSteps: 1650,
    onSetup(recipe, state, randomRange) {
      const cards = [];
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 5; col++) {
          cards.push({
            x: 130 + col * 255 + (row === 1 ? 55 : 0) + randomRange(-26, 26),
            y: 205 + row * 310 + randomRange(-30, 30),
            r: randomRange(42, 76),
            tilt: randomRange(-0.4, 0.4)
          });
        }
      }
      state.herbCards = cards;
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const cards = state.herbCards || [];
      const c = cards[Math.floor(h.rng() * cards.length)] || { x: 640, y: 360, r: 58, tilt: 0 };
      const cx = c.x + h.randomRange(-36, 36);
      const cy = c.y + h.randomRange(-32, 32);
      const zone = h.getZoneAt(cx, cy);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(c.tilt + h.randomRange(-0.35, 0.35));
      ctx.globalCompositeOperation = 'source-over';

      if (progress < 0.55) {
        drawLeaf(ctx, c.r * 1.6, c.r * 0.52, h.randomColor(0.46, zone), 'rgba(15, 23, 42, 0.72)');
      } else {
        traceBlossom(ctx, 6, c.r * h.randomRange(0.48, 0.85), 0.18, h.rng);
        ctx.fillStyle = h.randomColor(0.84, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.78)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.restore();
    }
  });
})();

