(function () {
  const { registerStyle } = window.AtelierCore;

  registerStyle('molekuel', {
    label: 'Pop-Molekül (Licht & Knoten)',
    palette: ['#ff2a85', '#ff6b35', '#00f5d4', '#00bbf9', '#fee440', '#9b5de5', '#22c55e'],
    defaultBg: '#12091f',
    baseSteps: 1200,
    step(ctx, canvas, recipe, state, progress, h) {
      const x = h.randomRange(40, canvas.width - 40);
      const y = h.randomRange(40, canvas.height - 40);
      const zone = h.getZoneAt(x, y);

      if (recipe.engine === 'v1') {
        ctx.globalCompositeOperation = h.rng() > 0.25 ? 'screen' : 'lighter';
        const r = h.randomRange(10, 48);
        for (let i = state.nodes.length - 1; i >= Math.max(0, state.nodes.length - 18); i--) {
          const o = state.nodes[i];
          if (Math.hypot(x - o.x, y - o.y) < 240 && h.rng() > 0.35) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = h.randomColor(h.randomRange(0.25, 0.7));
            ctx.lineWidth = h.randomRange(4, 18);
            ctx.lineCap = 'round';
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = h.randomColor(h.randomRange(0.35, 0.85));
        ctx.fill();
        state.nodes.push({ x, y });
        if (state.nodes.length > 180) state.nodes.shift();
        return;
      }

      const r = (zone === 'sun' || zone === 'crown' || zone === 'glow' || zone === 'lanterns')
        ? h.randomRange(18, 46)
        : h.randomRange(10, 38);

      // Deutlich weniger Abdunkeln: seltenes multiply und sanfterer Schleier
      ctx.globalCompositeOperation = progress < 0.72
        ? (h.rng() > 0.45 ? 'screen' : 'source-over')
        : (h.rng() > 0.85 ? 'multiply' : 'source-over');

      if (progress > 0.62 && state.currentStep % 90 === 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'rgba(24, 18, 46, 0.015)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      }


/*
      const r = (zone === 'sun' || zone === 'crown' || zone === 'glow') ? h.randomRange(18, 46) : h.randomRange(10, 38);
      ctx.globalCompositeOperation = progress < 0.65 ? (h.rng() > 0.55 ? 'screen' : 'source-over') : (h.rng() > 0.3 ? 'source-over' : 'multiply');
      if (progress > 0.55 && state.currentStep % 45 === 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'rgba(14, 12, 28, 0.06)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.restore();
      }*/
      for (let i = state.nodes.length - 1; i >= Math.max(0, state.nodes.length - 6); i--) {
        const o = state.nodes[i];
        if (Math.hypot(x - o.x, y - o.y) < 190 && h.rng() > 0.5) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(o.x, o.y);
          ctx.strokeStyle = h.randomColor(progress < 0.7 ? 0.22 : 0.35, zone);
          ctx.lineWidth = h.randomRange(2, 7);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = h.randomColor(progress < 0.75 ? h.randomRange(0.18, 0.45) : h.randomRange(0.25, 0.55), zone);
      ctx.fill();
      state.nodes.push({ x, y });
      if (state.nodes.length > 140) state.nodes.shift();
    }
  });

  registerStyle('vangogh', {
    label: 'Van Gogh (Wirbelnde Striche)',
    palette: ['#1d3557', '#264653', '#457b9d', '#f4a261', '#e9c46a', '#f1faee', '#e76f51'],
    defaultBg: '#101d32',
    baseSteps: 2800,
    onSetup(recipe, state, randomRange) {
      state.vortices = Array.from({ length: 5 }, () => ({
        x: randomRange(190, 1090),
        y: randomRange(110, 610),
        strength: randomRange(0.6, 1.4) * (Math.random() > 0.5 ? 1 : -1),
        radius: randomRange(180, 420)
      }));
    },
    step(ctx, canvas, recipe, state, progress, h) {
      const x = h.randomRange(0, canvas.width);
      const y = h.randomRange(0, canvas.height);
      const zone = h.getZoneAt(x, y);
      let angle = (Math.sin(x * 0.005) + Math.cos(y * 0.005)) * Math.PI;
      if (recipe.engine === 'v2') {
        let vx = Math.cos(y * 0.004) * 0.4;
        let vy = Math.sin(x * 0.004) * 0.4;
        if (zone === 'farMountain' || zone === 'nearMountain') { vx += 0.35; vy -= 0.12; }
        else if (zone === 'river' || zone === 'sea' || zone === 'moor') { vx += 0.12; vy += 0.45; }
        else if (zone === 'birchBark' || zone === 'birchMark') { vx *= 0.15; vy = -1.2; }
        for (const v of state.vortices) {
          const dx = x - v.x;
          const dy = y - v.y;
          const dist = Math.hypot(dx, dy) + 1;
          if (dist < v.radius) {
            const f = 1 - dist / v.radius;
            vx += (-dy / dist) * v.strength * f * 2.2;
            vy += (dx / dist) * v.strength * f * 2.2;
          }
        }
        angle = Math.atan2(vy, vx);
      }
      const isFinish = recipe.engine === 'v2' && progress > 0.82;
      const len = isFinish ? h.randomRange(12, 26) : h.randomRange(24, 68);
      const width = isFinish ? h.randomRange(2, 5) : h.randomRange(5, 13);
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = h.randomColor(isFinish ? 0.72 : 0.45, zone);
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-len / 2, 0);
      ctx.quadraticCurveTo(0, h.randomRange(-6, 6), len / 2, 0);
      ctx.stroke();
      ctx.restore();
    }
  });

  registerStyle('monet', {
    label: 'Monet (Licht-Tupfer)',
    palette: ['#a8dadc', '#457b9d', '#f1faee', '#e5989b', '#b5838d', '#84a98c', '#f4e4ba'],
    defaultBg: '#e8eef2',
    baseSteps: 3500,
    step(ctx, canvas, recipe, state, progress, h) {
      const x = h.randomRange(0, canvas.width);
      const y = h.randomRange(0, canvas.height);
      const zone = h.getZoneAt(x, y);
      ctx.globalCompositeOperation = 'source-over';
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(h.randomRange(-0.4, 0.4));
      ctx.fillStyle = h.randomColor(h.randomRange(0.18, 0.55), zone);
      ctx.beginPath();
      ctx.ellipse(0, 0, h.randomRange(6, 28), h.randomRange(4, 14), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });

  registerStyle('klimt', {
    label: 'Klimt (Gold & Geometrie)',
    palette: ['#d4af37', '#f5d061', '#8a5a00', '#1c1917', '#b91c1c', '#0f766e', '#fef08a'],
    defaultBg: '#1b1610',
    baseSteps: 1200,
    step(ctx, canvas, recipe, state, progress, h) {
      const x = h.randomRange(0, canvas.width);
      const y = h.randomRange(0, canvas.height);
      const zone = h.getZoneAt(x, y);
      const size = h.randomRange(14, 70);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = h.randomColor(h.randomRange(0.4, 0.95), zone);
      if (h.rng() > 0.45) {
        ctx.fillRect(x, y, size, size);
        ctx.strokeStyle = '#f5d061';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 3, y + 3, size - 6, size - 6);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#1c1917';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
  });

  registerStyle('hundertwasser', {
    label: 'Hundertwasser (Organische Bögen)',
    palette: ['#2a9d8f', '#e76f51', '#e9c46a', '#264653', '#d62828', '#3a86ff', '#8338ec'],
    defaultBg: '#f4f1ea',
    baseSteps: 1200,
    step(ctx, canvas, recipe, state, progress, h) {
      const x = h.randomRange(0, canvas.width);
      const y = h.randomRange(0, canvas.height);
      const zone = h.getZoneAt(x, y);
      const radius = h.randomRange(16, 90);
      const rings = Math.floor(h.randomRange(2, 5));
      ctx.globalCompositeOperation = 'source-over';
      for (let r = rings; r > 0; r--) {
        ctx.beginPath();
        ctx.ellipse(
          x + h.randomRange(-3, 3),
          y + h.randomRange(-3, 3),
          (radius / rings) * r,
          (radius / rings) * r * h.randomRange(0.75, 1.15),
          h.randomRange(0, Math.PI),
          0,
          Math.PI * 2
        );
        ctx.fillStyle = h.randomColor(0.85, zone);
        ctx.fill();
        ctx.strokeStyle = '#1d1e22';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
  });

  registerStyle('picasso', {
    label: 'Picasso (Kubistische Facetten)',
    palette: ['#e63946', '#f4a261', '#1d3557', '#f1faee', '#2a9d8f', '#111827', '#e9c46a'],
    defaultBg: '#e7dfd3',
    baseSteps: 1200,
    step(ctx, canvas, recipe, state, progress, h) {
      const cx = h.randomRange(40, canvas.width - 40);
      const cy = h.randomRange(40, canvas.height - 40);
      const zone = h.getZoneAt(cx, cy);
      const sides = h.rng() > 0.5 ? 3 : 4;
      const size = h.randomRange(22, 85);
      const baseAngle = h.randomRange(0, Math.PI * 2);
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const a = baseAngle + (i / sides) * Math.PI * 2 + h.randomRange(-0.35, 0.35);
        const r = size * h.randomRange(0.55, 1.15);
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = h.randomColor(progress > 0.7 ? 0.85 : 0.6, zone);
      ctx.fill();
      ctx.strokeStyle = 'rgba(17, 24, 39, 0.65)';
      ctx.lineWidth = progress > 0.8 ? 2.6 : 1.5;
      ctx.stroke();
      ctx.restore();
    }
  });

  registerStyle('turner', {
    label: 'Turner (Licht, Dunst & Glühen)',
    palette: ['#e9c46a', '#e76f51', '#9b4d3a', '#4a5568', '#2d3748', '#1a202c', '#7c6f64'],
    defaultBg: '#1e242b',
    baseSteps: 3500,
    step(ctx, canvas, recipe, state, progress, h) {
      const x = h.randomRange(0, canvas.width);
      const y = h.randomRange(0, canvas.height);
      const zone = h.getZoneAt(x, y);
      ctx.globalCompositeOperation = progress < 0.45 && zone === 'glow' ? 'screen' : 'source-over';
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(zone === 'sea' ? h.randomRange(-0.06, 0.06) : h.randomRange(-0.3, 0.3));
      ctx.fillStyle = h.randomColor(zone === 'ship' ? h.randomRange(0.45, 0.85) : h.randomRange(0.06, 0.22), zone);
      ctx.beginPath();
      ctx.ellipse(0, 0, zone === 'sea' ? h.randomRange(45, 135) : h.randomRange(35, 105), zone === 'sea' ? h.randomRange(5, 15) : h.randomRange(16, 52), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  });

  registerStyle('worpswede', {
    label: 'Worpswede / Modersohn-Becker',
    palette: ['#4a3b2c', '#7f5539', '#b08968', '#586f5c', '#8a9a7b', '#d4a373', '#2f3e46'],
    defaultBg: '#3b3229',
    baseSteps: 1200,
    step(ctx, canvas, recipe, state, progress, h) {
      const x = h.randomRange(0, canvas.width);
      const y = h.randomRange(0, canvas.height);
      const zone = h.getZoneAt(x, y);
      ctx.globalCompositeOperation = 'source-over';
      ctx.save();
      ctx.translate(x, y);
      if (zone === 'birchBark' || zone === 'birchMark') {
        ctx.fillStyle = h.randomColor(progress > 0.65 ? 0.92 : 0.7, zone);
        ctx.fillRect(-h.randomRange(5, 13), -h.randomRange(12, 32), h.randomRange(10, 26), h.randomRange(24, 65));
      } else {
        ctx.rotate(h.randomRange(-0.22, 0.22));
        ctx.fillStyle = h.randomColor(progress > 0.7 ? 0.75 : 0.45, zone);
        ctx.beginPath();
        ctx.ellipse(0, 0, zone === 'moor' ? h.randomRange(35, 110) : h.randomRange(24, 78), zone === 'moor' ? h.randomRange(8, 22) : h.randomRange(16, 46), 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  });
  
registerStyle('banksy', {
  label: 'Banksy-Vibe (Beton, Spray & Tropfen)',
  palette: ['#111318', '#e5e7eb', '#dc2626', '#4b5563', '#f59e0b'],
  defaultBg: '#6b7280',
  baseSteps: 1800,
  step(ctx, canvas, recipe, state, progress, h) {
    const x = h.randomRange(0, canvas.width);
    const y = h.randomRange(0, canvas.height);
    const zone = h.getZoneAt(x, y);

    ctx.globalCompositeOperation = 'source-over';

    // 1. Sprühnebel-Wolke
    const dots = recipe.engine === 'v1' ? 28 : 18;
    const spread = h.randomRange(14, 42);
    const color = h.randomColor(progress > 0.7 ? 0.35 : 0.16, zone);

    for (let i = 0; i < dots; i++) {
      const angle = h.rng() * Math.PI * 2;
      const dist = Math.sqrt(h.rng()) * spread;
      const px = x + Math.cos(angle) * dist;
      const py = y + Math.sin(angle) * dist;
      ctx.fillStyle = color;
      ctx.fillRect(px, py, 2.2, 2.2);
    }

    // 2. Gelegentlicher Farbläufer (Drip) im v2-Modus
    if (recipe.engine === 'v2' && progress > 0.35 && h.rng() < 0.03) {
      const dropLen = h.randomRange(35, 130);
      ctx.strokeStyle = h.randomColor(0.55, zone);
      ctx.lineWidth = h.randomRange(1.5, 4);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + h.randomRange(-2, 2), y + dropLen);
      ctx.stroke();
    }
  }
});

  registerStyle('banksy2', {
    label: 'Banksy-Vibe 2 (Mauer, Stencil & Drips)',
    palette: ['#0d1015', '#f3f4f6', '#dc2626', '#374151', '#f59e0b'],
    defaultBg: '#4b5563',
    baseSteps: 2200,
    onSetup(recipe, state, randomRange) {
      // Grobe Beton-Risse & Stencil-Anker fuer diesen Seed vorbereiten
      state.wallCracks = Array.from({ length: 9 }, () => ({
        x: randomRange(80, 1200),
        y: randomRange(60, 660),
        len: randomRange(110, 340),
        angle: randomRange(-0.6, 0.6)
      }));
      state.stencilBlocks = Array.from({ length: 7 }, () => ({
        x: randomRange(140, 1140),
        y: randomRange(110, 610),
        w: randomRange(110, 290),
        h: randomRange(70, 210),
        rot: randomRange(-0.22, 0.22)
      }));
    },
    step(ctx, canvas, recipe, state, progress, h) {
      ctx.globalCompositeOperation = 'source-over';

      // Phase 1: Beton-Korn & Risse (0 - 22 %)
      if (progress < 0.22) {
        const x = h.randomRange(0, canvas.width);
        const y = h.randomRange(0, canvas.height);
        ctx.fillStyle = h.rng() > 0.5 ? 'rgba(229,231,235,0.08)' : 'rgba(17,24,39,0.11)';
        ctx.fillRect(x, y, h.randomRange(20, 95), h.randomRange(12, 55));

        if (state.currentStep % 18 === 0 && state.wallCracks.length) {
          const c = state.wallCracks[state.currentStep % state.wallCracks.length];
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(c.x, c.y);
          ctx.lineTo(c.x + Math.cos(c.angle) * c.len * 0.5, c.y + Math.sin(c.angle) * c.len * 0.5 + h.randomRange(-14, 14));
          ctx.lineTo(c.x + Math.cos(c.angle) * c.len, c.y + Math.sin(c.angle) * c.len);
          ctx.stroke();
        }
        return;
      }

      // Phase 2: Mehrlagige Stencil-Bloecke (22 - 58 %)
      if (progress < 0.58) {
        const b = state.stencilBlocks[Math.floor(h.rng() * state.stencilBlocks.length)];
        const zone = h.getZoneAt(b.x, b.y);
        const shiftX = recipe.engine === 'v1' ? h.randomRange(-28, 28) : h.randomRange(-10, 10);
        const shiftY = recipe.engine === 'v1' ? h.randomRange(-28, 28) : h.randomRange(-10, 10);

        ctx.save();
        ctx.translate(b.x + shiftX, b.y + shiftY);
        ctx.rotate(b.rot);
        ctx.fillStyle = h.randomColor(0.24, zone);
        ctx.beginPath();
        ctx.moveTo(-b.w * 0.5, -b.h * 0.35);
        ctx.lineTo(b.w * 0.45, -b.h * 0.5);
        ctx.lineTo(b.w * 0.5, b.h * 0.45);
        ctx.lineTo(-b.w * 0.4, b.h * 0.35);
        ctx.closePath();
        ctx.fill();

        // Harte Schablonen-Kante
        ctx.strokeStyle = 'rgba(13, 16, 21, 0.55)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
        return;
      }

      // Phase 3: Spray-Wolken + kraeftige Kontraste + Drips (58 - 88 %)
      const x = h.randomRange(0, canvas.width);
      const y = h.randomRange(0, canvas.height);
      const zone = h.getZoneAt(x, y);
      const isAccent = h.rng() < 0.28;
      const sprayColor = isAccent
        ? (h.rng() > 0.35 ? 'rgba(220, 38, 38, 0.42)' : 'rgba(13, 16, 21, 0.55)')
        : h.randomColor(0.28, zone);

      const dots = recipe.engine === 'v1' ? 42 : 30;
      const spread = h.randomRange(16, 54);
      for (let i = 0; i < dots; i++) {
        const a = h.rng() * Math.PI * 2;
        const d = Math.sqrt(h.rng()) * spread;
        ctx.fillStyle = sprayColor;
        ctx.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d, 3.2, 3.2);
      }

      if (h.rng() < 0.065) {
        const dropLen = h.randomRange(65, 220);
        ctx.strokeStyle = isAccent ? 'rgba(220, 38, 38, 0.72)' : 'rgba(13, 16, 21, 0.68)';
        ctx.lineWidth = h.randomRange(2, 6);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + h.randomRange(-5, 5), y + dropLen * 0.5, x + h.randomRange(-3, 3), y + dropLen);
        ctx.stroke();
      }

      // Phase 4: Overspray & Rahmen-Finish (ab 88 %)
      if (progress >= 0.88 && state.currentStep % 12 === 0) {
        const grad = ctx.createRadialGradient(
          canvas.width * 0.5, canvas.height * 0.5, canvas.width * 0.28,
          canvas.width * 0.5, canvas.height * 0.5, canvas.width * 0.65
        );
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, 'rgba(10,12,16,0.14)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  });

})();

