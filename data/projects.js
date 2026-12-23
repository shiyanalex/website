/**
 * Вкладка Projects: список проектов (featured: true выводит на главную).
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.projects = [
  {
    id: 'school-21-mcp-agent',
    index: '01',
    title: {
      en: 'School 21: MCP Server & AI Agent',
      ru: 'Школа 21: MCP-сервер и AI-агент',
    },
    year: '2026',
    yearGroup: '2026',
    featured: true,
    status: { en: 'Milestone', ru: 'Интенсив' },
    description: {
      en: 'Custom Model Context Protocol server and 5-tool Python AI agent built during the pilot Python & AI intensive (top 34 of 100+), alongside Lichess CJM and cohort analytics.',
      ru: 'Кастомный MCP-сервер и AI-агент с 5 инструментами на Python, собранные на пилотном интенсиве «Python и ИИ» (34 финалиста из 100+), плюс CJM и когортный анализ Lichess.',
    },
    tags: ['Python', 'MCP', 'AI Agents', 'SQLite'],
    links: [],
  },
  {
    id: 'connections-ru',
    index: '02',
    title: { en: 'Connections RU', ru: 'Connections RU' },
    year: '2025',
    yearGroup: '2025',
    featured: true,
    status: { en: 'Demo', ru: 'Демо' },
    description: {
      en: 'Russian client-server adaptation of the NYT Connections word game with automated puzzle generation via Gemini REST API and prompt engineering.',
      ru: 'Русскоязычная клиент-серверная версия игры Connections от NYT с автоматической генерацией головоломок через Gemini REST API и промпт-инжиниринг.',
    },
    tags: ['Gemini API', 'REST API', 'Prompt Engineering'],
    links: [
      {
        label: { en: 'Demo', ru: 'Демо' },
        href: 'https://x.com/ImFibzy/status/1923163806059905313',
        kind: 'demo',
      },
    ],
  },
  {
    id: 'notion-text-splitter',
    index: '03',
    title: { en: 'Notion Text Splitter', ru: 'Notion Text Splitter' },
    year: '2025',
    yearGroup: '2025',
    featured: true,
    status: { en: 'Live', ru: 'Работает' },
    description: {
      en: 'Lightweight web utility that breaks long walls of text into clean Notion-ready blocks to remove manual copy-paste formatting. Deployed on GitHub Pages.',
      ru: 'Лёгкая веб-утилита, которая разбивает длинный текст на отдельные блоки под вставку в Notion — без ручного форматирования. Задеплоено на GitHub Pages.',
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
      {
        label: { en: 'Demo', ru: 'Демо' },
        href: 'https://x.com/ImFibzy/status/1920198224079360125',
        kind: 'demo',
      },
    ],
  },
  {
    id: 'movie-picker-mvp',
    index: '04',
    title: { en: 'Movie Picker MVP', ru: 'MVP выбора фильма' },
    year: '2025',
    yearGroup: '2025',
    featured: true,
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
    index: '05',
    title: {
      en: 'Linux VPS, VPN & Proxy Toggle',
      ru: 'Linux VPS, VPN и Proxy Toggle',
    },
    year: '2025–2026',
    yearGroup: '2026',
    featured: false,
    status: { en: 'Infra', ru: 'Инфра' },
    description: {
      en: 'Self-hosted Linux VPS managed over SSH with custom VPN routing and proxy setup, plus an adapted Chrome Manifest V3 extension (proxy-toggle) and shell configs.',
      ru: 'Личный Linux VPS под управлением по SSH с настройкой VPN-маршрутизации и прокси, а также адаптированный форк Chrome-расширения Manifest V3 (proxy-toggle) и конфиги окружения.',
    },
    tags: ['Linux', 'SSH', 'Networking', 'Chrome MV3'],
    links: [
      {
        label: { en: 'proxy-toggle', ru: 'proxy-toggle' },
        href: 'https://github.com/shiyanalex/proxy-toggle',
        kind: 'github',
      },
      {
        label: { en: 'config', ru: 'config' },
        href: 'https://github.com/shiyanalex/config',
        kind: 'github',
      },
    ],
  },
  {
    id: 'bip39-cpp',
    index: '06',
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
    index: '07',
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
