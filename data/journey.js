/**
 * Вкладка Journey: хронология от новых записей к старым.
 * Чтобы добавить новую главу, просто добавь объект в начало массива.
 * Категории: 'building' | 'operations' | 'education' | 'milestone'
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.journey = [
  {
    id: 'ai-agents-infra-2026',
    year: '2026',
    period: { en: 'Late 2026 — Now', ru: 'Конец 2026 — сейчас' },
    title: {
      en: 'Building with AI Agents & Self-Hosted Infra',
      ru: 'Разработка с AI-агентами и своя инфраструктура',
    },
    location: { en: 'Moscow', ru: 'Москва' },
    category: 'building',
    current: true,
    summary: {
      en: 'Using modern agentic environments every day to compress the distance between idea and working tool, maintaining personal Linux server infrastructure, and looking for a high-agency startup team.',
      ru: 'Ежедневно работаю в современных агентских средах, сокращая путь от идеи до рабочего инструмента, поддерживаю личный Linux-сервер и ищу сильную продуктовую команду или стартап.',
    },
    highlights: {
      en: [
        { text: 'Daily workflow built around ', emphasis: 'T3 Code (with Antigravity and Claude Code under the hood)', after: 'also familiar with .' },
        { text: 'Operating a self-hosted ', emphasis: 'Linux VPS with VPN and proxy routing', after: ' over SSH.' },
        { text: 'Adapted the Chrome Manifest V3 extension ', emphasis: 'proxy-toggle', after: ' for fast proxy switching.' },
      ],
      ru: [
        { text: 'Ежедневный процесс на связке ', emphasis: 'T3 Code, Antigravity и MCP', after: ' (ранее Cursor).' },
        { text: 'Поддержка личного ', emphasis: 'Linux VPS с VPN и прокси-маршрутизацией', after: ' по SSH.' },
        { text: 'Адаптация Chrome-расширения Manifest V3 ', emphasis: 'proxy-toggle', after: ' для быстрого переключения прокси.' },
      ],
    },
    tags: ['T3 Code', 'Antigravity', 'MCP', 'Linux', 'SSH'],
    links: [
      { label: { en: 'GitHub', ru: 'GitHub' }, href: 'https://github.com/shiyanalex', kind: 'github' },
      { label: { en: 'proxy-toggle', ru: 'proxy-toggle' }, href: 'https://github.com/shiyanalex/proxy-toggle', kind: 'github' },
    ],
  },
  {
    id: 'school-21-2026',
    year: '2026',
    period: { en: 'Sep — Oct 2026', ru: 'Сен — Окт 2026' },
    title: {
      en: 'Pilot "Python & AI" Intensive',
      ru: 'Пилотный интенсив «Python и ИИ»',
    },
    org: { en: 'School 21 (Sber)', ru: 'Школа 21 (Сбер)' },
    location: { en: 'Moscow', ru: 'Москва' },
    category: 'building',
    summary: {
      en: 'Invited to the experimental launch of a new project-based selection intensive focused on Python, data, Linux, and applied AI.',
      ru: 'Попал на тестовый запуск нового отборочного проектного интенсива с фокусом на Python, работу с данными, Linux и прикладной ИИ.',
    },
    highlights: {
      en: [
        { text: 'Finished among the ', emphasis: '34 finalists out of 100+', after: ' invited participants.' },
        { text: 'Built a custom ', emphasis: 'MCP server and a 5-tool AI agent', after: ' in Python.' },
        { text: 'Completed applied Linux, Git, SQL/SQLite tasks, plus ', emphasis: 'Lichess CJM & cohort analysis', after: '.' },
      ],
      ru: [
        { text: 'Дошёл до финала в числе ', emphasis: '34 из 100+', after: ' приглашённых участников.' },
        { text: 'Собрал кастомный ', emphasis: 'MCP-сервер и AI-агента с 5 инструментами', after: ' на Python.' },
        { text: 'Выполнил прикладные проекты на Linux, Git, SQL/SQLite, а также ', emphasis: 'CJM и когортный анализ Lichess', after: '.' },
      ],
    },
    tags: ['Python', 'MCP', 'AI Agents', 'SQL', 'Linux', 'Git'],
  },
  {
    id: 'rudn-return-2026',
    year: '2026',
    period: { en: 'Sep 2026 — Present', ru: 'Сен 2026 — сейчас' },
    title: {
      en: 'Returned to BSc Applied Mathematics & CS',
      ru: 'Возвращение на ПМИ (бакалавриат)',
    },
    org: { en: 'RUDN University', ru: 'РУДН' },
    location: { en: 'Moscow', ru: 'Москва' },
    category: 'education',
    summary: {
      en: 'Resumed Applied Mathematics & Computer Science (expected 2029) with a light course schedule that leaves full capacity for full-time engineering work.',
      ru: 'Продолжил обучение на направлении «Прикладная математика и информатика» (выпуск 2029). Гибкая нагрузка позволяет полностью вкладываться в фулл-тайм работу.',
    },
    tags: ['Applied Math', 'CS'],
  },
  {
    id: 'military-service-store-2025',
    year: '2025',
    period: { en: 'Jul 2025 — Jul 2026', ru: 'Июл 2025 — Июл 2026' },
    title: {
      en: 'Mandatory Military Service — Built an Internal Micro-Store',
      ru: 'Срочная служба — запуск внутренней торговой точки',
    },
    location: { en: 'Russia', ru: 'РФ' },
    category: 'operations',
    summary: {
      en: 'Noticed an everyday supply gap inside the unit and built a small retail operation from zero: demand discovery, sourcing, delivery logistics, cash tracking, and inventory.',
      ru: 'Увидел реальную нехватку товаров повседневного спроса внутри подразделения и с нуля поднял небольшую розничную точку: спрос, закупки, логистика, учёт и сохранность.',
    },
    highlights: {
      en: [
        { text: 'Scaled volume to ', emphasis: 'up to 300 sales per day', after: '.' },
        { text: 'Owned supplier negotiations, delivery coordination, pricing, and daily cash accounting.' },
      ],
      ru: [
        { text: 'Вышел на объём ', emphasis: 'до 300 продаж в день', after: '.' },
        { text: 'Закрывал переговоры по закупкам, доставку, учёт денег и контроль остатков.' },
      ],
    },
    note: {
      en: 'Zero-to-one operations under strict real-world constraints — taught me to spot bottlenecks and execute fast without waiting for permission.',
      ru: 'Операционка с нуля в жёстких реальных ограничениях: научила быстро находить узкие места и доводить процесс до результата.',
    },
    tags: ['Operations', 'Zero-to-One', 'Negotiation'],
  },
  {
    id: 'indie-prototypes-2025',
    year: '2025',
    period: { en: 'May 2025', ru: 'Май 2025' },
    title: {
      en: 'Indie Prototypes, LLMs & CustDev',
      ru: 'Первые AI-прототипы, LLM и CustDev',
    },
    location: { en: 'Moscow', ru: 'Москва' },
    category: 'building',
    summary: {
      en: 'Focused sprint shipping concrete small products powered by LLM APIs, lightweight web tooling, C++, and user discovery interviews.',
      ru: 'Спринт практических экспериментов: небольшие рабочие продукты на LLM API, веб-утилиты, C++ и живые интервью с пользователями.',
    },
    highlights: {
      en: [
        { text: 'Built ', emphasis: 'Connections RU', after: ' — Russian NYT Connections clone with Gemini REST API puzzle generation.' },
        { text: 'Shipped ', emphasis: 'Notion Text Splitter', after: ' on GitHub Pages to automate splitting long notes into Notion blocks.' },
        { text: 'Implemented ', emphasis: 'BIP39', after: ' mnemonic generation in C++.' },
        { text: 'Prototyped a ', emphasis: 'Movie Picker tournament bracket', after: ' and ran 15+ CustDev interviews to refine it.' },
      ],
      ru: [
        { text: 'Собрал ', emphasis: 'Connections RU', after: ' — русскоязычную версию игры NYT с генерацией головоломок через Gemini REST API.' },
        { text: 'Запустил ', emphasis: 'Notion Text Splitter', after: ' на GitHub Pages для автоматической нарезки текста на блоки Notion.' },
        { text: 'Реализовал стандарт ', emphasis: 'BIP39', after: ' (мнемонические фразы) на C++.' },
        { text: 'Сделал прототип ', emphasis: 'выбора фильма (турнирная сетка)', after: ' и провёл 15+ CustDev-интервью.' },
      ],
    },
    tags: ['Gemini API', 'HTML/CSS/JS', 'C++', 'CustDev'],
    links: [
      { label: { en: 'Connections demo', ru: 'Демо Connections' }, href: 'https://x.com/ImFibzy/status/1923163806059905313', kind: 'demo' },
      { label: { en: 'Notion Splitter', ru: 'Notion Splitter' }, href: 'https://shiyanalex.github.io/Notion/', kind: 'live' },
      { label: { en: 'BIP39', ru: 'BIP39' }, href: 'https://github.com/shiyanalex/BIP39', kind: 'github' },
    ],
  },
  {
    id: 'event-staff-2024',
    year: '2024',
    period: { en: 'Oct 2023 — Oct 2024', ru: 'Окт 2023 — Окт 2024' },
    title: {
      en: 'Live Event Operations & Coordination',
      ru: 'Операционка и координация мероприятий',
    },
    org: { en: 'Event Staff', ru: 'Event Staff' },
    location: { en: 'Moscow', ru: 'Москва' },
    category: 'operations',
    summary: {
      en: 'Worked live venues as assistant event manager, administrator, and coordinator — heavy on fast communication, teamwork, and hitting strict run-of-show deadlines.',
      ru: 'Работал на живых площадках как ассистент ивент-менеджера, администратор и координатор: плотная командная работа, живое общение и жёсткие тайминги.',
    },
    highlights: {
      en: [
        { text: 'Prepared and launched ', emphasis: '10+ interactive & promo zones', after: ' on schedule.' },
        { text: 'Accredited ', emphasis: '500+ guests', after: ' on site.' },
        { text: 'Engaged ', emphasis: '1,000+ attendees', after: ' in on-site activations.' },
      ],
      ru: [
        { text: 'Подготовил и запустил ', emphasis: '10+ игровых и промо-зон', after: ' без задержек по таймингу.' },
        { text: 'Провёл аккредитацию для ', emphasis: '500+ гостей', after: '.' },
        { text: 'Вовлёк ', emphasis: '1 000+ участников', after: ' в активности на площадках.' },
      ],
    },
    tags: ['Teamwork', 'Communication', 'Live Ops'],
  },
  {
    id: 'garnet-case-club-2024',
    year: '2024',
    period: { en: '2024', ru: '2024' },
    title: {
      en: 'Garnet Case Club — Fast Track',
      ru: 'Кейс-клуб Garnet — Fast Track',
    },
    org: { en: 'State University of Management (GUU)', ru: 'ГУУ' },
    location: { en: 'Moscow', ru: 'Москва' },
    category: 'milestone',
    summary: {
      en: 'Cleared Fast Track selection on a business case challenge; practiced structured problem breakdown, market reasoning, and concise pitching.',
      ru: 'Прошёл отбор по программе Fast Track за решение бизнес-кейса. Прокачал структурирование задач, разбор гипотез и короткую презентацию решений.',
    },
    tags: ['Case Solving', 'Business Analysis'],
  },
  {
    id: 'icpc-2023',
    year: '2023',
    period: { en: 'Oct — Nov 2023', ru: 'Окт — Ноя 2023' },
    title: {
      en: 'ICPC 2023 — Moscow Quarterfinals (MIPT)',
      ru: 'ICPC 2023 — четвертьфинал Москвы (МФТИ)',
    },
    location: { en: 'Moscow', ru: 'Москва' },
    category: 'milestone',
    summary: {
      en: 'Assembled a student competitive programming team, organized practice sessions, divided algorithmic topics, and competed on campus at MIPT while keeping C++ lecture notes.',
      ru: 'Собрал студенческую команду по спортивному программированию, организовал тренировки, распределил темы и выступил в четвертьфинале на кампусе МФТИ; параллельно вёл конспекты по C++.',
    },
    tags: ['Algorithms', 'C++', 'Team Lead'],
    links: [
      { label: { en: 'cppnotes', ru: 'cppnotes' }, href: 'https://github.com/shiyanalex/cppnotes', kind: 'github' },
    ],
  },
  {
    id: 'rudn-start-2021',
    year: '2021',
    period: { en: 'Sep 2021 — Feb 2024', ru: 'Сен 2021 — Фев 2024' },
    title: {
      en: 'BSc Applied Mathematics & CS',
      ru: 'Прикладная математика и информатика',
    },
    org: { en: 'RUDN University', ru: 'РУДН' },
    location: { en: 'Moscow', ru: 'Москва' },
    category: 'education',
    summary: {
      en: 'Built core math, algorithms, C++, and Python fundamentals and shipped early web/database experiments like webhost.',
      ru: 'Фундаментальная база по математике, алгоритмам, C++ и Python, плюс первые пет-эксперименты с вебом и SQLite (webhost).',
    },
    tags: ['Math', 'Algorithms', 'Python', 'SQLite'],
    links: [
      { label: { en: 'webhost', ru: 'webhost' }, href: 'https://github.com/shiyanalex/webhost', kind: 'github' },
    ],
  },
  {
    id: 'pjait-2020',
    year: '2020',
    period: { en: 'Sep 2020 — Jul 2021', ru: 'Сен 2020 — Июл 2021' },
    title: {
      en: 'BSc Computer Science (1st Year)',
      ru: 'BSc Computer Science (1 курс)',
    },
    org: {
      en: 'Polish-Japanese Academy of Information Technology',
      ru: 'PJAIT (Польско-японская академия IT)',
    },
    location: { en: 'Warsaw', ru: 'Варшава' },
    category: 'education',
    summary: {
      en: 'First year of Computer Science in Warsaw (in English) — foundation in CS and living/studying in an international environment.',
      ru: 'Первый курс Computer Science на английском языке в Варшаве — база по CS и опыт учёбы в международной среде.',
    },
    tags: ['Computer Science', 'English'],
  },
  {
    id: 'apex-legends-2019',
    year: '2019',
    period: { en: 'Feb 2019 — Jul 2020', ru: 'Фев 2019 — Июл 2020' },
    title: {
      en: 'Apex Legends — Semi-Pro',
      ru: 'Apex Legends — semi-pro уровень',
    },
    category: 'milestone',
    summary: {
      en: 'Competed in Apex Legends at a semi-pro level. Regularly played ranked alongside players from NAVI, Luminosity Gaming, CrowCrowd, Myztro Gaming, and others.',
      ru: 'Играл в Apex Legends на semi-pro уровне. Регулярно играл ранкед вместе с игроками из NAVI, Luminosity Gaming, CrowCrowd, Myztro Gaming и других команд.',
    },
    tags: ['Apex Legends', 'Semi-Pro', 'Ranked'],
  },
  {
    id: 'high-school-2019',
    year: '2019',
    period: { en: 'Jun 2019', ru: 'Июнь 2019' },
    title: {
      en: 'Graduated High School',
      ru: 'Окончил школу',
    },
    category: 'education',
    summary: {
      en: 'Finished high school.',
      ru: 'Окончил школу.',
    },
    tags: [],
  },
  {
    id: 'born-2002',
    year: '2002',
    period: { en: '31.08.2002', ru: '31.08.2002' },
    title: {
      en: 'Born',
      ru: 'Родился',
    },
    category: 'milestone',
    summary: {
      en: 'August 31, 2002.',
      ru: '31 августа 2002 года.',
    },
    tags: [],
  },
];
