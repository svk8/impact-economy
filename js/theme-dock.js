/* ==========================================================================
   Style Studio Dock — 5 Color Schemes · 5 Typography Pairings ·
   7 Hero Background Modes (+ Visibility & Speed) · 4 Header Variants ·
   Universal "Save for Everyone" Shareable Link & Global Defaults
   ========================================================================== */
(function () {
  window.IPV = window.IPV || {};

  const KEYS = {
    theme:  'ev_portal_theme_v1',
    typo:   'ev_portal_typo_v1',
    anim:   'ev_portal_anim_v1',
    vis:    'ev_portal_anim_vis_v1',
    spd:    'ev_portal_anim_spd_v1',
    header: 'ev_portal_header_v1'
  };

  const DEFAULTS = Object.assign({
    theme: 'alabaster-crimson',
    typo: 'editorial-lora',
    anim: 'ripple',
    vis: 120,
    spd: 1.0,
    header: 'classic'
  }, window.IPV_STYLE_DEFAULTS || {});

  const THEMES = [
    {
      id: 'alabaster-crimson', mode: 'light',
      name: { ru: 'Алебастр и Кармин', en: 'Alabaster & Crimson' },
      sub:  { ru: 'Светлая · Фирменная', en: 'Light · Signature' },
      swatches: ['#ECE8E1', '#C61D12', '#B0863B'],
      motion: { accent: '198, 29, 18', gold: '176, 134, 59', ink: '24, 23, 22', bgRgb: '236, 232, 225', isDark: false }
    },
    {
      id: 'obsidian-ruby', mode: 'dark',
      name: { ru: 'Обсидиан и Рубин', en: 'Obsidian & Ruby' },
      sub:  { ru: 'Тёмный Неоморфизм', en: 'Dark Neumorphism' },
      swatches: ['#16161A', '#EB3B2E', '#E2B45C'],
      motion: { accent: '235, 68, 54', gold: '226, 180, 92', ink: '244, 239, 232', bgRgb: '22, 22, 26', isDark: true }
    },
    {
      id: 'ivory-emerald', mode: 'light',
      name: { ru: 'Кость и Изумруд', en: 'Ivory & Emerald' },
      sub:  { ru: 'Светлая · Академия', en: 'Light · Academic' },
      swatches: ['#E9EDE9', '#126B4E', '#A67C2E'],
      motion: { accent: '18, 107, 78', gold: '166, 124, 46', ink: '20, 29, 25', bgRgb: '233, 237, 233', isDark: false }
    },
    {
      id: 'mist-sapphire', mode: 'light',
      name: { ru: 'Туман и Сапфир', en: 'Mist & Sapphire' },
      sub:  { ru: 'Светлая · Дипломатия', en: 'Light · Diplomatic' },
      swatches: ['#E6EBF2', '#1B4D8E', '#8F6A24'],
      motion: { accent: '27, 77, 142', gold: '143, 106, 36', ink: '17, 25, 39', bgRgb: '230, 235, 242', isDark: false }
    },
    {
      id: 'graphite-gold', mode: 'dark',
      name: { ru: 'Графит и Шампань', en: 'Graphite & Gold' },
      sub:  { ru: 'Тёмный · Премиум', en: 'Dark · Executive' },
      swatches: ['#151820', '#D4A449', '#F5F1E8'],
      motion: { accent: '212, 164, 73', gold: '234, 197, 120', ink: '245, 241, 232', bgRgb: '21, 24, 32', isDark: true }
    }
  ];

  const TYPOS = [
    { id: 'editorial-lora',       name: { ru: 'Академическая классика', en: 'Academic Editorial' }, sub: 'Lora + Inter',               sampleFont: "'Lora', Georgia, serif" },
    { id: 'diplomatic-playfair',  name: { ru: 'Дипломатический стиль',  en: 'Diplomatic Serif' },   sub: 'Playfair Display + Manrope',  sampleFont: "'Playfair Display', Georgia, serif" },
    { id: 'swiss-manrope',        name: { ru: 'Швейцарский модерн',     en: 'Swiss Modernist' },    sub: 'Manrope + Golos Text',        sampleFont: "'Manrope', sans-serif" },
    { id: 'sculptural-cormorant', name: { ru: 'Музейная эстетика',      en: 'Sculptural Gallery' }, sub: 'Cormorant Garamond + Onest',  sampleFont: "'Cormorant Garamond', Georgia, serif" },
    { id: 'neo-unbounded',        name: { ru: 'Нео-геометрия / Техно',  en: 'Neo-Geometric Tech' }, sub: 'Unbounded + IBM Plex Sans',   sampleFont: "'Unbounded', sans-serif" }
  ];

  const ANIMS = [
    {
      id: 'ripple',
      name: { ru: 'Резонанс влияния', en: 'Impact Resonance' },
      sub:  { ru: 'Концентрические орбиты', en: 'Concentric orbits' },
      svg:  `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><circle cx="12" cy="12" r="6.2" opacity="0.8"/><circle cx="12" cy="12" r="10.2" opacity="0.42"/></svg>`
    },
    {
      id: 'guilloche',
      name: { ru: 'Изолинии (Гильош)', en: 'Engraved Isolines' },
      sub:  { ru: 'Гравюрное поле линий', en: 'Harmonic field lines' },
      svg:  `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 15c5-4 9-4 20-9"/><path d="M2 19c6-4 10-3 20-8" opacity="0.72"/><path d="M2 11c5-4 10-5 20-6" opacity="0.45"/></svg>`
    },
    {
      id: 'constellation',
      name: { ru: 'Сеть влияния', en: 'Influence Network' },
      sub:  { ru: 'Граф связей и импульсы', en: 'Graph & subtle pulses' },
      svg:  `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 17L12 7L19 13L11 19Z" opacity="0.55"/><circle cx="5" cy="17" r="2" fill="currentColor"/><circle cx="12" cy="7" r="2.2" fill="currentColor"/><circle cx="19" cy="13" r="2" fill="currentColor"/></svg>`
    },
    {
      id: 'meridian',
      name: { ru: 'Глобус (Меридианы)', en: '3D Meridian Globe' },
      sub:  { ru: 'Вращение сферы и хабы', en: 'Rotating sphere & hubs' },
      svg:  `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/></svg>`
    },
    {
      id: 'aurora',
      name: { ru: 'Световые сферы', en: 'Ambient Light Mesh' },
      sub:  { ru: 'Мягкое свечение без линий', en: 'Soft atmospheric glow' },
      svg:  `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9.5" cy="11" r="5.5" opacity="0.75"/><circle cx="15" cy="13" r="5" opacity="0.45"/></svg>`
    },
    {
      id: 'ribbon3d',
      name: { ru: 'Шёлковая лента', en: 'Sculpted Silk Ribbon' },
      sub:  { ru: 'Плавный плиссированный поток', en: 'Calm pleated silk wave' },
      svg:  `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 16c4-6 9-6 13-1s5 4 7-3"/><path d="M2 12c4-5 9-5 13 0s5 4 7-3" opacity="0.55"/></svg>`
    },
    {
      id: 'livephoto',
      name: { ru: 'Живое фото', en: 'Live Cinema Photo' },
      sub:  { ru: 'Архитектура + кино-зум', en: 'Architecture Ken Burns' },
      svg:  `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M21 15l-5-4-4.5 4.5-2.5-2-6 5.5"/></svg>`
    }
  ];

  const HEADERS = [
    {
      id: 'classic',
      name: { ru: 'Классическая', en: 'Classic Institutional' },
      sub:  { ru: 'Служебная полоса + полная шапка', en: 'Utility ribbon + full header' },
      svg:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="4" width="20" height="3.5" rx="1" fill="currentColor" opacity="0.45"/><rect x="2" y="10" width="20" height="8" rx="1.8"/></svg>`
    },
    {
      id: 'floating',
      name: { ru: 'Парящая капсула', en: 'Floating Capsule' },
      sub:  { ru: 'Скруглённая шапка с воздухом', en: 'Rounded pill bar with air' },
      svg:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="7" width="18" height="10" rx="5"/><circle cx="8" cy="12" r="1.5" fill="currentColor"/><line x1="12" y1="12" x2="17" y2="12"/></svg>`
    },
    {
      id: 'minimal',
      name: { ru: 'Чистый минимализм', en: 'Clean Minimal' },
      sub:  { ru: 'Без верхней чёрной полосы', en: 'No top bar, max air' },
      svg:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="6" width="20" height="11" rx="2"/><line x1="6" y1="11.5" x2="14" y2="11.5"/><circle cx="18" cy="11.5" r="1.4" fill="currentColor"/></svg>`
    },
    {
      id: 'centered',
      name: { ru: 'Академическая по центру', en: 'Centered Editorial' },
      sub:  { ru: 'Двухъярусная журнальная шапка', en: 'Two-tier centered masthead' },
      svg:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><line x1="7" y1="7" x2="17" y2="7" stroke-width="2.2"/><line x1="3" y1="12" x2="21" y2="12" opacity="0.45"/><line x1="5" y1="16.5" x2="19" y2="16.5"/></svg>`
    }
  ];

  // Resolve initial state: URL params (highest priority, shareable for everyone) -> localStorage -> global DEFAULTS
  let currentThemeId  = DEFAULTS.theme;
  let currentTypoId   = DEFAULTS.typo;
  let currentAnimId   = DEFAULTS.anim;
  let currentHeaderId = DEFAULTS.header;
  let animVisibility  = DEFAULTS.vis;
  let animSpeed       = DEFAULTS.spd;
  let activeDockTab   = 'colors'; // 'colors' | 'typo' | 'anim' | 'header'
  let isOpen = false;
  let savedFeedbackTimer = null;
  let savedFeedback = false;

  try {
    const sTheme  = localStorage.getItem(KEYS.theme);
    const sTypo   = localStorage.getItem(KEYS.typo);
    const sAnim   = localStorage.getItem(KEYS.anim);
    const sHeader = localStorage.getItem(KEYS.header);
    const sVis    = localStorage.getItem(KEYS.vis);
    const sSpd    = localStorage.getItem(KEYS.spd);

    if (sTheme && THEMES.some(t => t.id === sTheme))   currentThemeId = sTheme;
    if (sTypo && TYPOS.some(f => f.id === sTypo))      currentTypoId = sTypo;
    if (sAnim && ANIMS.some(a => a.id === sAnim))      currentAnimId = sAnim;
    if (sHeader && HEADERS.some(h => h.id === sHeader)) currentHeaderId = sHeader;
    if (sVis !== null && !Number.isNaN(Number(sVis)))  animVisibility = Math.max(0, Math.min(220, Number(sVis)));
    if (sSpd !== null && !Number.isNaN(Number(sSpd)))  animSpeed = Math.max(0, Math.min(2.5, Number(sSpd)));
  } catch (e) {}

  // URL parameters override localStorage so a shared link looks identical for EVERYONE
  try {
    const params = new URLSearchParams(window.location.search);
    const pt = params.get('t') || params.get('theme');
    const pf = params.get('f') || params.get('typo');
    const pa = params.get('a') || params.get('anim');
    const ph = params.get('h') || params.get('header');
    const pv = params.get('v') || params.get('vis');
    const ps = params.get('s') || params.get('spd');
    let fromUrl = false;
    if (pt && THEMES.some(t => t.id === pt))   { currentThemeId = pt; fromUrl = true; }
    if (pf && TYPOS.some(f => f.id === pf))    { currentTypoId = pf; fromUrl = true; }
    if (pa && ANIMS.some(a => a.id === pa))    { currentAnimId = pa; fromUrl = true; }
    if (ph && HEADERS.some(h => h.id === ph))  { currentHeaderId = ph; fromUrl = true; }
    if (pv !== null && !Number.isNaN(Number(pv))) { animVisibility = Math.max(0, Math.min(220, Number(pv))); fromUrl = true; }
    if (ps !== null && !Number.isNaN(Number(ps))) { animSpeed = Math.max(0, Math.min(2.5, Number(ps))); fromUrl = true; }
    if (fromUrl) persistAll();
  } catch (e) {}

  function persistAll() {
    try {
      localStorage.setItem(KEYS.theme, currentThemeId);
      localStorage.setItem(KEYS.typo, currentTypoId);
      localStorage.setItem(KEYS.anim, currentAnimId);
      localStorage.setItem(KEYS.header, currentHeaderId);
      localStorage.setItem(KEYS.vis, String(animVisibility));
      localStorage.setItem(KEYS.spd, String(animSpeed));
    } catch (e) {}
  }

  function buildShareUrl() {
    const u = new URL(window.location.href);
    u.searchParams.set('t', currentThemeId);
    u.searchParams.set('f', currentTypoId);
    u.searchParams.set('a', currentAnimId);
    u.searchParams.set('v', String(animVisibility));
    u.searchParams.set('s', animSpeed.toFixed(1));
    u.searchParams.set('h', currentHeaderId);
    return u.toString();
  }

  function getActiveTheme() {
    return THEMES.find(t => t.id === currentThemeId) || THEMES[0];
  }

  function applyDomAttributes() {
    const theme = getActiveTheme();
    document.documentElement.setAttribute('data-theme', theme.id);
    document.documentElement.setAttribute('data-theme-mode', theme.mode);
    document.documentElement.setAttribute('data-typo', currentTypoId);
    document.documentElement.setAttribute('data-hero-anim', currentAnimId);
    document.documentElement.setAttribute('data-header', currentHeaderId);
  }

  function applyTheme(id, persist = true) {
    const theme = THEMES.find(t => t.id === id) || THEMES[0];
    currentThemeId = theme.id;
    applyDomAttributes();
    if (persist) persistAll();
    renderDock();
  }

  function applyTypo(id, persist = true) {
    const typo = TYPOS.find(f => f.id === id) || TYPOS[0];
    currentTypoId = typo.id;
    applyDomAttributes();
    if (persist) persistAll();
    renderDock();
  }

  function applyAnim(id, persist = true) {
    const anim = ANIMS.find(a => a.id === id) || ANIMS[0];
    currentAnimId = anim.id;
    applyDomAttributes();
    if (persist) persistAll();
    renderDock();
  }

  function applyHeader(id, persist = true) {
    const hdr = HEADERS.find(h => h.id === id) || HEADERS[0];
    currentHeaderId = hdr.id;
    applyDomAttributes();
    if (persist) persistAll();
    renderDock();
  }

  function showPortalToast(msg) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${window.IPV.icon ? window.IPV.icon('checkCircle', 17) : '✓'} <span>${msg}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'all 200ms';
      setTimeout(() => el.remove(), 220);
    }, 3400);
  }

  function saveForEveryone() {
    persistAll();
    const url = buildShareUrl();
    try { history.replaceState(null, '', url); } catch (e) {}

    const lang = (window.IPV.state && window.IPV.state.lang === 'en') ? 'en' : 'ru';
    const msg = lang === 'ru'
      ? 'Стиль сохранён в URL и скопирован — откроется в этом виде у всех!'
      : 'Style saved to shareable URL & copied — opens identically for everyone!';

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    showPortalToast(msg);

    savedFeedback = true;
    clearTimeout(savedFeedbackTimer);
    renderDock();
    savedFeedbackTimer = setTimeout(() => {
      savedFeedback = false;
      renderDock();
    }, 2400);
  }

  function resetStyles() {
    currentThemeId  = DEFAULTS.theme;
    currentTypoId   = DEFAULTS.typo;
    currentAnimId   = DEFAULTS.anim;
    currentHeaderId = DEFAULTS.header;
    animVisibility  = DEFAULTS.vis;
    animSpeed       = DEFAULTS.spd;
    persistAll();
    try {
      const u = new URL(window.location.href);
      ['t', 'f', 'a', 'v', 's', 'h', 'theme', 'typo', 'anim', 'vis', 'spd', 'header'].forEach(k => u.searchParams.delete(k));
      history.replaceState(null, '', u.toString());
    } catch (e) {}
    applyDomAttributes();
    renderDock();
  }

  window.IPV.getMotionPalette    = () => getActiveTheme().motion;
  window.IPV.getHeroAnim         = () => currentAnimId;
  window.IPV.getHeroAnimSettings = () => ({ visibility: animVisibility / 100, speed: animSpeed });
  window.IPV.setTheme    = applyTheme;
  window.IPV.setTypo     = applyTypo;
  window.IPV.setHeroAnim = applyAnim;
  window.IPV.setHeader   = applyHeader;

  function renderDock() {
    let dock = document.getElementById('theme-dock');
    if (!dock) {
      dock = document.createElement('aside');
      dock.id = 'theme-dock';
      dock.className = 'theme-dock';
      dock.setAttribute('aria-label', 'Настройка стиля портала');
      document.body.appendChild(dock);
    }

    const lang = (window.IPV.state && window.IPV.state.lang === 'en') ? 'en' : 'ru';
    const active = getActiveTheme();

    let bodyHtml = '';
    if (activeDockTab === 'colors') {
      bodyHtml = `<div class="theme-dock__list">` + THEMES.map(t => `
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
      `).join('') + `</div>`;
    } else if (activeDockTab === 'typo') {
      bodyHtml = `<div class="theme-dock__list">` + TYPOS.map(f => `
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
      `).join('') + `</div>`;
    } else if (activeDockTab === 'anim') {
      bodyHtml = `<div class="theme-dock__list theme-dock__list--scroll">` + ANIMS.map(a => `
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
      `).join('') + `</div>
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
    } else {
      bodyHtml = `<div class="theme-dock__list">` + HEADERS.map(h => `
        <button type="button" class="theme-option ${h.id === currentHeaderId ? 'is-active' : ''}" data-header-pick="${h.id}">
          <div class="theme-option__left">
            <span class="theme-option__glyph" aria-hidden="true">${h.svg}</span>
            <div>
              <div class="theme-option__name">${h.name[lang]}</div>
              <div class="theme-option__sub">${h.sub[lang]}</div>
            </div>
          </div>
          <span class="theme-option__check" aria-hidden="true">✓</span>
        </button>
      `).join('') + `</div>`;
    }

    dock.classList.toggle('is-open', isOpen);
    dock.innerHTML = `
      <button type="button" class="theme-dock__tab" data-theme-toggle aria-expanded="${isOpen ? 'true' : 'false'}" title="${lang === 'ru' ? 'Цвета, шрифты, фон и шапка' : 'Colors, fonts, hero & header'}">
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

        <div class="theme-dock__seg theme-dock__seg--4" role="tablist">
          <button type="button" role="tab" aria-selected="${activeDockTab === 'colors'}" class="theme-dock__seg-btn ${activeDockTab === 'colors' ? 'is-active' : ''}" data-dock-tab="colors">
            ${lang === 'ru' ? 'Цвет' : 'Color'}
          </button>
          <button type="button" role="tab" aria-selected="${activeDockTab === 'typo'}" class="theme-dock__seg-btn ${activeDockTab === 'typo' ? 'is-active' : ''}" data-dock-tab="typo">
            ${lang === 'ru' ? 'Шрифт' : 'Font'}
          </button>
          <button type="button" role="tab" aria-selected="${activeDockTab === 'anim'}" class="theme-dock__seg-btn ${activeDockTab === 'anim' ? 'is-active' : ''}" data-dock-tab="anim">
            ${lang === 'ru' ? 'Фон' : 'Hero'}
          </button>
          <button type="button" role="tab" aria-selected="${activeDockTab === 'header'}" class="theme-dock__seg-btn ${activeDockTab === 'header' ? 'is-active' : ''}" data-dock-tab="header">
            ${lang === 'ru' ? 'Шапка' : 'Header'}
          </button>
        </div>

        ${bodyHtml}

        <div class="theme-dock__foot">
          <button type="button" class="theme-dock__save ${savedFeedback ? 'is-saved' : ''}" data-style-share>
            ${savedFeedback
              ? (lang === 'ru' ? '✓ Ссылка скопирована' : '✓ Link copied')
              : (lang === 'ru' ? 'Сохранить для всех' : 'Save for everyone')}
          </button>
          <button type="button" class="theme-dock__reset" data-style-reset title="${lang === 'ru' ? 'Сбросить стиль' : 'Reset style'}">
            ↺
          </button>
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
    if (e.target.closest('[data-theme-toggle]')) { isOpen = !isOpen; syncDockOpen(); return; }
    if (e.target.closest('[data-theme-close]'))  { isOpen = false; syncDockOpen(); return; }

    const segBtn = e.target.closest('[data-dock-tab]');
    if (segBtn) { activeDockTab = segBtn.getAttribute('data-dock-tab'); renderDock(); return; }

    const pickTheme  = e.target.closest('[data-theme-pick]');
    if (pickTheme)  { applyTheme(pickTheme.getAttribute('data-theme-pick'), true); return; }

    const pickTypo   = e.target.closest('[data-typo-pick]');
    if (pickTypo)   { applyTypo(pickTypo.getAttribute('data-typo-pick'), true); return; }

    const pickAnim   = e.target.closest('[data-anim-pick]');
    if (pickAnim)   { applyAnim(pickAnim.getAttribute('data-anim-pick'), true); return; }

    const pickHeader = e.target.closest('[data-header-pick]');
    if (pickHeader) { applyHeader(pickHeader.getAttribute('data-header-pick'), true); return; }

    if (e.target.closest('[data-style-share]')) { saveForEveryone(); return; }
    if (e.target.closest('[data-style-reset]')) { resetStyles(); return; }

    if (e.target.closest('[data-action="set-lang"]')) { setTimeout(renderDock, 0); return; }

    if (isOpen && !e.target.closest('#theme-dock')) { isOpen = false; syncDockOpen(); }
  });

  document.addEventListener('input', (e) => {
    if (e.target.matches('[data-anim-vis]')) {
      animVisibility = Math.max(0, Math.min(220, Number(e.target.value)));
      const out = document.getElementById('anim-vis-val');
      if (out) out.textContent = `${animVisibility}%`;
      persistAll();
      return;
    }
    if (e.target.matches('[data-anim-spd]')) {
      animSpeed = Math.max(0, Math.min(2.5, Number(e.target.value)));
      const out = document.getElementById('anim-spd-val');
      if (out) out.textContent = `${animSpeed.toFixed(1)}×`;
      persistAll();
      return;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) { isOpen = false; syncDockOpen(); }
  });

  applyDomAttributes();
  renderDock();
})();
