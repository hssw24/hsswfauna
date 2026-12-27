// =====================================================
// GEMINI-VARIANTS-PACK: 4 neue Varianten mit Konturen,
// versetzten Phasen-Zonen & Fokus auf Gruen/Gelb/Orange/
// hellem Violett, Rose und Aprikose
// =====================================================
(function () {
  const { registerStyle } = window.AtelierCore;

  // Gemeinsamer Helfer: erzeugt fuer jede Phase (0, 1, 2) eigene,
  // versetzte Zonen-Inseln, damit die Leinwand breit bespielt wird.
  function createStaggeredPhaseZones(randomRange) {
    const anchors = [
      // Phase 1 (0% - 45%): eher links & oben-mittig
      [
        { x: 220, y: 190, r: 170 },
        { x: 460, y: 310, r: 195 },
        { x: 290, y: 520, r: 165 }
      ],
      // Phase 2 (45% - 80%): quer ueber die Mitte & Gegenbereiche
      [
        { x: 560, y: 180, r: 185 },
        { x: 740, y: 420, r: 210 },
        { x: 430, y: 560, r: 175 }
      ],
      // Phase 3 (80% - 100%): rechts & Akzent-Ecken
      [
        { x: 960, y: 210, r: 190 },
        { x: 1030, y: 510, r: 185 },
        { x: 790, y: 170, r: 155 }
      ]
    ];

    return anchors.map((group) =>
      group.map((a) => ({
        x: Math.max(90, Math.min(1190, a.x + randomRange(-85, 85))),
        y: Math.max(75, Math.min(645, a.y + randomRange(-65, 65))),
        radius: a.r * randomRange(0.82, 1.22),
        wobble: randomRange(0.3, 0.85)
      }))
    );
  }

  // Gemeinsamer Helfer: waehlt aus den 3 Phasen-Gruppen die passende Zone
  function pickPhaseZone(zonesByPhase, progress, rng, randomRange, canvas) {
    const phaseIdx = progress < 0.45 ? 0 : progress < 0.8 ? 1 : 2;
    const list = (zonesByPhase && zonesByPhase[phaseIdx]) || [];
    const anchor = list[Math.floor(rng() * list.length)] || {
      x: canvas.width * 0.5,
      y: canvas.height * 0.5,
      radius: 170,
      wobble: 0.5
    };

    const angle = rng() * Math.PI * 2;
    const dist = Math.pow(rng(), 0.72) * anchor.radius;
    const x = Math.max(36, Math.min(canvas.width - 36, anchor.x + Math.cos(angle) * dist));
    const y = Math.max(36, Math.min(canvas.height - 36, anchor.y + Math.sin(angle) * dist));
    return { x, y, wobble: anchor.wobble, phaseIdx };
  }

  // ---------------------------------------------------
  // 1. Botanische Inseln (Gruen, Gelb, Aprikose + Tinte)
  // ---------------------------------------------------
  registerStyle('gemini_botanica', {
    label: 'Gemini – Botanische Inseln',
    palette: [
      '#4ade80', // Gruen
      '#a3e635', // Limette
      '#facc15', // Gelb
      '#fb923c', // Orange
      '#fdba74', // Aprikose
      '#f472b6', // Rose
      '#c4b5fd'  // Helles Violett
    ],
    defaultBg: '#101d19',
    baseSteps: 2000,
    onSetup(recipe, state, randomRange) {
      state.geminiBotanicaZones = createStaggeredPhaseZones(randomRange);
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const spot = pickPhaseZone(state.geminiBotanicaZones, progress, h.rng, h.randomRange, canvas);
      const zone = h.getZoneAt(spot.x, spot.y);

      ctx.save();
      ctx.translate(spot.x, spot.y);
      ctx.rotate(h.randomRange(-Math.PI, Math.PI));
      ctx.globalCompositeOperation = 'source-over';

      if (progress < 0.45) {
        // Weiche Blatt-/Amöben-Inseln mit dunkler Kontur
        const lobes = 6 + Math.floor(h.rng() * 4);
        const baseR = h.randomRange(24, 68);
        ctx.beginPath();
        for (let i = 0; i <= lobes; i++) {
          const a = (i / lobes) * Math.PI * 2;
          const r = baseR * (0.62 + h.rng() * (0.55 + spot.wobble * 0.4));
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = h.randomColor(h.randomRange(0.28, 0.56), zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(13, 27, 22, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      } else if (progress < 0.8) {
        // Geschwungene Ranken mit Aprikose/Gelb/Gruen
        const len = h.randomRange(70, 175);
        const arch = h.randomRange(-65, 65);
        ctx.beginPath();
        ctx.moveTo(-len * 0.5, 0);
        ctx.quadraticCurveTo(0, arch, len * 0.5, h.randomRange(-20, 20));
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)';
        ctx.lineWidth = h.randomRange(6, 15);
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.strokeStyle = h.randomColor(h.randomRange(0.55, 0.82), zone);
        ctx.lineWidth = h.randomRange(3, 9);
        ctx.stroke();
      } else {
        // Blüten-Splitter & Samenpunkte
        const r = h.randomRange(8, 22);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fillStyle = h.randomColor(0.85, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(17, 24, 39, 0.72)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 2. Prisma-Bänder & Funken (Violett, Rose, Gelb, Orange)
  // ---------------------------------------------------
  registerStyle('gemini_prism_ribbon', {
    label: 'Gemini – Prisma-Bänder',
    palette: [
      '#c4b5fd', // Helles Violett
      '#f9a8d4', // Rose
      '#fb923c', // Orange
      '#fdba74', // Aprikose
      '#fde047', // Gelb
      '#86efac'  // Gruen
    ],
    defaultBg: '#161126',
    baseSteps: 1900,
    onSetup(recipe, state, randomRange) {
      state.geminiRibbonZones = createStaggeredPhaseZones(randomRange);
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const spot = pickPhaseZone(state.geminiRibbonZones, progress, h.rng, h.randomRange, canvas);
      const zone = h.getZoneAt(spot.x, spot.y);

      ctx.save();
      ctx.translate(spot.x, spot.y);
      ctx.rotate(h.randomRange(-0.85, 0.85));
      ctx.globalCompositeOperation = progress > 0.75 ? 'screen' : 'source-over';

      if (progress < 0.45) {
        const w = h.randomRange(50, 140);
        const hgt = h.randomRange(24, 64);
        ctx.fillStyle = h.randomColor(0.36, zone);
        ctx.fillRect(-w * 0.5, -hgt * 0.5, w, hgt);
        ctx.strokeStyle = 'rgba(24, 16, 48, 0.65)';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(-w * 0.5, -hgt * 0.5, w, hgt);
      } else if (progress < 0.8) {
        const span = h.randomRange(90, 220);
        ctx.beginPath();
        ctx.moveTo(-span * 0.5, h.randomRange(-18, 18));
        ctx.bezierCurveTo(-span * 0.18, -70, span * 0.18, 70, span * 0.5, h.randomRange(-18, 18));
        ctx.strokeStyle = 'rgba(18, 12, 36, 0.55)';
        ctx.lineWidth = 12;
        ctx.stroke();

        ctx.strokeStyle = h.randomColor(0.68, zone);
        ctx.lineWidth = 6.5;
        ctx.stroke();
      } else {
        const pts = 5;
        ctx.beginPath();
        for (let i = 0; i < pts * 2; i++) {
          const a = (i / (pts * 2)) * Math.PI * 2;
          const r = i % 2 === 0 ? h.randomRange(16, 36) : 7;
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = h.randomColor(0.75, zone);
        ctx.fill();
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.7)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 3. Bizarre Splitter-Architektur (scharfe Kanten + Kontur)
  // ---------------------------------------------------
  registerStyle('gemini_bizarre_shards', {
    label: 'Gemini – Bizarre Splitter',
    palette: [
      '#fde047', // Gelb
      '#f97316', // Kraeftiges Orange
      '#4ade80', // Gruen
      '#a78bfa', // Helles Violett
      '#fda4af', // Rose
      '#fed7aa'  // Aprikose
    ],
    defaultBg: '#19141d',
    baseSteps: 1850,
    onSetup(recipe, state, randomRange) {
      state.geminiShardZones = createStaggeredPhaseZones(randomRange);
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const spot = pickPhaseZone(state.geminiShardZones, progress, h.rng, h.randomRange, canvas);
      const zone = h.getZoneAt(spot.x, spot.y);

      ctx.save();
      ctx.translate(spot.x, spot.y);
      ctx.rotate(h.randomRange(-Math.PI, Math.PI));
      ctx.globalCompositeOperation = 'source-over';

      const sides = progress < 0.45 ? 4 : progress < 0.8 ? 6 : 3;
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const a = (i / sides) * Math.PI * 2 + h.randomRange(-0.25, 0.25);
        const r = h.randomRange(18, progress < 0.45 ? 78 : 48);
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      ctx.fillStyle = h.randomColor(progress < 0.8 ? 0.34 : 0.72, zone);
      ctx.fill();
      ctx.strokeStyle = h.rng() > 0.35 ? 'rgba(10, 12, 18, 0.78)' : 'rgba(59, 7, 100, 0.65)';
      ctx.lineWidth = progress < 0.45 ? 2.2 : 1.5;
      ctx.stroke();

      ctx.restore();
    }
  });

  // ---------------------------------------------------
  // 4. Highlight: Leucht-Koronen (Collage + Lichthof)
  // ---------------------------------------------------
  registerStyle('gemini_halo_atelier', {
    label: 'Gemini – Leucht-Koronen (Highlight)',
    palette: [
      '#bef264', // Gruen-Gelb
      '#fde047', // Gelb
      '#fb923c', // Orange
      '#fdba74', // Aprikose
      '#f9a8d4', // Rose
      '#ddd6fe'  // Helles Violett
    ],
    defaultBg: '#121521',
    baseSteps: 2100,
    onSetup(recipe, state, randomRange) {
      state.geminiHaloZones = createStaggeredPhaseZones(randomRange);
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const spot = pickPhaseZone(state.geminiHaloZones, progress, h.rng, h.randomRange, canvas);
      const zone = h.getZoneAt(spot.x, spot.y);
      const r = h.randomRange(18, 56);

      // Sanfter Lichthof hinter der Form (nur in den ersten 80 %)
      if (progress < 0.8) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const grad = ctx.createRadialGradient(spot.x, spot.y, r * 0.15, spot.x, spot.y, r * 1.65);
        grad.addColorStop(0, h.randomColor(0.22, zone));
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(spot.x, spot.y, r * 1.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Eigentliche Form mit dunkler Kontur fuer Klarheit
      ctx.save();
      ctx.translate(spot.x, spot.y);
      ctx.rotate(h.randomRange(-Math.PI, Math.PI));
      ctx.globalCompositeOperation = 'source-over';

      ctx.beginPath();
      const lobes = 5;
      for (let i = 0; i <= lobes; i++) {
        const a = (i / lobes) * Math.PI * 2;
        const rad = r * (0.65 + h.rng() * 0.55);
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();

      ctx.fillStyle = h.randomColor(progress > 0.78 ? 0.78 : 0.42, zone);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.restore();
    }
  });
})();

