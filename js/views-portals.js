/* ==========================================================================
   Role-Based Portals:
   - Student Cabinet (Lectures, Homework, Partner Promo Codes, TimePad Tickets)
   - Partner / Corporate Cabinet (Research & Tax, Grants, Publish Promos, Universities)
   - Admin Panel (KPIs, Publish Lectures/Articles/Events, Moderate Requests & Grade HW)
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

  /* ======================== 1. STUDENT CABINET ======================== */
  function renderStudentPortal() {
    const { state, t, loc, icon } = window.IPV;
    const ru = state.lang === 'ru';
    const tab = state.studentTab || 'overview';
    const d = state.data;

    const watchedCount = d.studentLectures.filter(l => l.watched).length;
    const doneHwCount = d.homeworks.filter(h => h.status === 'graded' || h.status === 'review').length;
    const totalTasks = d.studentLectures.length + d.homeworks.length;
    const progressPct = totalTasks ? Math.round(((watchedCount + doneHwCount) / totalTasks) * 100) : 0;

    const navItem = (id, label, iconName, count = '') => `
      <button type="button" class="portal-nav__btn ${tab === id ? 'is-active' : ''}" data-action="student-tab" data-tab="${id}">
        <span class="portal-nav__left">${icon(iconName, 16)} <span>${label}</span></span>
        ${count !== '' ? `<span class="badge ${tab === id ? 'badge--emerald' : 'badge--neutral'}">${count}</span>` : ''}
      </button>
    `;

    let content = '';

    if (tab === 'overview') {
      const nextLec = d.studentLectures.find(l => !l.watched) || d.studentLectures[0];
      const pendingHws = d.homeworks.filter(h => h.status === 'pending');

      content = `
        <div class="grid-4" style="margin-bottom: 24px;">
          <div class="kpi-card">
            <div class="kpi-card__label">${ru ? 'Прогресс курса' : 'Course Progress'}</div>
            <div class="kpi-card__val">${progressPct}%</div>
            <div class="kpi-card__meta">${ru ? 'Трек «Двойной диплом»' : 'Double Diploma Track'}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-card__label">${ru ? 'Лекций просмотрено' : 'Lectures Watched'}</div>
            <div class="kpi-card__val">${watchedCount} / ${d.studentLectures.length}</div>
            <div class="kpi-card__meta">${ru ? 'Доступны в HD' : 'Available in HD'}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-card__label">${ru ? 'Домашние задания' : 'Homework Status'}</div>
            <div class="kpi-card__val">${doneHwCount} / ${d.homeworks.length}</div>
            <div class="kpi-card__meta">${pendingHws.length} ${ru ? 'ожидает сдачи' : 'pending'}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-card__label">${ru ? 'Промокоды партнёров' : 'Partner Promo Codes'}</div>
            <div class="kpi-card__val">${d.promos.length}</div>
            <div class="kpi-card__meta">${d.promos.filter(p => p.claimed).length} ${ru ? 'активировано' : 'claimed'}</div>
          </div>
        </div>

        <div class="card" style="margin-bottom: 22px;">
          <div class="card__top">
            <h3 class="card__title" style="margin:0;">${t('stProgressTitle')}</h3>
            <span class="badge badge--gold">${ru ? 'МГИМО + АНО «Экономика влияния»' : 'MGIMO + ANO "Impact Economy"'}</span>
          </div>
          <div class="progress" style="margin: 10px 0 8px;">
            <div class="progress__fill" style="width:${progressPct}%;"></div>
          </div>
          <div style="font-size: 0.84rem; color: var(--ink-muted);">
            ${ru
              ? `Группа ${d.studentProfile.group} · Выполнено ${watchedCount + doneHwCount} из ${totalTasks} учебных шагов текущего модуля.`
              : `Cohort ${d.studentProfile.group} · Completed ${watchedCount + doneHwCount} of ${totalTasks} module milestones.`}
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <div class="card__top">
              <span class="badge badge--emerald">${ru ? 'Рекомендуемая лекция' : 'Up Next Lecture'}</span>
              <span style="font-size:12px; color:var(--ink-muted);">${esc(nextLec.duration)}</span>
            </div>
            <h3 class="card__title">${esc(loc(nextLec.title))}</h3>
            <p class="card__desc" style="margin-bottom:16px;">${esc(loc(nextLec.speaker))} · ${esc(loc(nextLec.module))}</p>
            <div class="card__footer">
              <button type="button" class="btn btn--primary btn--sm" data-action="open-video" data-source="student" data-id="${nextLec.id}">
                ${icon('play', 14)} ${t('watchLectureBtn')}
              </button>
              <button type="button" class="btn btn--outline btn--sm" data-action="student-tab" data-tab="lectures">
                ${ru ? 'Все лекции' : 'All Lectures'}
              </button>
            </div>
          </div>

          <div class="card">
            <div class="card__top">
              <span class="badge badge--warning">${ru ? 'Ближайшие ДЗ' : 'Upcoming Homework'}</span>
              <span style="font-size:12px; color:var(--ink-muted);">${pendingHws.length} ${ru ? 'в работе' : 'open'}</span>
            </div>
            ${pendingHws.length ? `
              <h3 class="card__title">${esc(loc(pendingHws[0].title))}</h3>
              <p class="card__desc" style="margin-bottom:16px;">${ru ? 'Срок сдачи:' : 'Deadline:'} <strong>${esc(pendingHws[0].deadline)}</strong></p>
              <div class="card__footer">
                <button type="button" class="btn btn--emerald btn--sm" data-action="open-hw-modal" data-id="${pendingHws[0].id}">
                  ${icon('upload', 14)} ${t('stSubmitHw')}
                </button>
                <button type="button" class="btn btn--outline btn--sm" data-action="student-tab" data-tab="homework">
                  ${ru ? 'Все задания' : 'All Assignments'}
                </button>
              </div>
            ` : `
              <h3 class="card__title">${ru ? 'Все задания отправлены!' : 'All assignments submitted!'}</h3>
              <p class="card__desc">${ru ? 'Отличная работа. Вы можете активировать промокоды партнёров или записаться на ближайший форум.' : 'Great work. Check out partner promo codes or upcoming events.'}</p>
            `}
          </div>
        </div>
      `;
    } else if (tab === 'lectures') {
      content = `
        <div class="section-header" style="margin-bottom: 18px;">
          <div>
            <h2 style="font-size: 1.55rem;">${t('stNavLectures')}</h2>
            <p style="font-size: 0.9rem; color: var(--ink-muted);">${ru ? 'Записи закрытых учебных занятий с презентациями и таймкодами.' : 'Recorded course sessions with slides and chapter timestamps.'}</p>
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:16px;">
          ${d.studentLectures.map(lec => `
            <div class="card" style="flex-direction:row; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap;">
              <div style="max-width: 600px;">
                <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px; flex-wrap:wrap;">
                  <span class="badge badge--navy">${esc(loc(lec.module))}</span>
                  <span class="badge ${lec.watched ? 'badge--success' : 'badge--neutral'}">
                    ${lec.watched ? icon('check', 12) + ' ' + t('stWatched') : (ru ? 'Не просмотрено' : 'Not watched')}
                  </span>
                  <span style="font-size:12px; color:var(--ink-muted); font-family:var(--font-mono);">${esc(lec.duration)}</span>
                </div>
                <h3 class="card__title" style="font-size: 1.08rem;">${esc(loc(lec.title))}</h3>
                <div style="font-size:0.84rem; color:var(--ink-secondary);">${esc(loc(lec.speaker))} · ${esc(lec.date)} · ${esc(lec.materials)}</div>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" class="btn btn--primary btn--sm" data-action="open-video" data-source="student" data-id="${lec.id}">
                  ${icon('play', 14)} ${t('watchLectureBtn')}
                </button>
                <button type="button" class="btn btn--outline btn--sm" data-action="toggle-watched" data-id="${lec.id}">
                  ${lec.watched ? (ru ? 'Снять отметку' : 'Unmark') : t('stMarkWatched')}
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (tab === 'homework') {
      content = `
        <div class="section-header" style="margin-bottom: 18px;">
          <div>
            <h2 style="font-size: 1.55rem;">${t('stNavHomework')}</h2>
            <p style="font-size: 0.9rem; color: var(--ink-muted);">${ru ? 'Сдавайте практические задания и отслеживайте обратную связь преподавателей.' : 'Submit practical assignments and track faculty feedback.'}</p>
          </div>
        </div>
        <div style="display:flex; flex-direction:column; gap:16px;">
          ${d.homeworks.map(hw => {
            const stBadge = hw.status === 'graded'
              ? `<span class="badge badge--success">${t('stHwGraded')} · ${esc(hw.grade)}</span>`
              : hw.status === 'review'
                ? `<span class="badge badge--info">${t('stHwReview')}</span>`
                : `<span class="badge badge--warning">${t('stHwPending')}</span>`;
            return `
              <div class="card">
                <div class="card__top">
                  <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                    <span class="badge badge--navy">${esc(loc(hw.module))}</span>
                    ${stBadge}
                  </div>
                  <span style="font-size: 12.5px; color: var(--ink-muted);">${ru ? 'Дедлайн:' : 'Deadline:'} <strong>${esc(hw.deadline)}</strong></span>
                </div>
                <h3 class="card__title">${esc(loc(hw.title))}</h3>
                ${hw.submissionText ? `
                  <div class="card card--tinted" style="padding:12px 14px; margin-top:10px;">
                    <div style="font-size:11.5px; font-weight:700; color:var(--ink-muted); text-transform:uppercase; margin-bottom:4px;">
                      ${ru ? 'Ваш ответ' : 'Your Submission'} · ${esc(hw.submissionFile)}
                    </div>
                    <p style="font-size:0.86rem; color:var(--ink-secondary);">${esc(hw.submissionText)}</p>
                  </div>
                ` : ''}
                ${loc(hw.feedback) ? `
                  <div style="margin-top:10px; padding:12px 14px; background:var(--emerald-50); border:1px solid #F0C4C0; border-radius:var(--radius-sm); font-size:0.86rem;">
                    <strong style="color:var(--emerald-800);">${ru ? 'Комментарий преподавателя:' : 'Faculty Feedback:'}</strong> ${esc(loc(hw.feedback))}
                  </div>
                ` : ''}
                <div class="card__footer">
                  <span style="font-size:12px; color:var(--ink-muted);">
                    ${hw.status === 'review' ? (ru ? 'Подсказка: переключитесь на роль «Админ» сверху, чтобы проверить и зачесть это ДЗ!' : 'Tip: switch to the Admin role above to grade this submission!') : ''}
                  </span>
                  <button type="button" class="btn ${hw.status === 'pending' ? 'btn--emerald' : 'btn--outline'} btn--sm" data-action="open-hw-modal" data-id="${hw.id}">
                    ${icon('upload', 14)} ${hw.status === 'pending' ? t('stSubmitHw') : t('stResubmitHw')}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (tab === 'promos') {
      content = `
        <div class="section-header" style="margin-bottom: 18px;">
          <div>
            <h2 style="font-size: 1.55rem;">${t('stNavPromos')}</h2>
            <p style="font-size: 0.9rem; color: var(--ink-muted);">${ru ? 'Эксклюзивные подписки и промокоды от компаний-партнёров для студентов АНО.' : 'Exclusive subscriptions and promo codes from corporate partners.'}</p>
          </div>
        </div>
        <div class="grid-2">
          ${d.promos.map(p => `
            <div class="card">
              <div class="card__top">
                <span class="badge badge--navy">${esc(loc(p.category))}</span>
                <span class="badge badge--gold">${esc(loc(p.discount))}</span>
              </div>
              <h3 class="card__title">${esc(p.partner)}</h3>
              <p class="card__desc">${esc(loc(p.title))}</p>
              <div style="font-size:12px; color:var(--ink-muted); margin-top:8px;">
                ${ru ? 'Действует до:' : 'Valid until:'} ${esc(p.validUntil)}
              </div>
              ${p.claimed ? `
                <div class="promo-code-box">
                  <span class="promo-code-box__value">${esc(p.code)}</span>
                  <button type="button" class="btn btn--primary btn--sm" data-action="copy-promo" data-code="${esc(p.code)}">
                    ${icon('copy', 14)} ${t('stCopyCode')}
                  </button>
                </div>
              ` : `
                <div style="margin-top: 14px;">
                  <button type="button" class="btn btn--emerald btn--sm" style="width:100%;" data-action="claim-promo" data-id="${p.id}">
                    ${icon('gift', 15)} ${t('stClaimPromo')}
                  </button>
                </div>
              `}
            </div>
          `).join('')}
        </div>
      `;
    } else if (tab === 'tickets') {
      content = `
        <div class="section-header" style="margin-bottom: 18px;">
          <div>
            <h2 style="font-size: 1.55rem;">${t('stNavTickets')}</h2>
            <p style="font-size: 0.9rem; color: var(--ink-muted);">${ru ? 'Ваши подтверждённые регистрации через TimePad.' : 'Your confirmed TimePad event registrations.'}</p>
          </div>
          <button type="button" class="btn btn--outline btn--sm" data-route="events">
            ${ru ? 'Перейти к афише' : 'Browse Events'}
          </button>
        </div>
        ${d.tickets.length ? `
          <div style="display:flex; flex-direction:column; gap:16px;">
            ${d.tickets.map(tk => `
              <div class="ticket-box">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:8px;">
                  <span class="badge badge--success">TimePad · ${ru ? 'Подтверждён' : 'Confirmed'}</span>
                  <span style="font-family:var(--font-mono); font-size:12px; color:#FFB6A6;">${esc(tk.ticketId)}</span>
                </div>
                <h3 style="color:#fff; font-size:1.18rem; margin-bottom:6px;">${esc(loc(tk.eventTitle))}</h3>
                <div style="font-size:0.86rem; color:rgba(255,255,255,0.78);">
                  ${esc(tk.date)} · ${esc(loc(tk.format))} · ${esc(tk.attendee)}
                </div>
              </div>
            `).join('')}
          </div>
        ` : `<div class="card"><p class="card__desc">${t('stNoTickets')}</p></div>`}
      `;
    }

    return `
      <div class="page-banner">
        <div class="container page-banner__inner">
          <div>
            <div class="eyebrow eyebrow--light">${icon('grad', 15)} ${ru ? 'Платформа обучения · LMS' : 'Learning Platform · LMS'}</div>
            <h1>${t('stTitle')}</h1>
            <p>${t('stSubtitle')}</p>
          </div>
          <span class="badge badge--gold" style="padding:7px 14px;">${esc(loc(d.studentProfile.track))}</span>
        </div>
      </div>

      <section class="section section--compact">
        <div class="container grid-sidebar">
          <aside class="portal-sidebar">
            <div class="portal-profile">
              <div class="avatar">${esc(d.studentProfile.initials)}</div>
              <div>
                <div style="font-weight:700; color:var(--navy-900); font-size:0.95rem;">${esc(loc(d.studentProfile.name))}</div>
                <div style="font-size:0.78rem; color:var(--ink-muted);">${esc(d.studentProfile.group)}</div>
              </div>
            </div>
            <nav class="portal-nav">
              ${navItem('overview', t('stNavOverview'), 'chart', progressPct + '%')}
              ${navItem('lectures', t('stNavLectures'), 'video', d.studentLectures.length)}
              ${navItem('homework', t('stNavHomework'), 'clipboard', d.homeworks.filter(h => h.status === 'pending').length)}
              ${navItem('promos', t('stNavPromos'), 'gift', d.promos.length)}
              ${navItem('tickets', t('stNavTickets'), 'ticket', d.tickets.length)}
            </nav>
          </aside>
          <div>${content}</div>
        </div>
      </section>
    `;
  }

  /* ======================== 2. PARTNER / CORPORATE CABINET ======================== */
  function renderPartnerPortal() {
    const { state, t, loc, icon } = window.IPV;
    const ru = state.lang === 'ru';
    const tab = state.partnerTab || 'research';
    const d = state.data;

    const navItem = (id, label, iconName, count = '') => `
      <button type="button" class="portal-nav__btn ${tab === id ? 'is-active' : ''}" data-action="partner-tab" data-tab="${id}">
        <span class="portal-nav__left">${icon(iconName, 16)} <span>${label}</span></span>
        ${count !== '' ? `<span class="badge ${tab === id ? 'badge--emerald' : 'badge--neutral'}">${count}</span>` : ''}
      </button>
    `;

    let content = '';

    if (tab === 'research') {
      content = `
        <div class="section-header" style="margin-bottom: 18px;">
          <div>
            <h2 style="font-size: 1.55rem;">${t('ptNavResearch')}</h2>
            <p style="font-size: 0.9rem; color: var(--ink-muted);">${ru ? 'Статус заказанных научных исследований, ESG-отчётности и пакетов для налоговых преференций.' : 'Status of commissioned studies, ESG reports, and tax preference dossiers.'}</p>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:26px;">
          ${d.partnerProjects.map(pr => `
            <div class="card">
              <div class="card__top">
                <span class="badge ${pr.status === 'completed' ? 'badge--success' : 'badge--info'}">
                  ${pr.status === 'completed' ? (ru ? 'Завершено' : 'Completed') : (ru ? 'В работе' : 'In Progress')}
                </span>
                <span style="font-family:var(--font-serif); font-weight:700; color:var(--navy-900);">${esc(pr.budget)}</span>
              </div>
              <h3 class="card__title">${esc(loc(pr.title))}</h3>
              <div style="font-size:0.84rem; color:var(--emerald-700); font-weight:600; margin-bottom:10px;">
                ${icon('shield', 14)} ${esc(loc(pr.taxStatus))}
              </div>
              <div class="progress" style="margin-bottom: 10px;">
                <div class="progress__fill" style="width:${pr.progress}%;"></div>
              </div>
              <div class="card__footer">
                <span style="font-size:12px; color:var(--ink-muted);">${esc(pr.company)} · ${pr.progress}%</span>
                <button type="button" class="btn btn--outline btn--sm" data-action="download-doc" data-title="Tax_&_ESG_Dossier_${pr.id}.pdf">
                  ${icon('download', 14)} ${ru ? 'Скачать пакет для ФНС и ESG' : 'Download Tax & ESG Dossier'}
                </button>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="card card--tinted">
          <h3 class="card__title" style="margin-bottom: 14px;">${icon('plus', 16)} ${t('ptNewResearch')}</h3>
          <form id="partner-research-form">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">${ru ? 'Название компании' : 'Company Name'}</label>
                <input class="input" name="company" required value="ПАО «СеверЭнерго»">
              </div>
              <div class="form-group">
                <label class="form-label">${ru ? 'Ориентировочный бюджет' : 'Estimated Budget'}</label>
                <input class="input" name="budget" required value="5.5 млн ₽">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">${ru ? 'Тема корпоративного исследования' : 'Corporate Research Topic'}</label>
              <input class="input" name="title" required placeholder="${ru ? 'Например: Оценка социального эффекта инвестиций в региональные вузы' : 'e.g., Social impact valuation of regional university investments'}">
            </div>
            <button type="submit" class="btn btn--primary">${t('submit')} ${icon('arrowRight', 15)}</button>
          </form>
        </div>
      `;
    } else if (tab === 'grants') {
      content = `
        <div class="section-header" style="margin-bottom: 18px;">
          <div>
            <h2 style="font-size: 1.55rem;">${t('ptNavGrants')}</h2>
            <p style="font-size: 0.9rem; color: var(--ink-muted);">${ru ? 'Корпоративные пожертвования и совместные проекты с государственными фондами.' : 'Corporate philanthropic donations and state foundation grants.'}</p>
          </div>
        </div>

        <div class="table-wrap" style="margin-bottom: 24px;">
          <table class="table">
            <thead>
              <tr>
                <th>${ru ? 'Источник' : 'Source'}</th>
                <th>${ru ? 'Проект' : 'Project'}</th>
                <th>${ru ? 'Сумма' : 'Amount'}</th>
                <th>${t('status')}</th>
              </tr>
            </thead>
            <tbody>
              ${d.donationsAndGrants.map(g => `
                <tr>
                  <td><strong>${esc(loc(g.source))}</strong><br><span style="font-size:12px; color:var(--ink-muted);">${esc(loc(g.type))}</span></td>
                  <td>${esc(loc(g.project))}</td>
                  <td style="font-weight:700; white-space:nowrap;">${esc(g.amount)}</td>
                  <td><span class="badge badge--success">${ru ? 'Активно' : 'Active'}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="card card--tinted">
          <h3 class="card__title" style="margin-bottom: 14px;">${icon('plus', 16)} ${t('ptNewDonation')}</h3>
          <form id="partner-grant-form">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">${ru ? 'Организация / Фонд' : 'Organization / Foundation'}</label>
                <input class="input" name="source" required value="ПАО «СеверЭнерго»">
              </div>
              <div class="form-group">
                <label class="form-label">${ru ? 'Сумма финансирования' : 'Funding Amount'}</label>
                <input class="input" name="amount" required value="3.0 млн ₽">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">${ru ? 'Целевой проект или стипендиальная программа' : 'Target Project or Scholarship Program'}</label>
              <input class="input" name="project" required placeholder="${ru ? 'Например: Грантовая поддержка студенческих импакт-лабораторий' : 'e.g., Grant support for student impact labs'}">
            </div>
            <button type="submit" class="btn btn--emerald">${t('save')}</button>
          </form>
        </div>
      `;
    } else if (tab === 'promos') {
      content = `
        <div class="section-header" style="margin-bottom: 18px;">
          <div>
            <h2 style="font-size: 1.55rem;">${t('ptNavPromos')}</h2>
            <p style="font-size: 0.9rem; color: var(--ink-muted);">${ru ? 'Публикуйте подписки и промокоды вашей компании — они мгновенно появятся в ЛК студентов.' : 'Publish subscriptions and promo codes — they immediately appear in the Student Portal.'}</p>
          </div>
        </div>

        <div class="card card--tinted" style="margin-bottom: 24px;">
          <h3 class="card__title" style="margin-bottom: 14px;">${icon('gift', 16)} ${t('ptNewPromo')}</h3>
          <form id="partner-promo-form">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">${ru ? 'Компания-партнёр' : 'Partner Company'}</label>
                <input class="input" name="partner" required value="СеверЭнерго · DataHub">
              </div>
              <div class="form-group">
                <label class="form-label">${ru ? 'Промокод' : 'Promo Code'}</label>
                <input class="input" name="code" required value="SEVER-IMPACT-2027">
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label">${ru ? 'Описание подписки / льготы' : 'Offer Description'}</label>
                <input class="input" name="title" required placeholder="${ru ? 'Бесплатный доступ к отраслевому дашборду на 12 мес.' : 'Free 12-month access to industry sustainability dashboard'}">
              </div>
              <div class="form-group">
                <label class="form-label">${ru ? 'Размер скидки / условия' : 'Discount / Benefit'}</label>
                <input class="input" name="discount" required value="${ru ? '100% бесплатно' : '100% Free'}">
              </div>
            </div>
            <button type="submit" class="btn btn--emerald">${icon('plus', 15)} ${ru ? 'Опубликовать для студентов' : 'Publish to Student Portal'}</button>
          </form>
        </div>

        <div class="grid-2">
          ${d.promos.map(p => `
            <div class="card">
              <div class="card__top">
                <span class="badge badge--navy">${esc(p.partner)}</span>
                <span class="badge badge--gold">${esc(loc(p.discount))}</span>
              </div>
              <p class="card__desc">${esc(loc(p.title))}</p>
              <div class="promo-code-box">
                <span class="promo-code-box__value">${esc(p.code)}</span>
                <span class="badge badge--success">${ru ? 'Активен в ЛК' : 'Live in LMS'}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (tab === 'universities') {
      content = `
        <div class="section-header" style="margin-bottom: 18px;">
          <div>
            <h2 style="font-size: 1.55rem;">${t('ptNavUni')}</h2>
            <p style="font-size: 0.9rem; color: var(--ink-muted);">${ru ? 'Координация совместных образовательных программ и трека «Двойной диплом» с МГИМО и вузами-партнёрами.' : 'Coordination of joint curricula and Double Diploma tracks with MGIMO and partner universities.'}</p>
          </div>
        </div>
        <div class="grid-2">
          <div class="card">
            <div class="card__top">
              <span class="badge badge--gold">МГИМО МИД России</span>
              <span class="badge badge--success">${ru ? 'Согласовано' : 'Active'}</span>
            </div>
            <h3 class="card__title">${ru ? 'Трек «Двойной диплом · Управление проектами влияния»' : 'Double Diploma Track · Impact Project Management'}</h3>
            <p class="card__desc" style="margin-bottom:14px;">${ru ? '48 студентов в текущем потоке, 6 приглашённых профессоров, совместная экзаменационная комиссия в июне 2027.' : '48 enrolled students, 6 visiting professors, joint thesis committee in June 2027.'}</p>
            <button type="button" class="btn btn--outline btn--sm" data-action="download-doc" data-title="MGIMO_Double_Diploma_Matrix_2027.pdf">
              ${icon('download', 14)} ${ru ? 'Матрица компетенций (PDF)' : 'Competency Matrix (PDF)'}
            </button>
          </div>
          <div class="card">
            <div class="card__top">
              <span class="badge badge--navy">${ru ? 'Вузы-партнёры' : 'Partner Universities'}</span>
              <span class="badge badge--info">${ru ? '5 вузов в консорциуме' : '5 Consortium Members'}</span>
            </div>
            <h3 class="card__title">${ru ? 'Международные конференции и сетевые модули' : 'International Conferences & Network Modules'}</h3>
            <p class="card__desc" style="margin-bottom:14px;">${ru ? 'Единая библиотека сканов научных статей, обмен открытыми лекциями и совместные студенческие стенды на международных выставках.' : 'Shared scientific scan library, open lecture exchange, and joint student pavilions at international exhibitions.'}</p>
            <button type="button" class="btn btn--primary btn--sm" data-route="events">
              ${ru ? 'Календарь конференций' : 'Conference Calendar'}
            </button>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-banner">
        <div class="container page-banner__inner">
          <div>
            <div class="eyebrow eyebrow--light">${icon('building', 15)} ${ru ? 'Корпоративное и академическое партнёрство' : 'Corporate & Academic Partnership'}</div>
            <h1>${t('ptTitle')}</h1>
            <p>${t('ptSubtitle')}</p>
          </div>
          <span class="badge badge--emerald" style="padding:7px 14px;">ПАО «СеверЭнерго» · Verified Partner</span>
        </div>
      </div>

      <section class="section section--compact">
        <div class="container grid-sidebar">
          <aside class="portal-sidebar">
            <div class="portal-profile">
              <div class="avatar avatar--emerald">СЭ</div>
              <div>
                <div style="font-weight:700; color:var(--navy-900); font-size:0.95rem;">ПАО «СеверЭнерго»</div>
                <div style="font-size:0.78rem; color:var(--ink-muted);">${ru ? 'Корпоративный партнёр' : 'Corporate Partner'}</div>
              </div>
            </div>
            <nav class="portal-nav">
              ${navItem('research', t('ptNavResearch'), 'flask', d.partnerProjects.length)}
              ${navItem('grants', t('ptNavGrants'), 'shield', d.donationsAndGrants.length)}
              ${navItem('promos', t('ptNavPromos'), 'gift', d.promos.length)}
              ${navItem('universities', t('ptNavUni'), 'award')}
            </nav>
          </aside>
          <div>${content}</div>
        </div>
      </section>
    `;
  }

  /* ======================== 3. ADMIN PANEL ======================== */
  function renderAdminPortal() {
    const { state, t, loc, icon } = window.IPV;
    const ru = state.lang === 'ru';
    const tab = state.adminTab || 'overview';
    const d = state.data;

    const reviewHws = d.homeworks.filter(h => h.status === 'review');
    const pendingApps = d.applications.filter(a => a.status === 'pending');

    const navItem = (id, label, iconName, count = '') => `
      <button type="button" class="portal-nav__btn ${tab === id ? 'is-active' : ''}" data-action="admin-tab" data-tab="${id}">
        <span class="portal-nav__left">${icon(iconName, 16)} <span>${label}</span></span>
        ${count !== '' ? `<span class="badge ${tab === id ? 'badge--emerald' : 'badge--warning'}">${count}</span>` : ''}
      </button>
    `;

    let content = '';

    if (tab === 'overview') {
      content = `
        <div class="grid-4" style="margin-bottom: 24px;">
          <div class="kpi-card">
            <div class="kpi-card__label">${ru ? 'Открытых лекций' : 'Open Lectures'}</div>
            <div class="kpi-card__val">${d.openLectures.length}</div>
            <div class="kpi-card__meta">${ru ? 'В публичном лектории' : 'In public catalog'}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-card__label">${ru ? 'Сканов статей' : 'Article Scans'}</div>
            <div class="kpi-card__val">${d.articles.length}</div>
            <div class="kpi-card__meta">PDF/A 300 DPI</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-card__label">${ru ? 'Мероприятий TimePad' : 'TimePad Events'}</div>
            <div class="kpi-card__val">${d.events.length}</div>
            <div class="kpi-card__meta">${d.tickets.length} ${ru ? 'регистраций' : 'tickets issued'}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-card__label">${ru ? 'Новых заявок и ДЗ' : 'Pending Queue'}</div>
            <div class="kpi-card__val">${pendingApps.length + reviewHws.length}</div>
            <div class="kpi-card__meta">${ru ? 'Требуют внимания' : 'Needs review'}</div>
          </div>
        </div>

        <div class="card">
          <div class="card__top">
            <h3 class="card__title" style="margin:0;">${ru ? 'Управление демо-прототипом' : 'Demo Prototype Controls'}</h3>
            <button type="button" class="btn btn--outline btn--sm" data-action="reset-demo">
              ${t('adResetDemo')}
            </button>
          </div>
          <p class="card__desc">
            ${ru
              ? 'Все действия в прототипе (добавление лекций, сканов статей, мероприятий TimePad, публикация промокодов, сдача и проверка ДЗ) синхронизируются между всеми ролями и сохраняются в localStorage браузера.'
              : 'All actions across the prototype (publishing lectures, article scans, TimePad events, promo codes, and homework review) sync immediately across all roles and persist in browser localStorage.'}
          </p>
        </div>
      `;
    } else if (tab === 'content') {
      content = `
        <div class="grid-2" style="margin-bottom: 24px;">
          <div class="card">
            <h3 class="card__title" style="margin-bottom: 14px;">${icon('video', 16)} ${ru ? 'Добавить открытую лекцию' : 'Add Open Lecture'}</h3>
            <form id="admin-lecture-form">
              <div class="form-group">
                <label class="form-label">${ru ? 'Название лекции' : 'Lecture Title'}</label>
                <input class="input" name="title" required placeholder="${ru ? 'Например: ESG-стратегия корпорации в 2027 году' : 'e.g., Corporate ESG Strategy in 2027'}">
              </div>
              <div class="form-group">
                <label class="form-label">${t('speaker')}</label>
                <input class="input" name="speaker" required value="${ru ? 'проф. А. В. Соколов (МГИМО)' : 'Prof. A. Sokolov (MGIMO)'}">
              </div>
              <div class="form-group">
                <label class="form-label">${t('duration')}</label>
                <input class="input" name="duration" required value="50:00">
              </div>
              <button type="submit" class="btn btn--primary btn--sm">${icon('plus', 14)} ${ru ? 'Опубликовать лекцию' : 'Publish Lecture'}</button>
            </form>
          </div>

          <div class="card">
            <h3 class="card__title" style="margin-bottom: 14px;">${icon('fileText', 16)} ${ru ? 'Загрузить скан научной статьи' : 'Upload Scientific Article Scan'}</h3>
            <form id="admin-article-form">
              <div class="form-group">
                <label class="form-label">${ru ? 'Название научной статьи' : 'Article Title'}</label>
                <input class="input" name="title" required placeholder="${ru ? 'Например: Налоговые стимулы для импакт-проектов' : 'e.g., Tax Incentives for Impact Projects'}">
              </div>
              <div class="form-group">
                <label class="form-label">${ru ? 'Авторы' : 'Authors'}</label>
                <input class="input" name="authors" required value="${ru ? 'Орлова Е. М., Соколов А. В.' : 'E. Orlova, A. Sokolov'}">
              </div>
              <div class="form-group">
                <label class="form-label">DOI</label>
                <input class="input" name="doi" required value="10.5281/ipv.2027.0108">
              </div>
              <button type="submit" class="btn btn--emerald btn--sm">${icon('upload', 14)} ${ru ? 'Добавить скан в архив' : 'Add Scan to Archive'}</button>
            </form>
          </div>
        </div>

        <div class="card">
          <h3 class="card__title" style="margin-bottom: 14px;">${icon('calendar', 16)} ${ru ? 'Создать мероприятие с записью через TimePad' : 'Publish New TimePad Event'}</h3>
          <form id="admin-event-form">
            <div class="grid-3">
              <div class="form-group">
                <label class="form-label">${ru ? 'Название мероприятия' : 'Event Title'}</label>
                <input class="input" name="title" required placeholder="${ru ? 'Круглый стол АНО и вузов-партнёров' : 'ANO & Partner Universities Roundtable'}">
              </div>
              <div class="form-group">
                <label class="form-label">${t('date')}</label>
                <input class="input" name="date" required value="14.04.2027 · 16:00–18:30">
              </div>
              <div class="form-group">
                <label class="form-label">TimePad Event ID</label>
                <input class="input" name="timepadId" required value="3219044">
              </div>
            </div>
            <button type="submit" class="btn btn--timepad btn--sm">${icon('ticket', 14)} ${ru ? 'Опубликовать в афише' : 'Publish Event'}</button>
          </form>
        </div>
      `;
    } else if (tab === 'moderation') {
      content = `
        <h2 style="font-size: 1.45rem; margin-bottom: 14px;">${ru ? 'Проверка домашних заданий студентов' : 'Student Homework Review'}</h2>
        <div class="table-wrap" style="margin-bottom: 28px;">
          <table class="table">
            <thead>
              <tr>
                <th>${ru ? 'Задание' : 'Assignment'}</th>
                <th>${ru ? 'Ответ студента' : 'Submission'}</th>
                <th>${t('status')}</th>
                <th>${t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              ${d.homeworks.map(hw => `
                <tr>
                  <td><strong>${esc(loc(hw.title))}</strong><br><span style="font-size:12px; color:var(--ink-muted);">${esc(loc(d.studentProfile.name))}</span></td>
                  <td style="max-width:300px; font-size:0.83rem; color:var(--ink-secondary);">${hw.submissionText ? esc(hw.submissionText) + `<br><code>${esc(hw.submissionFile)}</code>` : '—'}</td>
                  <td>
                    <span class="badge ${hw.status === 'graded' ? 'badge--success' : hw.status === 'review' ? 'badge--info' : 'badge--warning'}">
                      ${hw.status === 'graded' ? t('stHwGraded') + ' ' + hw.grade : hw.status === 'review' ? t('stHwReview') : t('stHwPending')}
                    </span>
                  </td>
                  <td>
                    ${hw.status === 'review' ? `
                      <button type="button" class="btn btn--emerald btn--sm" data-action="admin-grade-hw" data-id="${hw.id}">
                        ${t('adApproveGrade')}
                      </button>
                    ` : '<span style="font-size:12px; color:var(--ink-muted);">—</span>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <h2 style="font-size: 1.45rem; margin-bottom: 14px;">${ru ? 'Входящие заявки (обучение, исследования, гранты)' : 'Incoming Requests (Programs, Research, Grants)'}</h2>
        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>${ru ? 'Заявитель' : 'Applicant'}</th>
                <th>${ru ? 'Суть обращения' : 'Subject'}</th>
                <th>${t('status')}</th>
                <th>${t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              ${d.applications.map(ap => `
                <tr>
                  <td><strong>${esc(ap.applicant)}</strong><br><span style="font-size:12px; color:var(--ink-muted);">${esc(ap.org)} · ${esc(ap.date)}</span></td>
                  <td>${esc(loc(ap.subject))}</td>
                  <td>
                    <span class="badge ${ap.status === 'approved' ? 'badge--success' : 'badge--warning'}">
                      ${ap.status === 'approved' ? (ru ? 'Одобрено' : 'Approved') : (ru ? 'Новая' : 'Pending')}
                    </span>
                  </td>
                  <td>
                    ${ap.status === 'pending' ? `
                      <button type="button" class="btn btn--primary btn--sm" data-action="admin-approve-app" data-id="${ap.id}">
                        ${t('adApproveReq')}
                      </button>
                    ` : '<span style="font-size:12px; color:var(--ink-muted);">✓</span>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="page-banner">
        <div class="container page-banner__inner">
          <div>
            <div class="eyebrow eyebrow--light">${icon('settings', 15)} ${ru ? 'Администрирование платформы' : 'Platform Administration'}</div>
            <h1>${t('adTitle')}</h1>
            <p>${t('adSubtitle')}</p>
          </div>
          <button type="button" class="btn btn--ghost-light btn--sm" data-action="reset-demo">
            ${t('adResetDemo')}
          </button>
        </div>
      </div>

      <section class="section section--compact">
        <div class="container grid-sidebar">
          <aside class="portal-sidebar">
            <div class="portal-profile">
              <div class="avatar avatar--gold">АД</div>
              <div>
                <div style="font-weight:700; color:var(--navy-900); font-size:0.95rem;">${ru ? 'Администратор АНО' : 'ANO Administrator'}</div>
                <div style="font-size:0.78rem; color:var(--ink-muted);">admin@impact-economy.ru</div>
              </div>
            </div>
            <nav class="portal-nav">
              ${navItem('overview', t('adNavOverview'), 'chart')}
              ${navItem('content', t('adNavContent'), 'plus')}
              ${navItem('moderation', t('adNavModeration'), 'clipboard', pendingApps.length + reviewHws.length)}
            </nav>
          </aside>
          <div>${content}</div>
        </div>
      </section>
    `;
  }

  window.IPV.portalViews = {
    student: renderStudentPortal,
    partner: renderPartnerPortal,
    admin: renderAdminPortal
  };
})();
