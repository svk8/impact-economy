/* ==========================================================================
   Application Controller — State, Routing, Rendering, Event Delegation & Toasts
   ========================================================================== */
(function () {
  window.IPV = window.IPV || {};

  const ROUTES = ['home', 'about', 'education', 'research', 'lectures', 'events', 'partners', 'student', 'partner', 'admin'];

  window.IPV.state = {
    lang: 'ru',
    role: 'guest', // guest | student | partner | admin
    route: 'home',
    mobileMenuOpen: false,
    selectedOrgNode: 'ano',
    hoveredOrgNode: null,
    taxBudget: 5,
    taxMechanism: 'rnd',
    articleCategory: 'all',
    articleSearch: '',
    lectureTopic: 'all',
    eventFilter: 'all',
    studentTab: 'overview',
    partnerTab: 'research',
    adminTab: 'overview',
    modal: null,
    data: window.IPV.loadStore()
  };

  function toast(msg) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${window.IPV.icon('checkCircle', 17)} <span>${msg}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'all 200ms';
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  function persist() {
    window.IPV.saveStore(window.IPV.state.data);
  }

  function navigate(route, opts = {}) {
    if (!ROUTES.includes(route)) route = 'home';
    window.IPV.state.route = route;
    window.IPV.state.mobileMenuOpen = false;
    if (route === 'student') window.IPV.state.role = 'student';
    if (route === 'partner') window.IPV.state.role = 'partner';
    if (route === 'admin') window.IPV.state.role = 'admin';
    if (opts.subtab && route === 'student') window.IPV.state.studentTab = opts.subtab;
    if (window.location.hash !== '#' + route) {
      try {
        history.replaceState(null, '', '#' + route);
      } catch (e) {
        window.location.hash = route;
      }
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderHeader() {
    const { state, t, icon } = window.IPV;
    const navItems = [
      { route: 'home', label: t('navHome') },
      { route: 'about', label: t('navAbout') },
      { route: 'education', label: t('navEducation') },
      { route: 'research', label: t('navResearch') },
      { route: 'lectures', label: t('navLectures') },
      { route: 'events', label: t('navEvents') },
      { route: 'partners', label: t('navPartners') }
    ];

    const roleBtn = (role, label, targetRoute) => `
      <button type="button" class="role-switcher__btn ${state.role === role ? 'is-active' : ''}" data-action="switch-role" data-role="${role}" data-target="${targetRoute}">
        ${label}
      </button>
    `;

    return `
      <div class="top-ribbon">
        <div class="container top-ribbon__inner">
          <div class="top-ribbon__meta">
            <span class="top-ribbon__dot"></span>
            <span>${t('ribbonMeta')}</span>
          </div>
          <div class="top-ribbon__controls">
            <div class="role-switcher" role="group" aria-label="Demo Role Switcher">
              <span class="role-switcher__label">${t('demoMode')}</span>
              ${roleBtn('guest', t('roleGuest'), 'home')}
              ${roleBtn('student', t('roleStudent'), 'student')}
              ${roleBtn('partner', t('rolePartner'), 'partner')}
              ${roleBtn('admin', t('roleAdmin'), 'admin')}
            </div>
            <div class="lang-toggle" role="group" aria-label="Language">
              <button type="button" class="lang-toggle__btn ${state.lang === 'ru' ? 'is-active' : ''}" data-action="set-lang" data-lang="ru">RU</button>
              <button type="button" class="lang-toggle__btn ${state.lang === 'en' ? 'is-active' : ''}" data-action="set-lang" data-lang="en">EN</button>
            </div>
          </div>
        </div>
      </div>

      <header class="site-header">
        <div class="container site-header__inner">
          <a href="#home" class="brand" data-route="home">
            <div class="brand__crest">${window.IPV.brandLogo(false, 36)}</div>
            <div class="brand__text">
              <span class="brand__name">${t('brandName')}</span>
              <span class="brand__sub">${t('brandSub')}</span>
            </div>
          </a>

          <nav class="main-nav" aria-label="Main Navigation">
            ${navItems.map(item => `
              <a href="#${item.route}" class="main-nav__link ${state.route === item.route ? 'is-active' : ''}" data-route="${item.route}">
                ${item.label}
              </a>
            `).join('')}
          </nav>

          <div class="header-actions">
            <button type="button" class="btn btn--primary btn--sm" data-action="switch-role" data-role="student">
              ${icon('grad', 15)} ${state.role === 'student' ? t('roleStudent') : t('openCabinet')}
            </button>
            <button type="button" class="mobile-menu-btn" data-action="toggle-mobile-menu" aria-label="Menu">
              ${icon(state.mobileMenuOpen ? 'close' : 'menu', 18)}
            </button>
          </div>
        </div>

        <div class="mobile-drawer ${state.mobileMenuOpen ? 'is-open' : ''}">
          <div class="mobile-drawer__nav">
            ${navItems.map(item => `
              <a href="#${item.route}" class="main-nav__link ${state.route === item.route ? 'is-active' : ''}" data-route="${item.route}">
                ${item.label}
              </a>
            `).join('')}
          </div>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    const { state, t, icon } = window.IPV;
    const ru = state.lang === 'ru';
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px; color:#fff;">
                <span>${window.IPV.brandLogo(true, 32)}</span>
                <strong style="font-family:var(--font-serif); font-size:1.1rem;">${t('brandFull')}</strong>
              </div>
              <p style="font-size: 0.85rem; line-height: 1.65; color: rgba(255,255,255,0.68);">
                ${t('footerDesc')}
              </p>
            </div>

            <div>
              <div class="footer-title">${t('footerNavTitle')}</div>
              <div class="footer-links">
                <a href="#about" data-route="about">${t('navAbout')}</a>
                <a href="#education" data-route="education">${t('navEducation')}</a>
                <a href="#research" data-route="research">${t('navResearch')}</a>
                <a href="#lectures" data-route="lectures">${t('navLectures')}</a>
                <a href="#events" data-route="events">${t('navEvents')}</a>
                <a href="#partners" data-route="partners">${t('navPartners')}</a>
              </div>
            </div>

            <div>
              <div class="footer-title">${t('footerCabinetsTitle')}</div>
              <div class="footer-links">
                <a href="#student" data-action="switch-role" data-role="student">${t('stTitle')}</a>
                <a href="#partner" data-action="switch-role" data-role="partner">${t('ptTitle')}</a>
                <a href="#admin" data-action="switch-role" data-role="admin">${t('adTitle')}</a>
              </div>
            </div>

            <div>
              <div class="footer-title">${t('footerContactsTitle')}</div>
              <div style="font-size: 0.84rem; line-height: 1.75; color: rgba(255,255,255,0.72);">
                info@impact-economy.ru<br>
                +7 (495) 000-20-27<br>
                ${ru ? 'Москва, пр-т Вернадского, 76' : '76 Vernadskogo Ave, Moscow'}<br>
                ${ru ? 'ИНН 7704998120 · АНО' : 'Tax ID 7704998120 · ANO'}
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2026–2027 ${t('brandFull')}. ${t('footerDisclaimer')}</span>
            <button type="button" class="btn btn--ghost-light btn--sm" data-action="reset-demo">
              ${t('adResetDemo')}
            </button>
          </div>
        </div>
      </footer>
    `;
  }

  function render() {
    const { state, publicViews, portalViews, renderModal } = window.IPV;
    const app = document.getElementById('app');
    if (!app) return;

    try {
      const viewFn = publicViews[state.route] || portalViews[state.route] || publicViews.home;
      document.documentElement.lang = state.lang;

      app.innerHTML = `
        ${renderHeader()}
        <main class="page-main">${viewFn()}</main>
        ${renderFooter()}
        ${renderModal()}
      `;
      requestAnimationFrame(() => {
        drawOrganigramLines();
        if (window.IPV.mountHeroWave) window.IPV.mountHeroWave();
      });
    } catch (err) {
      app.innerHTML = `<div style="padding:32px;font-family:sans-serif;color:#A82820;"><h2>Ошибка отображения портала</h2><pre>${String(err && err.stack || err)}</pre></div>`;
    }
  }

  function drawOrganigramLines() {
    const canvas = document.getElementById('org-canvas');
    const svg = document.getElementById('org-svg-layer');
    if (!canvas || !svg) return;
    if (window.innerWidth <= 960) {
      svg.innerHTML = '';
      return;
    }

    const cRect = canvas.getBoundingClientRect();
    const nodes = {};
    canvas.querySelectorAll('[data-org-node]').forEach(el => {
      const r = el.getBoundingClientRect();
      nodes[el.getAttribute('data-org-node')] = {
        left: r.left - cRect.left,
        right: r.right - cRect.left,
        top: r.top - cRect.top,
        bottom: r.bottom - cRect.top,
        cx: (r.left + r.right) / 2 - cRect.left,
        cy: (r.top + r.bottom) / 2 - cRect.top,
        w: r.width,
        h: r.height
      };
    });

    const edges = window.IPV.ORGANIGRAM_EDGES || [];
    const focusId = window.IPV.state.hoveredOrgNode || window.IPV.state.selectedOrgNode || 'ano';
    const basePaths = [];
    const activeFlows = [];
    const ports = [];

    edges.forEach(edge => {
      const a = nodes[edge.from];
      const b = nodes[edge.to];
      if (!a || !b) return;

      const isActive = edge.from === focusId || edge.to === focusId;
      let x1, y1, x2, y2, d;

      if (edge.vertical) {
        if (edge.from === 'events' && edge.to === 'community') {
          x1 = a.cx; y1 = a.bottom;
          x2 = a.cx; y2 = b.top;
          d = `M ${x1} ${y1} L ${x2} ${y2}`;
        } else if (edge.from === 'diploma' && edge.to === 'community') {
          x1 = a.cx; y1 = a.bottom;
          x2 = a.cx; y2 = b.top;
          d = `M ${x1} ${y1} L ${x2} ${y2}`;
        } else {
          x1 = a.cx; y1 = a.bottom;
          x2 = b.cx; y2 = b.top;
          d = `M ${x1} ${y1} L ${x2} ${y2}`;
        }
      } else if (edge.curve === 'down') {
        if (edge.from === 'ano') {
          x1 = a.cx; y1 = a.bottom;
          x2 = b.left + b.w * 0.22; y2 = b.top;
          const midY = (y1 + y2) / 2;
          d = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
        } else if (edge.from === 'uni2') {
          x1 = a.cx; y1 = a.bottom;
          x2 = a.cx; y2 = b.top;
          d = `M ${x1} ${y1} L ${x2} ${y2}`;
        } else if (edge.from === 'mgimo') {
          x1 = a.right; y1 = a.cy;
          x2 = b.right; y2 = b.cy - 8;
          const gutterX = Math.max(a.right, b.right) + 12;
          d = `M ${x1} ${y1} C ${gutterX} ${y1}, ${gutterX} ${y2}, ${x2} ${y2}`;
        } else {
          // uni1 -> diploma via outer right gutter
          x1 = a.right; y1 = a.cy;
          x2 = b.right; y2 = b.cy + 8;
          const gutterX = Math.max(a.right, b.right) + 22;
          d = `M ${x1} ${y1} C ${gutterX} ${y1}, ${gutterX} ${y2}, ${x2} ${y2}`;
        }
      } else if (edge.from === 'education' && edge.to === 'diploma') {
        x1 = a.right; y1 = a.bottom - 14;
        x2 = b.left; y2 = b.cy;
        const dx = (x2 - x1) * 0.45;
        d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      } else {
        // Horizontal Left <-> Center or Center <-> Right Bezier curves
        x1 = a.right; y1 = a.cy;
        x2 = b.left;  y2 = b.cy;
        const dx = (x2 - x1) * 0.52;
        d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
      }

      const cls = `org-edge org-edge--${edge.tone}${edge.dashed ? ' org-edge--dashed' : ''} ${isActive ? 'is-active' : 'is-dimmed'}`;
      basePaths.push(`<path class="${cls}" d="${d}" />`);

      if (isActive) {
        activeFlows.push(`<path class="org-edge-flow org-edge-flow--${edge.tone}" d="${d}" />`);
      }

      const pCls = `org-port org-port--${edge.tone} ${isActive ? 'is-active' : ''}`;
      ports.push(`<circle class="${pCls}" cx="${x1}" cy="${y1}" r="${isActive ? 4.2 : 2.8}" />`);
      ports.push(`<circle class="${pCls}" cx="${x2}" cy="${y2}" r="${isActive ? 4.2 : 2.8}" />`);
    });

    svg.setAttribute('viewBox', `0 0 ${cRect.width} ${cRect.height}`);
    svg.innerHTML = basePaths.join('') + activeFlows.join('') + ports.join('');
  }

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawOrganigramLines, 90);
  });

  // Live hover tracing on desktop (does not replace full DOM — smoothly updates classes & SVG)
  document.addEventListener('mouseover', (e) => {
    if (window.innerWidth <= 960) return;
    const nodeEl = e.target.closest('[data-org-node]');
    const nextHover = nodeEl ? nodeEl.getAttribute('data-org-node') : null;
    if (nextHover && nextHover !== window.IPV.state.hoveredOrgNode) {
      window.IPV.state.hoveredOrgNode = nextHover;
      syncOrganigramHighlight();
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (window.innerWidth <= 960) return;
    const canvas = document.getElementById('org-canvas');
    if (canvas && window.IPV.state.hoveredOrgNode) {
      const related = e.relatedTarget;
      if (!related || !related.closest || !related.closest('[data-org-node]')) {
        window.IPV.state.hoveredOrgNode = null;
        syncOrganigramHighlight();
      }
    }
  });

  function syncOrganigramHighlight() {
    const canvas = document.getElementById('org-canvas');
    if (!canvas) return;
    const focusId = window.IPV.state.hoveredOrgNode || window.IPV.state.selectedOrgNode || 'ano';
    const sel = window.IPV.state.selectedOrgNode || 'ano';
    const edges = window.IPV.ORGANIGRAM_EDGES || [];
    const linked = new Set();
    edges.forEach(e => {
      if (e.from === focusId) linked.add(e.to);
      if (e.to === focusId) linked.add(e.from);
    });

    canvas.querySelectorAll('[data-org-node]').forEach(el => {
      const id = el.getAttribute('data-org-node');
      el.classList.remove('is-selected', 'is-linked', 'is-dimmed');
      if (id === sel || id === focusId) el.classList.add('is-selected');
      else if (linked.has(id)) el.classList.add('is-linked');
      else el.classList.add('is-dimmed');
    });
    drawOrganigramLines();
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast(successMsg)).catch(() => toast(successMsg));
    } else {
      toast(successMsg);
    }
  }

  // Global Delegated Click Handler
  document.addEventListener('click', (e) => {
    const state = window.IPV.state;
    const ru = state.lang === 'ru';

    const routeEl = e.target.closest('[data-route]');
    if (routeEl && !e.target.closest('[data-action]')) {
      e.preventDefault();
      navigate(routeEl.getAttribute('data-route'));
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;

    const action = actionEl.getAttribute('data-action');

    if (action === 'close-modal-backdrop') {
      if (e.target === actionEl) {
        state.modal = null;
        render();
      }
      return;
    }

    if (action === 'close-modal') {
      state.modal = null;
      render();
      return;
    }

    if (action === 'set-lang') {
      state.lang = actionEl.getAttribute('data-lang');
      render();
      return;
    }

    if (action === 'toggle-mobile-menu') {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      render();
      return;
    }

    if (action === 'switch-role') {
      e.preventDefault();
      const role = actionEl.getAttribute('data-role');
      const subtab = actionEl.getAttribute('data-subtab');
      state.role = role;
      if (role === 'guest') {
        navigate('home');
      } else {
        navigate(role, { subtab });
      }
      return;
    }

    if (action === 'select-org') {
      state.selectedOrgNode = actionEl.getAttribute('data-id');
      render();
      return;
    }

    if (action === 'filter-articles') {
      state.articleCategory = actionEl.getAttribute('data-cat');
      render();
      return;
    }

    if (action === 'filter-lectures') {
      state.lectureTopic = actionEl.getAttribute('data-topic');
      render();
      return;
    }

    if (action === 'filter-events') {
      state.eventFilter = actionEl.getAttribute('data-type');
      render();
      return;
    }

    if (action === 'student-tab') {
      state.studentTab = actionEl.getAttribute('data-tab');
      render();
      return;
    }

    if (action === 'partner-tab') {
      state.partnerTab = actionEl.getAttribute('data-tab');
      render();
      return;
    }

    if (action === 'admin-tab') {
      state.adminTab = actionEl.getAttribute('data-tab');
      render();
      return;
    }

    if (action === 'open-video') {
      state.modal = {
        type: 'video',
        source: actionEl.getAttribute('data-source') || 'open',
        id: actionEl.getAttribute('data-id'),
        chapterIndex: 0,
        playing: false
      };
      render();
      return;
    }

    if (action === 'toggle-play' && state.modal && state.modal.type === 'video') {
      state.modal.playing = !state.modal.playing;
      render();
      return;
    }

    if (action === 'select-chapter' && state.modal && state.modal.type === 'video') {
      state.modal.chapterIndex = Number(actionEl.getAttribute('data-index') || 0);
      state.modal.playing = true;
      render();
      return;
    }

    if (action === 'toggle-watched') {
      const id = actionEl.getAttribute('data-id');
      const lec = state.data.studentLectures.find(l => l.id === id);
      if (lec) {
        lec.watched = !lec.watched;
        persist();
        render();
        toast(lec.watched
          ? (ru ? 'Лекция отмечена как просмотренная' : 'Lecture marked as watched')
          : (ru ? 'Отметка просмотра снята' : 'Watched status cleared'));
      }
      return;
    }

    if (action === 'open-scan') {
      state.modal = { type: 'scan', id: actionEl.getAttribute('data-id') };
      render();
      return;
    }

    if (action === 'copy-citation') {
      const art = state.data.articles.find(a => a.id === actionEl.getAttribute('data-id'));
      if (art) {
        const cite = `${window.IPV.loc(art.authors)} ${window.IPV.loc(art.title)} // ${window.IPV.loc(art.journal)}. DOI: ${art.doi}`;
        copyText(cite, ru ? 'Библиографическая ссылка (ГОСТ) скопирована' : 'Citation copied to clipboard');
      }
      return;
    }

    if (action === 'open-timepad') {
      state.modal = { type: 'timepad', id: actionEl.getAttribute('data-id') };
      render();
      return;
    }

    if (action === 'open-hw-modal') {
      state.modal = { type: 'homework', id: actionEl.getAttribute('data-id') };
      render();
      return;
    }

    if (action === 'open-apply') {
      state.modal = { type: 'apply', program: actionEl.getAttribute('data-program') || '' };
      render();
      return;
    }

    if (action === 'open-research-modal') {
      state.modal = { type: 'research' };
      render();
      return;
    }

    if (action === 'claim-promo') {
      const p = state.data.promos.find(item => item.id === actionEl.getAttribute('data-id'));
      if (p) {
        p.claimed = true;
        persist();
        render();
        toast(ru ? `Промокод ${p.code} активирован` : `Promo code ${p.code} unlocked`);
      }
      return;
    }

    if (action === 'copy-promo') {
      const code = actionEl.getAttribute('data-code');
      copyText(code, ru ? `Промокод ${code} скопирован` : `Code ${code} copied`);
      return;
    }

    if (action === 'download-doc') {
      const title = actionEl.getAttribute('data-title') || 'document.pdf';
      toast(ru ? `Демо-скачивание файла: ${title}` : `Demo download started: ${title}`);
      return;
    }

    if (action === 'admin-grade-hw') {
      const hw = state.data.homeworks.find(h => h.id === actionEl.getAttribute('data-id'));
      if (hw) {
        hw.status = 'graded';
        hw.grade = '95 / 100';
        hw.feedback = {
          ru: 'Работа проверена и зачтена. Сильный практический разбор с корректным применением методологии АНО.',
          en: 'Reviewed and approved. Solid practical application of the Institute methodology.'
        };
        persist();
        render();
        toast(ru ? 'ДЗ зачтено (95/100) и обновлено в ЛК студента' : 'Homework graded (95/100) and synced to Student LMS');
      }
      return;
    }

    if (action === 'admin-approve-app') {
      const ap = state.data.applications.find(a => a.id === actionEl.getAttribute('data-id'));
      if (ap) {
        ap.status = 'approved';
        persist();
        render();
        toast(ru ? 'Заявка одобрена' : 'Request approved');
      }
      return;
    }

    if (action === 'reset-demo') {
      state.data = window.IPV.resetStore();
      state.modal = null;
      render();
      toast(ru ? 'Демо-данные восстановлены к исходному состоянию' : 'Demo data reset to defaults');
      return;
    }
  });

  // Live Input Handlers (Tax Calculator & Article Search)
  document.addEventListener('input', (e) => {
    const action = e.target.getAttribute('data-action');
    if (action === 'calc-budget') {
      const budget = Number(e.target.value);
      window.IPV.state.taxBudget = budget;
      const ru = window.IPV.state.lang === 'ru';
      const unit = ru ? 'млн ₽' : 'M ₽';
      const mech = window.IPV.state.taxMechanism || 'rnd';
      const saving = mech === 'rnd' ? (budget * 0.375) : (budget * 0.25);
      const bEl = document.getElementById('tax-budget-val');
      const sEl = document.getElementById('tax-saving-val');
      if (bEl) bEl.textContent = `${budget.toFixed(1)} ${unit}`;
      if (sEl) sEl.textContent = `≈ ${saving.toFixed(2)} ${unit}`;
    } else if (action === 'search-articles') {
      const pos = e.target.selectionStart;
      window.IPV.state.articleSearch = e.target.value;
      render();
      const inp = document.querySelector('[data-action="search-articles"]');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
    }
  });

  document.addEventListener('change', (e) => {
    const action = e.target.getAttribute('data-action');
    if (action === 'calc-mech') {
      window.IPV.state.taxMechanism = e.target.value;
      render();
    }
  });

  // Form Submissions
  document.addEventListener('submit', (e) => {
    const form = e.target;
    const state = window.IPV.state;
    const ru = state.lang === 'ru';

    if (form.id === 'timepad-form') {
      e.preventDefault();
      const evId = form.getAttribute('data-event-id');
      const ev = state.data.events.find(item => item.id === evId);
      if (!ev) return;
      const fd = new FormData(form);
      const isOffline = fd.get('format') === 'offline';
      const ticket = {
        ticketId: `TP-${ev.timepadId}-${Math.floor(1000 + Math.random() * 9000)}`,
        eventId: ev.id,
        eventTitle: ev.title,
        date: ev.date,
        format: isOffline ? { ru: 'Очное участие', en: 'In-Person' } : { ru: 'Онлайн-трансляция', en: 'Online Livestream' },
        attendee: fd.get('attendee'),
        email: fd.get('email')
      };
      state.data.tickets.unshift(ticket);
      if (ev.seatsLeft > 0) ev.seatsLeft -= 1;
      persist();
      render();
      toast(ru ? 'Регистрация через TimePad успешно оформлена!' : 'TimePad registration confirmed!');
      return;
    }

    if (form.id === 'homework-form') {
      e.preventDefault();
      const hwId = form.getAttribute('data-hw-id');
      const hw = state.data.homeworks.find(h => h.id === hwId);
      if (!hw) return;
      const fd = new FormData(form);
      hw.submissionText = fd.get('submissionText');
      hw.submissionFile = fd.get('submissionFile');
      hw.status = 'review';
      state.modal = null;
      persist();
      render();
      toast(ru ? 'Домашнее задание отправлено на проверку!' : 'Homework submitted for review!');
      return;
    }

    if (form.id === 'application-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const subj = fd.get('subject');
      state.data.applications.unshift({
        id: 'app-' + Date.now(),
        kind: form.getAttribute('data-kind'),
        applicant: fd.get('applicant'),
        org: fd.get('org'),
        subject: { ru: subj, en: subj },
        date: '24.12.2026',
        status: 'pending'
      });
      state.modal = null;
      persist();
      render();
      toast(ru ? 'Заявка отправлена и появилась в Админ-панели!' : 'Application submitted and queued in Admin Console!');
      return;
    }

    if (form.id === 'partner-research-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const title = fd.get('title');
      state.data.partnerProjects.unshift({
        id: 'rp-' + Date.now(),
        company: fd.get('company'),
        title: { ru: title, en: title },
        budget: fd.get('budget'),
        taxStatus: { ru: 'Заявка на согласовании с научным советом', en: 'Under Academic Board review' },
        status: 'in_progress',
        progress: 15
      });
      state.data.applications.unshift({
        id: 'app-' + Date.now(),
        kind: 'research',
        applicant: fd.get('company'),
        org: fd.get('budget'),
        subject: { ru: 'Заявка на исследование: ' + title, en: 'Research Request: ' + title },
        date: '24.12.2026',
        status: 'pending'
      });
      persist();
      render();
      toast(ru ? 'Заявка на корпоративное исследование создана!' : 'Corporate research inquiry created!');
      return;
    }

    if (form.id === 'partner-grant-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const proj = fd.get('project');
      const src = fd.get('source');
      state.data.donationsAndGrants.unshift({
        id: 'dg-' + Date.now(),
        source: { ru: src, en: src },
        type: { ru: 'Корпоративное пожертвование / грант', en: 'Corporate Donation / Grant' },
        project: { ru: proj, en: proj },
        amount: fd.get('amount'),
        status: 'approved'
      });
      persist();
      render();
      toast(ru ? 'Грант / пожертвование добавлено в реестр!' : 'Grant / donation registered!');
      return;
    }

    if (form.id === 'partner-promo-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const title = fd.get('title');
      const disc = fd.get('discount');
      state.data.promos.unshift({
        id: 'pr-' + Date.now(),
        partner: fd.get('partner'),
        category: { ru: 'От партнёра', en: 'Partner Perk' },
        title: { ru: title, en: title },
        discount: { ru: disc, en: disc },
        code: String(fd.get('code')).toUpperCase(),
        validUntil: '31.12.2027',
        claimed: false
      });
      persist();
      render();
      toast(ru ? 'Промокод опубликован в Личном кабинете студента!' : 'Promo code published to Student Portal!');
      return;
    }

    if (form.id === 'admin-lecture-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const title = fd.get('title');
      const spk = fd.get('speaker');
      state.data.openLectures.unshift({
        id: 'ol-' + Date.now(),
        topic: 'impact',
        topicLabel: { ru: 'Проекты влияния', en: 'Impact Projects' },
        title: { ru: title, en: title },
        speaker: { ru: spk, en: spk },
        duration: fd.get('duration'),
        date: '24.12.2026',
        views: 1,
        thumbClass: 'video-thumb--alt',
        summary: {
          ru: 'Новая открытая лекция, опубликованная через Админ-панель портала АНО «Экономика влияния».',
          en: 'New open lecture published via the ANO "Impact Economy" Admin Console.'
        },
        chapters: [{ time: '00:00', title: { ru: 'Основной доклад', en: 'Main Presentation' } }]
      });
      persist();
      render();
      toast(ru ? 'Открытая лекция добавлена в публичный каталог!' : 'Open lecture published to catalog!');
      return;
    }

    if (form.id === 'admin-article-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const title = fd.get('title');
      const auth = fd.get('authors');
      state.data.articles.unshift({
        id: 'art-' + Date.now(),
        year: 2027,
        category: 'esg',
        categoryLabel: { ru: 'Корпоративные исследования', en: 'Corporate Research' },
        title: { ru: title, en: title },
        authors: { ru: auth, en: auth },
        journal: { ru: 'Вестник управления проектами влияния · № 1 (2027)', en: 'Journal of Impact Project Management · Vol. 1 (2027)' },
        doi: fd.get('doi'),
        pages: 12,
        scanQuality: '300 DPI · PDF/A · Новая загрузка',
        excerpt: {
          ru: 'Научная публикация, оцифрованная и добавленная в открытый архив сканов статей АНО «Экономика влияния».',
          en: 'Scientific article digitized and added to the open scan archive of ANO "Impact Economy".'
        },
        findings: {
          ru: ['Представлена верифицированная модель оценки влияния для корпоративных и вузовских проектов.'],
          en: ['Presents a verified impact valuation model for corporate and university initiatives.']
        }
      });
      persist();
      render();
      toast(ru ? 'Скан научной статьи добавлен в архив!' : 'Scientific article scan added to archive!');
      return;
    }

    if (form.id === 'admin-event-form') {
      e.preventDefault();
      const fd = new FormData(form);
      const title = fd.get('title');
      const tpId = fd.get('timepadId');
      state.data.events.unshift({
        id: 'ev-' + Date.now(),
        type: 'own',
        typeLabel: { ru: 'Собственное мероприятие', en: 'Institute Event' },
        title: { ru: title, en: title },
        date: fd.get('date'),
        location: { ru: 'Москва, кампус МГИМО + онлайн', en: 'Moscow, MGIMO Campus + Online' },
        seatsLeft: 80,
        timepadId: tpId,
        timepadUrl: `https://impact-economy.timepad.ru/event/${tpId}/`,
        desc: {
          ru: 'Новое мероприятие, опубликованное в афише портала с поддержкой регистрации через TimePad.',
          en: 'New event published to the portal calendar with TimePad registration enabled.'
        }
      });
      persist();
      render();
      toast(ru ? 'Мероприятие опубликовано в афише TimePad!' : 'Event published to TimePad calendar!');
      return;
    }
  });

  // Escape key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && window.IPV.state.modal) {
      window.IPV.state.modal = null;
      render();
    }
  });

  // Initialize from URL hash
  function init() {
    const hash = (window.location.hash || '#home').replace('#', '');
    if (ROUTES.includes(hash)) {
      window.IPV.state.route = hash;
      if (['student', 'partner', 'admin'].includes(hash)) {
        window.IPV.state.role = hash;
      }
    }
    render();
  }

  window.addEventListener('hashchange', () => {
    const hash = (window.location.hash || '#home').replace('#', '');
    if (ROUTES.includes(hash) && hash !== window.IPV.state.route) {
      window.IPV.state.route = hash;
      render();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
