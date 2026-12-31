/* ==========================================================================
   5 Neumorphism 2.0 Color Schemes + 5 Curated Typography Pairings
   Floating Right-Edge Side Tab Dock with Smooth Slide-Out Drawer
   Synced with 3D WebGL Hero Wave & RU/EN Portal Language
   ========================================================================== */
(function () {
  window.IPV = window.IPV || {};

  const THEME_STORAGE_KEY = 'ev_portal_theme_v1';
  const TYPO_STORAGE_KEY  = 'ev_portal_typo_v1';

  const THEMES = [
    {
      id: 'alabaster-crimson',
      mode: 'light',
      name: { ru: 'Алебастр и Кармин', en: 'Alabaster & Crimson' },
      sub:  { ru: 'Светлая · Фирменная', en: 'Light · Signature' },
      swatches: ['#ECE8E1', '#C61D12', '#B0863B'],
      wave: {
        deep:   [0.28, 0.025, 0.02],
        core:   [0.84, 0.11,  0.065],
        bright: [0.99, 0.24,  0.12],
        rim:    [0.98, 0.72,  0.44],
        rgb2d:  ['235, 58, 38', '182, 22, 14']
      }
    },
    {
      id: 'obsidian-ruby',
      mode: 'dark',
      name: { ru: 'Обсидиан и Рубин', en: 'Obsidian & Ruby' },
      sub:  { ru: 'Тёмный Неоморфизм', en: 'Dark Neumorphism' },
      swatches: ['#16161A', '#EB3B2E', '#E2B45C'],
      wave: {
        deep:   [0.24, 0.02, 0.025],
        core:   [0.86, 0.12, 0.08],
        bright: [1.00, 0.28, 0.16],
        rim:    [0.98, 0.76, 0.46],
        rgb2d:  ['245, 72, 56', '196, 26, 20']
      }
    },
    {
      id: 'ivory-emerald',
      mode: 'light',
      name: { ru: 'Кость и Изумруд', en: 'Ivory & Emerald' },
      sub:  { ru: 'Светлая · Академия', en: 'Light · Academic' },
      swatches: ['#E9EDE9', '#126B4E', '#A67C2E'],
      wave: {
        deep:   [0.03, 0.16, 0.11],
        core:   [0.08, 0.46, 0.33],
        bright: [0.16, 0.68, 0.48],
        rim:    [0.88, 0.80, 0.48],
        rgb2d:  ['32, 152, 110', '16, 98, 70']
      }
    },
    {
      id: 'mist-sapphire',
      mode: 'light',
      name: { ru: 'Туман и Сапфир', en: 'Mist & Sapphire' },
      sub:  { ru: 'Светлая · Дипломатия', en: 'Light · Diplomatic' },
      swatches: ['#E6EBF2', '#1B4D8E', '#8F6A24'],
      wave: {
        deep:   [0.04, 0.10, 0.24],
        core:   [0.11, 0.31, 0.58],
        bright: [0.22, 0.48, 0.84],
        rim:    [0.86, 0.82, 0.64],
        rgb2d:  ['48, 118, 206', '24, 72, 138']
      }
    },
    {
      id: 'graphite-gold',
      mode: 'dark',
      name: { ru: 'Графит и Шампань', en: 'Graphite & Gold' },
      sub:  { ru: 'Тёмный · Премиум', en: 'Dark · Executive' },
      swatches: ['#151820', '#D4A449', '#F5F1E8'],
      wave: {
        deep:   [0.22, 0.14, 0.04],
        core:   [0.72, 0.52, 0.18],
        bright: [0.95, 0.76, 0.36],
        rim:    [1.00, 0.94, 0.78],
        rgb2d:  ['232, 186, 94', '174, 128, 44']
      }
    }
  ];

  const TYPOS = [
    {
      id: 'editorial-lora',
      name: { ru: 'Академическая классика', en: 'Academic Editorial' },
      sub:  'Lora + Inter',
      sampleFont: "'Lora', Georgia, serif"
    },
    {
      id: 'diplomatic-playfair',
      name: { ru: 'Дипломатический стиль', en: 'Diplomatic Serif' },
      sub:  'Playfair Display + Manrope',
      sampleFont: "'Playfair Display', Georgia, serif"
    },
    {
      id: 'swiss-manrope',
      name: { ru: 'Швейцарский модерн', en: 'Swiss Modernist' },
      sub:  'Manrope + Golos Text',
      sampleFont: "'Manrope', sans-serif"
    },
    {
      id: 'sculptural-cormorant',
      name: { ru: 'Музейная эстетика', en: 'Sculptural Gallery' },
      sub:  'Cormorant Garamond + Onest',
      sampleFont: "'Cormorant Garamond', Georgia, serif"
    },
    {
      id: 'neo-unbounded',
      name: { ru: 'Нео-геометрия / Техно', en: 'Neo-Geometric Tech' },
      sub:  'Unbounded + IBM Plex Sans',
      sampleFont: "'Unbounded', sans-serif"
    }
  ];

  let currentThemeId = 'alabaster-crimson';
  let currentTypoId  = 'editorial-lora';
  let activeDockTab  = 'colors'; // 'colors' | 'typo'
  let isOpen = false;

  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme && THEMES.some(t => t.id === savedTheme)) currentThemeId = savedTheme;
    const savedTypo = localStorage.getItem(TYPO_STORAGE_KEY);
    if (savedTypo && TYPOS.some(f => f.id === savedTypo)) currentTypoId = savedTypo;
  } catch (e) {}

  function getActiveTheme() {
    return THEMES.find(t => t.id === currentThemeId) || THEMES[0];
  }

  function applyTheme(id, persist = true) {
    const theme = THEMES.find(t => t.id === id) || THEMES[0];
    currentThemeId = theme.id;
    document.documentElement.setAttribute('data-theme', theme.id);
    document.documentElement.setAttribute('data-theme-mode', theme.mode);
    if (persist) {
      try { localStorage.setItem(THEME_STORAGE_KEY, theme.id); } catch (e) {}
    }
    renderDock();
  }

  function applyTypo(id, persist = true) {
    const typo = TYPOS.find(f => f.id === id) || TYPOS[0];
    currentTypoId = typo.id;
    document.documentElement.setAttribute('data-typo', typo.id);
    if (persist) {
      try { localStorage.setItem(TYPO_STORAGE_KEY, typo.id); } catch (e) {}
    }
    renderDock();
  }

  window.IPV.getWavePalette = function () {
    return getActiveTheme().wave;
  };
  window.IPV.setTheme = applyTheme;
  window.IPV.setTypo  = applyTypo;

  function renderDock() {
    let dock = document.getElementById('theme-dock');
    if (!dock) {
      dock = document.createElement('aside');
      dock.id = 'theme-dock';
      dock.className = 'theme-dock';
      dock.setAttribute('aria-label', 'Выбор цветовой схемы и типографики');
      document.body.appendChild(dock);
    }

    const lang = (window.IPV.state && window.IPV.state.lang === 'en') ? 'en' : 'ru';
    const active = getActiveTheme();

    const listHtml = activeDockTab === 'colors'
      ? THEMES.map(t => `
          <button type="button" class="theme-option ${t.id === currentThemeId ? 'is-active' : ''}" data-theme-pick="${t.id}">
            <div class="theme-option__left">
              <div class="theme-option__swatches" aria-hidden="true">
                <span class="theme-option__swatch" style="background:${t.swatches[0]}"></span>
                <span class="theme-option__swatch" style="background:${t.swatches[1]}"></span>
                <span class="theme-option__swatch" style="background:${t.swatches[2]}"></span>
              </div>
              <div>
                <div class="theme-option__name">${t.name[lang]}</div>
                <div class="theme-option__sub">${t.sub[lang]}</div>
              </div>
            </div>
            <span class="theme-option__check" aria-hidden="true">✓</span>
          </button>
        `).join('')
      : TYPOS.map(f => `
          <button type="button" class="theme-option ${f.id === currentTypoId ? 'is-active' : ''}" data-typo-pick="${f.id}">
            <div class="theme-option__left">
              <span class="theme-option__glyph" style="font-family:${f.sampleFont};" aria-hidden="true">Аа</span>
              <div>
                <div class="theme-option__name">${f.name[lang]}</div>
                <div class="theme-option__sub">${f.sub}</div>
              </div>
            </div>
            <span class="theme-option__check" aria-hidden="true">✓</span>
          </button>
        `).join('');

    dock.classList.toggle('is-open', isOpen);
    dock.innerHTML = `
      <button type="button" class="theme-dock__tab" data-theme-toggle aria-expanded="${isOpen ? 'true' : 'false'}" title="${lang === 'ru' ? 'Цветовые схемы и типографика' : 'Color schemes & typography'}">
        <span class="theme-dock__dots" aria-hidden="true">
          <span class="theme-dock__dot" style="background:${active.swatches[1]}"></span>
          <span class="theme-dock__dot" style="background:${active.swatches[2]}"></span>
          <span class="theme-dock__dot" style="background:${active.swatches[0]}"></span>
        </span>
        <span class="theme-dock__aa" aria-hidden="true">Аа</span>
        <span class="theme-dock__label">${lang === 'ru' ? 'Стиль' : 'Style'}</span>
      </button>

      <div class="theme-dock__panel" role="dialog" aria-label="${lang === 'ru' ? 'Настройка стиля' : 'Style switcher'}">
        <div class="theme-dock__head">
          <span class="theme-dock__title">${lang === 'ru' ? 'Стиль портала' : 'Portal Style'}</span>
          <button type="button" class="theme-dock__close" data-theme-close aria-label="${lang === 'ru' ? 'Закрыть' : 'Close'}">×</button>
        </div>

        <div class="theme-dock__seg" role="tablist">
          <button type="button" role="tab" aria-selected="${activeDockTab === 'colors'}" class="theme-dock__seg-btn ${activeDockTab === 'colors' ? 'is-active' : ''}" data-dock-tab="colors">
            ${lang === 'ru' ? 'Цвета (5)' : 'Colors (5)'}
          </button>
          <button type="button" role="tab" aria-selected="${activeDockTab === 'typo'}" class="theme-dock__seg-btn ${activeDockTab === 'typo' ? 'is-active' : ''}" data-dock-tab="typo">
            ${lang === 'ru' ? 'Шрифт (5)' : 'Fonts (5)'}
          </button>
        </div>

        <div class="theme-dock__list">
          ${listHtml}
        </div>
      </div>
    `;
  }

  function syncDockOpen() {
    const dock = document.getElementById('theme-dock');
    if (!dock) return;
    dock.classList.toggle('is-open', isOpen);
    const tab = dock.querySelector('[data-theme-toggle]');
    if (tab) tab.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-theme-toggle]');
    if (toggleBtn) {
      isOpen = !isOpen;
      syncDockOpen();
      return;
    }

    const closeBtn = e.target.closest('[data-theme-close]');
    if (closeBtn) {
      isOpen = false;
      syncDockOpen();
      return;
    }

    const segBtn = e.target.closest('[data-dock-tab]');
    if (segBtn) {
      activeDockTab = segBtn.getAttribute('data-dock-tab');
      renderDock();
      return;
    }

    const pickTheme = e.target.closest('[data-theme-pick]');
    if (pickTheme) {
      applyTheme(pickTheme.getAttribute('data-theme-pick'), true);
      return;
    }

    const pickTypo = e.target.closest('[data-typo-pick]');
    if (pickTypo) {
      applyTypo(pickTypo.getAttribute('data-typo-pick'), true);
      return;
    }

    if (e.target.closest('[data-action="set-lang"]')) {
      setTimeout(renderDock, 0);
      return;
    }

    if (isOpen && !e.target.closest('#theme-dock')) {
      isOpen = false;
      syncDockOpen();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      isOpen = false;
      syncDockOpen();
    }
  });

  // Apply saved preferences immediately before first paint
  document.documentElement.setAttribute('data-typo', currentTypoId);
  applyTheme(currentThemeId, false);
})();
