(function () {
  // =========================================================================
  // 1. KONFIGURATION & KONSTANTEN (Block-Definition)
  // =========================================================================
  const STORAGE_KEYS = {
    items: 'fm_v2_items',
    settings: 'fm_v2_settings',
    notes: 'fm_v2_notes'
  };

  const DEFAULT_SETTINGS = {
    color: '#2563eb',       // Akzentfarbe des Buttons und Haupt-Buttons
    darkMode: false,        // Dunkelmodus aktiv oder nicht
    position: {
      right: 20,            // Abstand vom rechten Rand in Pixeln
      bottom: 24            // Abstand vom unteren Rand in Pixeln
    }
  };

  const DEFAULT_ITEMS = [
    { icon: '⬆️', name: 'Nach oben', type: 'top', target: '' },
    { icon: '🌓', name: 'Dark Mode', type: 'dark', target: '' },
    { icon: '📝', name: 'Kurze Notizen', type: 'notes', target: '' },
    { icon: '📤', name: 'Seite teilen', type: 'share', target: '' },
    { icon: '📲', name: 'Verknüpfung / Hilfe', type: 'shortcut', target: '' }
  ];

  const COLOR_PRESETS = ['#2563eb', '#0f766e', '#9333ea', '#dc2626', '#d97706', '#111827'];

  // =========================================================================
  // 2. ZUSTANDSVARIABLEN (State im Block)
  // =========================================================================
  let settings = loadJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
  let items = loadJson(STORAGE_KEYS.items, DEFAULT_ITEMS);
  let notes = loadJson(STORAGE_KEYS.notes, []);

  let isOpen = false;
  let isEditMode = false;
  let activeView = 'menu'; // 'menu' | 'notes' | 'settings' | 'shortcut'
  let isDragging = false;
  let hasDragged = false;
  let dragStart = { x: 0, y: 0, right: 20, bottom: 24 };

  // DOM-Referenzen (werden nach dem Erzeugen gefüllt)
  let styleEl = null;
  let containerEl = null;
  let fabEl = null;
  let panelEl = null;
  let titleEl = null;
  let bodyEl = null;
  let editBtnEl = null;
  let toastEl = null;

  // =========================================================================
  // 3. HILFSFUNKTIONEN FÜR SPEICHERUNG (localStorage)
  // =========================================================================
  function loadJson(key, fallback) {
    try {
      // Versucht gespeicherte Daten zu lesen; bei Fehler greift der Fallback
      const raw = localStorage.getItem(key);
      if (!raw) return structuredCloneFallback(fallback);
      return JSON.parse(raw);
    } catch (err) {
      return structuredCloneFallback(fallback);
    }
  }

  function structuredCloneFallback(value) {
    // Kopiert Standardwerte, damit Mutationen das Original nicht verändern
    return JSON.parse(JSON.stringify(value));
  }

  function saveAll() {
    // Speichert Menüpunkte, Einstellungen und Notizen automatisch
    try {
      localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(items));
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
      localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
    } catch (err) {
      showToast('Speichern fehlgeschlagen (Speicher voll?)');
    }
  }

  function showToast(message) {
    // Kurzes Feedback unten am Menü ohne störendes alert()
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('fm-toast-show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.remove('fm-toast-show');
    }, 2200);
  }

  // =========================================================================
  // 4. STYLES & DOM OHNE BASIS-HTML-ÄNDERUNG ERZEUGEN
  // =========================================================================
  function injectStyles() {
    if (document.getElementById('fm-v2-styles')) return;

    styleEl = document.createElement('style');
    styleEl.id = 'fm-v2-styles';
    styleEl.textContent = `
      .fm-dark-mode {
        background-color: #121212 !important;
        color: #e5e7eb !important;
      }
      #fm-v2-container {
        position: fixed;
        right: 20px;
        bottom: 24px;
        z-index: 2147483647;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 10px;
        --fm-accent: #2563eb;
        --fm-bg: #ffffff;
        --fm-text: #111827;
        --fm-muted: #6b7280;
        --fm-border: #e5e7eb;
        --fm-card: #f3f4f6;
        --fm-shadow: 0 10px 28px rgba(0, 0, 0, 0.24);
      }
      #fm-v2-container.fm-theme-dark {
        --fm-bg: #1c1c1e;
        --fm-text: #f9fafb;
        --fm-muted: #9ca3af;
        --fm-border: #33363b;
        --fm-card: #27292d;
      }
      #fm-v2-fab {
        width: 58px;
        height: 58px;
        border-radius: 50%;
        border: none;
        background: var(--fm-accent);
        color: #ffffff;
        font-size: 24px;
        box-shadow: var(--fm-shadow);
        cursor: grab;
        touch-action: none; /* Wichtig für sauberes Verschieben auf Touchscreens */
        user-select: none;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      #fm-v2-fab:active { cursor: grabbing; transform: scale(0.95); }
      #fm-v2-panel {
        display: none;
        flex-direction: column;
        width: 310px;
        max-width: calc(100vw - 32px);
        max-height: 70vh;
        background: var(--fm-bg);
        color: var(--fm-text);
        border: 1px solid var(--fm-border);
        border-radius: 16px;
        box-shadow: var(--fm-shadow);
        overflow: hidden;
      }
      #fm-v2-panel.fm-open { display: flex; }
      .fm-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 12px;
        border-bottom: 1px solid var(--fm-border);
        font-weight: 600;
        font-size: 15px;
      }
      .fm-header-actions { display: flex; gap: 4px; }
      .fm-btn-icon {
        background: transparent;
        border: none;
        color: var(--fm-text);
        font-size: 16px;
        padding: 5px 7px;
        border-radius: 8px;
        cursor: pointer;
      }
      .fm-btn-icon:hover { background: var(--fm-card); }
      .fm-body {
        padding: 10px 12px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .fm-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 10px;
        background: var(--fm-card);
        font-size: 14px;
        cursor: pointer;
      }
      .fm-row-main { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
      .fm-row-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .fm-controls { display: flex; gap: 4px; }
      .fm-controls button, .fm-btn {
        border: 1px solid var(--fm-border);
        background: var(--fm-bg);
        color: var(--fm-text);
        border-radius: 8px;
        padding: 6px 9px;
        font-size: 13px;
        cursor: pointer;
      }
      .fm-btn-primary {
        background: var(--fm-accent);
        color: #ffffff;
        border: none;
        border-radius: 9px;
        padding: 9px 12px;
        font-weight: 600;
        font-size: 14px;
        cursor: pointer;
      }
      .fm-stack { display: flex; flex-direction: column; gap: 6px; }
      .fm-input, .fm-select, .fm-textarea {
        width: 100%;
        box-sizing: border-box;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid var(--fm-border);
        background: var(--fm-bg);
        color: var(--fm-text);
        font-size: 14px;
        font-family: inherit;
      }
      .fm-colors { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
      .fm-swatch {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 2px solid transparent;
        cursor: pointer;
      }
      .fm-swatch.fm-active { border-color: var(--fm-text); transform: scale(1.1); }
      .fm-note-card {
        padding: 9px 10px;
        border-radius: 10px;
        background: var(--fm-card);
        font-size: 13px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .fm-note-meta { font-size: 11px; color: var(--fm-muted); display: flex; justify-content: space-between; }
      .fm-hint { font-size: 12px; color: var(--fm-muted); line-height: 1.45; }
      #fm-v2-toast {
        position: fixed;
        left: 50%;
        bottom: 16px;
        transform: translateX(-50%) translateY(20px);
        background: #111827;
        color: #ffffff;
        padding: 8px 14px;
        border-radius: 999px;
        font-size: 13px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s, transform 0.2s;
        z-index: 2147483647;
      }
      #fm-v2-toast.fm-toast-show { opacity: 1; transform: translateX(-50%) translateY(0); }
    `;
    document.head.appendChild(styleEl);
  }

  function buildDom() {
    if (document.getElementById('fm-v2-container')) return;

    containerEl = document.createElement('div');
    containerEl.id = 'fm-v2-container';
    containerEl.innerHTML = `
      <div id="fm-v2-panel" role="dialog" aria-label="Schnellmenü">
        <div class="fm-header">
          <span id="fm-v2-title">Schnellmenü</span>
          <div class="fm-header-actions">
            <button type="button" class="fm-btn-icon" id="fm-v2-notes-btn" title="Notizen">📝</button>
            <button type="button" class="fm-btn-icon" id="fm-v2-settings-btn" title="Farbe & Einstellungen">🎨</button>
            <button type="button" class="fm-btn-icon" id="fm-v2-edit-btn" title="Menü bearbeiten">✏️</button>
            <button type="button" class="fm-btn-icon" id="fm-v2-close-btn" title="Schließen">✖</button>
          </div>
        </div>
        <div class="fm-body" id="fm-v2-body"></div>
      </div>
      <button type="button" id="fm-v2-fab" aria-label="Menü öffnen oder verschieben">☰</button>
    `;

    toastEl = document.createElement('div');
    toastEl.id = 'fm-v2-toast';

    document.body.appendChild(containerEl);
    document.body.appendChild(toastEl);

    fabEl = document.getElementById('fm-v2-fab');
    panelEl = document.getElementById('fm-v2-panel');
    titleEl = document.getElementById('fm-v2-title');
    bodyEl = document.getElementById('fm-v2-body');
    editBtnEl = document.getElementById('fm-v2-edit-btn');
  }

  // =========================================================================
  // 5. EINSTELLUNGEN & POSITION ANWENDEN
  // =========================================================================
  function applySettings() {
    // Farbe und Dark Mode auf Container & Seite anwenden
    containerEl.style.setProperty('--fm-accent', settings.color);
    containerEl.classList.toggle('fm-theme-dark', Boolean(settings.darkMode));
    document.body.classList.toggle('fm-dark-mode', Boolean(settings.darkMode));
    applyPosition(settings.position.right, settings.position.bottom);
  }

  function applyPosition(right, bottom) {
    // Begrenzt die Position, damit der Button nie aus dem Sichtfeld rutscht
    const maxRight = Math.max(8, window.innerWidth - 74);
    const maxBottom = Math.max(8, window.innerHeight - 74);
    const safeRight = Math.min(Math.max(8, right), maxRight);
    const safeBottom = Math.min(Math.max(8, bottom), maxBottom);

    settings.position.right = safeRight;
    settings.position.bottom = safeBottom;
    containerEl.style.right = safeRight + 'px';
    containerEl.style.bottom = safeBottom + 'px';
  }

  // =========================================================================
  // 6. AKTIONEN (Teilen, Verknüpfung, Notizen, Links)
  // =========================================================================
  async function shareCurrentPage() {
    const shareData = {
      title: document.title || 'Seite',
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        showToast('Seite geteilt');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    // Fallback für Desktop-Browser ohne Web Share API
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Link in Zwischenablage kopiert');
    } else {
      showToast(window.location.href);
    }
  }

  function executeItem(item) {
    switch (item.type) {
      case 'top':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setOpen(false);
        break;
      case 'dark':
        settings.darkMode = !settings.darkMode;
        saveAll();
        applySettings();
        break;
      case 'notes':
        activeView = 'notes';
        isEditMode = false;
        render();
        break;
      case 'share':
        shareCurrentPage();
        break;
      case 'shortcut':
        activeView = 'shortcut';
        isEditMode = false;
        render();
        break;
      case 'url':
        if (item.target) window.open(item.target, '_blank', 'noopener,noreferrer');
        break;
      default:
        showToast(item.target || item.name);
    }
  }

  // =========================================================================
  // 7. ANSICHTEN RENDERN (Menü, Notizen, Farbe/Einstellungen, Verknüpfung)
  // =========================================================================
  function render() {
    fabEl.textContent = isOpen ? '✖' : '☰';
    editBtnEl.textContent = isEditMode ? '✅' : '✏️';
    editBtnEl.style.display = activeView === 'menu' ? '' : 'none';

    if (activeView === 'notes') {
      titleEl.textContent = 'Kurze Notizen';
      renderNotesView();
    } else if (activeView === 'settings') {
      titleEl.textContent = 'Farbe & Einstellungen';
      renderSettingsView();
    } else if (activeView === 'shortcut') {
      titleEl.textContent = 'Verknüpfung erstellen';
      renderShortcutView();
    } else {
      titleEl.textContent = isEditMode ? 'Menü bearbeiten' : 'Schnellmenü';
      renderMenuView();
    }
  }

  function renderMenuView() {
    bodyEl.innerHTML = '';

    items.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'fm-row';

      const main = document.createElement('div');
      main.className = 'fm-row-main';
      main.innerHTML = `<span>${escapeHtml(item.icon)}</span><span class="fm-row-label">${escapeHtml(item.name)}</span>`;
      if (!isEditMode) {
        main.onclick = () => executeItem(item);
      }
      row.appendChild(main);

      if (isEditMode) {
        const controls = document.createElement('div');
        controls.className = 'fm-controls';

        const upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.textContent = '↑';
        upBtn.onclick = (e) => {
          e.stopPropagation();
          if (index > 0) {
            [items[index - 1], items[index]] = [items[index], items[index - 1]];
            saveAll();
            render();
          }
        };

        const downBtn = document.createElement('button');
        downBtn.type = 'button';
        downBtn.textContent = '↓';
        downBtn.onclick = (e) => {
          e.stopPropagation();
          if (index < items.length - 1) {
            [items[index + 1], items[index]] = [items[index], items[index + 1]];
            saveAll();
            render();
          }
        };

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.textContent = '🗑';
        delBtn.onclick = (e) => {
          e.stopPropagation();
          items.splice(index, 1);
          saveAll();
          render();
        };

        controls.append(upBtn, downBtn, delBtn);
        row.appendChild(controls);
      }

      bodyEl.appendChild(row);
    });

    if (isEditMode) {
      const form = document.createElement('div');
      form.className = 'fm-stack';
      form.style.marginTop = '6px';
      form.innerHTML = `
        <input class="fm-input" id="fm-new-icon" placeholder="Emoji (z. B. ⭐)" value="⭐" maxlength="4">
        <input class="fm-input" id="fm-new-name" placeholder="Name des Eintrags">
        <select class="fm-select" id="fm-new-type">
          <option value="url">Link / URL öffnen</option>
          <option value="top">Nach oben scrollen</option>
          <option value="dark">Dark Mode umschalten</option>
          <option value="notes">Kurze Notizen öffnen</option>
          <option value="share">Seite teilen</option>
          <option value="shortcut">Verknüpfung-Hilfe</option>
        </select>
        <input class="fm-input" id="fm-new-target" placeholder="Ziel-URL (nur bei Link)">
        <button type="button" class="fm-btn-primary" id="fm-add-item-btn">+ Eintrag speichern</button>
      `;
      bodyEl.appendChild(form);

      document.getElementById('fm-add-item-btn').onclick = () => {
        const icon = document.getElementById('fm-new-icon').value.trim() || '⭐';
        const name = document.getElementById('fm-new-name').value.trim();
        const type = document.getElementById('fm-new-type').value;
        const target = document.getElementById('fm-new-target').value.trim();
        if (!name) {
          showToast('Bitte einen Namen eingeben');
          return;
        }
        items.push({ icon, name, type, target });
        saveAll();
        render();
        showToast('Eintrag hinzugefügt');
      };
    }
  }

  function renderNotesView() {
    bodyEl.innerHTML = `
      <div class="fm-stack">
        <textarea class="fm-textarea" id="fm-note-input" rows="3" placeholder="Kurze Notiz schreiben..."></textarea>
        <button type="button" class="fm-btn-primary" id="fm-save-note-btn">Notiz speichern</button>
      </div>
      <div class="fm-stack" id="fm-notes-list"></div>
      <button type="button" class="fm-btn" id="fm-back-menu">← Zurück zum Menü</button>
    `;

    const list = document.getElementById('fm-notes-list');
    notes.forEach((note, idx) => {
      const card = document.createElement('div');
      card.className = 'fm-note-card';
      card.innerHTML = `
        <div>${escapeHtml(note.text)}</div>
        <div class="fm-note-meta">
          <span>${escapeHtml(note.date)}</span>
          <button type="button" class="fm-btn" data-del="${idx}">Löschen</button>
        </div>
      `;
      card.querySelector('[data-del]').onclick = () => {
        notes.splice(idx, 1);
        saveAll();
        renderNotesView();
      };
      list.appendChild(card);
    });

    document.getElementById('fm-save-note-btn').onclick = () => {
      const input = document.getElementById('fm-note-input');
      const text = input.value.trim();
      if (!text) return;
      notes.unshift({
        text,
        date: new Date().toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })
      });
      saveAll();
      renderNotesView();
      showToast('Notiz gespeichert');
    };

    document.getElementById('fm-back-menu').onclick = () => {
      activeView = 'menu';
      render();
    };
  }

  function renderSettingsView() {
    bodyEl.innerHTML = `
      <div class="fm-hint">Akzentfarbe wählen (wird automatisch gespeichert):</div>
      <div class="fm-colors" id="fm-color-swatches"></div>
      <label class="fm-input" style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;">
        <span>Eigene Farbe</span>
        <input type="color" id="fm-custom-color" value="${escapeHtml(settings.color)}">
      </label>
      <button type="button" class="fm-btn" id="fm-reset-pos-btn">Position zurücksetzen (unten rechts)</button>
      <button type="button" class="fm-btn" id="fm-reset-all-btn">Menü-Standard wiederherstellen</button>
      <button type="button" class="fm-btn" id="fm-back-menu">← Zurück zum Menü</button>
    `;

    const swatchesEl = document.getElementById('fm-color-swatches');
    COLOR_PRESETS.forEach((hex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fm-swatch' + (settings.color.toLowerCase() === hex ? ' fm-active' : '');
      btn.style.backgroundColor = hex;
      btn.onclick = () => {
        settings.color = hex;
        saveAll();
        applySettings();
        renderSettingsView();
      };
      swatchesEl.appendChild(btn);
    });

    document.getElementById('fm-custom-color').oninput = (e) => {
      settings.color = e.target.value;
      saveAll();
      applySettings();
    };

    document.getElementById('fm-reset-pos-btn').onclick = () => {
      applyPosition(20, 24);
      saveAll();
      showToast('Position zurückgesetzt');
    };

    document.getElementById('fm-reset-all-btn').onclick = () => {
      items = structuredCloneFallback(DEFAULT_ITEMS);
      settings = structuredCloneFallback(DEFAULT_SETTINGS);
      saveAll();
      applySettings();
      activeView = 'menu';
      render();
      showToast('Standard wiederhergestellt');
    };

    document.getElementById('fm-back-menu').onclick = () => {
      activeView = 'menu';
      render();
    };
  }

  function renderShortcutView() {
    bodyEl.innerHTML = `
      <div class="fm-hint">
        Browser erlauben kein automatisches Desktop-Verknüpfen per Skript. So legst du sie ab:
      </div>
      <div class="fm-note-card">
        <strong>Chrome / Android / ChromeOS:</strong> Menü (⋮) → „Zum Startbildschirm hinzufügen“ oder „App installieren“.
      </div>
      <div class="fm-note-card">
        <strong>Safari / iPhone:</strong> Teilen-Button → „Zum Home-Bildschirm“.
      </div>
      <button type="button" class="fm-btn-primary" id="fm-copy-url-btn">Seitenlink kopieren</button>
      <button type="button" class="fm-btn" id="fm-back-menu">← Zurück zum Menü</button>
    `;

    document.getElementById('fm-copy-url-btn').onclick = shareCurrentPage;
    document.getElementById('fm-back-menu').onclick = () => {
      activeView = 'menu';
      render();
    };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // 8. EVENTS & VERSCHIEBBARER BUTTON (Pointer Events für Handy & Maus)
  // =========================================================================
  function setOpen(nextOpen) {
    isOpen = nextOpen;
    if (!isOpen) {
      isEditMode = false;
      activeView = 'menu';
    }
    panelEl.classList.toggle('fm-open', isOpen);
    render();
  }

  function bindEvents() {
    fabEl.addEventListener('pointerdown', (e) => {
      isDragging = true;
      hasDragged = false;
      dragStart = {
        x: e.clientX,
        y: e.clientY,
        right: settings.position.right,
        bottom: settings.position.bottom
      };
      fabEl.setPointerCapture(e.pointerId);
    });

    fabEl.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) hasDragged = true;
      if (!hasDragged) return;

      applyPosition(dragStart.right - dx, dragStart.bottom - dy);
    });

    fabEl.addEventListener('pointerup', () => {
      if (!isDragging) return;
      isDragging = false;
      if (hasDragged) {
        saveAll();
      } else {
        setOpen(!isOpen);
      }
    });

    document.getElementById('fm-v2-close-btn').onclick = () => setOpen(false);
    document.getElementById('fm-v2-notes-btn').onclick = () => {
      activeView = activeView === 'notes' ? 'menu' : 'notes';
      isEditMode = false;
      render();
    };
    document.getElementById('fm-v2-settings-btn').onclick = () => {
      activeView = activeView === 'settings' ? 'menu' : 'settings';
      isEditMode = false;
      render();
    };
    editBtnEl.onclick = () => {
      activeView = 'menu';
      isEditMode = !isEditMode;
      render();
    };

    window.addEventListener('resize', () => {
      applyPosition(settings.position.right, settings.position.bottom);
    });
  }

  // =========================================================================
  // 9. START
  // =========================================================================
  injectStyles();
  buildDom();
  applySettings();
  bindEvents();
  render();
})();
