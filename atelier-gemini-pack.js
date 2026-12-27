// =====================================================
// GEMINI-PACK: Farbenfroher, organischer & bizarrer Stil
// =====================================================
(function () {
  const { registerStyle } = window.AtelierCore;

  registerStyle('gemini', {
    label: 'Gemini – Prisma, Ranken & Bizarres',
    // Bewusst helle, frische Farben (Hellgruen, Gelb, Hellblau, Orange, Rosa)
    palette: [
      '#86efac', // Hellgruen / Mint
      '#fde047', // Leuchtgelb
      '#7dd3fc', // Hellblau
      '#fb923c', // Orange
      '#f472b6', // Rosa
      '#bef264', // Limette
      '#38bdf8', // Himmelblau
      '#fda4af'  // Zartes Korallrosa
    ],
    defaultBg: '#101829',
    baseSteps: 1900,

    // Erzeugt unregelmaessige Bereiche ("Inseln") fuer abwechslungsreiche Formen
    onSetup(recipe, state, randomRange) {
      const islandCount = 6;
      state.geminiIslands = Array.from({ length: islandCount }, (_, idx) => ({
        x: randomRange(140, 1140),
        y: randomRange(110, 610),
        radius: randomRange(95, 220),
        wobble: randomRange(0.25, 0.75),
        phase: idx * 1.15 + randomRange(0, Math.PI),
        // Wechsel zwischen weich-organisch und kantig-bizarr
        mode: idx % 3
      }));
    },

    step(ctx, canvas, recipe, state, progress, h) {
      const islands = state.geminiIslands || [];
      const island = islands[Math.floor(h.rng() * islands.length)] || {
        x: canvas.width * 0.5,
        y: canvas.height * 0.5,
        radius: 160,
        wobble: 0.4,
        phase: 0,
        mode: 0
      };

      // Leichte Wanderung um den Insel-Mittelpunkt, damit Bereiche verschmelzen
      const angle = h.rng() * Math.PI * 2;
      const dist = Math.pow(h.rng(), 0.72) * island.radius;
      const cx = Math.max(40, Math.min(canvas.width - 40, island.x + Math.cos(angle) * dist));
      const cy = Math.max(40, Math.min(canvas.height - 40, island.y + Math.sin(angle) * dist));

      const zone = h.getZoneAt(cx, cy);
      const isHighlight = progress > 0.78 && h.rng() < 0.28;

      ctx.save();
      ctx.globalCompositeOperation = isHighlight
        ? 'screen'
        : (h.rng() < 0.65 ? 'source-over' : 'lighter');

      ctx.translate(cx, cy);
      ctx.rotate(h.randomRange(-Math.PI, Math.PI));

      // Phase 1: Bizarre Amöben-Blasen (0% - 45%)
      if (progress < 0.45) {
        const lobes = 5 + Math.floor(h.rng() * 5);
        const baseR = h.randomRange(18, 64);
        ctx.beginPath();
        for (let i = 0; i <= lobes; i++) {
          const a = (i / lobes) * Math.PI * 2;
          const r = baseR * (0.55 + h.rng() * (0.65 + island.wobble));
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = h.randomColor(h.randomRange(0.14, 0.34), zone);
        ctx.fill();
      }
      // Phase 2: Schwingende Bänder & Ranken zwischen den Zonen (45% - 80%)
      else if (progress < 0.8) {
        const len = h.randomRange(55, 165);
        const bend = h.randomRange(-55, 55);
        ctx.beginPath();
        ctx.moveTo(-len * 0.5, 0);
        ctx.quadraticCurveTo(0, bend, len * 0.5, h.randomRange(-24, 24));
        ctx.strokeStyle = h.randomColor(h.randomRange(0.25, 0.55), zone);
        ctx.lineWidth = h.randomRange(3, 14);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      // Phase 3: Stern-/Kristall-Splitter & Funken (ab 80%)
      else {
        const spikes = 4 + Math.floor(h.rng() * 5);
        const outerR = h.randomRange(14, 42);
        const innerR = outerR * h.randomRange(0.2, 0.48);
        ctx.beginPath();
        for (let i = 0; i < spikes * 2; i++) {
          const a = (i / (spikes * 2)) * Math.PI * 2;
          const r = i % 2 === 0 ? outerR : innerR;
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = h.randomColor(h.randomRange(0.35, 0.72), zone);
        ctx.fill();
      }

      ctx.restore();
    }
  });
})();

