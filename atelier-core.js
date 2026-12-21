// =====================================================
// 1. ZENTRALER VARIABLEN-BLOCK
// =====================================================
const canvas = document.getElementById('artCanvas');
const ctx = canvas.getContext('2d');

const maskCanvas = document.createElement('canvas');
maskCanvas.width = canvas.width;
maskCanvas.height = canvas.height;
const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true });

const ui = {
  engine: document.getElementById('engineSelect'),
  style: document.getElementById('styleSelect'),
  motif: document.getElementById('motifSelect'),
  bgMode: document.getElementById('bgModeSelect'),
  duration: document.getElementById('durationRange'),
  durationLabel: document.getElementById('durationLabel'),
  speed: document.getElementById('speedSelect'),
  motifWeight: document.getElementById('motifWeightRange'),
  motifWeightLabel: document.getElementById('motifWeightLabel'),
  density: document.getElementById('densityRange'),
  densityLabel: document.getElementById('densityLabel'),
  contrast: document.getElementById('contrastRange'),
  contrastLabel: document.getElementById('contrastLabel'),
  seed: document.getElementById('seedInput'),
  randomSeedBtn: document.getElementById('randomSeedBtn'),
  startBtn: document.getElementById('startBtn'),
  pauseBtn: document.getElementById('pauseBtn'),
  saveBtn: document.getElementById('saveBtn'),
  shareLinkBtn: document.getElementById('shareLinkBtn'),
  sharePngBtn: document.getElementById('sharePngBtn'),
  status: document.getElementById('statusText'),
  progressFill: document.getElementById('progressFill'),
  percentText: document.getElementById('percentText')
};

window.ATELIER_STYLES = window.ATELIER_STYLES || {};
window.ATELIER_MOTIFS = window.ATELIER_MOTIFS || {};

let activeRecipe = {
  engine: 'v2',
  style: 'molekuel',
  motif: 'none',
  bgMode: 'auto',
  duration: 3,
  motifWeight: 0.9,
  density: 1.0,
  contrast: 1.0,
  seed: 20261221
};

let isRunning = false;
let isPaused = false;
let animationId = null;
let rng = Math.random;
let totalSteps = 1200;
let currentStep = 0;
let lastTimestamp = 0;
let targetDurationMs = 3 * 60 * 1000;
let stepAccumulator = 0;
let finishAccentDone = false;

const state = {
  nodes: [],
  vortices: [],
  ridgeContours: [],
  birchTrunks: [],
  currentStep: 0,
  totalSteps: 1200
};

// =====================================================
// 2. PLUGIN-REGISTRIERUNG & PRNG
// =====================================================
function createMulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomRange(min, max) {
  return rng() * (max - min) + min;
}

