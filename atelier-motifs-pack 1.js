(function () {
  const { registerMotif } = window.AtelierCore;

  function buildRidge(width, height, baseY, amp, segs, randomRange) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const x = (i / segs) * width;
      const w = Math.sin(i * 0.7 + randomRange(-0.4, 0.4)) * 0.6 + randomRange(-0.5, 0.5);
      pts.push({ x, y: baseY - Math.abs(w) * amp });
    }
    return pts;
  }

  function ridgePath(ctx, pts, width, height) {
    ctx.beginPath();
    ctx.moveTo(0, height);
    for (const p of pts) ctx.lineTo(p.x, p.y);
    ctx.lineTo(width, height);
    ctx.closePath();
  }

  registerMotif('sunset_mountains', {
    label: 'Sonnenuntergang & Berge',
    zones: {
      sky: ['#ff7b54', '#ffb26b', '#ffd56b', '#9356a0', '#4a3f6b'],
      sun: ['#fff3b0', '#ffd166', '#ff9f1c'],
      farMountain: ['#5c4d7d', '#725a7a', '#8d6b8e', '#3d345b'],
      nearMountain: ['#1e1b2e', '#2b243d', '#141221', '#3b2d4a']
    },
    buildMask(maskCtx, canvas, state, randomRange) {
      const hY = canvas.height * randomRange(0.56, 0.66);
      const far = buildRidge(canvas.width, canvas.height, hY + 10, randomRange(110, 185), 14, randomRange);
      const near = buildRidge(canvas.width, canvas.height, hY + 95, randomRange(85, 150), 11, randomRange);
      state.ridgeContours = [far, near];
      maskCtx.globalCompositeOperation = 'source-over';
      maskCtx.fillStyle = '#000';
      maskCtx.fillRect(0, 0, canvas.width, canvas.height);
      maskCtx.fillStyle = '#f00';
      maskCtx.beginPath();
      maskCtx.arc(canvas.width * randomRange(0.28, 0.72), hY - randomRange(40, 120), randomRange(65, 115), 0, Math.PI * 2);
      maskCtx.fill();
      maskCtx.fillStyle = '#0f0';
      ridgePath(maskCtx, far, canvas.width, canvas.height);
      maskCtx.fill();
      maskCtx.fillStyle = '#00f';
      ridgePath(maskCtx, near, canvas.width, canvas.height);
      maskCtx.fill();
    },
    getZone(d) {
      if (d[2] > 128) return 'nearMountain';
      if (d[1] > 128) return 'farMountain';
      if (d[0] > 128) return 'sun';
      return 'sky';
    },
    paintBg(ctx, canvas) {
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#2b1e4a'); g.addColorStop(0.45, '#b84a62'); g.addColorStop(0.75, '#f79d65'); g.addColorStop(1, '#1a1423');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    },
    finishAccent(ctx, recipe, state) {
      if (recipe.style === 'turner') return;
      ctx.save();
      ctx.strokeStyle = 'rgba(15, 12, 24, 0.45)';
      ctx.lineWidth = 3;
      for (const pts of state.ridgeContours) {
        ctx.beginPath();
        pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
        ctx.stroke();
      }
      ctx.restore();
    }
  });

  registerMotif('ship_mist', {
    label: 'Segelschiff im Nebel (dunkel)',
    zones: {
      sky: ['#26303d', '#3b4859', '#6e4c4f', '#9c5a3c'],
      glow: ['#f4a261', '#e9c46a', '#d97706'],
      sea: ['#101820', '#1d2d3b', '#2b4152', '#0b1016'],
      ship: ['#090b0f', '#151921', '#232833']
    },
    buildMask(maskCtx, canvas, state, randomRange) {
      const hY = canvas.height * randomRange(0.56, 0.65);
      const gx = canvas.width * randomRange(0.35, 0.68);
      const gy = hY - randomRange(15, 70);
      const sx = canvas.width * randomRange(0.42, 0.66);
      maskCtx.globalCompositeOperation = 'source-over';
      maskCtx.fillStyle = '#000'; maskCtx.fillRect(0, 0, canvas.width, canvas.height);
      maskCtx.fillStyle = '#0f0'; maskCtx.fillRect(0, hY, canvas.width, canvas.height - hY);
      maskCtx.fillStyle = '#f00';
      maskCtx.beginPath(); maskCtx.arc(gx, gy, randomRange(95, 150), 0, Math.PI * 2); maskCtx.fill();
      maskCtx.fillRect(gx - 65, hY, 130, canvas.height - hY);
      maskCtx.fillStyle = '#00f';
      maskCtx.beginPath();
      maskCtx.moveTo(sx - 42, hY + 8); maskCtx.lineTo(sx + 46, hY + 8); maskCtx.lineTo(sx + 30, hY + 28); maskCtx.lineTo(sx - 26, hY + 28);
      maskCtx.closePath(); maskCtx.fill();
      maskCtx.beginPath();
      maskCtx.moveTo(sx - 2, hY + 6); maskCtx.lineTo(sx - 2, hY - 68); maskCtx.lineTo(sx + 28, hY - 6);
      maskCtx.closePath(); maskCtx.fill();
    },
    getZone(d) {
      if (d[2] > 128) return 'ship';
      if (d[0] > 128) return 'glow';
      if (d[1] > 128) return 'sea';
      return 'sky';
    },
    paintBg(ctx, canvas) {
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#121923'); g.addColorStop(0.46, '#362c36'); g.addColorStop(0.62, '#6d4c3d'); g.addColorStop(1, '#090d12');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  });

  registerMotif('birch_moor', {
    label: 'Birken am Moor',
    zones: {
      sky: ['#8d99ae', '#b8c4cf', '#d8c3a5', '#6c7a89'],
      moor: ['#2f3e3b', '#3d4f49', '#52655d', '#232d2b'],
      birchBark: ['#e9e5dc', '#d6d0c4', '#b8b2a6'],
      birchMark: ['#242423', '#3b3835', '#171716'],
      foliage: ['#586f5c', '#7f8f6f', '#9aa67c', '#3f5243']
    },
    buildMask(maskCtx, canvas, state, randomRange) {
      const hY = canvas.height * randomRange(0.54, 0.62);
      state.birchTrunks = Array.from({ length: 5 }, (_, i) => ({
        x: canvas.width * (0.14 + i * 0.18 + randomRange(-0.04, 0.04)),
        topY: randomRange(55, hY - 140),
        bottomY: hY + randomRange(30, 120),
        width: randomRange(16, 30),
        lean: randomRange(-24, 24)
      }));
      maskCtx.globalCompositeOperation = 'source-over';
      maskCtx.fillStyle = '#000'; maskCtx.fillRect(0, 0, canvas.width, canvas.height);
      maskCtx.fillStyle = '#0f0'; maskCtx.fillRect(0, hY, canvas.width, canvas.height - hY);
      maskCtx.fillStyle = '#0ff';
      for (const t of state.birchTrunks) {
        maskCtx.beginPath(); maskCtx.ellipse(t.x + t.lean * 0.5, t.topY + 35, 95, 65, 0, 0, Math.PI * 2); maskCtx.fill();
      }
      maskCtx.strokeStyle = '#f00'; maskCtx.lineCap = 'round';
      for (const t of state.birchTrunks) {
        maskCtx.lineWidth = t.width;
        maskCtx.beginPath();
        maskCtx.moveTo(t.x, t.bottomY);
        maskCtx.quadraticCurveTo(t.x + t.lean * 0.4, (t.bottomY + t.topY) * 0.5, t.x + t.lean, t.topY);
        maskCtx.stroke();
      }
    },
    getZone(d) {
      if (d[0] > 128) return Math.random() > 0.25 ? 'birchBark' : 'birchMark';
      if (d[1] > 128 && d[2] > 128) return 'foliage';
      if (d[1] > 128) return 'moor';
      return 'sky';
    },
    paintBg(ctx, canvas) {
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#6c7a89'); g.addColorStop(0.54, '#d8c3a5'); g.addColorStop(0.62, '#3d4f49'); g.addColorStop(1, '#1f2926');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  });
})();

