// =====================================================
// 1. ZENTRALER VARIABLEN-BLOCK
// =====================================================
const canvas = document.getElementById('artCanvas');
const ctx = canvas.getContext('2d');

// Unsichtbares Masken-Canvas fuer Zonen-Farben in v2
const maskCanvas = document.createElement('canvas');
maskCanvas.width = canvas.width;
maskCanvas.height = canvas.height;
const maskCtx = maskCanvas.getContext('2d', { willReadFrequently: true });

const GALLERY_STORAGE_KEY = 'atelier_gallery_v1';
const GALLERY_MAX_ITEMS = 24;

// Alle UI-Elemente gesammelt an einer Stelle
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
  boost: document.getElementById('boostRange'),
  boostLabel: document.getElementById('boostLabel'),
  seed: document.getElementById('seedInput'),
  randomSeedBtn: document.getElementById('randomSeedBtn'),
  startBtn: document.getElementById('startBtn'),
  pauseBtn: document.getElementById('pauseBtn'),
  saveBtn: document.getElementById('saveBtn'),
  shareLinkBtn: document.getElementById('shareLinkBtn'),
  sharePngBtn: document.getElementById('sharePngBtn'),
  favoriteBtn: document.getElementById('favoriteBtn'),
  exportGalleryBtn: document.getElementById('exportGalleryBtn'),
  importGalleryBtn: document.getElementById('importGalleryBtn'),
  importGalleryFile: document.getElementById('importGalleryFile'),
  clearGalleryBtn: document.getElementById('clearGalleryBtn'),
  galleryGrid: document.getElementById('galleryGrid'),
  galleryCount: document.getElementById('galleryCount'),
  status: document.getElementById('statusText'),
  progressFill: document.getElementById('progressFill'),
  percentText: document.getElementById('percentText')
};

// Globale Register fuer Stile und Motive (werden von den Packs befuellt)
window.ATELIER_STYLES = window.ATELIER_STYLES || {};
window.ATELIER_MOTIFS = window.ATELIER_MOTIFS || {};

// Aktives Rezept (wird erst beim naechsten Start aus der UI uebernommen)
let activeRecipe = {
  engine: 'v2',
  style: 'molekuel',
  motif: 'none',
  bgMode: 'auto',
  duration: 3,
  motifWeight: 0.9,
  density: 1.0,
  contrast: 1.0,
  colorBoost: 1.35,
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
let galleryItems = [];

const state = {
  nodes: [],
  vortices: [],
  ridgeContours: [],
  birchTrunks: [],
  bricks: [],
  wallCracks: [],
  stencilBlocks: [],
  currentStep: 0,
  totalSteps: 1200
};

// =====================================================
// 2. PLUGIN-REGISTRIERUNG, PRNG & FARB-BOOST
// =====================================================
function rebuildStyleSelect() {
  if (!ui.style) return;
  const previous = ui.style.value;
  ui.style.innerHTML = '';

  const entries = Object.entries(window.ATELIER_STYLES);
  for (const [id, def] of entries) {
    const opt = document.createElement('option');
    opt.value = id;
    opt.textContent = (def && def.label) || id;
    ui.style.appendChild(opt);
  }

  if (previous && window.ATELIER_STYLES[previous]) {
    ui.style.value = previous;
  } else if (window.ATELIER_STYLES.molekuel) {
    ui.style.value = 'molekuel';
  }
}

function rebuildMotifSelect() {
  if (!ui.motif) return;
  const previous = ui.motif.value;
  ui.motif.innerHTML = '';

  // "Frei (ohne Motiv)" immer als erste Option behalten
  const freeOpt = document.createElement('option');
  freeOpt.value = 'none';
  freeOpt.textContent = 'Frei (ohne Motiv)';
  ui.motif.appendChild(freeOpt);

  for (const [id, def] of Object.entries(window.ATELIER_MOTIFS)) {
    if (id === 'none') continue;
    const opt = document.createElement('option');
    opt.value = id;
    opt.textContent = (def && def.label) || id;
    ui.motif.appendChild(opt);
  }

  if (previous && (previous === 'none' || window.ATELIER_MOTIFS[previous])) {
    ui.motif.value = previous;
  }
}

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

// Wandelt #rrggbb in HSL um, zieht die Saettigung hoch und gibt ab 1.25x einen leichten Leuchtkick
function boostHexColor(hex, boost = 1.0) {
  let r = parseInt(hex.slice(1, 3), 16) / 255;
  let g = parseInt(hex.slice(3, 5), 16) / 255;
  let b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  let l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h /= 6;
  }

  // Saettigung spuerbar anheben, aber sauber bei 1.0 kappen
  s = Math.min(1, s * Math.pow(boost, 1.35));

  // Leichter Punch in den Mitten, damit gedeckte Töne nicht absaufen
  if (boost > 1.25) {
    const punch = (boost - 1.25) * 0.14;
    l = Math.min(0.78, Math.max(0.14, l + (0.5 - l) * punch));
  }

  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  let outR = r;
  let outG = g;
  let outB = b;

  if (s > 0) {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    outR = hue2rgb(p, q, h + 1 / 3);
    outG = hue2rgb(p, q, h);
    outB = hue2rgb(p, q, h - 1 / 3);
  }

  return {
    r: Math.round(outR * 255),
    g: Math.round(outG * 255),
    b: Math.round(outB * 255)
  };
}


