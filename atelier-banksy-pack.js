(function () {
  const { registerStyle } = window.AtelierCore;

  // Variante A: Ziegelwand mit moosigen Fugen & rotem Stencil
  registerStyle('banksy_brick', {
    label: 'Banksy – Ziegelwand & Stencil',
    palette: ['#111318', '#dc2626', '#f3f4f6', '#7c2d12', '#4b5563'],
    defaultBg: '#5c3a2e',
    baseSteps: 2100,
    onSetup(recipe, state, randomRange) {
      state.bricks = Array.from({ length: 18 }, () => ({
        x: randomRange(120, 1160),
        y: randomRange(90, 630),
        w: randomRange(130, 280),
        h: randomRange(75, 190),
        rot: randomRange(-0.12, 0.12)
      }));
    },
    step(ctx, canvas, recipe, state, progress, h) {
      ctx.globalCompositeOperation = 'source-over';
      if (progress < 0.28) {
        // Ziegel-Raster & Moos-Flecken
        const rows = 14;
        const rowH = canvas.height / rows;
        const r = state.currentStep % rows;
        const offset = (r % 2) * 48;
        ctx.fillStyle = h.rng() > 0.7 ? 'rgba(63, 98, 75, 0.16)' : 'rgba(28, 25, 23, 0.22)';
        ctx.fillRect(offset, r * rowH, canvas.width, 3);
        ctx.fillStyle = h.randomColor(0.08, h.getZoneAt(offset + 40, r * rowH));
        ctx.fillRect(h.randomRange(0, canvas.width), r * rowH + 3, h.randomRange(70, 170), rowH - 5);
        return;
      }
      const b = state.bricks[Math.floor(h.rng() * state.bricks.length)];
      const zone = h.getZoneAt(b.x, b.y);
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.rot);
      const isRedAccent = progress >= 0.65 && h.rng() < 0.55;
ctx.fillStyle = isRedAccent
  ? 'rgba(220, 38, 38, 0.28)'
  : h.randomColor(progress < 0.65 ? 0.24 : 0.2, zone);

//      ctx.fillStyle = progress < 0.65 ? h.randomColor(0.24, zone) : 'rgba(220, 38, 38, 0.28)';
      ctx.fillRect(-b.w * 0.5, -b.h * 0.5, b.w, b.h);
      ctx.strokeStyle = 'rgba(17, 19, 24, 0.65)';
      ctx.lineWidth = 2.2;
      ctx.strokeRect(-b.w * 0.5, -b.h * 0.5, b.w, b.h);
      ctx.restore();

      if (progress > 0.55 && h.rng() < 0.06) {
        const dx = h.randomRange(0, canvas.width);
        const dy = h.randomRange(0, canvas.height);
        ctx.strokeStyle = h.rng() > 0.4 ? 'rgba(220, 38, 38, 0.7)' : 'rgba(17, 19, 24, 0.7)';
        ctx.lineWidth = h.randomRange(2, 5);
        ctx.beginPath();
        ctx.moveTo(dx, dy);
        ctx.lineTo(dx + h.randomRange(-4, 4), dy + h.randomRange(50, 190));
        ctx.stroke();
      }
    }
  });

  // Variante B: Plakatwand / Paste-Up mit abgerissenen Schichten
  registerStyle('banksy_poster', {
    label: 'Banksy – Plakatwand (Paste-Up)',
    palette: ['#facc15', '#ef4444', '#111827', '#f8fafc', '#2563eb'],
    defaultBg: '#374151',
    baseSteps: 1700,
    step(ctx, canvas, recipe, state, progress, h) {
      const x = h.randomRange(60, canvas.width - 60);
      const y = h.randomRange(60, canvas.height - 60);
      const w = h.randomRange(110, 310);
      const hgt = h.randomRange(80, 230);
      const zone = h.getZoneAt(x, y);

      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.translate(x, y);
      ctx.rotate(h.randomRange(-0.08, 0.08));
      ctx.fillStyle = h.randomColor(progress > 0.75 ? 0.82 : 0.55, zone);
      ctx.beginPath();
      ctx.moveTo(-w * 0.5, -hgt * 0.5);
      ctx.lineTo(w * 0.46, -hgt * 0.42);
      ctx.lineTo(w * 0.5, hgt * 0.48);
      ctx.lineTo(-w * 0.45, hgt * 0.44);
      ctx.closePath();
      ctx.fill();

      if (progress > 0.45) {
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.55)';
        ctx.setLineDash([8, 6]);
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.restore();
    }
  });

  // Variante C: Neon-Tag & Overspray auf dunklem Beton
  registerStyle('banksy_neon_tag', {
    label: 'Banksy – Neon-Tag & Overspray',
    palette: ['#090d12', '#f43f5e', '#38bdf8', '#facc15', '#e2e8f0'],
    defaultBg: '#181c24',
    baseSteps: 2000,
    step(ctx, canvas, recipe, state, progress, h) {
      const x = h.randomRange(0, canvas.width);
      const y = h.randomRange(0, canvas.height);
      const zone = h.getZoneAt(x, y);
      ctx.globalCompositeOperation = progress < 0.6 ? 'screen' : 'source-over';
      const dots = 26;
      const spread = h.randomRange(14, 58);
      const col = h.randomColor(progress > 0.75 ? 0.45 : 0.2, zone);
      for (let i = 0; i < dots; i++) {
        const a = h.rng() * Math.PI * 2;
        const d = Math.sqrt(h.rng()) * spread;
        ctx.fillStyle = col;
        ctx.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d, 3, 3);
      }
    }
  });
})();
