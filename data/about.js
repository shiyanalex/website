/**
 * Вкладка About / Главная: профиль, соцсети, био, блок now и стек.
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.profile = {
  monogram: 'fibzy.',
  name: {
    en: 'Aleksandr Shiian',
    ru: 'Александр Шиян',
  },
  role: {
    en: 'AI Developer · Product Builder',
    ru: 'AI-разработчик · Product Builder',
  },
  city: {
    en: 'moscow',
    ru: 'москва',
  },
  timezone: 'Europe/Moscow',
  // Локальное фото рядом с index.html.
  avatarUrl: './data/avatar.jpg',
  initials: 'AS',
  status: {
    en: 'open to cool projects',
    ru: 'открыт к крутым проектам',
  },
  email: 'shiyanalex89@gmail.com',
  // Замени на ссылку на PDF / Google Drive, если захочешь другую версию резюме.
  resumeUrl: 'https://hh.ru/resume/af5d1a07ff114890e50039ed1f45503165374f',
  telegram: {
    handle: '@ashiian',
    url: 'https://t.me/ashiian',
  },
  github: {
    handle: 'shiyanalex',
    url: 'https://github.com/shiyanalex',
  },
  x: {
    handle: '@ImFibzy',
    url: 'https://x.com/ImFibzy',
  },
  instagram: {
    handle: '',
    url: 'https://instagram.com/', // Вставь свой ник в Instagram
  },
  bio: {
    en: [
      "Hey, I'm Alex (fibzy on the internet).\nCurrently studying Math & CS at RUDN in Moscow.",
      'My goal for 2027 is to build something useful for 1,000 people.',
      'Currently helping out with Poly Music - a free, open-source music streaming app that pulls music from different platforms into one place.',
    ],
    ru: [
      'Привет, я Саша (или fibzy).\nСейчас учусь в РУДН на ПМИ.',
      'Цель на 2027 год - сделать что-то полезное для 1 000 человек.',
      'Сейчас помогаю с Poly Music - бесплатным open-source приложением для стриминга музыки, которое собирает треки с разных платформ в одном месте.',
    ],
  },
  tagline: {
    en: 'Embrace AI to fight back against enshittification',
    ru: 'Используй AI, чтобы бороться с эншиттификацией',
  },
  now: {
    en: [
      {
        lead: 'Agentic workflows & infra',
        text: 'working daily with T3 Code, Antigravity, and MCP servers while maintaining a personal Linux VPS, VPN, and proxy setup over SSH.',
      },
      {
        lead: 'School 21 pilot (Sber)',
        text: 'completed the experimental Python & AI intensive (34 finalists out of 100+): built an MCP server, a 5-tool AI agent, and Lichess cohort analytics.',
      },
      {
        lead: 'What comes next',
        text: 'looking for an ambitious product team or early-stage startup where speed, ownership, and shipping real things actually matter.',
      },
    ],
    ru: [
      {
        lead: 'Агентские воркфлоу и инфра',
        text: 'каждый день работаю с T3 Code, Antigravity и MCP-серверами, поддерживаю личный Linux VPS с VPN и прокси по SSH.',
      },
      {
        lead: 'Пилот Школы 21 (Сбер)',
        text: 'прошёл тестовый интенсив «Python и ИИ» (34 финалиста из 100+): собрал MCP-сервер, AI-агента с 5 инструментами и когортный анализ Lichess.',
      },
      {
        lead: 'Что дальше',
        text: 'ищу амбициозную продуктовую команду или ранний стартап, где ценят скорость, самостоятельность и реальный результат.',
      },
    ],
  },
};

window.SITE_DATA.toolkit = {
  stack: [
    'Python',
    'SQL / SQLite',
    'REST API',
    'Linux',
    'SSH',
    'Git & GitHub Actions',
    'HTML / CSS / JS',
    'C++',
    'LLM / MCP / AI Agents',
  ],
  interests: {
    en: [
      'AI-augmented workflows',
      'early-stage products',
      'fast prototyping',
      'self-hosted infra & networking',
      'real-world operations',
    ],
    ru: [
      'AI-воркфлоу',
      'ранние продукты и стартапы',
      'быстрое прототипирование',
      'self-hosted инфра и сети',
      'реальная операционка',
    ],
  },
};
