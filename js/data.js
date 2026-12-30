/* ==========================================================================
   Rich Bilingual Demo Dataset & LocalStorage Persistence
   Covers 100% of Sheets: "Органиграм", "АНО", "Платформа"
   ========================================================================== */
(function () {
  window.IPV = window.IPV || {};

  const STORAGE_KEY = 'ev_portal_demo_state_v2';

  window.IPV.ORGANIGRAM_EDGES = [
    { from: 'education', to: 'ano', tone: 'emerald' },
    { from: 'research',  to: 'ano', tone: 'emerald' },
    { from: 'events',    to: 'ano', tone: 'emerald' },
    { from: 'ano',       to: 'uni1', tone: 'navy' },
    { from: 'ano',       to: 'mgimo', tone: 'gold' },
    { from: 'ano',       to: 'uni2', tone: 'navy' },
    { from: 'ano',       to: 'diploma', tone: 'gold', curve: 'down' },
    { from: 'mgimo',     to: 'diploma', tone: 'gold', curve: 'down' },
    { from: 'uni1',      to: 'diploma', tone: 'gold', curve: 'down' },
    { from: 'uni2',      to: 'diploma', tone: 'gold', curve: 'down' },
    { from: 'education', to: 'diploma', tone: 'emerald', dashed: true },
    { from: 'events',    to: 'community', tone: 'emerald', vertical: true },
    { from: 'diploma',   to: 'community', tone: 'gold', vertical: true },
    { from: 'community', to: 'platform', tone: 'navy', vertical: true }
  ];

  window.IPV.ORGANIGRAM_NODES = {
    education: {
      id: 'education',
      icon: 'grad',
      badge: { ru: '12+ программ', en: '12+ programs' },
      title: { ru: 'ОБРАЗОВАНИЕ', en: 'EDUCATION' },
      sub: { ru: 'Управление проектами влияния', en: 'Impact Project Management' },
      desc: {
        ru: 'Образовательные программы и курсы ДПО по проектированию, оценке и управлению проектами социального и экологического влияния. Включает записи лекций и практические домашние задания в ЛК студента.',
        en: 'Executive and graduate courses on designing, measuring, and managing social and environmental impact projects, complete with recorded lectures and homework in the Student Portal.'
      },
      highlights: {
        ru: ['Программы ДПО и магистратуры', 'Трек «Двойной диплом»', 'Записи лекций и ДЗ в ЛК'],
        en: ['Graduate & executive tracks', 'Double Diploma path', 'LMS lectures & homework']
      },
      route: 'education'
    },
    research: {
      id: 'research',
      icon: 'flask',
      badge: { ru: '42 исследования', en: '42 studies' },
      title: { ru: 'НАУЧНЫЕ ИССЛЕДОВАНИЯ ДЛЯ КОРПОРАЦИЙ', en: 'CORPORATE SCIENTIFIC RESEARCH' },
      sub: { ru: 'Отчётность и налоговые преференции', en: 'Reporting & Tax Preferences' },
      desc: {
        ru: 'Прикладные исследования, на основе которых корпорации формируют нефинансовую отчётность, подтверждают социальный эффект (SROI) и применяют предусмотренные НК РФ налоговые преференции.',
        en: 'Applied studies corporations use for non-financial ESG/SROI reporting while qualifying for statutory corporate tax incentives.'
      },
      highlights: {
        ru: ['Налоговые вычеты по ст. 262 и 265 НК РФ', 'Верификация ESG и SROI', 'Архив сканов научных статей'],
        en: ['Statutory R&D & donation tax relief', 'ESG & SROI verification', 'Scientific paper scan archive']
      },
      route: 'research'
    },
    events: {
      id: 'events',
      icon: 'calendar',
      badge: { ru: 'TimePad', en: 'TimePad' },
      title: { ru: 'МЕРОПРИЯТИЯ', en: 'EVENTS & FORUMS' },
      sub: { ru: 'Форумы, выставки, TimePad', en: 'Forums, Exhibitions & TimePad' },
      desc: {
        ru: 'Собственные отраслевые форумы, открытые экспертные сессии, а также международные конференции и выставки с удобной электронной записью через TimePad.',
        en: 'Institute-hosted forums, open expert panels, and international conferences and exhibitions with instant TimePad registration.'
      },
      highlights: {
        ru: ['Ежегодный форум АНО', 'Запись в 1 клик через TimePad', 'Международные конференции и выставки'],
        en: ['Annual Institute Forum', '1-click TimePad registration', 'International conferences & expos']
      },
      route: 'events'
    },
    ano: {
      id: 'ano',
      icon: 'crest',
      badge: { ru: 'Ядро экосистемы', en: 'Ecosystem Hub' },
      title: { ru: 'АНО «Экономика влияния»', en: 'ANO "Impact Economy"' },
      sub: { ru: 'Образование · Наука · Сообщество', en: 'Education · Research · Community' },
      desc: {
        ru: 'Центральный некоммерческий оператор экосистемы: объединяет образовательные программы, корпоративные исследования, пожертвования, государственные гранты и международное сотрудничество.',
        en: 'Central non-profit hub uniting academic programs, corporate R&D, corporate donations, state foundation grants, and international cooperation.'
      },
      highlights: {
        ru: ['7 уставных направлений деятельности', 'Корпоративные пожертвования и госгранты', 'Координация альянса с вузами'],
        en: ['7 core institutional mandates', 'Corporate donations & state grants', 'University alliance hub']
      },
      route: 'about'
    },
    uni1: {
      id: 'uni1',
      icon: 'building',
      badge: { ru: 'РФ консорциум', en: 'National' },
      title: { ru: 'ВУЗ-ПАРТНЁР', en: 'PARTNER UNIVERSITY' },
      sub: { ru: 'Региональные и профильные вузы РФ', en: 'Leading Russian Universities' },
      desc: {
        ru: 'Сетевые образовательные модули, совместные проектные лаборатории и академический обмен преподавателями с ведущими российскими университетами.',
        en: 'Networked academic modules, joint impact labs, and faculty exchange with leading national universities.'
      },
      highlights: {
        ru: ['Сетевые образовательные модули', 'Обмен преподавателями и кейсами', 'Совместная аттестация'],
        en: ['Networked curriculum modules', 'Faculty & case exchange', 'Joint accreditation']
      },
      route: 'education'
    },
    mgimo: {
      id: 'mgimo',
      icon: 'award',
      badge: { ru: 'Якорный партнёр', en: 'Anchor' },
      title: { ru: 'МГИМО', en: 'MGIMO UNIVERSITY' },
      sub: { ru: 'Якорный академический партнёр', en: 'Anchor Academic Partner' },
      desc: {
        ru: 'Стратегическое академическое партнёрство: совместные программы по международному устойчивому развитию и проектам влияния, открытые лекции профессоров МГИМО и трек двойного диплома.',
        en: 'Strategic academic alliance featuring joint programs in international sustainability and impact governance, open lectures by MGIMO faculty, and Double Diploma tracks.'
      },
      highlights: {
        ru: ['Флагманская программа двойного диплома', 'Открытые лекции профессоров МГИМО', 'Совместный экспертный совет'],
        en: ['Flagship Double Diploma track', 'MGIMO faculty open lectures', 'Joint Academic Board']
      },
      route: 'education'
    },
    uni2: {
      id: 'uni2',
      icon: 'globe',
      badge: { ru: 'Международный', en: 'Global' },
      title: { ru: 'ВУЗ-ПАРТНЁР', en: 'INTERNATIONAL UNIVERSITY' },
      sub: { ru: 'Зарубежные академические партнёры', en: 'Global Academic Partners' },
      desc: {
        ru: 'Международное сотрудничество, совместные научные публикации, участие в зарубежных конференциях, выставках и кросс-университетские программы.',
        en: 'International academic cooperation, co-authored publications, global conferences and exhibitions, and cross-border degree tracks.'
      },
      highlights: {
        ru: ['Международные конференции и стенды', 'Совместные научные публикации', 'Академическая мобильность'],
        en: ['Global conferences & pavilions', 'Co-authored publications', 'Cross-border academic exchange']
      },
      route: 'about'
    },
    diploma: {
      id: 'diploma',
      icon: 'award',
      badge: { ru: 'АНО + МГИМО', en: 'ANO + MGIMO' },
      title: { ru: 'ДВОЙНОЙ ДИПЛОМ', en: 'DOUBLE DIPLOMA TRACK' },
      sub: { ru: 'Совместная аттестация АНО + МГИМО / Вуз-партнёр', en: 'Joint Credential: ANO + MGIMO / Partner University' },
      desc: {
        ru: 'Выпускники флагманских программ получают одновременно диплом государственного образца вуза-партнёра (МГИМО / сетевой вуз) и сертификат компетенций по управлению проектами влияния.',
        en: 'Graduates receive both an accredited degree/diploma from MGIMO or a partner university and an Impact Project Management professional qualification.'
      },
      highlights: {
        ru: ['Диплом гос. образца вуза-партнёра', 'Квалификация АНО по импакт-проектам', 'Защита на реальном корпоративном кейсе'],
        en: ['Accredited university diploma', 'ANO impact management credential', 'Live corporate capstone defense']
      },
      route: 'education'
    },
    community: {
      id: 'community',
      icon: 'users',
      badge: { ru: '1 480+ участников', en: '1,480+ members' },
      title: { ru: 'СООБЩЕСТВО', en: 'COMMUNITY' },
      sub: { ru: 'Студенты, выпускники, исследователи и корпоративные лидеры', en: 'Students, Alumni, Scholars & Corporate Leaders' },
      desc: {
        ru: 'Профессиональное сообщество практиков импакт-управления: клуб выпускников, менторство от корпоративных партнёров, закрытые дискуссии и совместные грантовые инициативы.',
        en: 'Professional impact community offering alumni networking, corporate mentorship, closed-door dialogues, and collaborative grant initiatives.'
      },
      highlights: {
        ru: ['Клуб выпускников и менторов', 'Совместные заявки на госгранты', 'Закрытые экспертные встречи'],
        en: ['Alumni & mentor network', 'Collaborative public grant bids', 'Closed-door expert roundtables']
      },
      route: 'partners'
    },
    platform: {
      id: 'platform',
      icon: 'shield',
      badge: { ru: 'LMS · TimePad · PDF', en: 'LMS · TimePad · PDF' },
      title: { ru: 'ПЛАТФОРМА', en: 'DIGITAL PLATFORM' },
      sub: { ru: 'ЛК студента · Открытые лекции · Сканы статей · TimePad · Промокоды', en: 'Student LMS · Open Lectures · Article Scans · TimePad · Promo Codes' },
      desc: {
        ru: 'Единая цифровая инфраструктура АНО: информация об организации, ЛК студента с записями лекций и ДЗ, открытый лекторий, архив сканов научных статей, афиша с TimePad и витрина партнёрских промокодов.',
        en: 'Unified digital backbone combining institutional info, Student LMS (lectures & homework), open lectures, scientific paper scans, TimePad events, and partner promo codes.'
      },
      highlights: {
        ru: ['Личный кабинет студента и партнёра', 'Открытые лекции и сканы научных статей', 'Подписки и промокоды компаний-партнёров'],
        en: ['Student & Partner Portals', 'Open lectures & scientific scans', 'Partner subscriptions & promo codes']
      },
      route: 'student'
    }
  };

  window.IPV.ANO_DIRECTIONS = [
    {
      num: '01',
      icon: 'grad',
      title: { ru: 'Образовательные услуги по управлению проектами влияния', en: 'Impact Project Management Education' },
      desc: {
        ru: 'Авторские программы ДПО, акселераторы и модули по проектированию, оценке SROI, импакт-инвестициям и управлению социальными проектами.',
        en: 'Executive programs, accelerators, and specialized modules covering project design, SROI measurement, impact investing, and social governance.'
      },
      route: 'education'
    },
    {
      num: '02',
      icon: 'award',
      title: { ru: 'Партнёрские образовательные программы с вузами', en: 'Partner University Programs & Double Diploma' },
      desc: {
        ru: 'Совместные треки и программы двойного диплома с МГИМО и ведущими вузами-партнёрами, приглашённые профессора и защита прикладных кейсов.',
        en: 'Joint tracks and Double Diploma programs with MGIMO and partner universities, featuring visiting faculty and real-world capstone defenses.'
      },
      route: 'education'
    },
    {
      num: '03',
      icon: 'flask',
      title: { ru: 'Научные исследования для корпораций с налоговыми преференциями', en: 'Corporate Research for Reporting & Tax Preferences' },
      desc: {
        ru: 'Прикладные НИОКР и исследования социального влияния, которыми компании отчитываются перед стейкхолдерами и оптимизируют налоговую базу.',
        en: 'Applied R&D and impact studies enabling corporate ESG reporting and statutory tax deductions.'
      },
      route: 'research'
    },
    {
      num: '04',
      icon: 'shield',
      title: { ru: 'Пожертвования корпораций и гранты государственных фондов', en: 'Corporate Donations & State Foundation Grants' },
      desc: {
        ru: 'Привлечение целевых пожертвований бизнеса и грантового финансирования от государственных фондов на общественно значимые инициативы.',
        en: 'Mobilizing corporate philanthropic contributions and public foundation grants for high-impact social and academic projects.'
      },
      route: 'partners'
    },
    {
      num: '05',
      icon: 'calendar',
      title: { ru: 'Собственные мероприятия и экспертные форумы', en: 'Own Events & Expert Forums' },
      desc: {
        ru: 'Ежегодный форум проектов влияния, открытые лекции, презентации исследований и практические воркшопы с записью через TimePad.',
        en: 'Annual Impact Projects Forum, open lectures, research briefings, and hands-on workshops with TimePad registration.'
      },
      route: 'events'
    },
    {
      num: '06',
      icon: 'users',
      title: { ru: 'Создание профессионального сообщества', en: 'Building the Impact Community' },
      desc: {
        ru: 'Экосистема выпускников, студентов, академических экспертов и корпоративных лидеров с доступом к партнёрским подпискам и нетворкингу.',
        en: 'A vibrant ecosystem of alumni, students, scholars, and corporate leaders with partner perks and ongoing peer collaboration.'
      },
      route: 'partners'
    },
    {
      num: '07',
      icon: 'globe',
      title: { ru: 'Международное сотрудничество, конференции и выставки', en: 'International Cooperation, Conferences & Exhibitions' },
      desc: {
        ru: 'Участие делегаций АНО и студентов в международных форумах, обмен практиками с зарубежными университетами и профильные стенды на выставках.',
        en: 'Delegations at international conferences and exhibitions, cross-border academic exchanges, and global impact research partnerships.'
      },
      route: 'events'
    }
  ];

  window.IPV.PROGRAMS = [
    {
      id: 'prog-1',
      badge: { ru: 'Двойной диплом · МГИМО', en: 'Double Diploma · MGIMO' },
      isDoubleDiploma: true,
      title: { ru: 'Управление проектами влияния и устойчивым развитием', en: 'Impact Project Management & Sustainable Development' },
      partner: { ru: 'МГИМО МИД России + АНО «Экономика влияния»', en: 'MGIMO University + ANO "Impact Economy"' },
      duration: { ru: '9 месяцев · 256 ак. часов', en: '9 months · 256 academic hours' },
      format: { ru: 'Гибрид (очно в МГИМО + ЛК платформы)', en: 'Hybrid (MGIMO Campus + LMS)' },
      start: { ru: '15 февраля 2027', en: 'Feb 15, 2027' },
      modules: {
        ru: ['Теория изменений и архитектура импакт-проекта', 'Оценка социального возврата инвестиций (SROI)', 'Корпоративные исследования, ESG-отчётность и налоговые преференции', 'Привлечение госгрантов и корпоративных пожертвований'],
        en: ['Theory of Change & Impact Architecture', 'Social Return on Investment (SROI) Valuation', 'Corporate Research, ESG Reporting & Tax Incentives', 'State Grants & Corporate Philanthropy Fundraising']
      }
    },
    {
      id: 'prog-2',
      badge: { ru: 'Сетевая программа · Вуз-партнёр', en: 'Network Program · Partner Uni' },
      isDoubleDiploma: true,
      title: { ru: 'Корпоративные импакт-исследования и нефинансовая отчётность', en: 'Corporate Impact Research & Non-Financial Reporting' },
      partner: { ru: 'Вуз-партнёр (НИУ ВШЭ / региональный консорциум)', en: 'Partner University Consortium' },
      duration: { ru: '4 месяца · 144 ак. часа', en: '4 months · 144 academic hours' },
      format: { ru: 'Онлайн + защита кейса корпорации', en: 'Online + Corporate Capstone' },
      start: { ru: '10 марта 2027', en: 'Mar 10, 2027' },
      modules: {
        ru: ['Методология прикладных корпоративных исследований', 'Стандарты отчётности GRI, ISSB и национальный ESG-стандарт', 'Налоговое структурирование НИОКР и благотворительности'],
        en: ['Applied Corporate Research Methodology', 'GRI, ISSB & National ESG Reporting Standards', 'Tax Structuring for R&D and Philanthropy']
      }
    },
    {
      id: 'prog-3',
      badge: { ru: 'Акселератор АНО', en: 'ANO Accelerator' },
      isDoubleDiploma: false,
      title: { ru: 'Грантовое проектирование и фандрайзинг для НКО и вузов', en: 'Grant Design & Fundraising for NGOs and Universities' },
      partner: { ru: 'АНО «Экономика влияния»', en: 'ANO "Impact Economy"' },
      duration: { ru: '8 недель · 72 ак. часа', en: '8 weeks · 72 academic hours' },
      format: { ru: 'Онлайн в Личном кабинете студента', en: 'Online via Student LMS' },
      start: { ru: '20 января 2027', en: 'Jan 20, 2027' },
      modules: {
        ru: ['Архитектура заявки в государственные фонды', 'Бюджетирование и измеримые KPI социального эффекта', 'Партнёрство с корпорациями и долгосрочные доноры'],
        en: ['State Foundation Grant Architecture', 'Budgeting & Measurable Impact KPIs', 'Corporate Partnerships & Anchor Donors']
      }
    }
  ];

  function createDefaultData() {
    return {
      openLectures: [
        {
          id: 'ol-1',
          topic: 'impact',
          topicLabel: { ru: 'Проекты влияния', en: 'Impact Projects' },
          title: { ru: 'От корпоративной благотворительности к измеримому импакту: методология SROI', en: 'From Corporate Charity to Measurable Impact: SROI Methodology' },
          speaker: { ru: 'д.э.н. А. В. Соколов (МГИМО)', en: 'Prof. A. Sokolov, PhD (MGIMO)' },
          duration: '54:20',
          date: '14.11.2026',
          views: 1240,
          thumbClass: '',
          summary: {
            ru: 'Разбор международных и российских подходов к расчёту социального возврата на инвестиции, кейсы промышленных корпораций и структура доказательной базы для годового отчёта.',
            en: 'Review of international and domestic SROI calculation frameworks, industrial corporate case studies, and evidence design for annual sustainability filings.'
          },
          chapters: [
            { time: '00:00', title: { ru: 'Введение: зачем корпорациям метрики влияния', en: 'Introduction: Why Corporations Need Impact Metrics' } },
            { time: '14:15', title: { ru: 'Карта стейкхолдеров и Теория изменений', en: 'Stakeholder Mapping & Theory of Change' } },
            { time: '31:40', title: { ru: 'Расчёт SROI на примере регионального гранта', en: 'SROI Calculation on a Regional Grant Case' } },
            { time: '46:00', title: { ru: 'Вопросы слушателей и выводы', en: 'Q&A and Key Takeaways' } }
          ]
        },
        {
          id: 'ol-2',
          topic: 'tax',
          topicLabel: { ru: 'Наука и налоги', en: 'R&D & Tax' },
          title: { ru: 'Научные исследования для корпораций: как совместить ESG-отчётность и налоговые преференции', en: 'Corporate Scientific Research: Combining ESG Reporting and Tax Incentives' },
          speaker: { ru: 'к.ю.н. Е. М. Орлова (АНО «Экономика влияния»)', en: 'E. Orlova, PhD (ANO "Impact Economy")' },
          duration: '47:10',
          date: '02.12.2026',
          views: 980,
          thumbClass: 'video-thumb--gold',
          summary: {
            ru: 'Практический разбор положений Налогового кодекса РФ по учёту расходов на прикладные исследования и целевые пожертвования в НКО, требования к отчётной документации.',
            en: 'Practical legal breakdown of tax deductions for commissioned R&D and targeted NGO donations, including compliance documentation standards.'
          },
          chapters: [
            { time: '00:00', title: { ru: 'Правовые модели сотрудничества корпорации и АНО', en: 'Legal Models of Corporate–ANO Collaboration' } },
            { time: '18:30', title: { ru: 'Повышающий коэффициент НИОКР и критерии новизны', en: 'R&D Multiplier & Scientific Novelty Criteria' } },
            { time: '35:10', title: { ru: 'Кейс интеграции научного отчёта в ESG-рэнкинг', en: 'Integrating Research Reports into ESG Ratings' } }
          ]
        },
        {
          id: 'ol-3',
          topic: 'intl',
          topicLabel: { ru: 'Международный трек', en: 'International' },
          title: { ru: 'Программы двойного диплома и глобальные стандарты устойчивого финансирования', en: 'Double Diploma Tracks & Global Sustainable Finance Standards' },
          speaker: { ru: 'проф. М. И. Волкова (МГИМО / Вуз-партнёр)', en: 'Prof. M. Volkova (MGIMO / Partner Uni)' },
          duration: '1:02:15',
          date: '11.12.2026',
          views: 765,
          thumbClass: 'video-thumb--alt',
          summary: {
            ru: 'Как устроена международная академическая кооперация в сфере проектов влияния, требования к публикациям и подготовка к выступлениям на международных конференциях.',
            en: 'How cross-border academic alliances work in impact management, publication benchmarks, and preparing for global conferences.'
          },
          chapters: [
            { time: '00:00', title: { ru: 'Архитектура программ двойного диплома', en: 'Architecture of Double Diploma Programs' } },
            { time: '24:00', title: { ru: 'Таксономия проектов устойчивого развития (БРИКС, ЕАЭС, ООН)', en: 'Sustainable Project Taxonomies (BRICS, EAEU, UN)' } },
            { time: '48:20', title: { ru: 'Студенческие делегации на международных выставках', en: 'Student Delegations at Global Exhibitions' } }
          ]
        }
      ],

      articles: [
        {
          id: 'art-1',
          year: 2026,
          category: 'esg',
          categoryLabel: { ru: 'Корпоративные исследования', en: 'Corporate Research' },
          title: { ru: 'Методика верификации социального эффекта корпоративных НИОКР для целей нефинансовой отчётности и налогового администрирования', en: 'Methodology for Verifying Social Impact of Corporate R&D for Non-Financial Reporting and Tax Administration' },
          authors: { ru: 'Соколов А. В., Орлова Е. М., Громов Д. С.', en: 'A. Sokolov, E. Orlova, D. Gromov' },
          journal: { ru: 'Вестник управления проектами влияния · № 4 (2026), с. 14–29', en: 'Journal of Impact Project Management · Vol. 4 (2026), pp. 14–29' },
          doi: '10.5281/ipv.2026.0402',
          pages: 16,
          scanQuality: '300 DPI · PDF/A · Подпись редакции',
          excerpt: {
            ru: 'В статье представлена трёхуровневая модель оценки вклада корпоративных научно-исследовательских проектов в социально-экономическое развитие территорий присутствия. Доказано, что стандартизация доказательной базы по протоколу АНО «Экономика влияния» позволяет сопрягать научную отчётность с требованиями ФНС и публичных ESG-рейтингов.',
            en: 'This paper presents a three-tier valuation model measuring how corporate R&D contributes to regional socio-economic resilience, aligning scientific deliverables with both tax audit requirements and public ESG rating frameworks.'
          },
          findings: {
            ru: [
              'Проанализированы 42 корпоративных исследования в сырьевом, финансовом и технологическом секторах (2023–2026).',
              'Медианный коэффициент SROI верифицированных проектов составил 2,84 рубля социального эффекта на 1 рубль вложений.',
              'Предложена типовая матрица первичных документов для подтверждения налоговых преференций.'
            ],
            en: [
              'Analyzed 42 corporate research projects across energy, finance, and technology sectors (2023–2026).',
              'Median SROI of verified initiatives reached 2.84 units of social value per 1 unit invested.',
              'Proposed a standardized compliance matrix supporting statutory corporate tax deductions.'
            ]
          }
        },
        {
          id: 'art-2',
          year: 2026,
          category: 'edu',
          categoryLabel: { ru: 'Высшее образование', en: 'Higher Education' },
          title: { ru: 'Сетевые программы двойного диплома в подготовке менеджеров импакт-проектов: опыт альянса АНО и МГИМО', en: 'Networked Double Diploma Programs for Impact Managers: Evidence from the ANO–MGIMO Alliance' },
          authors: { ru: 'Волкова М. И., Лебедев П. К.', en: 'M. Volkova, P. Lebedev' },
          journal: { ru: 'Университетское управление и устойчивое развитие · № 2 (2026), с. 48–61', en: 'University Governance & Sustainability · Vol. 2 (2026), pp. 48–61' },
          doi: '10.5281/ipv.2026.0209',
          pages: 14,
          scanQuality: '300 DPI · PDF/A · Архивный скан',
          excerpt: {
            ru: 'Рассмотрена институциональная модель интеграции некоммерческой образовательной платформы с академическими стандартами классического университета. Особое внимание уделено проектному практикуму на реальных брифах корпоративных доноров.',
            en: 'Examines the institutional blueprint integrating a non-profit digital platform with classical university accreditation, emphasizing capstone workshops built on live corporate donor briefs.'
          },
          findings: {
            ru: [
              '89% выпускников пилотного потока реализовали собственный или корпоративный импакт-проект в течение 6 месяцев.',
              'Синхронизация учебного плана с цифровым ЛК сократила административную нагрузку на кафедры на 34%.'
            ],
            en: [
              '89% of pilot cohort graduates launched an internal or independent impact project within 6 months.',
              'Synchronizing curricula with the digital LMS reduced departmental administrative overhead by 34%.'
            ]
          }
        },
        {
          id: 'art-3',
          year: 2025,
          category: 'grants',
          categoryLabel: { ru: 'Гранты и НКО', en: 'Grants & NGOs' },
          title: { ru: 'Смешанное финансирование (Blended Finance) проектов влияния: синергия госгрантов и корпоративных пожертвований', en: 'Blended Finance for Impact Projects: Synergy of State Grants and Corporate Donations' },
          authors: { ru: 'Крылов И. Н., Тарасова О. В.', en: 'I. Krylov, O. Tarasova' },
          journal: { ru: 'Финансы и социальные инвестиции · № 11 (2025), с. 77–92', en: 'Finance & Social Investments · No. 11 (2025), pp. 77–92' },
          doi: '10.5281/ipv.2025.1114',
          pages: 16,
          scanQuality: '300 DPI · PDF/A · Скан оригинала',
          excerpt: {
            ru: 'Исследование механизмов софинансирования региональных образовательных и научных инициатив за счёт объединения средств государственных фондов и целевых программ крупного бизнеса.',
            en: 'Investigates co-financing structures for regional educational and scientific initiatives combining public foundation grants with corporate philanthropy.'
          },
          findings: {
            ru: [
              'Проекты со смешанным финансированием демонстрируют в 2,1 раза более высокую устойчивость после завершения грантового цикла.',
              'Описаны 5 типовых договорных конструкций для АНО и корпоративных партнёров.'
            ],
            en: [
              'Blended-finance initiatives show 2.1x higher post-grant operational sustainability.',
              'Details 5 reusable contractual blueprints for ANOs and corporate partners.'
            ]
          }
        }
      ],

      events: [
        {
          id: 'ev-1',
          type: 'own',
          typeLabel: { ru: 'Собственное мероприятие', en: 'Institute Event' },
          title: { ru: 'Ежегодный форум «Проекты влияния 2027: наука, бизнес, университеты»', en: 'Annual Forum "Impact Projects 2027: Science, Business & Universities"' },
          date: '28.01.2027 · 10:00–18:00',
          location: { ru: 'Москва, кампус МГИМО + онлайн-трансляция', en: 'Moscow, MGIMO Campus + Livestream' },
          seatsLeft: 42,
          timepadId: '3184920',
          timepadUrl: 'https://impact-economy.timepad.ru/event/3184920/',
          desc: {
            ru: 'Пленарная дискуссия с участием ректоров вузов-партнёров, директоров по устойчивому развитию корпораций и презентация новых корпоративных исследований.',
            en: 'Plenary discussion featuring partner university rectors, corporate Chief Sustainability Officers, and presentations of flagship corporate research.'
          }
        },
        {
          id: 'ev-2',
          type: 'open',
          typeLabel: { ru: 'Открытая сессия', en: 'Open Session' },
          title: { ru: 'Открытый семинар: Налоговые преференции и верификация корпоративных исследований', en: 'Open Seminar: Tax Preferences & Verification of Corporate Research' },
          date: '11.02.2027 · 17:30–19:30',
          location: { ru: 'Онлайн (Zoom + платформа АНО)', en: 'Online (Zoom + ANO Platform)' },
          seatsLeft: 118,
          timepadId: '3190215',
          timepadUrl: 'https://impact-economy.timepad.ru/event/3190215/',
          desc: {
            ru: 'Практический разбор кейсов 2026 года с юристами, аудиторами и научными руководителями исследовательских групп АНО.',
            en: 'Hands-on review of 2026 corporate cases with tax attorneys, auditors, and ANO lead researchers.'
          }
        },
        {
          id: 'ev-3',
          type: 'intl',
          typeLabel: { ru: 'Международная конференция', en: 'International Conference' },
          title: { ru: 'Международная выставка и конференция BRICS+ Impact & Academic Alliance', en: 'BRICS+ Impact & Academic Alliance International Exhibition' },
          date: '19.03.2027 · 09:30–17:00',
          location: { ru: 'Москва, ЦМТ / Международный павильон', en: 'Moscow WTC / International Pavilion' },
          seatsLeft: 26,
          timepadId: '3204481',
          timepadUrl: 'https://impact-economy.timepad.ru/event/3204481/',
          desc: {
            ru: 'Стенд АНО «Экономика влияния», подписание соглашений о двойных дипломах с зарубежными вузами и питч-сессия студенческих грантовых проектов.',
            en: 'ANO "Impact Economy" pavilion, Double Diploma signings with international universities, and student grant project pitches.'
          }
        }
      ],

      // Student LMS data
      studentProfile: {
        name: { ru: 'Анна Морозова', en: 'Anna Morozova' },
        initials: 'АМ',
        track: { ru: 'Управление проектами влияния · Двойной диплом МГИМО', en: 'Impact Project Management · MGIMO Double Diploma' },
        group: 'ЭВ-2026/М2',
        email: 'a.morozova@student.impact-economy.ru'
      },

      studentLectures: [
        {
          id: 'sl-1',
          module: { ru: 'Модуль 1 · Основы импакт-управления', en: 'Module 1 · Impact Foundations' },
          title: { ru: 'Лекция 1. Теория изменений и логическая матрица проекта влияния', en: 'Lecture 1. Theory of Change & Impact Logical Framework' },
          speaker: { ru: 'д.э.н. А. В. Соколов', en: 'Prof. A. Sokolov, PhD' },
          duration: '1:18:00',
          date: '10.12.2026',
          watched: true,
          materials: 'Slides_Module1_ToC.pdf (4.2 MB)',
          chapters: [
            { time: '00:00', title: { ru: 'Структура социального эффекта', en: 'Structure of Social Outcomes' } },
            { time: '28:10', title: { ru: 'Разбор кейса регионального образовательного гранта', en: 'Regional Educational Grant Case Study' } },
            { time: '58:00', title: { ru: 'Постановка ДЗ №1', en: 'Homework #1 Briefing' } }
          ]
        },
        {
          id: 'sl-2',
          module: { ru: 'Модуль 2 · Оценка и отчётность', en: 'Module 2 · Valuation & Reporting' },
          title: { ru: 'Лекция 2. Расчёт SROI и верификация индикаторов для корпораций', en: 'Lecture 2. SROI Modeling & Corporate KPI Verification' },
          speaker: { ru: 'к.э.н. Д. С. Громов', en: 'D. Gromov, PhD' },
          duration: '1:05:30',
          date: '17.12.2026',
          watched: true,
          materials: 'SROI_Workbook_2026.xlsx (1.8 MB)',
          chapters: [
            { time: '00:00', title: { ru: 'Финансовые прокси-переменные', en: 'Financial Proxy Variables' } },
            { time: '33:45', title: { ru: 'Коэффициенты мёртвого груза и атрибуции', en: 'Deadweight & Attribution Factors' } }
          ]
        },
        {
          id: 'sl-3',
          module: { ru: 'Модуль 3 · Фандрайзинг и госгранты', en: 'Module 3 · Fundraising & Grants' },
          title: { ru: 'Лекция 3. Пожертвования корпораций, налоговые льготы и гранты фондов', en: 'Lecture 3. Corporate Donations, Tax Deductions & Public Grants' },
          speaker: { ru: 'к.ю.н. Е. М. Орлова', en: 'E. Orlova, PhD' },
          duration: '1:12:10',
          date: '22.12.2026',
          watched: false,
          materials: 'Grant_&_Tax_Checklist.pdf (2.9 MB)',
          chapters: [
            { time: '00:00', title: { ru: 'Архитектура смешанного финансирования', en: 'Blended Finance Architecture' } },
            { time: '39:00', title: { ru: 'Налоговый вычет для корпоративных доноров', en: 'Tax Deductions for Corporate Donors' } }
          ]
        }
      ],

      homeworks: [
        {
          id: 'hw-1',
          module: { ru: 'Модуль 1', en: 'Module 1' },
          title: { ru: 'Карта стейкхолдеров и Теория изменений выбранного проекта', en: 'Stakeholder Map & Theory of Change for Your Project' },
          deadline: '18.12.2026',
          status: 'graded',
          grade: '96 / 100',
          submissionText: 'Подготовлена карта из 6 групп стейкхолдеров и дерево целей для программы профориентации в моногородах.',
          submissionFile: 'Morozova_ToC_Monocities.pdf',
          feedback: { ru: 'Сильная доказательная база и чёткие измеримые индикаторы второго порядка. Рекомендуем представить кейс на январском форуме.', en: 'Strong evidence base and well-defined second-order indicators. Recommended for the January Forum showcase.' }
        },
        {
          id: 'hw-2',
          module: { ru: 'Модуль 2', en: 'Module 2' },
          title: { ru: 'Расчёт базовой модели SROI и паспорта ESG-метрик', en: 'Baseline SROI Calculation & ESG Metrics Passport' },
          deadline: '29.12.2026',
          status: 'pending',
          grade: '',
          submissionText: '',
          submissionFile: '',
          feedback: { ru: '', en: '' }
        },
        {
          id: 'hw-3',
          module: { ru: 'Модуль 3', en: 'Module 3' },
          title: { ru: 'Черновик заявки на грант государственного фонда + письмо корпоративному донору', en: 'Draft State Foundation Grant Proposal + Corporate Donor Brief' },
          deadline: '12.01.2027',
          status: 'pending',
          grade: '',
          submissionText: '',
          submissionFile: '',
          feedback: { ru: '', en: '' }
        }
      ],

      promos: [
        {
          id: 'pr-1',
          partner: 'СберАналитика / ESG Lab',
          category: { ru: 'Аналитика и данные', en: 'Analytics & Data' },
          title: { ru: 'Подписка на базу ESG-индексов и региональной статистики (6 мес.)', en: '6-Month Access to ESG Indices & Regional Statistics' },
          discount: { ru: '100% бесплатно для студентов', en: '100% Free for Students' },
          code: 'EV-ESG-2027-MGIMO',
          validUntil: '30.06.2027',
          claimed: true
        },
        {
          id: 'pr-2',
          partner: 'Альпина Про / Библиотека',
          category: { ru: 'Книги и исследования', en: 'Books & Research' },
          title: { ru: 'Доступ к коллекции «Устойчивое развитие, НКО и менеджмент»', en: 'Digital Library: Sustainability, NGO & Impact Management' },
          discount: { ru: '3 месяца бесплатно + 35% скидка', en: '3 Months Free + 35% Off' },
          code: 'IMPACT-LIB-35',
          validUntil: '31.05.2027',
          claimed: false
        },
        {
          id: 'pr-3',
          partner: 'Яндекс Cloud · Гранты для науки',
          category: { ru: 'Облачные сервисы', en: 'Cloud & AI' },
          title: { ru: 'Облачный грант на расчёт моделей и обработку данных исследований', en: 'Cloud Compute Grant for Impact Data Modeling' },
          discount: { ru: '50 000 ₽ на вычисления', en: '50,000 ₽ Compute Credits' },
          code: 'YCLOUD-EV-EDU50',
          validUntil: '31.08.2027',
          claimed: false
        },
        {
          id: 'pr-4',
          partner: 'Эксперт РА · Конференции',
          category: { ru: 'Конференции', en: 'Conferences' },
          title: { ru: 'Льготный билет на годовой форум по устойчивому финансированию', en: 'Student Pass to Annual Sustainable Finance Forum' },
          discount: { ru: 'Скидка 70%', en: '70% Off Pass' },
          code: 'RAEX-EV-70',
          validUntil: '15.04.2027',
          claimed: false
        }
      ],

      tickets: [
        {
          ticketId: 'TP-3184920-8421',
          eventId: 'ev-1',
          eventTitle: { ru: 'Ежегодный форум «Проекты влияния 2027: наука, бизнес, университеты»', en: 'Annual Forum "Impact Projects 2027: Science, Business & Universities"' },
          date: '28.01.2027 · 10:00–18:00',
          format: { ru: 'Очно (кампус МГИМО)', en: 'In-Person (MGIMO Campus)' },
          attendee: 'Анна Морозова',
          email: 'a.morozova@student.impact-economy.ru'
        }
      ],

      // Partner Portal data
      partnerProjects: [
        {
          id: 'rp-1',
          company: 'ПАО «СеверЭнерго»',
          title: { ru: 'Оценка социального возврата инвестиций (SROI) образовательной программы в Арктической зоне', en: 'SROI Evaluation of Arctic Zone Educational Initiative' },
          budget: '4.8 млн ₽',
          taxStatus: { ru: 'Пакет документов по ст. 262 НК РФ готов', en: 'Tax deduction dossier ready' },
          status: 'in_progress',
          progress: 75
        },
        {
          id: 'rp-2',
          company: 'ГК «ТехноВектор»',
          title: { ru: 'Исследование кадрового потенциала зелёной экономики и верификация ESG-отчёта', en: 'Green Economy Talent Study & ESG Report Verification' },
          budget: '3.2 млн ₽',
          taxStatus: { ru: 'Научный отчёт передан в аудит', en: 'Scientific report delivered for audit' },
          status: 'completed',
          progress: 100
        }
      ],

      donationsAndGrants: [
        {
          id: 'dg-1',
          source: { ru: 'Фонд президентских грантов', en: 'Presidential Grants Foundation' },
          type: { ru: 'Государственный грант', en: 'State Grant' },
          project: { ru: 'Школа региональных лидеров проектов влияния (12 субъектов РФ)', en: 'Regional Impact Leaders School (12 Regions)' },
          amount: '6.5 млн ₽',
          status: 'approved'
        },
        {
          id: 'dg-2',
          source: { ru: 'ПАО «СеверЭнерго» (целевое пожертвование)', en: 'SeverEnergo PJSC (Targeted Donation)' },
          type: { ru: 'Корпоративное пожертвование', en: 'Corporate Donation' },
          project: { ru: 'Стипендиальный фонд для студентов трека «Двойной диплом»', en: 'Scholarship Fund for Double Diploma Students' },
          amount: '2.4 млн ₽',
          status: 'approved'
        }
      ],

      applications: [
        {
          id: 'app-1',
          kind: 'program',
          applicant: 'Дмитрий Кузнецов',
          org: 'МГИМО, 4 курс',
          subject: { ru: 'Заявка на программу «Управление проектами влияния» (Двойной диплом)', en: 'Application: Impact Project Management (Double Diploma)' },
          date: '23.12.2026',
          status: 'pending'
        },
        {
          id: 'app-2',
          kind: 'research',
          applicant: 'Ольга Смирнова',
          org: 'АО «АгроИмпакт»',
          subject: { ru: 'Запрос корпоративного исследования: оценка углеродного и социального эффекта', en: 'Corporate Research Inquiry: Carbon & Social Impact Study' },
          date: '24.12.2026',
          status: 'pending'
        }
      ]
    };
  }

  window.IPV.loadStore = function () {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.openLectures && parsed.articles && parsed.homeworks) {
          return parsed;
        }
      }
    } catch (e) {
      // Fallback to default demo state
    }
    return createDefaultData();
  };

  window.IPV.saveStore = function (data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      // Ignore storage quota errors in private mode
    }
  };

  window.IPV.resetStore = function () {
    const fresh = createDefaultData();
    window.IPV.saveStore(fresh);
    return fresh;
  };
})();
