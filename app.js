(function () {
  'use strict';

  var DATA = window.SITE_DATA;
  var root = document.getElementById('app');

  var ICONS = {
    sun: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    arrowRight: '<svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowUpRight: '<svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    arrowUp: '<svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>',
    arrowDown: '<svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>',
    github: '<svg class="icon icon--xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    githubSocial: '<svg class="icon icon--social" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    telegram: '<svg class="icon icon--social" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    x: '<svg class="icon icon--social" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    instagram: '<svg class="icon icon--social" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
    gmail: '<svg class="icon icon--social" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    fileText: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
    mapPin: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',
    sparkle: '<svg class="icon icon--origin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
  };

  var FILTER_ORDER = ['all', 'building', 'operations', 'education', 'milestone'];
  var YEAR_GROUPS = ['2026', '2025', '2023 — 2024'];

  function getInitialLang() {
    var param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'ru' || param === 'en') return param;
    try {
      var stored = localStorage.getItem('lang');
      if (stored === 'ru' || stored === 'en') return stored;
    } catch (e) {}
    return 'en';
  }

  function parseRoute() {
    var hash = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');
    if (hash === 'journey') return 'journey';
    if (hash === 'projects') return 'projects';
    return 'home';
  }

  var state = {
    route: parseRoute(),
    lang: getInitialLang(),
    theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
    journeyFilter: 'all',
    newestFirst: true,
    avatarFailed: false,
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMoscowTime() {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        timeZone: DATA.profile.timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
    } catch (e) {
      return '--:--';
    }
  }

  function updateDocumentMeta() {
    document.documentElement.lang = state.lang;
    document.title = DATA.ui.titles[state.lang];
  }

  function renderDivider() {
    return (
      '<div aria-hidden="true" class="divider">' +
      '<span class="divider__line"></span>' +
      '<span class="divider__cross divider__cross--left"></span>' +
      '<span class="divider__cross divider__cross--right"></span>' +
      '</div>'
    );
  }

  function renderHeader() {
    var l = state.lang;
    var nav = [
      { id: 'home', href: '#/', label: DATA.ui.nav.about[l] },
      { id: 'journey', href: '#/journey', label: DATA.ui.nav.journey[l] },
      { id: 'projects', href: '#/projects', label: DATA.ui.nav.projects[l] },
    ];

    var navHtml = nav
      .map(function (item) {
        var active = state.route === item.id;
        return (
          '<a href="' + item.href + '"' +
          ' class="nav__link' + (active ? ' is-active' : '') + '"' +
          (active ? ' aria-current="page"' : '') + '>' +
          esc(item.label) +
          '</a>'
        );
      })
      .join('');

    return (
      '<header>' +
      '<div aria-hidden="true" class="dot-pattern"></div>' +
      renderDivider() +
      '<div class="header__bar">' +
      '<a href="#/" class="brand">' + esc(DATA.profile.monogram) + '</a>' +
      '<nav class="nav" aria-label="Main navigation">' +
      navHtml +
      '<span aria-hidden="true" class="nav__sep"></span>' +
      '<button type="button" class="nav__lang" data-action="toggle-lang" aria-label="' +
      (l === 'en' ? 'Switch language to Russian' : 'Переключить язык на английский') + '">' +
      (l === 'en' ? 'ru' : 'en') +
      '</button>' +
      '<button type="button" class="nav__theme" data-action="toggle-theme" aria-label="' +
      (state.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme') + '">' +
      (state.theme === 'dark' ? ICONS.sun : ICONS.moon) +
      '</button>' +
      '</nav>' +
      '</div>' +
      renderDivider() +
      '</header>'
    );
  }

  function renderLinkChip(link, l, projectTitle) {
    var icon = link.kind === 'github' ? ICONS.github : ICONS.arrowUpRight;
    var label = link.label[l];
    if (projectTitle) {
      return (
        '<a href="' + esc(link.href) + '" target="_blank" rel="noopener noreferrer" class="icon-btn"' +
        ' aria-label="' + esc(projectTitle + ' — ' + label) + '"' +
        ' title="' + esc(label) + '">' +
        icon +
        '</a>'
      );
    }
    return (
      '<a href="' + esc(link.href) + '" target="_blank" rel="noopener noreferrer" class="text-link">' +
      (link.kind === 'github' ? ICONS.github : '<span class="text-link__muted">' + ICONS.arrowUpRight + '</span>') +
      '<span>' + esc(label) + '</span>' +
      '</a>'
    );
  }

  function renderHome() {
    var l = state.lang;
    var p = DATA.profile;
    var u = DATA.ui;
    var featured = DATA.projects.filter(function (item) {
      return item.featured;
    });

    var avatarHtml = state.avatarFailed
      ? '<div class="avatar avatar--fallback">' + esc(p.initials) + '</div>'
      : '<img src="' + esc(p.avatarUrl) + '" alt="' + esc(p.name[l]) +
        '" width="96" height="96" class="avatar" data-avatar />';

    var bioHtml = p.bio[l]
      .map(function (paragraph) {
        return '<p>' + esc(paragraph) + '</p>';
      })
      .join('');

    var nowHtml = p.now[l]
      .map(function (item) {
        return (
          '<li>' +
          '<span aria-hidden="true" class="dash-list__mark">—</span>' +
          '<span><span class="dash-list__lead">' + esc(item.lead) + ':</span> ' + esc(item.text) + '</span>' +
          '</li>'
        );
      })
      .join('');

    var workHtml = featured
      .map(function (project) {
        var links = project.links
          .map(function (link) {
            return renderLinkChip(link, l, project.title[l]);
          })
          .join('');
        var tags = project.tags
          .map(function (tag) {
            return '<span class="tag">' + esc(tag) + '</span>';
          })
          .join('');

        return (
          '<article>' +
          '<div class="work-row__top">' +
          '<div class="work-row__title-wrap">' +
          '<span class="work-row__idx">' + esc(project.index) + '</span>' +
          '<h3 class="work-row__title">' + esc(project.title[l]) + '</h3>' +
          '<span class="work-row__year">' + esc(project.year) + '</span>' +
          '</div>' +
          (links ? '<div class="icon-links">' + links + '</div>' : '') +
          '</div>' +
          '<p class="work-row__desc">' + esc(project.description[l]) + '</p>' +
          '<div class="tags work-row__tags">' + tags + '</div>' +
          '</article>'
        );
      })
      .join('');

    var stackHtml = DATA.toolkit.stack
      .map(function (item) {
        return '<span class="tag tag--outline">' + esc(item) + '</span>';
      })
      .join('');

    var socials = [
      { label: 'GitHub', href: p.github.url, icon: ICONS.githubSocial, external: true },
      { label: 'X', href: p.x.url, icon: ICONS.x, external: true },
      { label: 'Gmail', href: 'mailto:' + p.email, title: p.email, icon: ICONS.gmail, external: false },
    ];

    var socialsHtml = socials
      .map(function (s) {
        return (
          '<a href="' + esc(s.href) + '"' +
          (s.external ? ' target="_blank" rel="noopener noreferrer"' : '') +
          ' class="social-btn"' +
          ' aria-label="' + esc(s.label) + '"' +
          ' title="' + esc(s.title || s.label) + '">' +
          s.icon +
          '</a>'
        );
      })
      .join('');

    return (
      '<section class="section section--hero">' +
      '<div class="hero-grid">' +
      '<div class="avatar-frame">' + avatarHtml + '</div>' +
      '<div class="hero-meta-col">' +
      '<div class="hero__meta">' +
      '<div class="status">' +
      '<span class="pulse-dot"><span class="pulse-dot__ping"></span><span class="pulse-dot__core"></span></span>' +
      '<span>' + esc(p.status[l]) + '</span>' +
      '</div>' +
      '<span class="clock">' + ICONS.mapPin + '<span data-moscow-clock>' + esc(p.city[l]) + ', ' + esc(formatMoscowTime()) + '</span></span>' +
      '</div>' +
      '<div class="identity__text">' +
      '<h1 class="identity__name">' + esc(p.name[l]) + '</h1>' +
      '<p class="identity__role">' + esc(p.role[l]) + '</p>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>' +

      renderDivider() +

      '<section class="section section--hero">' +
      '<div class="bio">' + bioHtml + '</div>' +

      '<div class="actions">' +
      '<a href="' + esc(p.telegram.url) + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary" title="' + esc(p.telegram.handle) + '">' +
      esc(u.home.connect[l]) +
      '</a>' +
      '<a href="' + esc(p.resumeUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">' +
      ICONS.fileText +
      '<span>' + esc(u.home.resume[l]) + '</span>' +
      '</a>' +
      '<span aria-hidden="true" class="actions__sep"></span>' +
      '<div class="socials">' + socialsHtml + '</div>' +
      '</div>' +
      '</section>' +

      renderDivider() +

      '<section class="section">' +
      '<div class="section__head">' +
      '<h2 class="section__title">' + esc(u.home.nowTitle[l]) + '</h2>' +
      '<a href="#/journey" class="section__more"><span>' + esc(u.home.fullTimeline[l]) + '</span>' + ICONS.arrowRight + '</a>' +
      '</div>' +
      '<ul class="dash-list">' + nowHtml + '</ul>' +
      '</section>' +

      renderDivider() +

      '<section class="section">' +
      '<div class="section__head">' +
      '<h2 class="section__title">' + esc(u.home.selectedTitle[l]) + '</h2>' +
      '<a href="#/projects" class="section__more"><span>' + esc(u.home.allProjects[l]) + '</span>' + ICONS.arrowRight + '</a>' +
      '</div>' +
      '<div class="work-list">' + workHtml + '</div>' +
      '</section>' +

      renderDivider() +

      '<section class="section">' +
      '<div class="section__head">' +
      '<h2 class="section__title">' + esc(u.home.toolkitTitle[l]) + '</h2>' +
      '</div>' +
      '<dl class="toolkit">' +
      '<div class="toolkit__row">' +
      '<dt class="toolkit__label">' + esc(u.home.stackLabel[l]) + '</dt>' +
      '<dd class="tags">' + stackHtml + '</dd>' +
      '</div>' +
      '<div class="toolkit__row">' +
      '<dt class="toolkit__label">' + esc(u.home.intoLabel[l]) + '</dt>' +
      '<dd class="toolkit__interests">' + esc(DATA.toolkit.interests[l].join(' · ')) + '</dd>' +
      '</div>' +
      '</dl>' +
      '</section>'
    );
  }

  function renderJourney() {
    var l = state.lang;
    var u = DATA.ui.journey;
    var counts = { all: DATA.journey.length, building: 0, operations: 0, education: 0, milestone: 0 };

    DATA.journey.forEach(function (entry) {
      counts[entry.category] += 1;
    });

    var filtered = state.journeyFilter === 'all'
      ? DATA.journey
      : DATA.journey.filter(function (entry) {
          return entry.category === state.journeyFilter;
        });

    var entries = state.newestFirst ? filtered : filtered.slice().reverse();

    var filtersHtml = FILTER_ORDER.map(function (cat) {
      var active = state.journeyFilter === cat;
      return (
        '<button type="button" class="pill-btn' + (active ? ' is-active' : '') + '"' +
        ' data-action="filter" data-filter="' + cat + '" aria-pressed="' + active + '">' +
        esc(u.categories[cat][l]) + ' <span class="pill-btn__count">' + counts[cat] + '</span>' +
        '</button>'
      );
    }).join('');

    var itemsHtml = entries
      .map(function (entry, idx) {
        var prevYear = idx > 0 ? entries[idx - 1].year : null;
        var showYear = entry.year !== prevYear;
        var isLast = idx === entries.length - 1;
        var isOrigin = entry.id === 'born-2002';
        var dotClass = 'timeline__dot';
        if (isOrigin) {
          dotClass += ' timeline__dot--origin';
        } else if (entry.current) {
          dotClass += ' timeline__dot--current';
        } else if (entry.category === 'building' || entry.category === 'operations') {
          dotClass += ' timeline__dot--solid';
        }

        var highlightsHtml = '';
        if (entry.highlights && entry.highlights[l]) {
          highlightsHtml =
            '<ul class="timeline__highlights">' +
            entry.highlights[l]
              .map(function (h) {
                return (
                  '<li><span aria-hidden="true" class="dash-list__mark">—</span><span>' +
                  esc(h.text) +
                  (h.emphasis ? '<strong>' + esc(h.emphasis) + '</strong>' : '') +
                  esc(h.after || '') +
                  '</span></li>'
                );
              })
              .join('') +
            '</ul>';
        }

        var linksHtml = '';
        if (entry.links && entry.links.length > 0) {
          linksHtml =
            '<div class="timeline__links">' +
            entry.links.map(function (link) { return renderLinkChip(link, l); }).join('') +
            '</div>';
        }

        var tagsHtml = entry.tags
          .map(function (tag) { return '<span class="tag">' + esc(tag) + '</span>'; })
          .join('');

        return (
          '<div class="timeline__item' + (idx === 0 ? ' timeline__item--first' : '') + '">' +
          (showYear
            ? '<div class="timeline__year-wrap' + (idx === 0 ? ' timeline__year-wrap--first' : '') + '">' +
              '<span class="timeline__year">' + esc(entry.year) + '</span></div>'
            : '') +
          '<article class="timeline__entry' + (isLast ? ' timeline__entry--last' : '') + '">' +
          '<span aria-hidden="true" class="' + dotClass + '">' +
          (isOrigin ? ICONS.sparkle : (entry.current ? '<span class="timeline__dot-ping"></span>' : '')) +
          '</span>' +
          '<div class="timeline__meta">' +
          '<span class="timeline__period">' + esc(entry.period[l]) + '</span>' +
          (entry.location
            ? '<span aria-hidden="true" class="timeline__sep">·</span>' +
              '<span class="timeline__location">' + esc(entry.location[l]) + '</span>'
            : '') +
          '<span class="tag">' + esc(u.categories[entry.category][l]) + '</span>' +
          '</div>' +
          '<h2 class="timeline__title">' + esc(entry.title[l]) + '</h2>' +
          (entry.org ? '<p class="timeline__org">' + esc(entry.org[l]) + '</p>' : '') +
          '<p class="timeline__summary">' + esc(entry.summary[l]) + '</p>' +
          highlightsHtml +
          (entry.note ? '<blockquote class="timeline__note">' + esc(entry.note[l]) + '</blockquote>' : '') +
          '<div class="timeline__footer">' + linksHtml + '<div class="tags">' + tagsHtml + '</div></div>' +
          '</article>' +
          '</div>'
        );
      })
      .join('');

    return (
      '<section class="section section--hero">' +
      '<h1 class="page-title">' + esc(u.title[l]) + '</h1>' +
      '</section>' +

      renderDivider() +

      '<section class="section section--hero">' +
      '<div class="timeline">' +
      itemsHtml +
      '</div>' +
      '</section>'
    );
  }

  function renderProjects() {
    var l = state.lang;
    var u = DATA.ui.projects;

    var groupsHtml = YEAR_GROUPS.map(function (group) {
      var items = DATA.projects.filter(function (p) { return p.yearGroup === group; });
      if (items.length === 0) return '';

      var cardsHtml = items
        .map(function (project) {
          var tags = project.tags
            .map(function (tag) { return '<span class="tag">' + esc(tag) + '</span>'; })
            .join('');
          var links = project.links
            .map(function (link) { return renderLinkChip(link, l); })
            .join('');

          return (
            '<article class="project-card">' +
            '<div class="project-card__top">' +
            '<div class="project-card__title-wrap">' +
            '<span class="work-row__idx">' + esc(project.index) + '</span>' +
            '<h3 class="project-card__title">' + esc(project.title[l]) + '</h3>' +
            '</div>' +
            '<span class="tag">' + esc(project.status[l]) + '</span>' +
            '</div>' +
            '<p class="project-card__desc">' + esc(project.description[l]) + '</p>' +
            '<div class="project-card__bottom">' +
            '<div class="tags">' + tags + '</div>' +
            (links ? '<div class="timeline__links">' + links + '</div>' : '') +
            '</div>' +
            '</article>'
          );
        })
        .join('');

      return (
        '<section class="section year-group">' +
        '<h2 class="year-group__heading">' + esc(group) + '</h2>' +
        '<div class="project-cards">' + cardsHtml + '</div>' +
        '</section>'
      );
    }).join('');

    return (
      '<section class="section section--hero">' +
      '<p class="eyebrow">' + esc(u.eyebrow[l]) + '</p>' +
      '<h1 class="page-title">' + esc(u.title[l]) + '</h1>' +
      '<p class="page-subtitle">' + esc(u.subtitle[l]) + '</p>' +
      '<a href="' + esc(DATA.profile.github.url) + '" target="_blank" rel="noopener noreferrer" class="github-pill">' +
      ICONS.github +
      '<span>' + esc(u.githubCta[l]) + '</span>' +
      '<span class="btn__muted-icon">' + ICONS.arrowUpRight + '</span>' +
      '</a>' +
      '</section>' +
      renderDivider() +
      '<div>' + groupsHtml + '</div>'
    );
  }

  function renderFooter() {
    var l = state.lang;
    return (
      '<footer>' +
      renderDivider() +
      '<div class="footer__bar">' +
      '<span>' + esc(DATA.ui.footer.copy[l]) + '</span>' +
      '<button type="button" class="footer__top" data-action="scroll-top">' +
      ICONS.arrowUp + '<span>' + esc(DATA.ui.footer.top[l]) + '</span>' +
      '</button>' +
      '</div>' +
      '<div aria-hidden="true" class="dot-pattern-bottom"></div>' +
      '</footer>'
    );
  }

  function render(animateMain) {
    updateDocumentMeta();

    var content = '';
    if (state.route === 'journey') {
      content = renderJourney();
    } else if (state.route === 'projects') {
      content = renderProjects();
    } else {
      content = renderHome();
    }

    root.innerHTML =
      renderHeader() +
      '<main class="main' + (animateMain ? ' fade-in' : '') + '">' +
      content +
      '</main>' +
      renderFooter();
  }

  root.addEventListener('click', function (e) {
    var target = e.target.closest('[data-action]');
    if (!target) return;

    var action = target.getAttribute('data-action');
    if (action === 'toggle-lang') {
      state.lang = state.lang === 'en' ? 'ru' : 'en';
      try { localStorage.setItem('lang', state.lang); } catch (err) {}
      render(false);
    } else if (action === 'toggle-theme') {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
      try { localStorage.setItem('theme', state.theme); } catch (err) {}
      render(false);
    } else if (action === 'filter') {
      state.journeyFilter = target.getAttribute('data-filter') || 'all';
      render(false);
    } else if (action === 'toggle-sort') {
      state.newestFirst = !state.newestFirst;
      render(false);
    } else if (action === 'scroll-top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Fallback к монограмме AS, если аватар не загрузится
  root.addEventListener(
    'error',
    function (e) {
      if (e.target && e.target.hasAttribute && e.target.hasAttribute('data-avatar')) {
        state.avatarFailed = true;
        render(false);
      }
    },
    true
  );

  window.addEventListener('hashchange', function () {
    var next = parseRoute();
    if (next !== state.route) {
      state.route = next;
      window.scrollTo({ top: 0, behavior: 'instant' });
      render(true);
    }
  });

  window.setInterval(function () {
    var clockEl = root.querySelector('[data-moscow-clock]');
    if (clockEl) {
      clockEl.textContent = DATA.profile.city[state.lang] + ', ' + formatMoscowTime();
    }
  }, 15000);

  render(true);
})();
