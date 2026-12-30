/* ==========================================================================
   Interactive Modals:
   - Video Lecture Player (with chapters & LMS watch toggle)
   - Scientific Article Scan Reader (styled academic scan + GOST citation)
   - TimePad Event Registration Widget (instant ticket + LMS sync)
   - Program Application & Corporate Research Inquiry
   - Homework Submission Modal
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

  window.IPV.renderModal = function () {
    const { state, t, loc, icon } = window.IPV;
    const modal = state.modal;
    if (!modal) return '';
    const ru = state.lang === 'ru';

    // 1. Video Lecture Player Modal
    if (modal.type === 'video') {
      const list = modal.source === 'student' ? state.data.studentLectures : state.data.openLectures;
      const lec = list.find(l => l.id === modal.id);
      if (!lec) return '';
      const activeChap = modal.chapterIndex || 0;
      const chapters = lec.chapters || [];
      const currentChap = chapters[activeChap];
      const progressPct = chapters.length ? Math.round(((activeChap + 1) / chapters.length) * 100) : 35;

      return `
        <div class="modal-backdrop" data-action="close-modal-backdrop">
          <div class="modal-dialog modal-dialog--wide">
            <div class="modal-header">
              <div>
                <span class="badge badge--emerald" style="margin-bottom:4px;">${modal.source === 'student' ? (ru ? 'Учебная запись · ЛК' : 'Course Recording · LMS') : (ru ? 'Открытая лекция' : 'Open Lecture')}</span>
                <h3>${esc(loc(lec.title))}</h3>
              </div>
              <button type="button" class="modal-close" data-action="close-modal" aria-label="${t('close')}">${icon('close', 18)}</button>
            </div>
            <div class="modal-body">
              <div class="player-stage">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
                  <div>
                    <div style="font-size:12px; color:#F4938A; font-weight:600; text-transform:uppercase; letter-spacing:0.06em;">
                      ${esc(loc(lec.speaker))}
                    </div>
                    <div style="font-family:var(--font-serif); font-size:1.35rem; margin-top:6px; max-width:620px;">
                      ${currentChap ? esc(loc(currentChap.title)) : esc(loc(lec.title))}
                    </div>
                  </div>
                  <span class="badge" style="background:rgba(255,255,255,0.14); color:#fff; font-family:var(--font-mono);">
                    HD 1080p · ${esc(lec.duration)}
                  </span>
                </div>

                <div style="text-align:center; padding: 16px 0;">
                  <button type="button" class="btn btn--emerald btn--lg" data-action="toggle-play">
                    ${modal.playing ? icon('pause', 18) : icon('play', 18)}
                    ${modal.playing ? (ru ? 'Пауза (демо-плеер)' : 'Pause (Demo Player)') : (ru ? 'Воспроизвести запись' : 'Play Recording')}
                  </button>
                </div>

                <div class="player-controls">
                  <span style="font-family:var(--font-mono); font-size:12px;">${currentChap ? currentChap.time : '00:00'}</span>
                  <div class="player-scrubber">
                    <div class="player-scrubber__fill" style="width: ${progressPct}%;"></div>
                  </div>
                  <span style="font-family:var(--font-mono); font-size:12px;">${esc(lec.duration)}</span>
                </div>
              </div>

              ${chapters.length ? `
                <div style="margin-bottom: 16px;">
                  <div style="font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.06em; color:var(--ink-muted); margin-bottom:10px;">
                    ${ru ? 'Таймкоды лекции' : 'Lecture Chapters'}
                  </div>
                  <div style="display:flex; flex-direction:column; gap:6px;">
                    ${chapters.map((ch, idx) => `
                      <button type="button" class="btn ${idx === activeChap ? 'btn--primary' : 'btn--outline'} btn--sm" style="justify-content:flex-start;" data-action="select-chapter" data-index="${idx}">
                        <span style="font-family:var(--font-mono); opacity:0.8;">${esc(ch.time)}</span>
                        <span>${esc(loc(ch.title))}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              ${lec.materials ? `
                <div class="card card--tinted" style="padding:14px 16px; flex-direction:row; align-items:center; justify-content:space-between;">
                  <div style="display:flex; align-items:center; gap:10px; font-size:0.88rem;">
                    ${icon('fileText', 18)} <strong>${ru ? 'Материалы к лекции:' : 'Lecture Materials:'}</strong> ${esc(lec.materials)}
                  </div>
                  <button type="button" class="btn btn--outline btn--sm" data-action="download-doc" data-title="${esc(lec.materials)}">
                    ${icon('download', 14)} ${ru ? 'Скачать' : 'Download'}
                  </button>
                </div>
              ` : ''}
            </div>
            <div class="modal-footer">
              ${modal.source === 'student' ? `
                <button type="button" class="btn ${lec.watched ? 'btn--outline' : 'btn--emerald'}" data-action="toggle-watched" data-id="${lec.id}">
                  ${icon('checkCircle', 16)} ${lec.watched ? t('stWatched') : t('stMarkWatched')}
                </button>
              ` : ''}
              <button type="button" class="btn btn--outline" data-action="close-modal">${t('close')}</button>
            </div>
          </div>
        </div>
      `;
    }

    // 2. Scientific Article Scan Reader Modal
    if (modal.type === 'scan') {
      const art = state.data.articles.find(a => a.id === modal.id);
      if (!art) return '';

      return `
        <div class="modal-backdrop" data-action="close-modal-backdrop">
          <div class="modal-dialog modal-dialog--wide">
            <div class="modal-header">
              <div>
                <span class="badge badge--gold">${esc(art.scanQuality)}</span>
                <h3 style="margin-top:4px; font-size:1.1rem;">${ru ? 'Просмотр скана научной статьи' : 'Scientific Article Scan Viewer'}</h3>
              </div>
              <button type="button" class="modal-close" data-action="close-modal">${icon('close', 18)}</button>
            </div>
            <div class="modal-body" style="background: #E9ECEF;">
              <div class="scan-page">
                <div class="scan-page__stamp">АНО «ЭКОНОМИКА ВЛИЯНИЯ» · ARCHIVE SCAN · ${art.year}</div>
                <div style="font-family:var(--font-mono); font-size:11px; color:var(--ink-muted); margin-bottom:14px;">
                  DOI: ${esc(art.doi)} &nbsp;|&nbsp; ${esc(loc(art.journal))}
                </div>
                <h2 style="font-size: 1.45rem; line-height: 1.3; margin-bottom: 12px; color:#111D2C;">
                  ${esc(loc(art.title))}
                </h2>
                <div style="font-size: 0.95rem; font-style: italic; color: #2D3E52; margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid #D5CEBE;">
                  ${esc(loc(art.authors))}
                </div>
                <p style="font-size: 0.95rem; line-height: 1.72; margin-bottom: 18px; text-align: justify;">
                  <strong>${ru ? 'Аннотация.' : 'Abstract.'}</strong> ${esc(loc(art.excerpt))}
                </p>
                <div style="margin-bottom: 18px;">
                  <strong style="display:block; margin-bottom:8px;">${ru ? 'Основные результаты исследования:' : 'Key Findings:'}</strong>
                  <ul style="display:flex; flex-direction:column; gap:8px; font-size:0.92rem; line-height:1.6;">
                    ${loc(art.findings).map((f, i) => `<li>${i + 1}. ${esc(f)}</li>`).join('')}
                  </ul>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; padding-top:16px; border-top:1px solid #D5CEBE; font-family:var(--font-mono); font-size:11px; color:#6B7280;">
                  <span>${ru ? 'Стр. 1 из' : 'Page 1 of'} ${art.pages} · ${ru ? 'Оцифровано библиотекой АНО «Экономика влияния»' : 'Digitized by ANO "Impact Economy" Library'}</span>
                  <span>PDF/A-2b Verified</span>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn--outline" data-action="copy-citation" data-id="${art.id}">
                ${icon('copy', 15)} ${t('citeBtn')}
              </button>
              <button type="button" class="btn btn--primary" data-action="download-doc" data-title="${esc(loc(art.title))} (SCAN PDF)">
                ${icon('download', 15)} ${t('downloadPdfBtn')}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    // 3. TimePad Registration Widget Modal
    if (modal.type === 'timepad') {
      const ev = state.data.events.find(e => e.id === modal.id);
      if (!ev) return '';
      const existingTicket = state.data.tickets.find(tk => tk.eventId === ev.id);

      return `
        <div class="modal-backdrop" data-action="close-modal-backdrop">
          <div class="modal-dialog">
            <div class="modal-header">
              <div>
                <div class="timepad-logo">TimePad <span style="font-weight:500; color:var(--ink-muted); font-size:0.8rem;">· ${ru ? 'виджет регистрации' : 'registration widget'}</span></div>
                <h3 style="margin-top:4px; font-size:1.1rem;">${esc(loc(ev.title))}</h3>
              </div>
              <button type="button" class="modal-close" data-action="close-modal">${icon('close', 18)}</button>
            </div>
            <div class="modal-body">
              <div class="timepad-banner">
                <div>
                  <div style="font-weight:600; font-size:0.86rem; color:var(--navy-900);">${esc(ev.date)}</div>
                  <div style="font-size:0.8rem; color:var(--ink-muted);">${esc(loc(ev.location))}</div>
                </div>
                <a href="${esc(ev.timepadUrl)}" target="_blank" rel="noopener" class="btn btn--outline btn--sm">
                  TimePad ${icon('external', 13)}
                </a>
              </div>

              ${existingTicket ? `
                <div class="ticket-box">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <span class="badge badge--success">${icon('checkCircle', 13)} ${ru ? 'Билет подтверждён' : 'Ticket Confirmed'}</span>
                    <span style="font-family:var(--font-mono); font-size:12px; color:#FFB6A6;">${esc(existingTicket.ticketId)}</span>
                  </div>
                  <div style="font-family:var(--font-serif); font-size:1.15rem; margin-bottom:8px;">${esc(existingTicket.attendee)}</div>
                  <div style="font-size:0.84rem; color:rgba(255,255,255,0.78); line-height:1.6;">
                    Email: ${esc(existingTicket.email)}<br>
                    ${ru ? 'Формат:' : 'Format:'} ${esc(loc(existingTicket.format))}
                  </div>
                </div>
                <p style="font-size:0.83rem; color:var(--ink-muted); margin-top:12px;">
                  ${ru ? 'Билет также сохранён в вашем Личном кабинете студента во вкладке «Мои мероприятия».' : 'This ticket is also saved in your Student Portal under "My Events".'}
                </p>
              ` : `
                <form id="timepad-form" data-event-id="${ev.id}">
                  <div class="form-group">
                    <label class="form-label">${ru ? 'ФИО участника' : 'Full Name'}</label>
                    <input class="input" name="attendee" required value="${esc(loc(state.data.studentProfile.name))}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">Email</label>
                    <input class="input" type="email" name="email" required value="${esc(state.data.studentProfile.email)}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">${ru ? 'Организация / Вуз' : 'Organization / University'}</label>
                    <input class="input" name="org" required value="${ru ? 'МГИМО / АНО «Экономика влияния»' : 'MGIMO / ANO Impact Economy'}">
                  </div>
                  <div class="form-group">
                    <label class="form-label">${ru ? 'Формат участия' : 'Attendance Format'}</label>
                    <select class="select" name="format">
                      <option value="offline">${ru ? 'Очное участие' : 'In-Person Attendance'}</option>
                      <option value="online">${ru ? 'Онлайн-трансляция' : 'Online Livestream'}</option>
                    </select>
                  </div>
                  <button type="submit" class="btn btn--timepad" style="width:100%;">
                    ${icon('ticket', 16)} ${ru ? 'Подтвердить запись через TimePad (бесплатно)' : 'Confirm TimePad Registration (Free)'}
                  </button>
                </form>
              `}
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn--outline" data-action="close-modal">${t('close')}</button>
            </div>
          </div>
        </div>
      `;
    }

    // 4. Homework Submission Modal
    if (modal.type === 'homework') {
      const hw = state.data.homeworks.find(h => h.id === modal.id);
      if (!hw) return '';

      return `
        <div class="modal-backdrop" data-action="close-modal-backdrop">
          <div class="modal-dialog">
            <div class="modal-header">
              <div>
                <span class="badge badge--navy">${esc(loc(hw.module))}</span>
                <h3 style="margin-top:4px; font-size:1.1rem;">${esc(loc(hw.title))}</h3>
              </div>
              <button type="button" class="modal-close" data-action="close-modal">${icon('close', 18)}</button>
            </div>
            <div class="modal-body">
              <form id="homework-form" data-hw-id="${hw.id}">
                <div class="form-group">
                  <label class="form-label">${ru ? 'Комментарий и основные выводы по заданию' : 'Submission Summary & Key Conclusions'}</label>
                  <textarea class="textarea" name="submissionText" required placeholder="${ru ? 'Опишите структуру вашего решения, расчёт метрик или ссылку на документ...' : 'Describe your solution, SROI metrics, or paste a document link...'}">${esc(hw.submissionText || '')}</textarea>
                </div>
                <div class="form-group">
                  <label class="form-label">${ru ? 'Прикрепить файл (PDF / DOCX / XLSX)' : 'Attach File (PDF / DOCX / XLSX)'}</label>
                  <input class="input" name="submissionFile" value="${esc(hw.submissionFile || 'SROI_Case_Morozova_2026.pdf')}" required>
                </div>
                <button type="submit" class="btn btn--emerald" style="width:100%;">
                  ${icon('upload', 16)} ${ru ? 'Отправить на проверку преподавателю' : 'Submit for Faculty Review'}
                </button>
              </form>
            </div>
          </div>
        </div>
      `;
    }

    // 5. Program Application / Corporate Research Request Modal
    if (modal.type === 'apply' || modal.type === 'research') {
      const isResearch = modal.type === 'research';
      return `
        <div class="modal-backdrop" data-action="close-modal-backdrop">
          <div class="modal-dialog">
            <div class="modal-header">
              <h3>${isResearch
                ? (ru ? 'Запрос на корпоративное исследование / грант' : 'Corporate Research / Grant Inquiry')
                : (ru ? 'Заявка на образовательную программу' : 'Program Enrollment Application')}</h3>
              <button type="button" class="modal-close" data-action="close-modal">${icon('close', 18)}</button>
            </div>
            <div class="modal-body">
              <form id="application-form" data-kind="${isResearch ? 'research' : 'program'}">
                <div class="form-group">
                  <label class="form-label">${ru ? 'Контактное лицо (ФИО)' : 'Full Name'}</label>
                  <input class="input" name="applicant" required placeholder="${ru ? 'Иван Петров' : 'Alexey Smirnov'}">
                </div>
                <div class="form-group">
                  <label class="form-label">${isResearch ? (ru ? 'Компания / Фонд' : 'Corporation / Foundation') : (ru ? 'Вуз / Место работы' : 'University / Organization')}</label>
                  <input class="input" name="org" required placeholder="${isResearch ? (ru ? 'ПАО «ЭнергоПром»' : 'EnergyCorp PJSC') : (ru ? 'МГИМО / бакалавриат' : 'MGIMO / Graduate')}">
                </div>
                <div class="form-group">
                  <label class="form-label">${isResearch ? (ru ? 'Тема исследования или формат пожертвования' : 'Research Topic or Donation Scope') : (ru ? 'Выбранная программа' : 'Selected Program')}</label>
                  <input class="input" name="subject" required value="${esc(modal.program || (isResearch ? (ru ? 'Прикладное ESG-исследование с налоговым вычетом' : 'Applied ESG Research with Tax Deduction') : ''))}">
                </div>
                <button type="submit" class="btn btn--primary" style="width:100%;">
                  ${t('submit')} ${icon('arrowRight', 15)}
                </button>
              </form>
            </div>
          </div>
        </div>
      `;
    }

    return '';
  };
})();
