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

  registerMotif('tree_river', {
    label: 'Baum am Fluss',
    zones: {
      sky: ['#cfe8f3', '#9bc4dd', '#f6e7cb', '#e8c097'],
      river: ['#2b7a9b', '#4ea8de', '#72efdd', '#1d4e6b'],
      meadow: ['#4d7c4c', '#6b9e56', '#8ab85c', '#355c37'],
      trunk: ['#5c3a21', '#3d2514', '#7a4e2d'],
      crown: ['#2d6a4f', '#40916c', '#74c69d', '#95d5b2', '#52b788']
    },
    buildMask(maskCtx, canvas, state, randomRange) {
      const hY = canvas.height * randomRange(0.45, 0.54);
      const riverCenterX = canvas.width * randomRange(0.58, 0.76);
      const riverWidth = randomRange(140, 230);
      const treeX = canvas.width * randomRange(0.22, 0.36);
      const baseY = hY + randomRange(120, 175);
      const trunkW = randomRange(32, 46);
      const crownR = randomRange(125, 175);
      state.ridgeContours = [];

      maskCtx.globalCompositeOperation = 'source-over';
      maskCtx.fillStyle = '#000';
      maskCtx.fillRect(0, 0, canvas.width, canvas.height);

      maskCtx.fillStyle = '#0f0'; // meadow
      maskCtx.fillRect(0, hY, canvas.width, canvas.height - hY);

      maskCtx.strokeStyle = '#f00'; // river
      maskCtx.lineCap = 'round';
      maskCtx.beginPath();
      maskCtx.moveTo(riverCenterX, hY);
      maskCtx.bezierCurveTo(
        riverCenterX - riverWidth * 0.6, hY + 120,
        riverCenterX + riverWidth * 0.7, hY + 210,
        riverCenterX - riverWidth * 0.25, canvas.height
      );
      maskCtx.lineWidth = riverWidth;
      maskCtx.stroke();

      maskCtx.strokeStyle = '#00f'; // trunk
      maskCtx.lineWidth = trunkW;
      maskCtx.beginPath();
      maskCtx.moveTo(treeX, baseY);
      maskCtx.quadraticCurveTo(treeX - 14, baseY - 105, treeX + 6, baseY - 210);
      maskCtx.stroke();

      maskCtx.fillStyle = '#0ff'; // crown
      const puffs = [
        { dx: 0, dy: -245, r: crownR * 0.75 },
        { dx: -crownR * 0.52, dy: -205, r: crownR * 0.58 },
        { dx: crownR * 0.55, dy: -200, r: crownR * 0.6 },
        { dx: -crownR * 0.2, dy: -295, r: crownR * 0.52 }
      ];
      for (const p of puffs) {
        maskCtx.beginPath();
        maskCtx.arc(treeX + p.dx, baseY + p.dy, p.r, 0, Math.PI * 2);
        maskCtx.fill();
      }
    },
    getZone(d) {
      if (d[1] > 128 && d[2] > 128) return 'crown';
      if (d[2] > 128) return 'trunk';
      if (d[0] > 128) return 'river';
      if (d[1] > 128) return 'meadow';
      return 'sky';
    },
    paintBg(ctx, canvas) {
      const g = ctx.createLinearGradient(0, 0, 0, canvas.height);
      g.addColorStop(0, '#9bc4dd'); g.addColorStop(0.5, '#f6e7cb'); g.addColorStop(1, '#2d6a4f');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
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
    getZone(d, rng) {
      if (d[0] > 128) return rng() > 0.25 ? 'birchBark' : 'birchMark';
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

  // Farbenfrohes Motiv: Lampions am Wasser mit Reflexionen
  registerMotif('carnival_lanterns', {
    label: 'Lampions am Wasser (farbenfroh)',
    zones: {
      sky: ['#3a0ca3', '#7209b7', '#f72585', '#4cc9f0'],
      lanterns: ['#ffbe0b', '#fb5607', '#ff006e', '#ffea00'],
      water: ['#03045e', '#0077b6', '#00b4d8', '#48cae4'],
      reflection: ['#ffbe0b', '#f72585', '#00f5d4', '#fb5607']
    },
    buildMask(maskCtx, canvas, state, randomRange) {
      const waterY = canvas.height * 0.62;
      state.ridgeContours = [];

      maskCtx.globalCompositeOperation = 'source-over';
      maskCtx.fillStyle = '#000'; // sky
      maskCtx.fillRect(0, 0, canvas.width, canvas.height);

      // Wasserzone (Gruen)
      maskCtx.fillStyle = '#0f0';
      maskCtx.fillRect(0, waterY, canvas.width, canvas.height - waterY);

      // Lampions ueber dem Wasser (Rot) & Spiegelungen darunter (Blau)
      const count = 9;
      for (let i = 0; i < count; i++) {
        const lx = canvas.width * (0.1 + i * 0.1 + randomRange(-0.02, 0.02));
        const ly = waterY - randomRange(55, 220);
        const r = randomRange(28, 56);

        maskCtx.fillStyle = '#f00';
        maskCtx.beginPath();
        maskCtx.arc(lx, ly, r, 0, Math.PI * 2);
        maskCtx.fill();

        maskCtx.fillStyle = '#00f';
        maskCtx.fillRect(lx - r * 0.65, waterY + 8, r * 1.3, canvas.height - waterY - 8);
      }
    },
    getZone(d) {
      if (d[0] > 128) return 'lanterns';
      if (d[2] > 128) return 'reflection';
      if (d[1] > 128) return 'water';
      return 'sky';
    },
    paintBg(ctx, canvas) {
      // Kraeftige Buehne statt gedecktem Grau
      const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      g.addColorStop(0, '#160b3d');
      g.addColorStop(0.45, '#7b1fa2');
      g.addColorStop(0.72, '#e91e63');
      g.addColorStop(1, '#023e8a');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    },
    finishAccent(ctx, recipe) {
      // Sanfte Lichtpunkte zum Schluss (nur im v2-Atelier)
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 18; i++) {
        const x = (i * 73 + 90) % ctx.canvas.width;
        const y = 90 + ((i * 59) % 340);
        const grad = ctx.createRadialGradient(x, y, 2, x, y, 42);
        grad.addColorStop(0, 'rgba(255, 234, 0, 0.35)');
        grad.addColorStop(1, 'rgba(255, 0, 110, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, 42, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  });
  
  
})();