function pickFrom(list, alpha = 1) {
  const hex = list[Math.floor(rng() * list.length)];
  const finalAlpha = Math.max(0.02, Math.min(1, alpha * activeRecipe.contrast));
  if (finalAlpha >= 1) return hex;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${finalAlpha.toFixed(3)})`;
}

function getZoneAt(x, y) {
  if (activeRecipe.engine !== 'v2' || activeRecipe.motif === 'none') return null;
  const motif = window.ATELIER_MOTIFS[activeRecipe.motif];
  if (!motif || typeof motif.getZone !== 'function') return null;
  const px = Math.max(0, Math.min(maskCanvas.width - 1, Math.floor(x)));
  const py = Math.max(0, Math.min(maskCanvas.height - 1, Math.floor(y)));
  const d = maskCtx.getImageData(px, py, 1, 1).data;
  return motif.getZone(d, rng);
}

function randomColor(alpha = 1, zone = null) {
  const styleDef = window.ATELIER_STYLES[activeRecipe.style];
  const palette = styleDef ? styleDef.palette : ['#38bdf8', '#f472b6'];
  if (activeRecipe.engine === 'v2' && activeRecipe.motif !== 'none') {
    const motifDef = window.ATELIER_MOTIFS[activeRecipe.motif];
    const zoneColors = motifDef && motifDef.zones && motifDef.zones[zone];
    if (zoneColors && rng() < activeRecipe.motifWeight) {
      return pickFrom(zoneColors, alpha);
    }
  }
  return pickFrom(palette, alpha);
}

window.AtelierCore = {
  canvas,
  ctx,
  maskCanvas,
  maskCtx,
  state,
  randomRange,
  randomColor,
  getZoneAt,
  registerStyle(id, def) {
    window.ATELIER_STYLES[id] = def;
    if (ui.style && ![...ui.style.options].some((o) => o.value === id)) {
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = def.label || id;
      ui.style.appendChild(opt);
    }
  },
  registerMotif(id, def) {
    window.ATELIER_MOTIFS[id] = def;
    if (ui.motif && ![...ui.motif.options].some((o) => o.value === id)) {
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = def.label || id;
      ui.motif.appendChild(opt);
    }
  }
};

// =====================================================
// 3. AUFBAU, LOOP & TEILEN
// =====================================================
function readCurrentUiRecipe() {
  return {
    engine: ui.engine.value,
    style: ui.style.value,
    motif: ui.motif.value,
    bgMode: ui.bgMode.value,
    duration: parseInt(ui.duration.value, 10) || 3,
    motifWeight: parseFloat(ui.motifWeight.value),
    density: parseFloat(ui.density.value),
    contrast: parseFloat(ui.contrast.value),
    seed: parseInt(ui.seed.value, 10) || 1
  };
}

function buildShareUrl() {
  // Teilt den aktiven Lauf (falls bereits gestartet), sonst die aktuelle UI-Auswahl
  const r = currentStep > 0 ? activeRecipe : readCurrentUiRecipe();
  const url = new URL(window.location.href);
  url.searchParams.set('engine', r.engine);
  url.searchParams.set('style', r.style);
  url.searchParams.set('motif', r.motif);
  url.searchParams.set('bg', r.bgMode);
  url.searchParams.set('duration', String(r.duration));
  url.searchParams.set('weight', String(r.motifWeight));
  url.searchParams.set('density', String(r.density));
  url.searchParams.set('contrast', String(r.contrast));
  url.searchParams.set('seed', String(r.seed));
  return url.toString();
}

async function copyFallback(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const helper = document.createElement('textarea');
  helper.value = text;
  document.body.appendChild(helper);
  helper.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(helper);
  return ok;
}

async function shareRecipeLink() {
  const shareUrl = buildShareUrl();
  const r = currentStep > 0 ? activeRecipe : readCurrentUiRecipe();
  const title = `Atelier Randomia – ${r.style} (Seed ${r.seed})`;

  try {
    if (navigator.share) {
      await navigator.share({ title, text: 'Rezept & Seed für Atelier Randomia:', url: shareUrl });
      ui.status.textContent = 'Link mit Seed & Parametern geteilt.';
      return;
    }
    const copied = await copyFallback(shareUrl);
    ui.status.textContent = copied
      ? 'Link mit Seed & Parametern kopiert.'
      : `Link: ${shareUrl}`;
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    const copied = await copyFallback(shareUrl).catch(() => false);
    ui.status.textContent = copied ? 'Link in Zwischenablage kopiert.' : 'Teilen nicht möglich.';
  }
}

function downloadPngFallback(filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

async function shareCurrentPng() {
  const r = currentStep > 0 ? activeRecipe : readCurrentUiRecipe();
  const filename = `atelier-${r.engine}-${r.style}-${r.seed}.png`;

  canvas.toBlob(async (blob) => {
    if (!blob) {
      ui.status.textContent = 'PNG konnte nicht erzeugt werden.';
      return;
    }
    const file = new File([blob], filename, { type: 'image/png' });

    try {
      if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
        await navigator.share({
          title: `Atelier Randomia – ${r.style}`,
          text: `Seed ${r.seed} (${r.engine}, Motiv: ${r.motif})`,
          files: [file]
        });
        ui.status.textContent = 'PNG geteilt.';
        return;
      }
      downloadPngFallback(filename);
      ui.status.textContent = 'PNG-Teilen nicht unterstützt – Datei heruntergeladen.';
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      downloadPngFallback(filename);
      ui.status.textContent = 'Teilen abgebrochen/fehlgeschlagen – PNG heruntergeladen.';
    }
  }, 'image/png');
}

function paintBackground() {
  let chosen = activeRecipe.bgMode;
  if (chosen === 'random') {
    const opts = ['dark', 'indigo', 'burgundy', 'paper'];
    chosen = opts[Math.floor(rng() * opts.length)];
  }
  ctx.globalCompositeOperation = 'source-over';

  const motifDef = window.ATELIER_MOTIFS[activeRecipe.motif];
  if (activeRecipe.engine === 'v2' && chosen === 'auto' && motifDef && typeof motifDef.paintBg === 'function') {
    motifDef.paintBg(ctx, canvas);
    return;
  }

  const styleDef = window.ATELIER_STYLES[activeRecipe.style];
  if (chosen === 'auto') {
    ctx.fillStyle = (styleDef && styleDef.defaultBg) || '#111318';
  } else if (chosen === 'dark') ctx.fillStyle = '#090b10';
  else if (chosen === 'indigo') ctx.fillStyle = '#0d1b36';
  else if (chosen === 'burgundy') ctx.fillStyle = '#240b18';
  else ctx.fillStyle = '#efe9dc';

  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function setupCanvas() {
  activeRecipe = readCurrentUiRecipe();
  rng = createMulberry32(activeRecipe.seed);
  targetDurationMs = activeRecipe.duration * 60 * 1000;

  const styleDef = window.ATELIER_STYLES[activeRecipe.style] || {};
  const baseSteps = styleDef.baseSteps || 1200;
  totalSteps = Math.max(200, Math.round(baseSteps * activeRecipe.density));

  currentStep = 0;
  stepAccumulator = 0;
  finishAccentDone = false;
  state.nodes = [];
  state.vortices = [];
  state.ridgeContours = [];
  state.birchTrunks = [];
  state.currentStep = 0;
  state.totalSteps = totalSteps;

  const motifDef = window.ATELIER_MOTIFS[activeRecipe.motif];
  if (activeRecipe.engine === 'v2' && motifDef && typeof motifDef.buildMask === 'function') {
    motifDef.buildMask(maskCtx, canvas, state, randomRange);
  }

  paintBackground();
  if (typeof styleDef.onSetup === 'function') {
    styleDef.onSetup(activeRecipe, state, randomRange);
  }
}

function loop(timestamp) {
  if (!isRunning || isPaused) return;
  if (!lastTimestamp) lastTimestamp = timestamp;
  const delta = timestamp - lastTimestamp;
  lastTimestamp = timestamp;

  const speed = parseInt(ui.speed.value, 10);
  stepAccumulator += (delta * speed) / (targetDurationMs / totalSteps);
  const stepsToDraw = Math.floor(stepAccumulator);
  stepAccumulator -= stepsToDraw;

  const styleDef = window.ATELIER_STYLES[activeRecipe.style];
  const motifDef = window.ATELIER_MOTIFS[activeRecipe.motif];

  for (let i = 0; i < stepsToDraw && currentStep < totalSteps; i++) {
    const progress = currentStep / totalSteps;
    state.currentStep = currentStep;
    if (styleDef && typeof styleDef.step === 'function') {
      styleDef.step(ctx, canvas, activeRecipe, state, progress, {
        randomRange,
        randomColor,
        getZoneAt,
        rng
      });
    }
    currentStep++;
    if (progress >= 0.92 && !finishAccentDone && activeRecipe.engine === 'v2' && motifDef && typeof motifDef.finishAccent === 'function') {
      finishAccentDone = true;
      motifDef.finishAccent(ctx, activeRecipe, state);
    }
  }

  const pct = Math.min(100, (currentStep / totalSteps) * 100);
  ui.progressFill.style.width = `${pct.toFixed(1)}%`;
  ui.percentText.textContent = `${Math.round(pct)} %`;

  if (currentStep >= totalSteps) {
    if (!finishAccentDone && activeRecipe.engine === 'v2' && motifDef && typeof motifDef.finishAccent === 'function') {
      finishAccentDone = true;
      motifDef.finishAccent(ctx, activeRecipe, state);
    }
    isRunning = false;
    ui.status.textContent = `Fertig! Seed ${activeRecipe.seed} (${activeRecipe.engine}).`;
    return;
  }

  ui.status.textContent = `${activeRecipe.engine.toUpperCase()} · Seed ${activeRecipe.seed} · ${currentStep}/${totalSteps}`;
  animationId = requestAnimationFrame(loop);
}

function syncLabelsFromUi() {
  ui.durationLabel.textContent = ui.duration.value;
  ui.motifWeightLabel.textContent = Number(ui.motifWeight.value).toFixed(2);
  ui.densityLabel.textContent = `${Number(ui.density.value).toFixed(1)}x`;
  ui.contrastLabel.textContent = `${Number(ui.contrast.value).toFixed(1)}x`;
}

function applyUrlParams() {
  const p = new URLSearchParams(window.location.search);
  if (p.get('engine')) ui.engine.value = p.get('engine');
  if (p.get('style') && window.ATELIER_STYLES[p.get('style')]) ui.style.value = p.get('style');
  if (p.get('motif') && window.ATELIER_MOTIFS[p.get('motif')]) ui.motif.value = p.get('motif');
  if (p.get('bg')) ui.bgMode.value = p.get('bg');
  if (p.get('duration')) ui.duration.value = p.get('duration');
  if (p.get('weight')) ui.motifWeight.value = p.get('weight');
  if (p.get('density')) ui.density.value = p.get('density');
  if (p.get('contrast')) ui.contrast.value = p.get('contrast');
  if (p.get('seed')) ui.seed.value = p.get('seed');
  syncLabelsFromUi();
}

ui.duration.addEventListener('input', syncLabelsFromUi);
ui.motifWeight.addEventListener('input', syncLabelsFromUi);
ui.density.addEventListener('input', syncLabelsFromUi);
ui.contrast.addEventListener('input', syncLabelsFromUi);
ui.randomSeedBtn.addEventListener('click', () => { ui.seed.value = Math.floor(Math.random() * 90000000) + 10000000; });

ui.startBtn.addEventListener('click', () => {
  if (animationId) cancelAnimationFrame(animationId);
  setupCanvas();
  isRunning = true;
  isPaused = false;
  ui.pauseBtn.textContent = 'Pause';
  lastTimestamp = 0;
  animationId = requestAnimationFrame(loop);
});

ui.pauseBtn.addEventListener('click', () => {
  if (!isRunning) return;
  isPaused = !isPaused;
  ui.pauseBtn.textContent = isPaused ? 'Weiter' : 'Pause';
  if (!isPaused) {
    lastTimestamp = 0;
    animationId = requestAnimationFrame(loop);
  } else {
    ui.status.textContent = 'Pausiert.';
  }
});

ui.saveBtn.addEventListener('click', () => {
  const r = currentStep > 0 ? activeRecipe : readCurrentUiRecipe();
  downloadPngFallback(`atelier-${r.engine}-${r.style}-${r.seed}.png`);
});

ui.shareLinkBtn.addEventListener('click', shareRecipeLink);
ui.sharePngBtn.addEventListener('click', shareCurrentPng);

window.addEventListener('DOMContentLoaded', applyUrlParams);

