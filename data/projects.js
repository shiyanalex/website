/**
 * Вкладка Projects: список проектов (featured: true выводит на главную).
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.projects = [
  {
    id: 'quiz-breaker',
    index: '01',
    title: { en: 'QuizBreaker', ru: 'QuizBreaker' },
    year: '2026',
    yearGroup: '2026',
    featured: true,
    status: { en: 'Live', ru: 'Работает' },
    description: {
      en: 'macOS app that answers quiz questions in seconds, without copying text or switching windows.',
      ru: 'macOS-приложение, которое даёт ответ на вопрос из теста или квиза за пару секунд, без копирования текста и переключения между окнами.',
    },
    tags: ['Rust', 'GPUI', 'Apple Vision', 'LLM'],
    links: [
      {
        label: { en: 'GitHub', ru: 'GitHub' },
        href: 'https://github.com/shiyanalex/quiz-breaker',
        kind: 'github',
      },
    ],
  },
  {
    id: 'connections-ru',
    index: '02',
    title: { en: 'Connections RU', ru: 'Connections RU' },
    year: '2025',
    yearGroup: '2025',
    featured: true,
    status: { en: 'Live', ru: 'Работает' },
    description: {
      en: 'Russian version of the NYT Connections word game with automated puzzle generation via Gemini API.',
      ru: 'Русскоязычная версия игры Connections от NYT с автоматической генерацией игровых данных через Gemini API.',
    },
    tags: ['Gemini API', 'REST API'],
    links: [
      {
        label: { en: 'Live', ru: 'Сайт' },
        href: 'https://ruconnections.ai.studio/',
        kind: 'live',
      },
    ],
  },
  {
    id: 'proxy-toggle',
    index: '03',
    title: { en: 'Proxy Toggle', ru: 'Proxy Toggle' },
    year: '2026',
    yearGroup: '2026',
    featured: true,
    status: { en: 'Open Source', ru: 'Open Source' },
    description: {
      en: 'Chrome extension for switching proxies 750+ users, 5 ★',
      ru: 'Chrome-расширение для переключения прокси 750+ пользователей, 5 ★',
    },
    tags: ['JavaScript', 'Chrome MV3', 'Open Source'],
    links: [
      {
        label: { en: 'Store', ru: 'Магазин' },
        href: 'https://chromewebstore.google.com/detail/ekagghaoemndolipclfalfpjfdjjodck',
        kind: 'live',
      },
      {
        label: { en: 'GitHub', ru: 'GitHub' },
        href: 'https://github.com/aziphale/proxy-toggle',
        kind: 'github',
      },
    ],
  },
  {
    id: 'school-21-mcp-agent',
    index: '04',
    title: {
      en: 'School 21: MCP Server & AI Agent',
      ru: 'Школа 21: MCP-сервер и AI-агент',
    },
    year: '2026',
    yearGroup: '2026',
    featured: false,
    status: { en: 'Milestone', ru: 'Интенсив' },
    description: {
      en: 'Custom Model Context Protocol server and 5-tool Python AI agent built during the pilot Python & AI intensive (top 34 of 100+), alongside Lichess CJM and cohort analytics.',
      ru: 'Кастомный MCP-сервер и AI-агент с 5 инструментами на Python, собранные на пилотном интенсиве «Python и ИИ» (34 финалиста из 100+), плюс CJM и когортный анализ Lichess.',
    },
    tags: ['Python', 'MCP', 'AI Agents', 'SQLite'],
    links: [],
  },
  {
    id: 'notion-text-splitter',
    index: '05',
    title: { en: 'Notion Text Splitter', ru: 'Notion Text Splitter' },
    year: '2025',
    yearGroup: '2025',
    featured: false,
    status: { en: 'Live', ru: 'Работает' },
    description: {
      en: 'Lightweight web utility that breaks long walls of text into clean Notion-ready blocks to remove manual copy-paste formatting. Deployed on GitHub Pages.',
      ru: 'Лёгкая веб-утилита, которая разбивает длинный текст на отдельные блоки под вставку в Notion - без ручного форматирования. Задеплоено на GitHub Pages.',
    },
    tags: ['HTML/CSS', 'JavaScript', 'GitHub Pages'],
    links: [
      {
        label: { en: 'Live', ru: 'Сайт' },
        href: 'https://shiyanalex.github.io/Notion/',
        kind: 'live',
      },
      {
        label: { en: 'GitHub', ru: 'GitHub' },
        href: 'https://github.com/shiyanalex/Notion',
        kind: 'github',
      },
    ],
  },
  {
    id: 'movie-picker-mvp',
    index: '06',
    title: { en: 'Movie Picker MVP', ru: 'MVP выбора фильма' },
    year: '2025',
    yearGroup: '2025',
    featured: false,
    status: { en: 'Prototype', ru: 'Прототип' },
    description: {
      en: 'Gamified knockout tournament bracket for picking a movie faster; validated through 15+ CustDev user interviews and iterated on real feedback.',
      ru: 'Геймифицированная турнирная сетка, помогающая быстрее выбрать фильм на вечер; проведено 15+ CustDev-интервью и доработка механики по обратной связи.',
    },
    tags: ['Prototyping', 'CustDev', 'Product'],
    links: [],
  },
  {
    id: 'linux-vps-vpn-proxy',
    index: '07',
    title: {
      en: 'Linux VPS & VPN',
      ru: 'Linux VPS и VPN',
    },
    year: '2025–2026',
    yearGroup: '2026',
    featured: false,
    status: { en: 'Infra', ru: 'Инфра' },
    description: {
      en: 'Self-hosted Linux VPS managed over SSH with custom VPN routing, cascading proxy setup, and shell configs.',
      ru: 'Личный Linux VPS под управлением по SSH с настройкой VPN-маршрутизации, каскадного прокси и конфигов окружения.',
    },
    tags: ['Linux', 'SSH', 'Networking'],
    links: [
      {
        label: { en: 'config', ru: 'config' },
        href: 'https://github.com/shiyanalex/config',
        kind: 'github',
      },
    ],
  },
  {
    id: 'bip39-cpp',
    index: '08',
    title: { en: 'BIP39 Implementation', ru: 'Реализация BIP39' },
    year: '2025',
    yearGroup: '2025',
    featured: false,
    status: { en: 'Open Source', ru: 'Open Source' },
    description: {
      en: 'C++ implementation of the BIP39 mnemonic seed phrase standard.',
      ru: 'Реализация стандарта мнемонических seed-фраз BIP39 на C++.',
    },
    tags: ['C++', 'Cryptography'],
    links: [
      {
        label: { en: 'GitHub', ru: 'GitHub' },
        href: 'https://github.com/shiyanalex/BIP39',
        kind: 'github',
      },
    ],
  },
  {
    id: 'mipt-notes-webhost',
    index: '09',
    title: {
      en: 'MIPT C++ Notes & Early Webhost',
      ru: 'Конспекты МФТИ по C++ и ранний Webhost',
    },
    year: '2023–2024',
    yearGroup: '2023 — 2024',
    featured: false,
    status: { en: 'Archive', ru: 'Архив' },
    description: {
      en: 'Structured C++ notes from MIPT lectures (cppnotes) and an early Python/SQLite web hosting experiment (webhost).',
      ru: 'Структурированные конспекты лекций МФТИ по C++ (cppnotes) и ранний веб-эксперимент на Python/SQLite (webhost).',
    },
    tags: ['C++', 'Python', 'SQLite'],
    links: [
      {
        label: { en: 'cppnotes', ru: 'cppnotes' },
        href: 'https://github.com/shiyanalex/cppnotes',
        kind: 'github',
      },
      {
        label: { en: 'webhost', ru: 'webhost' },
        href: 'https://github.com/shiyanalex/webhost',
        kind: 'github',
      },
    ],
  },
];
