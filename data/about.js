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
  resumeUrl: 'https://hh.ru/resume/ac86a4b9ff118d7e910039ed1f624158636c31',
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
      "Hey, I'm Aleksandr — studying Applied Math & CS at RUDN in Moscow and building practical tools with Python, web tech, and modern AI-agent workflows (T3 Code, Antigravity, MCP, LLMs).",
      "I don't believe in cranking out throwaway portfolio clones when solid tools already exist. It makes way more sense to start from real friction, talk to actual people, and ship working prototypes fast.",
      "Short arc: CS in Warsaw (PJAIT) → Applied Math & CS in Moscow (RUDN) → live event ops & indie AI builds → launching a 300-sales/day internal micro-store during military service → finishing in the top 34 of School 21's pilot Python & AI intensive.",
    ],
    ru: [
      'Привет, я Александр — учусь на ПМИ в РУДН (Москва) и собираю прикладные инструменты на Python, вебе и современных AI-агентских воркфлоу (T3 Code, Antigravity, MCP, LLM).',
      'Не вижу смысла плодить однотипные пет-проекты ради галочки, когда готовые решения уже существуют. Куда честнее отталкиваться от реальной задачи, говорить с живыми людьми и быстро доводить идею до рабочего прототипа.',
      'Короткий маршрут: CS в Варшаве (PJAIT) → ПМИ в Москве (РУДН) → операционка на ивентах и первые AI-прототипы → запуск торговой точки до 300 продаж/день во время службы → топ-34 финалистов пилотного интенсива Школы 21 по Python и ИИ.',
    ],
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
