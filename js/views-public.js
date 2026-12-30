/* ==========================================================================
   Public Portal Views — Home, About, Education, Research, Lectures, Events, Partners
   ========================================================================== */
(function () {
  window.IPV = window.IPV || {};

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getConnectedIds(nodeId) {
    const edges = window.IPV.ORGANIGRAM_EDGES || [];
    const set = new Set();
    edges.forEach(e => {
      if (e.from === nodeId) set.add(e.to);
      if (e.to === nodeId) set.add(e.from);
    });
    return Array.from(set);
  }

  function renderOrganigram() {
    const { t, loc, icon, state, ORGANIGRAM_NODES } = window.IPV;
    const ru = state.lang === 'ru';
    const sel = state.selectedOrgNode || 'ano';
    const focusId = state.hoveredOrgNode || sel;
    const linkedSet = new Set(getConnectedIds(focusId));
    const activeNode = ORGANIGRAM_NODES[sel] || ORGANIGRAM_NODES.ano;
    const activeLinks = getConnectedIds(sel);

    const stateClass = (id) => {
      if (id === sel) return 'is-selected';
      if (id === focusId) return 'is-selected';
      if (linkedSet.has(id)) return 'is-linked';
      return 'is-dimmed';
    };

    const nodeBtn = (id, extraClass = '', kicker = '') => {
      const n = ORGANIGRAM_NODES[id];
      const isCenter = id === 'ano';
      return `
        <button type="button" class="org-node ${extraClass} ${stateClass(id)}" data-action="select-org" data-org-node="${id}" data-id="${id}">
          <div class="org-node__icon">${isCenter ? window.IPV.brandLogo(true, 38) : icon(n.icon || 'crest', 18)}</div>
          <div class="org-node__body">
            ${kicker ? `<span class="org-node__kicker">${esc(kicker)}</span>` : ''}
            <div class="org-node__head">
              <span class="org-node__title">${esc(loc(n.title))}</span>
              ${!isCenter && n.badge ? `<span class="org-node__pill">${esc(loc(n.badge))}</span>` : ''}
            </div>
            <span class="org-node__sub">${esc(loc(n.sub))}</span>
          </div>
        </button>
      `;
    };

    const mobileRail = `<div class="org-mobile-rail" aria-hidden="true"><span class="org-mobile-rail__line"></span><span class="org-mobile-rail__dot"></span></div>`;

    const quickOrder = ['ano', 'education', 'research', 'events', 'mgimo', 'diploma', 'community', 'platform'];

    return `
      <div class="organigram-wrap">
        <div class="org-toolbar">
          <div class="org-legend">
            <span class="org-legend__item"><span class="org-legend__dot org-legend__dot--emerald"></span> ${ru ? 'Направления АНО' : 'ANO Mandates'}</span>
            <span class="org-legend__item"><span class="org-legend__dot org-legend__dot--gold"></span> ${ru ? 'МГИМО и Двойной диплом' : 'MGIMO & Double Diploma'}</span>
            <span class="org-legend__item"><span class="org-legend__dot org-legend__dot--navy"></span> ${ru ? 'Вузы и Платформа' : 'Universities & Platform'}</span>
          </div>
          <span class="org-hint">${ru ? 'Наведите или нажмите на любой блок' : 'Hover or click any block to trace links'}</span>
        </div>

        <div class="org-quick-pills" role="tablist" aria-label="${ru ? 'Быстрый выбор узла схемы' : 'Quick node selector'}">
          ${quickOrder.map(id => `
            <button type="button" class="org-quick-pill ${sel === id ? 'is-active' : ''}" data-action="select-org" data-id="${id}">
              ${esc(loc(ORGANIGRAM_NODES[id].title))}
            </button>
          `).join('')}
        </div>

        <div class="org-canvas" id="org-canvas">
          <svg class="org-svg-layer" id="org-svg-layer" aria-hidden="true"></svg>

          <div class="organigram-grid">
            <div class="org-col org-col--left">
              <div class="org-col-label">${t('orgLeftTag')}</div>
              ${nodeBtn('education')}
              ${nodeBtn('research')}
              ${nodeBtn('events')}
            </div>

            <div class="org-center-col">
              ${nodeBtn('ano', 'org-node--center', t('orgCenterTag'))}
            </div>

            <div class="org-col org-col--right">
              <div class="org-col-label">${t('orgRightTag')}</div>
              ${nodeBtn('uni1')}
              ${nodeBtn('mgimo', 'org-node--mgimo')}
              ${nodeBtn('uni2')}
            </div>
          </div>

          ${mobileRail}

          <div class="org-diploma-row">
            <div class="org-diploma-spacer"></div>
            <button type="button" class="org-bar org-bar--diploma ${stateClass('diploma')}" data-action="select-org" data-org-node="diploma" data-id="diploma">
              <div class="org-bar__left">
                <div class="org-node__icon">${icon('award', 19)}</div>
                <div>
                  <span style="font-size:10.5px; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:var(--gold-700);">${ru ? 'Совместная аттестация' : 'Joint Degree'}</span>
                  <div class="org-node__title">${esc(loc(ORGANIGRAM_NODES.diploma.title))}</div>
                  <div class="org-node__sub">${esc(loc(ORGANIGRAM_NODES.diploma.sub))}</div>
                </div>
              </div>
              <span class="badge badge--gold">${ru ? 'АНО + МГИМО' : 'ANO + MGIMO'}</span>
            </button>
          </div>

          ${mobileRail}

          <button type="button" class="org-bar org-bar--community ${stateClass('community')}" data-action="select-org" data-org-node="community" data-id="community">
            <div class="org-bar__left">
              <div class="org-node__icon">${icon('users', 19)}</div>
              <div>
                <div class="org-node__title">${esc(loc(ORGANIGRAM_NODES.community.title))}</div>
                <div class="org-node__sub">${esc(loc(ORGANIGRAM_NODES.community.sub))}</div>
              </div>
            </div>
            <span class="badge badge--emerald">${icon('users', 13)} 1 480+</span>
          </button>

          ${mobileRail}

          <button type="button" class="org-bar org-bar--platform ${stateClass('platform')}" data-action="select-org" data-org-node="platform" data-id="platform">
            <div class="org-bar__left">
              <div class="org-node__icon">${icon('shield', 19)}</div>
              <div>
                <div class="org-node__title">${esc(loc(ORGANIGRAM_NODES.platform.title))}</div>
                <div class="org-node__sub">${esc(loc(ORGANIGRAM_NODES.platform.sub))}</div>
              </div>
            </div>
            <span class="badge badge--navy">${icon('shield', 13)} LMS · TimePad · PDF</span>
          </button>
        </div>

        <div class="org-inspector">
          <div>
            <div class="org-inspector__header">
              <div class="org-node__icon" style="background: var(--navy-900); color: #F4938A; border-color: var(--navy-900);">
                ${sel === 'ano' ? window.IPV.brandLogo(true, 26) : icon(activeNode.icon || 'crest', 18)}
              </div>
              <div>
                <div class="eyebrow" style="margin-bottom: 2px;">${esc(loc(activeNode.badge || ''))}</div>
                <h3 style="font-size: 1.2rem; margin: 0;">${esc(loc(activeNode.title))}</h3>
              </div>
            </div>
            <p style="font-size: 0.93rem; color: var(--ink-secondary); line-height: 1.6;">${esc(loc(activeNode.desc))}</p>
            ${activeNode.highlights ? `
              <div class="org-inspector__highlights">
                ${loc(activeNode.highlights).map(h => `
                  <span class="org-inspector__chip">${icon('check', 13)} ${esc(h)}</span>
                `).join('')}
              </div>
            ` : ''}
            <div class="org-inspector__links">
              <span style="font-size: 11.5px; font-weight: 700; color: var(--ink-muted); margin-right: 4px;">
                ${ru ? 'Связи в схеме:' : 'Connected nodes:'}
              </span>
              ${activeLinks.map(lid => `
                <button type="button" class="org-link-pill" data-action="select-org" data-id="${lid}">
                  → ${esc(loc(ORGANIGRAM_NODES[lid].title))}
                </button>
              `).join('')}
            </div>
          </div>
          <div class="org-inspector__cta">
            <button type="button" class="btn btn--primary" data-route="${activeNode.route}">
              ${t('orgGoSection')} ${icon('arrowRight', 15)}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderHome() {
    const { t, loc, icon, state, ANO_DIRECTIONS } = window.IPV;
    const lang = state.lang;
    const latestLectures = state.data.openLectures.slice(0, 3);
    const upcomingEvents = state.data.events.slice(0, 3);

    return `
      <section class="hero">
        <canvas id="hero-wave-canvas" class="hero__canvas" aria-hidden="true"></canvas>
        <div class="hero__vignette" aria-hidden="true"></div>
        <div class="container hero__grid">
          <div>
            <div class="eyebrow eyebrow--light">${icon('crest', 15)} ${t('heroEyebrow')}</div>
            <h1 class="hero__title">${t('heroTitle')}</h1>
            <p class="hero__lead">${t('heroLead')}</p>
            <div class="hero__actions">
              <button type="button" class="btn btn--emerald btn--lg" data-action="switch-role" data-role="student">
                ${icon('grad', 18)} ${t('heroCtaStudent')}
              </button>
              <button type="button" class="btn btn--ghost-light btn--lg" data-route="partners">
                ${icon('building', 18)} ${t('heroCtaPartner')}
              </button>
              <button type="button" class="btn btn--ghost-light btn--lg" data-route="education">
                ${t('heroCtaPrograms')}
              </button>
            </div>
          </div>

          <div class="hero__panel">
            <div class="hero__panel-title">${t('heroPanelTitle')}</div>
            <div class="hero-metrics">
              <div class="hero-metric">
                <div class="hero-metric__val">12+</div>
                <div class="hero-metric__lbl">${t('metricPrograms')}</div>
              </div>
              <div class="hero-metric">
                <div class="hero-metric__val">42</div>
                <div class="hero-metric__lbl">${t('metricStudies')}</div>
              </div>
              <div class="hero-metric">
                <div class="hero-metric__val">1 480</div>
                <div class="hero-metric__lbl">${t('metricAlumni')}</div>
              </div>
              <div class="hero-metric">
                <div class="hero-metric__val">28</div>
                <div class="hero-metric__lbl">${t('metricPartners')}</div>
              </div>
            </div>
            <div class="hero-partners-strip">
              <span class="hero-partners-strip__label">${t('heroPartnersLabel')}</span>
              <span class="partner-chip partner-chip--gold">${lang === 'ru' ? 'МГИМО' : 'MGIMO'}</span>
              <span class="partner-chip">${lang === 'ru' ? 'Вузы-партнёры' : 'Partner Universities'}</span>
              <span class="partner-chip">${lang === 'ru' ? 'Двойной диплом' : 'Double Diploma'}</span>
              <span class="partner-chip">TimePad</span>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="eyebrow">${t('orgEyebrow')}</div>
              <h2 class="section-title">${t('orgTitle')}</h2>
              <p class="section-lead">${t('orgLead')}</p>
            </div>
            <button type="button" class="btn btn--outline" data-route="about">
              ${t('navAbout')} ${icon('arrowRight', 15)}
            </button>
          </div>
          ${renderOrganigram()}
        </div>
      </section>

      <section class="section section--paper">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="eyebrow">${t('anoEyebrow')}</div>
              <h2 class="section-title">${t('anoTitle')}</h2>
              <p class="section-lead">${t('anoLead')}</p>
            </div>
          </div>

          <div class="grid-3">
            ${ANO_DIRECTIONS.map(d => `
              <article class="card card--interactive">
                <div class="card__top">
                  <span class="badge badge--navy">${d.num}</span>
                  <span style="color: var(--emerald-700);">${icon(d.icon, 20)}</span>
                </div>
                <h3 class="card__title">${esc(loc(d.title))}</h3>
                <p class="card__desc">${esc(loc(d.desc))}</p>
                <div class="card__footer">
                  <button type="button" class="btn btn--outline btn--sm" data-route="${d.route}">
                    ${t('orgGoSection')} ${icon('arrowRight', 14)}
                  </button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="eyebrow">${t('evEyebrow')}</div>
              <h2 class="section-title">${t('evTitle')}</h2>
            </div>
            <button type="button" class="btn btn--outline" data-route="events">
              ${t('viewAll')} ${icon('arrowRight', 15)}
            </button>
          </div>
          <div class="grid-3">
            ${upcomingEvents.map(ev => renderEventCard(ev)).join('')}
          </div>
        </div>
      </section>

      <section class="section section--paper">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="eyebrow">${t('lecEyebrow')}</div>
              <h2 class="section-title">${t('lecTitle')}</h2>
            </div>
            <button type="button" class="btn btn--outline" data-route="lectures">
              ${t('viewAll')} ${icon('arrowRight', 15)}
            </button>
          </div>
          <div class="grid-3">
            ${latestLectures.map(lec => renderLectureCard(lec)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderAbout() {
    const { t, loc, icon, state, ANO_DIRECTIONS } = window.IPV;
    const ru = state.lang === 'ru';

    const council = [
      {
        name: ru ? 'Соколов Андрей Викторович' : 'Andrey Sokolov, PhD',
        role: ru ? 'Председатель Экспертного совета, д.э.н., профессор МГИМО' : 'Chair of Academic Board, Professor at MGIMO',
        area: ru ? 'Методология SROI и международное устойчивое развитие' : 'SROI Methodology & International Sustainability'
      },
      {
        name: ru ? 'Орлова Елена Михайловна' : 'Elena Orlova, PhD',
        role: ru ? 'Директор АНО «Экономика влияния», к.ю.н.' : 'Executive Director, ANO "Impact Economy"',
        area: ru ? 'Корпоративные исследования, налоговые преференции и гранты' : 'Corporate R&D, Tax Incentives & Grants'
      },
      {
        name: ru ? 'Волкова Марина Игоревна' : 'Marina Volkova',
        role: ru ? 'Руководитель программ двойного диплома и международных связей' : 'Head of Double Diploma & Global Alliances',
        area: ru ? 'Сетевые программы с вузами-партнёрами и выставки' : 'Partner University Programs & Global Exhibitions'
      }
    ];

    const docs = [
      { title: ru ? 'Устав АНО «Экономика влияния» (редакция 2026)' : 'Charter of ANO "Impact Economy" (2026)', size: 'PDF · 1.4 MB' },
      { title: ru ? 'Публичный годовой отчёт о деятельности и грантах за 2026 год' : 'Public Annual Activity & Grants Report 2026', size: 'PDF · 3.8 MB' },
      { title: ru ? 'Методическое письмо о налоговых преференциях для корпоративных заказчиков' : 'Tax Preferences Brief for Corporate Research Partners', size: 'PDF · 920 KB' },
      { title: ru ? 'Рамочное соглашение о программах двойного диплома с вузами' : 'Framework Agreement on Double Diploma University Programs', size: 'PDF · 1.1 MB' }
    ];

    return `
      <div class="page-banner">
        <div class="container page-banner__inner">
          <div>
            <div class="eyebrow eyebrow--light">${t('brandFull')}</div>
            <h1>${ru ? 'Информация об организации' : 'About the Organization'}</h1>
            <p>${ru
              ? 'Автономная некоммерческая организация, создающая образовательные программы по управлению проектами влияния, корпоративные научные исследования и открытое профессиональное сообщество.'
              : 'Autonomous non-profit organization delivering impact project management education, applied corporate research, and an international professional community.'}</p>
          </div>
          <span class="badge badge--gold" style="padding: 7px 14px; font-size: 12px;">
            ${ru ? 'АНО «Экономика влияния»' : 'ANO "Impact Economy"'}
          </span>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="eyebrow">${t('orgEyebrow')}</div>
              <h2 class="section-title">${t('orgTitle')}</h2>
            </div>
          </div>
          ${renderOrganigram()}
        </div>
      </section>

      <section class="section section--paper">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="eyebrow">${t('anoEyebrow')}</div>
              <h2 class="section-title">${t('anoTitle')}</h2>
            </div>
          </div>
          <div class="grid-2">
            ${ANO_DIRECTIONS.map(d => `
              <div class="card">
                <div class="card__top">
                  <span class="badge badge--emerald">${ru ? 'Направление' : 'Mandate'} ${d.num}</span>
                  <span style="color: var(--navy-800);">${icon(d.icon, 20)}</span>
                </div>
                <h3 class="card__title">${esc(loc(d.title))}</h3>
                <p class="card__desc">${esc(loc(d.desc))}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container grid-2">
          <div>
            <div class="eyebrow">${ru ? 'Управление и экспертиза' : 'Governance & Faculty'}</div>
            <h2 class="section-title" style="margin-bottom: 20px;">${ru ? 'Руководство и Экспертный совет' : 'Leadership & Academic Board'}</h2>
            <div style="display:flex; flex-direction:column; gap:14px;">
              ${council.map(m => `
                <div class="card" style="padding: 18px 20px;">
                  <h4 style="font-size: 1.05rem; margin-bottom: 4px;">${esc(m.name)}</h4>
                  <div style="font-size: 0.85rem; color: var(--emerald-700); font-weight: 600; margin-bottom: 4px;">${esc(m.role)}</div>
                  <div style="font-size: 0.85rem; color: var(--ink-muted);">${esc(m.area)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div>
            <div class="eyebrow">${ru ? 'Прозрачность и отчётность' : 'Transparency & Documents'}</div>
            <h2 class="section-title" style="margin-bottom: 20px;">${ru ? 'Уставные документы и реквизиты' : 'Charter Documents & Legal Info'}</h2>
            <div class="card" style="margin-bottom: 16px;">
              <div style="display:flex; flex-direction:column; gap:12px;">
                ${docs.map(doc => `
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding-bottom:10px; border-bottom:1px solid var(--border-light);">
                    <div style="display:flex; align-items:center; gap:10px;">
                      <span style="color: var(--navy-700);">${icon('fileText', 18)}</span>
                      <div>
                        <div style="font-size: 0.88rem; font-weight: 600; color: var(--navy-900);">${esc(doc.title)}</div>
                        <div style="font-size: 0.78rem; color: var(--ink-muted);">${doc.size}</div>
                      </div>
                    </div>
                    <button type="button" class="btn btn--outline btn--sm" data-action="download-doc" data-title="${esc(doc.title)}">
                      ${icon('download', 14)}
                    </button>
                  </div>
                `).join('')}
              </div>
              <div style="margin-top: 14px; font-size: 0.82rem; color: var(--ink-muted); line-height: 1.7;">
                <strong>${ru ? 'Полное наименование:' : 'Full Legal Name:'}</strong> ${t('brandFull')}<br>
                <strong>${ru ? 'ИНН / ОГРН (демо):' : 'Tax ID / Reg No (Demo):'}</strong> 7704998120 / 1267700482190<br>
                <strong>${ru ? 'Адрес:' : 'Address:'}</strong> ${ru ? '119454, г. Москва, пр-т Вернадского, д. 76 (партнёрский кластер)' : '76 Vernadskogo Ave, Moscow, 119454 (Academic Cluster)'}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderEducation() {
    const { t, loc, icon, state, PROGRAMS } = window.IPV;
    const ru = state.lang === 'ru';

    return `
      <div class="page-banner">
        <div class="container page-banner__inner">
          <div>
            <div class="eyebrow eyebrow--light">${t('eduEyebrow')}</div>
            <h1>${t('eduTitle')}</h1>
            <p>${t('eduLead')}</p>
          </div>
          <button type="button" class="btn btn--emerald" data-action="switch-role" data-role="student">
            ${icon('grad', 17)} ${t('heroCtaStudent')}
          </button>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="card card--navy" style="margin-bottom: 32px; padding: 28px 32px;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:24px; flex-wrap:wrap;">
              <div style="max-width: 720px;">
                <span class="badge badge--gold" style="margin-bottom: 12px;">${icon('award', 14)} ${t('doubleDiplomaTag')} · МГИМО & ${ru ? 'Вузы-партнёры' : 'Partner Universities'}</span>
                <h2 style="color:#fff; font-size: 1.7rem; margin-bottom: 10px;">${ru ? 'Совместная аттестация «Двойной диплом»' : 'Joint "Double Diploma" Credential'}</h2>
                <p style="color: rgba(255,255,255,0.82); font-size: 0.95rem;">
                  ${ru
                    ? 'Студенты программ получают одновременно диплом о профессиональной переподготовке / магистратуре вуза-партнёра (МГИМО или сетевого университета) и верифицированный диплом АНО «Экономика влияния» по защите реального корпоративного или грантового проекта.'
                    : 'Graduates receive both an accredited diploma from MGIMO or a partner university and an ANO "Impact Economy" certificate upon defending a real corporate or grant impact capstone.'}
                </p>
              </div>
              <button type="button" class="btn btn--emerald btn--lg" data-action="open-apply" data-program="${esc(loc(PROGRAMS[0].title))}">
                ${t('applyBtn')} ${icon('arrowRight', 16)}
              </button>
            </div>
          </div>

          <div class="grid-3">
            ${PROGRAMS.map(p => `
              <article class="card card--interactive">
                <div class="card__top">
                  <span class="badge ${p.isDoubleDiploma ? 'badge--gold' : 'badge--emerald'}">${esc(loc(p.badge))}</span>
                  <span style="font-size: 12px; color: var(--ink-muted);">${esc(loc(p.start))}</span>
                </div>
                <h3 class="card__title">${esc(loc(p.title))}</h3>
                <div style="font-size: 0.84rem; color: var(--emerald-700); font-weight: 600; margin-bottom: 10px;">
                  ${esc(loc(p.partner))}
                </div>
                <div style="font-size: 0.83rem; color: var(--ink-muted); margin-bottom: 14px; display:flex; flex-direction:column; gap:4px;">
                  <span>• ${esc(loc(p.duration))}</span>
                  <span>• ${esc(loc(p.format))}</span>
                </div>
                <div style="border-top: 1px solid var(--border-light); padding-top: 12px; margin-bottom: 14px;">
                  <div style="font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ink-muted); margin-bottom: 8px;">
                    ${ru ? 'Ключевые модули' : 'Core Modules'}
                  </div>
                  <ul style="display:flex; flex-direction:column; gap:6px; font-size: 0.84rem; color: var(--ink-secondary);">
                    ${loc(p.modules).map(m => `<li style="display:flex; gap:7px;"><span style="color:var(--emerald-700);">${icon('check', 14)}</span><span>${esc(m)}</span></li>`).join('')}
                  </ul>
                </div>
                <div class="card__footer">
                  <button type="button" class="btn btn--primary btn--sm" data-action="open-apply" data-program="${esc(loc(p.title))}">
                    ${t('applyBtn')}
                  </button>
                  <button type="button" class="btn btn--outline btn--sm" data-action="switch-role" data-role="student">
                    ${ru ? 'Демо ЛК' : 'Demo LMS'}
                  </button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderResearch() {
    const { t, loc, icon, state } = window.IPV;
    const ru = state.lang === 'ru';
    const budget = Number(state.taxBudget || 5);
    const mech = state.taxMechanism || 'rnd';
    // Realistic illustrative calculation:
    // R&D multiplier 1.5x or 2.0x -> at 25% corporate profit tax, deduction effect = budget * 1.5 * 0.25 = 0.375 * budget
    // Donation deduction (1% revenue cap) -> at 25% tax rate = 0.25 * budget
    const saving = mech === 'rnd' ? (budget * 0.375) : (budget * 0.25);

    const search = (state.articleSearch || '').trim().toLowerCase();
    const cat = state.articleCategory || 'all';
    const filtered = state.data.articles.filter(a => {
      if (cat !== 'all' && a.category !== cat) return false;
      if (!search) return true;
      const hay = (loc(a.title) + ' ' + loc(a.authors) + ' ' + a.doi + ' ' + loc(a.journal)).toLowerCase();
      return hay.includes(search);
    });

    return `
      <div class="page-banner">
        <div class="container page-banner__inner">
          <div>
            <div class="eyebrow eyebrow--light">${t('resEyebrow')}</div>
            <h1>${t('resTitle')}</h1>
            <p>${t('resLead')}</p>
          </div>
          <button type="button" class="btn btn--emerald" data-action="switch-role" data-role="partner">
            ${icon('building', 17)} ${t('openPartnerCabinet')}
          </button>
        </div>
      </div>

      <section class="section section--paper">
        <div class="container grid-2" style="align-items: start;">
          <div>
            <div class="eyebrow">${ru ? 'Корпоративным заказчикам' : 'For Corporate Clients'}</div>
            <h2 class="section-title" style="margin-bottom: 14px;">${ru ? 'Исследования для отчётности и налоговых преференций' : 'Research for Reporting & Tax Preferences'}</h2>
            <p style="color: var(--ink-secondary); margin-bottom: 18px;">
              ${ru
                ? 'АНО «Экономика влияния» совместно с кафедрами МГИМО и вузов-партнёров выполняет прикладные научные исследования, позволяющие корпорациям подтверждать измеримый социальный эффект (SROI / ESG) и законно применять налоговые вычеты.'
                : 'Working alongside MGIMO and partner university departments, ANO "Impact Economy" delivers applied research enabling corporations to substantiate SROI/ESG disclosures while claiming statutory tax deductions.'}
            </p>
            <div style="display:flex; flex-direction:column; gap:12px;">
              <div class="card card--tinted" style="padding: 16px 18px;">
                <strong style="color: var(--navy-900); display:block; margin-bottom:4px;">1. ${ru ? 'Прикладные НИОКР и социальная аналитика' : 'Applied R&D & Impact Analytics'}</strong>
                <span style="font-size:0.86rem; color:var(--ink-secondary);">${ru ? 'Полный комплект научной документации по ГОСТ, верификация методик, учёт расходов по ст. 262 НК РФ.' : 'GOST-compliant research reports, methodology verification, and R&D expense documentation.'}</span>
              </div>
              <div class="card card--tinted" style="padding: 16px 18px;">
                <strong style="color: var(--navy-900); display:block; margin-bottom:4px;">2. ${ru ? 'Целевые пожертвования в АНО на исследования' : 'Targeted Corporate Donations to ANO'}</strong>
                <span style="font-size:0.86rem; color:var(--ink-secondary);">${ru ? 'Отнесение пожертвований социально ориентированной НКО на внереализационные расходы в пределах 1% выручки (ст. 265 НК РФ).' : 'Deductible charitable contributions supporting public-benefit research up to 1% of revenue.'}</span>
              </div>
              <div class="card card--tinted" style="padding: 16px 18px;">
                <strong style="color: var(--navy-900); display:block; margin-bottom:4px;">3. ${ru ? 'Нефинансовая отчётность и ESG-рейтинги' : 'Non-Financial Reporting & ESG Ratings'}</strong>
                <span style="font-size:0.86rem; color:var(--ink-secondary);">${ru ? 'Готовые верифицированные главы для годового отчёта об устойчивом развитии и публичных презентаций инвесторам.' : 'Audit-ready chapters for annual sustainability reports and investor disclosures.'}</span>
              </div>
            </div>
          </div>

          <div class="calc-box">
            <div class="eyebrow eyebrow--gold">${icon('chart', 15)} ${ru ? 'Интерактивный расчёт' : 'Interactive Estimator'}</div>
            <h3 style="font-size: 1.35rem; margin-bottom: 6px;">${t('taxCalcTitle')}</h3>
            <p style="font-size: 0.86rem; color: var(--ink-muted); margin-bottom: 18px;">${t('taxCalcLead')}</p>

            <div class="form-group">
              <label class="form-label" for="tax-budget-input">${t('taxBudgetLabel')}: <strong id="tax-budget-val" style="color: var(--emerald-700);">${budget.toFixed(1)} ${ru ? 'млн ₽' : 'M ₽'}</strong></label>
              <input id="tax-budget-input" type="range" min="1" max="30" step="0.5" value="${budget}" data-action="calc-budget" style="width:100%; accent-color: var(--emerald-700);">
            </div>

            <div class="form-group">
              <label class="form-label" for="tax-mech-select">${t('taxMechanismLabel')}</label>
              <select id="tax-mech-select" class="select" data-action="calc-mech">
                <option value="rnd" ${mech === 'rnd' ? 'selected' : ''}>${t('taxMechRnd')}</option>
                <option value="donation" ${mech === 'donation' ? 'selected' : ''}>${t('taxMechDonation')}</option>
              </select>
            </div>

            <div class="calc-result">
              <div style="font-size: 12px; color: var(--emerald-800); font-weight: 600;">${t('taxSavingLabel')}</div>
              <div id="tax-saving-val" style="font-family: var(--font-serif); font-size: 2rem; font-weight: 700; color: var(--navy-900); margin: 4px 0 8px;">
                ≈ ${saving.toFixed(2)} ${ru ? 'млн ₽' : 'M ₽'}
              </div>
              <div style="font-size: 0.82rem; color: var(--ink-secondary);">
                <strong>${t('taxReportLabel')}:</strong> ${t('taxReportVal')}
              </div>
            </div>

            <div style="margin-top: 18px; display:flex; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn--primary" data-action="open-research-modal">
                ${t('orderResearchBtn')} ${icon('arrowRight', 15)}
              </button>
              <button type="button" class="btn btn--outline" data-action="switch-role" data-role="partner">
                ${t('openPartnerCabinet')}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="eyebrow">${icon('fileText', 15)} ${ru ? 'Научная библиотека платформы' : 'Platform Scientific Library'}</div>
              <h2 class="section-title">${t('scansTitle')}</h2>
            </div>
          </div>

          <div class="filter-bar">
            <div class="pill-tabs">
              <button type="button" class="pill-tab ${cat === 'all' ? 'is-active' : ''}" data-action="filter-articles" data-cat="all">${t('all')}</button>
              <button type="button" class="pill-tab ${cat === 'esg' ? 'is-active' : ''}" data-action="filter-articles" data-cat="esg">${ru ? 'Корпоративные исследования' : 'Corporate Research'}</button>
              <button type="button" class="pill-tab ${cat === 'edu' ? 'is-active' : ''}" data-action="filter-articles" data-cat="edu">${ru ? 'Высшее образование' : 'Higher Education'}</button>
              <button type="button" class="pill-tab ${cat === 'grants' ? 'is-active' : ''}" data-action="filter-articles" data-cat="grants">${ru ? 'Гранты и НКО' : 'Grants & NGOs'}</button>
            </div>
            <input type="search" class="input search-input" placeholder="${esc(t('scansSearchPlaceholder'))}" value="${esc(state.articleSearch || '')}" data-action="search-articles">
          </div>

          <div class="grid-3">
            ${filtered.map(a => `
              <article class="card card--interactive">
                <div class="card__top">
                  <span class="badge badge--navy">${esc(loc(a.categoryLabel))}</span>
                  <span class="badge badge--gold">${a.year} · ${a.pages} ${ru ? 'стр.' : 'pp.'}</span>
                </div>
                <h3 class="card__title" style="font-size: 1.06rem;">${esc(loc(a.title))}</h3>
                <div style="font-size: 0.83rem; font-weight: 600; color: var(--emerald-700); margin-bottom: 4px;">${esc(loc(a.authors))}</div>
                <div style="font-size: 0.8rem; color: var(--ink-muted);">${esc(loc(a.journal))}</div>

                <div class="scan-preview-strip">
                  <div style="font-family: var(--font-mono); font-size: 10.5px; color: var(--ink-muted); margin-bottom: 6px;">
                    DOI: ${esc(a.doi)} · ${esc(a.scanQuality)}
                  </div>
                  ${esc(loc(a.excerpt).slice(0, 155))}...
                </div>

                <div class="card__footer">
                  <button type="button" class="btn btn--primary btn--sm" data-action="open-scan" data-id="${a.id}">
                    ${icon('fileText', 14)} ${t('openScanBtn')}
                  </button>
                  <button type="button" class="btn btn--outline btn--sm" data-action="copy-citation" data-id="${a.id}">
                    ${icon('copy', 14)} ${t('citeBtn')}
                  </button>
                </div>
              </article>
            `).join('') || `<div class="card"><p class="card__desc">${ru ? 'Статьи по вашему запросу не найдены.' : 'No articles match your filter.'}</p></div>`}
          </div>
        </div>
      </section>
    `;
  }

  function renderLectureCard(lec) {
    const { t, loc, icon, state } = window.IPV;
    const ru = state.lang === 'ru';
    return `
      <article class="card card--interactive">
        <div class="video-thumb ${lec.thumbClass || ''}" data-action="open-video" data-source="open" data-id="${lec.id}" style="cursor:pointer;">
          <span class="badge badge--emerald" style="background: rgba(255,255,255,0.16); color: #fff; backdrop-filter: blur(4px);">
            ${esc(loc(lec.topicLabel))}
          </span>
          <span class="video-thumb__duration">${esc(lec.duration)}</span>
          <div class="video-thumb__play">${icon('play', 20)}</div>
        </div>
        <h3 class="card__title" style="font-size: 1.08rem;">${esc(loc(lec.title))}</h3>
        <div style="font-size: 0.84rem; color: var(--emerald-700); font-weight: 600; margin-bottom: 8px;">
          ${esc(loc(lec.speaker))}
        </div>
        <p class="card__desc">${esc(loc(lec.summary))}</p>
        <div class="card__footer">
          <span style="font-size: 12px; color: var(--ink-muted);">${esc(lec.date)} · ${lec.views} ${ru ? 'просм.' : 'views'}</span>
          <button type="button" class="btn btn--primary btn--sm" data-action="open-video" data-source="open" data-id="${lec.id}">
            ${icon('video', 14)} ${t('watchLectureBtn')}
          </button>
        </div>
      </article>
    `;
  }

  function renderLectures() {
    const { t, state } = window.IPV;
    const ru = state.lang === 'ru';
    const topic = state.lectureTopic || 'all';
    const list = state.data.openLectures.filter(l => topic === 'all' || l.topic === topic);

    return `
      <div class="page-banner">
        <div class="container page-banner__inner">
          <div>
            <div class="eyebrow eyebrow--light">${t('lecEyebrow')}</div>
            <h1>${t('lecTitle')}</h1>
            <p>${t('lecLead')}</p>
          </div>
          <button type="button" class="btn btn--emerald" data-action="switch-role" data-role="student">
            ${ru ? 'Закрытые лекции в ЛК студента' : 'Course Lectures in Student LMS'}
          </button>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="filter-bar">
            <div class="pill-tabs">
              <button type="button" class="pill-tab ${topic === 'all' ? 'is-active' : ''}" data-action="filter-lectures" data-topic="all">${t('all')}</button>
              <button type="button" class="pill-tab ${topic === 'impact' ? 'is-active' : ''}" data-action="filter-lectures" data-topic="impact">${ru ? 'Проекты влияния' : 'Impact Projects'}</button>
              <button type="button" class="pill-tab ${topic === 'tax' ? 'is-active' : ''}" data-action="filter-lectures" data-topic="tax">${ru ? 'Наука и налоги' : 'R&D & Tax'}</button>
              <button type="button" class="pill-tab ${topic === 'intl' ? 'is-active' : ''}" data-action="filter-lectures" data-topic="intl">${ru ? 'Международный трек' : 'International'}</button>
            </div>
          </div>

          <div class="grid-3">
            ${list.map(renderLectureCard).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderEventCard(ev) {
    const { t, loc, icon, state } = window.IPV;
    const ru = state.lang === 'ru';
    const isReg = state.data.tickets.some(tk => tk.eventId === ev.id);

    return `
      <article class="card card--interactive">
        <div class="card__top">
          <span class="badge ${ev.type === 'intl' ? 'badge--gold' : ev.type === 'own' ? 'badge--navy' : 'badge--emerald'}">
            ${esc(loc(ev.typeLabel))}
          </span>
          ${isReg ? `<span class="badge badge--success">${icon('check', 12)} ${t('registeredBadge')}</span>` : `<span style="font-size:12px; color:var(--ink-muted);">${ev.seatsLeft} ${ru ? 'мест' : 'seats'}</span>`}
        </div>
        <h3 class="card__title" style="font-size: 1.1rem;">${esc(loc(ev.title))}</h3>
        <div style="display:flex; flex-direction:column; gap:5px; font-size:0.84rem; color:var(--navy-800); font-weight:500; margin-bottom:10px;">
          <span style="display:flex; align-items:center; gap:7px;">${icon('calendar', 14)} ${esc(ev.date)}</span>
          <span style="display:flex; align-items:center; gap:7px; color:var(--ink-muted); font-weight:400;">${icon('globe', 14)} ${esc(loc(ev.location))}</span>
        </div>
        <p class="card__desc">${esc(loc(ev.desc))}</p>
        <div class="card__footer">
          <button type="button" class="btn btn--timepad btn--sm" data-action="open-timepad" data-id="${ev.id}">
            ${icon('ticket', 14)} ${isReg ? (ru ? 'Мой билет TimePad' : 'My TimePad Ticket') : t('registerTimepad')}
          </button>
          <span style="font-family:var(--font-mono); font-size:11px; color:var(--ink-muted);">ID #${esc(ev.timepadId)}</span>
        </div>
      </article>
    `;
  }

  function renderEvents() {
    const { t, state } = window.IPV;
    const filter = state.eventFilter || 'all';
    const list = state.data.events.filter(e => filter === 'all' || e.type === filter);

    return `
      <div class="page-banner">
        <div class="container page-banner__inner">
          <div>
            <div class="eyebrow eyebrow--light">${t('evEyebrow')}</div>
            <h1>${t('evTitle')}</h1>
            <p>${t('evLead')}</p>
          </div>
          <span class="badge" style="background: rgba(255,77,41,0.22); color: #FFD1C7; border: 1px solid rgba(255,77,41,0.45); padding: 7px 14px;">
            TimePad Integration Active
          </span>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="filter-bar">
            <div class="pill-tabs">
              <button type="button" class="pill-tab ${filter === 'all' ? 'is-active' : ''}" data-action="filter-events" data-type="all">${t('allEvents')}</button>
              <button type="button" class="pill-tab ${filter === 'own' ? 'is-active' : ''}" data-action="filter-events" data-type="own">${t('ownEvents')}</button>
              <button type="button" class="pill-tab ${filter === 'intl' ? 'is-active' : ''}" data-action="filter-events" data-type="intl">${t('intlEvents')}</button>
              <button type="button" class="pill-tab ${filter === 'open' ? 'is-active' : ''}" data-action="filter-events" data-type="open">${t('openEvents')}</button>
            </div>
          </div>

          <div class="grid-3">
            ${list.map(renderEventCard).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderPartners() {
    const { t, loc, icon, state } = window.IPV;
    const ru = state.lang === 'ru';

    return `
      <div class="page-banner">
        <div class="container page-banner__inner">
          <div>
            <div class="eyebrow eyebrow--light">${t('partEyebrow')}</div>
            <h1>${t('partTitle')}</h1>
            <p>${t('partLead')}</p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn--emerald" data-action="switch-role" data-role="partner">
              ${icon('building', 16)} ${t('openPartnerCabinet')}
            </button>
            <button type="button" class="btn btn--ghost-light" data-action="open-research-modal">
              ${t('submitDonationBtn')}
            </button>
          </div>
        </div>
      </div>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="eyebrow">${ru ? 'Прозрачное финансирование' : 'Transparent Funding'}</div>
              <h2 class="section-title">${t('grantsTitle')}</h2>
            </div>
            <button type="button" class="btn btn--primary" data-action="switch-role" data-role="partner">
              ${ru ? 'Оформить грант / пожертвование' : 'Submit Grant / Donation'}
            </button>
          </div>

          <div class="grid-2">
            ${state.data.donationsAndGrants.map(g => `
              <div class="card">
                <div class="card__top">
                  <span class="badge badge--emerald">${esc(loc(g.type))}</span>
                  <span style="font-family:var(--font-serif); font-size:1.25rem; font-weight:700; color:var(--navy-900);">${esc(g.amount)}</span>
                </div>
                <h3 class="card__title">${esc(loc(g.project))}</h3>
                <p class="card__desc">${ru ? 'Источник:' : 'Source:'} <strong>${esc(loc(g.source))}</strong></p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section section--paper">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="eyebrow eyebrow--gold">${icon('gift', 15)} ${ru ? 'Привилегии экосистемы' : 'Ecosystem Perks'}</div>
              <h2 class="section-title">${t('promosTitle')}</h2>
              <p class="section-lead">${t('promosSubtitle')}</p>
            </div>
            <button type="button" class="btn btn--emerald" data-action="switch-role" data-role="student" data-subtab="promos">
              ${t('getPromoInCabinet')} ${icon('arrowRight', 15)}
            </button>
          </div>

          <div class="grid-2">
            ${state.data.promos.map(p => `
              <div class="card">
                <div class="card__top">
                  <span class="badge badge--navy">${esc(loc(p.category))}</span>
                  <span class="badge badge--gold">${esc(loc(p.discount))}</span>
                </div>
                <h3 class="card__title">${esc(p.partner)}</h3>
                <p class="card__desc">${esc(loc(p.title))}</p>
                <div class="promo-code-box">
                  <span class="promo-code-box__value" style="color:var(--ink-muted);">
                    ${icon('lock', 14)} ${ru ? 'Доступно в ЛК студента' : 'Unlock in Student Portal'}
                  </span>
                  <button type="button" class="btn btn--primary btn--sm" data-action="switch-role" data-role="student" data-subtab="promos">
                    ${ru ? 'Получить код' : 'Unlock Code'}
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="card card--navy" style="padding: 34px;">
            <div class="grid-2" style="align-items:center;">
              <div>
                <div class="eyebrow eyebrow--light">${icon('users', 15)} ${t('communityTitle')}</div>
                <h2 style="color:#fff; font-size: 1.8rem; margin-bottom: 12px;">
                  ${ru ? 'Присоединяйтесь к сообществу лидеров влияния' : 'Join the Impact Leaders Community'}
                </h2>
                <p style="color: rgba(255,255,255,0.8); font-size: 0.96rem;">
                  ${ru
                    ? 'Ежеквартальные закрытые встречи с преподавателями МГИМО и корпоративными партнёрами, международные конференции и выставки, база менторов и совместные заявки на государственные гранты.'
                    : 'Quarterly roundtables with MGIMO faculty and corporate leaders, international conferences and exhibitions, mentor directory, and joint state grant bids.'}
                </p>
              </div>
              <div style="display:flex; gap:12px; justify-content:flex-end; flex-wrap:wrap;">
                <button type="button" class="btn btn--emerald btn--lg" data-route="events">
                  ${ru ? 'Афиша встреч и форумов' : 'Events & Forums'}
                </button>
                <button type="button" class="btn btn--ghost-light btn--lg" data-action="switch-role" data-role="partner">
                  ${ru ? 'Стать партнёром АНО' : 'Become an ANO Partner'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  window.IPV.publicViews = {
    home: renderHome,
    about: renderAbout,
    education: renderEducation,
    research: renderResearch,
    lectures: renderLectures,
    events: renderEvents,
    partners: renderPartners
  };
})();
