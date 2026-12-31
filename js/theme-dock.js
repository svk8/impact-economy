/* ==========================================================================
   5 Color Schemes + 5 Curated Typography Pairings + 3 Dignified Hero Animations
   Floating Right-Edge Side Tab Dock with Smooth Slide-Out Drawer
   ========================================================================== */
(function () {
  window.IPV = window.IPV || {};

  const THEME_STORAGE_KEY = 'ev_portal_theme_v1';
  const TYPO_STORAGE_KEY  = 'ev_portal_typo_v1';
  const ANIM_STORAGE_KEY  = 'ev_portal_anim_v1';
  const VIS_STORAGE_KEY   = 'ev_portal_anim_vis_v1';
  const SPD_STORAGE_KEY   = 'ev_portal_anim_spd_v1';

  const THEMES = [
    {
      id: 'alabaster-crimson',
      mode: 'light',
      name: { ru: 'Алебастр и Кармин', en: 'Alabaster & Crimson' },
      sub:  { ru: 'Светлая · Фирменная', en: 'Light · Signature' },
      swatches: ['#ECE8E1', '#C61D12', '#B0863B'],
      motion: { accent: '198, 29, 18', gold: '176, 134, 59', ink: '24, 23, 22', isDark: false }
    },
    {
      id: 'obsidian-ruby',
      mode: 'dark',
      name: { ru: 'Обсидиан и Рубин', en: 'Obsidian & Ruby' },
      sub:  { ru: 'Тёмный Неоморфизм', en: 'Dark Neumorphism' },
      swatches: ['#16161A', '#EB3B2E', '#E2B45C'],
      motion: { accent: '235, 68, 54', gold: '226, 180, 92', ink: '244, 239, 232', isDark: true }
    },
    {
      id: 'ivory-emerald',
      mode: 'light',
      name: { ru: 'Кость и Изумруд', en: 'Ivory & Emerald' },
      sub:  { ru: 'Светлая · Академия', en: 'Light · Academic' },
      swatches: ['#E9EDE9', '#126B4E', '#A67C2E'],
      motion: { accent: '18, 107, 78', gold: '166, 124, 46', ink: '20, 29, 25', isDark: false }
    },
    {
      id: 'mist-sapphire',
      mode: 'light',
      name: { ru: 'Туман и Сапфир', en: 'Mist & Sapphire' },
      sub:  { ru: 'Светлая · Дипломатия', en: 'Light · Diplomatic' },
      swatches: ['#E6EBF2', '#1B4D8E', '#8F6A24'],
      motion: { accent: '27, 77, 142', gold: '143, 106, 36', ink: '17, 25, 39', isDark: false }
    },
    {
      id: 'graphite-gold',
      mode: 'dark',
      name: { ru: 'Графит и Шампань', en: 'Graphite & Gold' },
      sub:  { ru: 'Тёмный · Премиум', en: 'Dark · Executive' },
      swatches: ['#151820', '#D4A449', '#F5F1E8'],
      motion: { accent: '212, 164, 73', gold: '234, 197, 120', ink: '245, 241, 232', isDark: true }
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

  const ANIMS = [
    {
      id: 'ripple',
      name: { ru: 'Резонанс влияния', en: 'Impact Resonance' },
      sub:  { ru: 'Спокойные концентрические орбиты', en: 'Calm concentric orbits' },
      svg:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><circle cx="12" cy="12" r="6.2" opacity="0.8"/><circle cx="12" cy="12" r="10.2" opacity="0.42"/></svg>`
    },
    {
      id: 'guilloche',
      name: { ru: 'Изолинии (Гильош)', en: 'Engraved Isolines' },
      sub:  { ru: 'Тонкая гравюрная геометрия поля', en: 'Fine harmonic field lines' },
      svg:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 15c5-4 9-4 20-9"/><path d="M2 19c6-4 10-3 20-8" opacity="0.72"/><path d="M2 11c5-4 10-5 20-6" opacity="0.45"/></svg>`
    },
    {
      id: 'constellation',
      name: { ru: 'Сеть влияния', en: 'Influence Network' },
      sub:  { ru: 'Академический граф и импульсы', en: 'Institutional graph & pulses' },
      svg:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 17L12 7L19 13L11 19Z" opacity="0.55"/><circle cx="5" cy="17" r="2" fill="currentColor"/><circle cx="12" cy="7" r="2.2" fill="currentColor"/><circle cx="19" cy="13" r="2" fill="currentColor"/><circle cx="11" cy="19" r="1.7" fill="currentColor"/></svg>`
    }
  ];

  let currentThemeId = 'alabaster-crimson';
  let currentTypoId  = 'editorial-lora';
  let currentAnimId  = 'ripple';
  let animVisibility = 120; // percent 0..220
  let animSpeed      = 1.0; // multiplier 0..2.5
  let activeDockTab  = 'colors'; // 'colors' | 'typo' | 'anim'
  let isOpen = false;

  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme && THEMES.some(t => t.id === savedTheme)) currentThemeId = savedTheme;
    const savedTypo = localStorage.getItem(TYPO_STORAGE_KEY);
    if (savedTypo && TYPOS.some(f => f.id === savedTypo)) currentTypoId = savedTypo;
    const savedAnim = localStorage.getItem(ANIM_STORAGE_KEY);
    if (savedAnim && ANIMS.some(a => a.id === savedAnim)) currentAnimId = savedAnim;
    const savedVis = localStorage.getItem(VIS_STORAGE_KEY);
    if (savedVis !== null && !Number.isNaN(Number(savedVis))) {
      animVisibility = Math.max(0, Math.min(220, Number(savedVis)));
    }
    const savedSpd = localStorage.getItem(SPD_STORAGE_KEY);
    if (savedSpd !== null && !Number.isNaN(Number(savedSpd))) {
      animSpeed = Math.max(0, Math.min(2.5, Number(savedSpd)));
    }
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

  function applyAnim(id, persist = true) {
    const anim = ANIMS.find(a => a.id === id) || ANIMS[0];
    currentAnimId = anim.id;
    document.documentElement.setAttribute('data-hero-anim', anim.id);
    if (persist) {
      try { localStorage.setItem(ANIM_STORAGE_KEY, anim.id); } catch (e) {}
    }
    renderDock();
  }

  window.IPV.getMotionPalette = function () {
    return getActiveTheme().motion;
  };
  window.IPV.getHeroAnim = function () {
    return currentAnimId;
  };
  window.IPV.getHeroAnimSettings = function () {
    return {
      visibility: animVisibility / 100,
      speed: animSpeed
    };
  };
  window.IPV.setTheme    = applyTheme;
  window.IPV.setTypo     = applyTypo;
  window.IPV.setHeroAnim = applyAnim;

  function renderDock() {
    let dock = document.getElementById('theme-dock');
    if (!dock) {
      dock = document.createElement('aside');
      dock.id = 'theme-dock';
      dock.className = 'theme-dock';
      dock.setAttribute('aria-label', 'Выбор цветовой схемы, типографики и анимации');
      document.body.appendChild(dock);
    }

    const lang = (window.IPV.state && window.IPV.state.lang === 'en') ? 'en' : 'ru';
    const active = getActiveTheme();

    let listHtml = '';
    if (activeDockTab === 'colors') {
      listHtml = THEMES.map(t => `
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
      `).join('');
    } else if (activeDockTab === 'typo') {
      listHtml = TYPOS.map(f => `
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
    } else {
      listHtml = ANIMS.map(a => `
        <button type="button" class="theme-option ${a.id === currentAnimId ? 'is-active' : ''}" data-anim-pick="${a.id}">
          <div class="theme-option__left">
            <span class="theme-option__glyph" aria-hidden="true">${a.svg}</span>
            <div>
              <div class="theme-option__name">${a.name[lang]}</div>
              <div class="theme-option__sub">${a.sub[lang]}</div>
            </div>
          </div>
          <span class="theme-option__check" aria-hidden="true">✓</span>
        </button>
      `).join('') + `
        <div class="theme-dock__sliders">
          <div class="theme-slider-row">
            <div class="theme-slider-row__head">
              <span>${lang === 'ru' ? 'Видимость' : 'Visibility'}</span>
              <span class="theme-slider-row__val" id="anim-vis-val">${animVisibility}%</span>
            </div>
            <input type="range" class="theme-range" data-anim-vis min="0" max="220" step="10" value="${animVisibility}" aria-label="${lang === 'ru' ? 'Видимость анимации' : 'Animation visibility'}">
          </div>
          <div class="theme-slider-row">
            <div class="theme-slider-row__head">
              <span>${lang === 'ru' ? 'Скорость' : 'Speed'}</span>
              <span class="theme-slider-row__val" id="anim-spd-val">${animSpeed.toFixed(1)}×</span>
            </div>
            <input type="range" class="theme-range" data-anim-spd min="0" max="2.5" step="0.1" value="${animSpeed.toFixed(1)}" aria-label="${lang === 'ru' ? 'Скорость анимации' : 'Animation speed'}">
          </div>
        </div>
      `;
    }

    dock.classList.toggle('is-open', isOpen);
    dock.innerHTML = `
      <button type="button" class="theme-dock__tab" data-theme-toggle aria-expanded="${isOpen ? 'true' : 'false'}" title="${lang === 'ru' ? 'Цвета, шрифты и анимация Hero' : 'Colors, fonts & Hero motion'}">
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

        <div class="theme-dock__seg theme-dock__seg--3" role="tablist">
          <button type="button" role="tab" aria-selected="${activeDockTab === 'colors'}" class="theme-dock__seg-btn ${activeDockTab === 'colors' ? 'is-active' : ''}" data-dock-tab="colors">
            ${lang === 'ru' ? 'Цвет' : 'Color'}
          </button>
          <button type="button" role="tab" aria-selected="${activeDockTab === 'typo'}" class="theme-dock__seg-btn ${activeDockTab === 'typo' ? 'is-active' : ''}" data-dock-tab="typo">
            ${lang === 'ru' ? 'Шрифт' : 'Font'}
          </button>
          <button type="button" role="tab" aria-selected="${activeDockTab === 'anim'}" class="theme-dock__seg-btn ${activeDockTab === 'anim' ? 'is-active' : ''}" data-dock-tab="anim">
            ${lang === 'ru' ? 'Фон' : 'Hero'}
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

    const pickAnim = e.target.closest('[data-anim-pick]');
    if (pickAnim) {
      applyAnim(pickAnim.getAttribute('data-anim-pick'), true);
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

  document.addEventListener('input', (e) => {
    if (e.target.matches('[data-anim-vis]')) {
      animVisibility = Math.max(0, Math.min(220, Number(e.target.value)));
      const out = document.getElementById('anim-vis-val');
      if (out) out.textContent = `${animVisibility}%`;
      try { localStorage.setItem(VIS_STORAGE_KEY, String(animVisibility)); } catch (err) {}
      return;
    }
    if (e.target.matches('[data-anim-spd]')) {
      animSpeed = Math.max(0, Math.min(2.5, Number(e.target.value)));
      const out = document.getElementById('anim-spd-val');
      if (out) out.textContent = `${animSpeed.toFixed(1)}×`;
      try { localStorage.setItem(SPD_STORAGE_KEY, String(animSpeed)); } catch (err) {}
      return;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      isOpen = false;
      syncDockOpen();
    }
  });

  document.documentElement.setAttribute('data-typo', currentTypoId);
  document.documentElement.setAttribute('data-hero-anim', currentAnimId);
  applyTheme(currentThemeId, false);
})();