// Schiebt RGB-Werte vom Grauwert weg, damit Farben kraeftiger wirken
/*function boostHexColor(hex, boost = 1.5) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);

  if (boost > 1) {
    const avg = (r + g + b) / 3;
    const factor = (boost - 1) * 0.85;
    r = Math.max(0, Math.min(255, Math.round(r + (r - avg) * factor)));
    g = Math.max(0, Math.min(255, Math.round(g + (g - avg) * factor)));
    b = Math.max(0, Math.min(255, Math.round(b + (b - avg) * factor)));
  }

  return { r, g, b };
}
*/


function pickFrom(list, alpha = 1) {
  const hex = list[Math.floor(rng() * list.length)];
  const finalAlpha = Math.max(0.02, Math.min(1, alpha * activeRecipe.contrast));
  const boost = activeRecipe.colorBoost || 1.0;

  if (typeof hex === 'string' && hex.startsWith('#') && hex.length === 7) {
    const { r, g, b } = boostHexColor(hex, boost);
    if (finalAlpha >= 1 && boost <= 1) return hex;
    return `rgba(${r}, ${g}, ${b}, ${finalAlpha.toFixed(3)})`;
  }

  return hex;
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

// Oeffentliche API fuer styles-pack.js, motifs-pack.js und banksy-pack.js
window.AtelierCore = {
  canvas,
  ctx,
  maskCanvas,
  maskCtx,
  state,
  randomRange,
  randomColor,
  getZoneAt,
  rebuildStyleSelect,
  rebuildMotifSelect,
  registerStyle(id, def) {
    window.ATELIER_STYLES[id] = def;
    rebuildStyleSelect();
  },
  registerMotif(id, def) {
    window.ATELIER_MOTIFS[id] = def;
    rebuildMotifSelect();
  }
};

// =====================================================
// 3. REZEPT-LESEN, TEILEN & HINTERGRUND
// =====================================================
function readCurrentUiRecipe() {
  return {
    engine: ui.engine.value,
    style: ui.style.value || 'molekuel',
    motif: ui.motif.value || 'none',
    bgMode: ui.bgMode.value,
    duration: parseInt(ui.duration.value, 10) || 3,
    motifWeight: parseFloat(ui.motifWeight.value),
    density: parseFloat(ui.density.value),
    contrast: parseFloat(ui.contrast.value),
    colorBoost: parseFloat(ui.boost.value),
    seed: parseInt(ui.seed.value, 10) || 1
  };
}

function buildShareUrlForRecipe(recipe) {
  const url = new URL(window.location.href);
  url.searchParams.set('engine', recipe.engine);
  url.searchParams.set('style', recipe.style);
  url.searchParams.set('motif', recipe.motif);
  url.searchParams.set('bg', recipe.bgMode);
  url.searchParams.set('duration', String(recipe.duration));
  url.searchParams.set('weight', String(recipe.motifWeight));
  url.searchParams.set('density', String(recipe.density));
  url.searchParams.set('contrast', String(recipe.contrast));
  url.searchParams.set('boost', String(recipe.colorBoost ?? 1.35));
  url.searchParams.set('seed', String(recipe.seed));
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
  const r = currentStep > 0 ? activeRecipe : readCurrentUiRecipe();
  const shareUrl = buildShareUrlForRecipe(r);
  const title = `Atelier Randomia – ${r.style} (Seed ${r.seed})`;

  try {
    if (navigator.share) {
      await navigator.share({ title, text: 'Rezept & Seed für Atelier Randomia:', url: shareUrl });
      ui.status.textContent = 'Link mit Seed & Parametern geteilt.';
      return;
    }
    const copied = await copyFallback(shareUrl);
    ui.status.textContent = copied ? 'Link mit Seed & Parametern kopiert.' : `Link: ${shareUrl}`;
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
      ui.status.textContent = 'Teilen abgebrochen – PNG heruntergeladen.';
    }
  }, 'image/png');
}

