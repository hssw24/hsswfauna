// =====================================================
// HEARTS-PACK: 4 Herz-Varianten fuer Verliebte
// (Konfetti, Aura-Ringe, Konstellation & Mosaik)
// =====================================================
(function () {
  const { registerStyle } = window.AtelierCore;

  // Warme Herz-Palette mit Rose, Koralle, Rot, Aprikose, Gelb, Gruen & Violett
  const LOVE_PALETTE = [
    '#fb7185', // Korall-Rose
    '#f472b6', // Rosa
    '#f43f5e', // Kräftiges Rot-Rose
    '#fdba74', // Aprikose
    '#fde047', // Warmes Gelb
    '#c4b5fd', // Helles Violett
    '#86efac'  // Sanftes Mint-Grün als Frischkick
  ];

  // Gemeinsamer Helfer: zeichnet ein sauberes Herz zentriert um (0, 0)
  function traceHeartPath(ctx, size) {
    const s = size;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s * 0.95, -s * 0.35, -s * 0.55, -s * 1.05, 0, -s * 0.42);
    ctx.bezierCurveTo(s * 0.55, -s * 1.05, s * 0.95, -s * 0.35, 0, s * 0.35);
    ctx.closePath();
  }

  // Helfer: verteilt Ankerpunkte mit leichtem Versatz ueber die Leinwand
  function createHeartAnchors(count, canvas, randomRange) {
    const anchors = [];
    for (let i = 0; i < count; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const baseX = canvas.width * (0.16 + col * 0.22);
      const baseY = canvas.height * (0.28 + (row % 2) * 0.44);
      anchors.push({
        x: Math.max(70, Math.min(canvas.width - 70, baseX + randomRange(-75, 75))),
        y: Math.max(70, Math.min(canvas.height - 70, baseY + randomRange(-60, 60))),
        size: randomRange(42, 92),
        tilt: randomRange(-0.28, 0.28)
      });
    }
    return anchors;
  }

  // ---------------------------------------------------
  // 1. Herz-Konfetti (leicht, verspielt, 3 Phasen)
  // ---------------------------------------------------
  registerStyle('hearts_konfetti_atelier_v2', {
    label: 'Herzen – Konfetti-Schwarm v2',
    palette: LOVE_PALETTE,
    defaultBg: '#1c1220',
    baseSteps: 1750,
    onSetup(recipe, state, randomRange) {
      state.heartAnchors = createHeartAnchors(8, window.AtelierCore.canvas, randomRange);
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const anchors = state.heartAnchors || [];
      const spot = anchors[Math.floor(h.rng() * anchors.length)] || {
        x: canvas.width * 0.5,
        y: canvas.height * 0.5,
        size: 64,
        tilt: 0
      };

      const spread = progress < 0.5 ? 240 : 120;
      const cx = Math.max(24, Math.min(canvas.width - 24, spot.x + h.randomRange(-spread, spread)));
      const cy = Math.max(24, Math.min(canvas.height - 24, spot.y + h.randomRange(-spread * 0.7, spread * 0.7)));
      const zone = h.getZoneAt(cx, cy);
      const size = progress < 0.45 ? h.randomRange(16, 44) : progress < 0.8 ? h.randomRange(24, 68) : h.randomRange(10, 26);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(spot.tilt + h.randomRange(-0.45, 0.45));
      ctx.globalCompositeOperation = progress > 0.78 && h.rng() < 0.35 ? 'screen' : 'source-over';

      traceHeartPath(ctx, size);
      ctx.fillStyle = h.randomColor(progress < 0.8 ? 0.42 : 0.82, zone);
      ctx.fill();
      ctx.strokeStyle = 'rgba(28, 12, 28, 0.65)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 2. Verschachtelte Liebes-Auren (ruhig & leuchtend)
  // ---------------------------------------------------
  registerStyle('hearts_nested_aura_v2', {
    label: 'Herzen – Verschachtelte Auren v2',
    palette: LOVE_PALETTE,
    defaultBg: '#171124',
    baseSteps: 1350,//1350
    onSetup(recipe, state, randomRange) {
      state.auraCenters = [
        { x: 370 + randomRange(-50, 50), y: 365 + randomRange(-40, 40), maxSize: 215 },
        { x: 910 + randomRange(-50, 50), y: 360 + randomRange(-40, 40), maxSize: 210 }
      ];
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const centers = state.auraCenters || [{ x: 640, y: 360, maxSize: 240 }];//240
      const c = centers[Math.floor(h.rng() * centers.length)];
      const zone = h.getZoneAt(c.x, c.y);

      const ringCount = 9;
      const ringIdx = Math.floor(h.rng() * ringCount);
      const size = (c.maxSize / ringCount) * (ringIdx + 0.65) * (0.75 + progress * 0.45) * 2.6;// .65 .75 .45

      ctx.save();
      ctx.translate(c.x + h.randomRange(-14, 14), c.y + h.randomRange(-14, 14));
      ctx.rotate(h.randomRange(-0.12, 0.12));
      ctx.globalCompositeOperation = progress > 0.65 ? 'screen' : 'source-over';
//.72
      traceHeartPath(ctx, size);
      if (progress < 1.92) {
        ctx.strokeStyle = 'rgba(18, 10, 26, 0.55)';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.strokeStyle = h.randomColor(0.55, zone);
        ctx.lineWidth = 3.2;
        ctx.stroke();
      } else {
        ctx.fillStyle = h.randomColor(0.22, zone);
        ctx.fill();
      }

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 3. Herz-Konstellation (verbundene Sternbilder)
  // ---------------------------------------------------
  registerStyle('hearts_ribbon_constellation_v2', {
    label: 'Herzen – Konstellation & Ranken v2',
    palette: LOVE_PALETTE,
    defaultBg: '#12172b',
    baseSteps: 1500,
    onSetup(recipe, state, randomRange) {
      state.constellationNodes = Array.from({ length: 11 }, (_, i) => ({
        x: 110 + ((i * 112) % 1080) + randomRange(-35, 35),
        y: 140 + ((i * 137) % 440) + randomRange(-35, 35),
        size: randomRange(24, 58)
      }));
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const nodes = state.constellationNodes || [];
      if (nodes.length < 2) return;

      const a = nodes[Math.floor(h.rng() * nodes.length)];
      const b = nodes[Math.floor(h.rng() * nodes.length)];
      const zone = h.getZoneAt(a.x, a.y);

      ctx.save();
      ctx.globalCompositeOperation = progress > 0.78 ? 'screen' : 'source-over';

      // Verbindende Ranke zwischen zwei Herzen
      if (progress < 0.75) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        const midX = (a.x + b.x) * 0.5 + h.randomRange(-50, 50);
        const midY = (a.y + b.y) * 0.5 + h.randomRange(-50, 50);
        ctx.quadraticCurveTo(midX, midY, b.x, b.y);
        ctx.strokeStyle = 'rgba(253, 186, 116, 0.25)';
        ctx.lineWidth = 2.0;
        ctx.stroke();
      }

      // Herz am Knotenpunkt
      ctx.translate(a.x + h.randomRange(-12, 12), a.y + h.randomRange(-12, 12));
      ctx.rotate(h.randomRange(-0.25, 0.25));
      traceHeartPath(ctx, a.size * (0.75 + h.rng() * 0.55));
      ctx.fillStyle = h.randomColor(progress > 0.7 ? 0.85 : 0.48, zone);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 4. Hundertwasser-Herz-Mosaik (Kontur & Kacheln)
  // ---------------------------------------------------
  registerStyle('hearts_collage_mosaic_v2', {
    label: 'Herzen – Hundertwasser-Mosaik v2',
    palette: LOVE_PALETTE,
    defaultBg: '#23131d',
    baseSteps: 1650,
    onSetup(recipe, state, randomRange) {
      const tiles = [];
      const cols = 6;
      const rows = 3;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const shiftX = r % 2 === 1 ? 95 : 0;
          tiles.push({
            x: Math.max(70, Math.min(1210, 120 + c * 205 + shiftX + randomRange(-24, 24))),
            y: 150 + r * 205 + randomRange(-24, 24),
            size: randomRange(52, 88),
            tilt: randomRange(-0.22, 0.22)
          });
        }
      }
      state.mosaicHearts = tiles;
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const tiles = state.mosaicHearts || [];
      const t = tiles[Math.floor(h.rng() * tiles.length)] || { x: 640, y: 360, size: 70, tilt: 0 };
      const zone = h.getZoneAt(t.x, t.y);

      ctx.save();
      ctx.translate(t.x + h.randomRange(-16, 16), t.y + h.randomRange(-16, 16));
      ctx.rotate(t.tilt + h.randomRange(-0.08, 0.08));
      ctx.globalCompositeOperation = 'source-over';

      const s = progress < 0.5 ? t.size * h.randomRange(0.85, 1.2) : t.size * h.randomRange(0.35, 0.72);
      traceHeartPath(ctx, s);
      ctx.fillStyle = h.randomColor(progress < 0.65 ? 0.52 : 0.88, zone);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 12, 20, 0.82)';
      ctx.lineWidth = progress < 0.5 ? 2.2 : 1.5;
      ctx.stroke();

      ctx.restore();
    }
  });
})();