function paintBackground() {
  let chosen = activeRecipe.bgMode;
  if (chosen === 'random') {
    const opts = ['dark', 'indigo', 'burgundy', 'cobalt', 'saffron', 'paper'];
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
  else if (chosen === 'gemini') {
  // Sanfter Grund aus hellem Violett, Rose, Aprikose, Orange, Gelb & Gruen
  const baseGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  baseGrad.addColorStop(0.0, '#ddd6fe'); // Helles Violett
  baseGrad.addColorStop(0.24, '#fbcfe8'); // Rose
  baseGrad.addColorStop(0.5, '#fed7aa'); // Aprikose
  baseGrad.addColorStop(0.76, '#fde68a'); // Gelb
  baseGrad.addColorStop(1.0, '#bbf7d0'); // Gruen
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Weiche Farb-Wolken fuer Tiefe ohne Unruhe
  const clouds = [
    { x: canvas.width * 0.18, y: canvas.height * 0.25, r: 340, c: 'rgba(251, 146, 60, 0.28)' }, // Orange
    { x: canvas.width * 0.78, y: canvas.height * 0.22, r: 360, c: 'rgba(196, 181, 253, 0.30)' }, // Violett
    { x: canvas.width * 0.55, y: canvas.height * 0.78, r: 420, c: 'rgba(134, 239, 172, 0.28)' }, // Gruen
    { x: canvas.width * 0.32, y: canvas.height * 0.72, r: 300, c: 'rgba(244, 114, 182, 0.22)' }  // Rose
  ];

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (const cl of clouds) {
    const g = ctx.createRadialGradient(cl.x, cl.y, 20, cl.x, cl.y, cl.r);
    g.addColorStop(0, cl.c);
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cl.x, cl.y, cl.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  return;
}

  else ctx.fillStyle = '#efe9dc';

  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// =====================================================
// 4. GALERIE (LOCALSTORAGE + JSON EXPORT/IMPORT)
// =====================================================
function loadGallery() {
  try {
    const raw = localStorage.getItem(GALLERY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.warn('Galerie konnte nicht geladen werden:', err);
    return [];
  }
}

function saveGallery() {
  try {
    localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(galleryItems));
    return true;
  } catch (err) {
    try {
      galleryItems = galleryItems.slice(0, Math.max(1, galleryItems.length - 1));
      localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(galleryItems));
      return true;
    } catch (retryErr) {
      console.warn('Galerie-Speicher voll:', retryErr);
      return false;
    }
  }
}

function createThumbnailDataUrl() {
  const thumbCanvas = document.createElement('canvas');
  thumbCanvas.width = 320;
  thumbCanvas.height = 180;
  const tctx = thumbCanvas.getContext('2d');
  tctx.drawImage(canvas, 0, 0, thumbCanvas.width, thumbCanvas.height);
  return thumbCanvas.toDataURL('image/jpeg', 0.55);
}

function applyRecipeToUi(recipe) {
  if (recipe.engine) ui.engine.value = recipe.engine;
  if (recipe.style && window.ATELIER_STYLES[recipe.style]) ui.style.value = recipe.style;
  if (recipe.motif && (recipe.motif === 'none' || window.ATELIER_MOTIFS[recipe.motif])) {
    ui.motif.value = recipe.motif;
  }
  if (recipe.bgMode) ui.bgMode.value = recipe.bgMode;
  if (recipe.duration) ui.duration.value = String(recipe.duration);
  if (typeof recipe.motifWeight === 'number') ui.motifWeight.value = String(recipe.motifWeight);
  if (typeof recipe.density === 'number') ui.density.value = String(recipe.density);
  if (typeof recipe.contrast === 'number') ui.contrast.value = String(recipe.contrast);
  if (typeof recipe.colorBoost === 'number') ui.boost.value = String(recipe.colorBoost);
  if (recipe.seed) ui.seed.value = String(recipe.seed);
  syncLabelsFromUi();
}

function renderGallery() {
  ui.galleryCount.textContent = `(${galleryItems.length})`;
  ui.galleryGrid.innerHTML = '';

  if (galleryItems.length === 0) {
    ui.galleryGrid.innerHTML = '<p style="color: var(--muted); font-size: 0.85rem;">Noch keine Favoriten gespeichert. Starte ein Werk und klicke auf „In Galerie merken“.</p>';
    return;
  }

  for (const item of galleryItems) {
    const r = item.recipe || {};
    const styleLabel = (window.ATELIER_STYLES[r.style] && window.ATELIER_STYLES[r.style].label) || r.style;
    const motifName = r.motif && r.motif !== 'none'
      ? ((window.ATELIER_MOTIFS[r.motif] && window.ATELIER_MOTIFS[r.motif].label) || r.motif)
      : 'Ohne Motiv';

    const card = document.createElement('article');
    card.className = 'gallery-card';

    const img = document.createElement('img');
    img.src = item.thumb || '';
    img.alt = `${styleLabel} – Seed ${r.seed}`;
    card.appendChild(img);

    const meta = document.createElement('div');
    meta.className = 'gallery-meta';
    meta.innerHTML = `
      <strong>${styleLabel}</strong>
      <span>${(r.engine || 'v2').toUpperCase()} · ${motifName} · BG: ${r.bgMode || 'auto'}</span>
      <span>Dauer: ${Number(r.duration ?? 3)} Min. · Gewicht: ${Number(r.motifWeight ?? 0.9).toFixed(2)}</span>
      <span>Dichte: ${Number(r.density ?? 1).toFixed(1)}x · Kontrast: ${Number(r.contrast ?? 1).toFixed(1)}x</span>
      <span>Farbrausch: ${Number(r.colorBoost ?? 1.35).toFixed(2)}x · Seed: ${r.seed ?? '–'}</span>
    `;
    card.appendChild(meta);

    const actions = document.createElement('div');
    actions.className = 'gallery-card-actions';

    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.textContent = 'Laden';
    loadBtn.addEventListener('click', () => {
      applyRecipeToUi(r);
      ui.status.textContent = `Rezept geladen (Seed ${r.seed}).`;
    });

    const replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.textContent = 'Neu malen';
    replayBtn.addEventListener('click', () => {
      applyRecipeToUi(r);
      ui.startBtn.click();
    });

    const linkBtn = document.createElement('button');
    linkBtn.type = 'button';
    linkBtn.textContent = 'Link';
    linkBtn.addEventListener('click', async () => {
      const shareUrl = buildShareUrlForRecipe(r);
      const copied = await copyFallback(shareUrl).catch(() => false);
      ui.status.textContent = copied ? `Link zu Seed ${r.seed} kopiert.` : shareUrl;
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.textContent = 'Löschen';
    delBtn.addEventListener('click', () => {
      galleryItems = galleryItems.filter((x) => x.id !== item.id);
      saveGallery();
      renderGallery();
    });

    actions.append(loadBtn, replayBtn, linkBtn, delBtn);
    card.appendChild(actions);
    ui.galleryGrid.appendChild(card);
  }
}

function addCurrentToGallery() {
  const recipe = currentStep > 0 ? { ...activeRecipe } : readCurrentUiRecipe();
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    savedAt: new Date().toISOString(),
    thumb: currentStep > 0 ? createThumbnailDataUrl() : '',
    recipe
  };
  galleryItems.unshift(entry);
  if (galleryItems.length > GALLERY_MAX_ITEMS) {
    galleryItems = galleryItems.slice(0, GALLERY_MAX_ITEMS);
  }
  const ok = saveGallery();
  renderGallery();
  ui.status.textContent = ok
    ? `In Galerie gemerkt (Seed ${recipe.seed}).`
    : 'Speicher voll – Eintrag nur temporär angezeigt.';
}

function exportGalleryJson() {
  const payload = JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), items: galleryItems }, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `atelier-galerie-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importGalleryJsonFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result || '{}'));
      const incoming = Array.isArray(data.items) ? data.items : Array.isArray(data) ? data : [];
      const valid = incoming.filter((x) => x && x.recipe && x.recipe.style);
      if (valid.length === 0) {
        ui.status.textContent = 'Keine gültigen Galerie-Einträge gefunden.';
        return;
      }
      const existingIds = new Set(galleryItems.map((x) => x.id));
      const merged = valid.map((x) => ({
        id: existingIds.has(x.id)
          ? `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
          : (x.id || `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`),
        savedAt: x.savedAt || new Date().toISOString(),
        thumb: typeof x.thumb === 'string' ? x.thumb : '',
        recipe: x.recipe
      }));
      galleryItems = [...merged, ...galleryItems].slice(0, GALLERY_MAX_ITEMS);
      saveGallery();
      renderGallery();
      ui.status.textContent = `${merged.length} Favoriten importiert.`;
    } catch (err) {
      ui.status.textContent = 'JSON-Import fehlgeschlagen.';
    }
  };
  reader.readAsText(file);
}

// =====================================================
// 5. START, LOOP & EVENTS
// =====================================================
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
  state.bricks = [];
  state.wallCracks = [];
  state.stencilBlocks = [];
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

  ui.status.textContent = `${activeRecipe.engine.toUpperCase()} · Seed ${activeRecipe.seed} · Boost ${activeRecipe.colorBoost.toFixed(2)}x · ${currentStep}/${totalSteps}`;
  animationId = requestAnimationFrame(loop);
}

function syncLabelsFromUi() {
  ui.durationLabel.textContent = ui.duration.value;
  ui.motifWeightLabel.textContent = Number(ui.motifWeight.value).toFixed(2);
  ui.densityLabel.textContent = `${Number(ui.density.value).toFixed(1)}x`;
  ui.contrastLabel.textContent = `${Number(ui.contrast.value).toFixed(1)}x`;
  ui.boostLabel.textContent = `${Number(ui.boost.value).toFixed(2)}x`;
}

function applyUrlParams() {
  const p = new URLSearchParams(window.location.search);
  if (p.get('engine')) ui.engine.value = p.get('engine');
  if (p.get('style') && window.ATELIER_STYLES[p.get('style')]) ui.style.value = p.get('style');
  if (p.get('motif') && (p.get('motif') === 'none' || window.ATELIER_MOTIFS[p.get('motif')])) {
    ui.motif.value = p.get('motif');
  }
  if (p.get('bg')) ui.bgMode.value = p.get('bg');
  if (p.get('duration')) ui.duration.value = p.get('duration');
  if (p.get('weight')) ui.motifWeight.value = p.get('weight');
  if (p.get('density')) ui.density.value = p.get('density');
  if (p.get('contrast')) ui.contrast.value = p.get('contrast');
  if (p.get('boost')) ui.boost.value = p.get('boost');
  if (p.get('seed')) ui.seed.value = p.get('seed');
  syncLabelsFromUi();
}

ui.duration.addEventListener('input', syncLabelsFromUi);
ui.motifWeight.addEventListener('input', syncLabelsFromUi);
ui.density.addEventListener('input', syncLabelsFromUi);
ui.contrast.addEventListener('input', syncLabelsFromUi);
ui.boost.addEventListener('input', syncLabelsFromUi);

ui.randomSeedBtn.addEventListener('click', () => {
  ui.seed.value = Math.floor(Math.random() * 90000000) + 10000000;
});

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
ui.favoriteBtn.addEventListener('click', addCurrentToGallery);
ui.exportGalleryBtn.addEventListener('click', exportGalleryJson);
ui.importGalleryBtn.addEventListener('click', () => ui.importGalleryFile.click());
ui.importGalleryFile.addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  if (file) importGalleryJsonFile(file);
  e.target.value = '';
});
ui.clearGalleryBtn.addEventListener('click', () => {
  galleryItems = [];
  saveGallery();
  renderGallery();
  ui.status.textContent = 'Galerie geleert.';
});

window.addEventListener('DOMContentLoaded', () => {
  rebuildStyleSelect();
  rebuildMotifSelect();
  applyUrlParams();
  galleryItems = loadGallery();
  renderGallery();
});

