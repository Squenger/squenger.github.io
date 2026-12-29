/**
 * Aimine Meddeb — Personal Research Portfolio
 * Hash-routed Editorial Lab shell (Home, Experience, Education, Projects, CV)
 * consuming window.SITE_DATA, window.PortraitRenderer, and window.OpticsBench.
 */

const SITE = window.SITE_DATA;
const { GITHUB_URL, LINKEDIN_URL, LOGOS, ICONS, decodeEmail, getMaskedEmail, openGmailCompose } = SITE;

const VALID_ROUTES = ['home', 'experience', 'education', 'projects', 'cv'];
const ROUTE_ALIASES = {
  experiences: 'experience',
  work: 'experience',
  formation: 'education',
  background: 'education',
  parcours: 'education',
  about: 'education',
  projets: 'projects',
  internship: 'cv',
  stage: 'cv',
};

function safeGetStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}

function safeSetStorage(key, val) {
  try {
    window.localStorage.setItem(key, val);
  } catch (e) {
    // Ignore storage errors in restricted contexts
  }
}

let currentRoute = 'home';
let currentLang = safeGetStorage('aimine-lang') === 'fr' ? 'fr' : 'en';
let currentFilter = 'all';
let syncRafId = 0;

function normalizeRoute(raw) {
  const clean = (raw || '').replace('#', '').trim().toLowerCase();
  const mapped = ROUTE_ALIASES[clean] || clean;
  return VALID_ROUTES.includes(mapped) ? mapped : 'home';
}

function getRouteFromHash() {
  try {
    return normalizeRoute(window.location.hash);
  } catch (e) {
    return 'home';
  }
}

function navigateTo(route, event) {
  if (event) event.preventDefault();
  const target = normalizeRoute(route);
  currentRoute = target;
  try {
    if (window.location.hash !== '#' + target) {
      window.history.pushState({ route: target }, '', '#' + target);
    }
  } catch (e) {
    // Sandboxed environments without history access
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
  renderApp();
}

function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'fr') return;
  currentLang = lang;
  safeSetStorage('aimine-lang', currentLang);
  renderApp();
}

function setProjectFilter(filterId) {
  currentFilter = filterId;
  renderProjectsList();
  updateFilterTabs();
}

function updateAnimToggleButton() {
  const btn = document.getElementById('anim-toggle-btn');
  if (!btn) return;
  const c = SITE[currentLang].controls;
  const paused = Boolean(
    window.OpticsBench &&
      typeof window.OpticsBench.isPaused === 'function' &&
      window.OpticsBench.isPaused()
  );
  btn.textContent = paused ? c.playLabel : c.pauseLabel;
  btn.setAttribute('aria-label', paused ? c.animAriaPlay : c.animAriaPause);
}

function updateHeaderAndFooter() {
  const t = SITE[currentLang];
  document.documentElement.lang = currentLang;
  document.title = t.pageTitle;
  document.body.classList.toggle('is-home', currentRoute === 'home');

  document.querySelectorAll('.nav-link').forEach((el) => {
    const r = el.getAttribute('data-route');
    if (t.nav[r]) el.textContent = t.nav[r];
    el.classList.toggle('is-active', r === currentRoute);
    if (r === currentRoute) {
      el.setAttribute('aria-current', 'page');
    } else {
      el.removeAttribute('aria-current');
    }
  });

  const btnEn = document.getElementById('lang-en');
  const btnFr = document.getElementById('lang-fr');
  if (btnEn) btnEn.classList.toggle('is-active', currentLang === 'en');
  if (btnFr) btnFr.classList.toggle('is-active', currentLang === 'fr');

  updateAnimToggleButton();

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.innerHTML = `
      <div class="footer-inner bench-obstacle">
        <span>${t.footer.left}</span>
        <div class="footer-links">
          <a href="${GITHUB_URL}" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="${LINKEDIN_URL}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="#cv" data-route="cv">${t.footer.cv}</a>
        </div>
      </div>
    `;
  }
}

function renderOrgLogo(key) {
  const logo = LOGOS[key];
  if (!logo) return '';
  const extraClass = logo.blackBg
    ? ' entry-logo--black'
    : logo.darkBg
      ? ' entry-logo--dark'
      : '';
  return `
    <div class="entry-logo${extraClass}">
      <img src="${logo.src}" alt="${logo.alt}" class="entry-logo-img" loading="lazy" />
    </div>
  `;
}

function renderBackLink() {
  const c = SITE[currentLang].controls;
  return `
    <a href="#home" data-route="home" class="back-link">${ICONS.arrowLeft}<span>${c.backHomeText}</span></a>
  `;
}

function renderProjectLinks(links) {
  return links
    .map((l) => {
      const target = l.sameTab ? '' : 'target="_blank" rel="noopener noreferrer"';
      return `<a href="${l.url}" ${target}>${l.label}</a>`;
    })
    .join('');
}

function renderProjectItem(item, options) {
  const compact = Boolean(options && options.compact);
  const headingTag = compact ? 'h3' : 'h2';
  const linksHtml = renderProjectLinks(item.links);
  const detailsHtml =
    !compact && item.details && item.details.length
      ? `<ul class="project-details">${item.details.map((line) => `<li>${line}</li>`).join('')}</ul>`
      : '';

  if (item.poster) {
    const rowClass = compact ? 'project-featured-row home-project-row' : 'project-featured-row';
    return `
      <article class="${rowClass}">
        <a href="${item.poster.url}" class="poster-crop-link" title="${item.poster.label}">
          <img src="${item.poster.thumb}" alt="${item.poster.alt}" class="poster-crop-img" />
          <div class="poster-crop-fade">
            <span class="poster-crop-label">${item.poster.label}</span>
          </div>
        </a>
        <div>
          <div class="project-row-top">
            <${headingTag} class="project-title"><a href="${item.poster.url}">${item.title}</a></${headingTag}>
            <span class="project-meta">${item.year} · ${item.catLabel}</span>
          </div>
          ${item.venue ? `<p class="project-venue">${item.venue}</p>` : ''}
          <p class="project-desc">${item.desc}</p>
          ${detailsHtml}
          <div class="project-links">${linksHtml}</div>
        </div>
      </article>
    `;
  }

  return `
    <article class="project-item-row">
      <div class="project-row-top">
        <${headingTag} class="project-title">${item.title}</${headingTag}>
        <span class="project-meta">${item.year} · ${item.catLabel}</span>
      </div>
      ${item.venue ? `<p class="project-venue">${item.venue}</p>` : ''}
      <p class="project-desc">${item.desc}</p>
      ${detailsHtml}
      <div class="project-links">${linksHtml}</div>
    </article>
  `;
}

function renderHomePage() {
  const t = SITE[currentLang];
  const h = t.home;
  const maskedEmail = getMaskedEmail();

  const featuredExp = t.experience.items.filter((item) => item.featured);
  const featuredEdu = t.education.items.filter((item) => item.featured);
  const featuredProj = t.projects.items.filter((item) => item.featured);

  const featuredExpHtml = featuredExp
    .map(
      (e) => `
      <article class="entry-row home-entry">
        ${renderOrgLogo(e.brand)}
        <div class="entry-body">
          <div class="home-entry-top">
            <div class="home-entry-title">${e.role} · <span class="home-entry-org">${e.org}</span></div>
            <span class="home-entry-tag">${e.period}</span>
          </div>
          <p class="home-entry-desc">${e.desc}</p>
        </div>
      </article>
    `
    )
    .join('');

  const featuredEduHtml = featuredEdu
    .map(
      (e) => `
      <article class="entry-row home-entry">
        ${renderOrgLogo(e.brand)}
        <div class="entry-body">
          <div class="home-entry-top">
            <div class="home-entry-title">${e.degree} · <span class="home-entry-org">${e.org}</span></div>
            <span class="home-entry-tag">${e.period}</span>
          </div>
          ${e.desc ? `<p class="home-entry-desc">${e.desc}</p>` : ''}
          ${e.courses ? `<p class="home-entry-courses">${e.courses}</p>` : ''}
        </div>
      </article>
    `
    )
    .join('');

  const featuredProjHtml = featuredProj
    .map((item) => renderProjectItem(item, { compact: true }))
    .join('');

  return `
    <section class="hero-block content-block bench-obstacle">
      <div class="portrait-frame">
        <canvas id="portrait-canvas" width="156" height="188" aria-label="${h.name}"></canvas>
        <img id="portrait-fallback" src="assets/photo.png" alt="${h.name}" class="portrait-fallback" hidden />
      </div>
      <div>
        <div class="hero-kicker">${h.kicker}</div>
        <h1 class="hero-name">${h.name}</h1>
        <p class="hero-sub">${h.subtitle}</p>
        <div class="hero-links">
          <a href="${GITHUB_URL}" target="_blank" rel="noopener noreferrer" class="hero-link">
            ${ICONS.github}<span>${h.githubLabel}</span>
          </a>
          <a href="${LINKEDIN_URL}" target="_blank" rel="noopener noreferrer" class="hero-link">
            ${ICONS.linkedin}<span>${h.linkedinLabel}</span>
          </a>
          <button type="button" id="gmail-btn" class="hero-link" aria-label="${h.gmailAria}">
            ${ICONS.mail}<span>${h.gmailLabel}</span>
          </button>
          <a href="#cv" data-route="cv" class="hero-link">
            ${ICONS.download}<span>${h.cvLabel}</span>
          </a>
          <button
            type="button"
            id="copy-email-btn"
            class="hero-email-copy"
            aria-label="${h.copyEmailAria}"
            title="${h.copyEmailAria}"
          >
            <span>${maskedEmail}</span>
            <span id="copy-email-icon">${ICONS.copy}</span>
          </button>
        </div>
        <p class="hero-bio">${h.bio}</p>
      </div>
    </section>

    <div class="corridor" data-corridor="1" aria-hidden="true"></div>

    <section class="sec-wrap content-block bench-obstacle home-card--clickable" data-card-route="experience">
      <div class="sec-heading">
        <h2><span class="sec-mark" aria-hidden="true"></span>${h.sections.experience.title}</h2>
        <a href="#experience" data-route="experience" class="card-more-link">${h.sections.experience.moreLabel}</a>
      </div>
      <div class="home-entry-list">${featuredExpHtml}</div>
    </section>

    <div class="corridor" data-corridor="2" aria-hidden="true"></div>

    <section class="sec-wrap content-block bench-obstacle home-card--clickable" data-card-route="education">
      <div class="sec-heading">
        <h2><span class="sec-mark" aria-hidden="true"></span>${h.sections.education.title}</h2>
        <a href="#education" data-route="education" class="card-more-link">${h.sections.education.moreLabel}</a>
      </div>
      <div class="home-entry-list">${featuredEduHtml}</div>
    </section>

    <div class="corridor" data-corridor="3" aria-hidden="true"></div>

    <section class="sec-wrap content-block bench-obstacle home-card--clickable" data-card-route="projects">
      <div class="sec-heading">
        <h2><span class="sec-mark" aria-hidden="true"></span>${h.sections.projects.title}</h2>
        <a href="#projects" data-route="projects" class="card-more-link">${h.sections.projects.moreLabel}</a>
      </div>
      ${featuredProjHtml}
    </section>
  `;
}

function renderExperiencePage() {
  const e = SITE[currentLang].experience;

  const itemsHtml = e.items
    .map(
      (item) => `
      <div class="entry-row">
        ${renderOrgLogo(item.brand)}
        <div class="entry-body">
          <div class="entry-top">
            <div class="entry-heading">${item.role} · <span class="org">${item.org}</span></div>
            <div class="entry-period">${item.period}</div>
          </div>
          <p class="entry-desc">${item.desc}</p>
        </div>
      </div>
    `
    )
    .join('');

  return `
    ${renderBackLink()}
    <header class="page-head">
      <div class="page-head-row">
        <h1 class="page-title">${e.title}</h1>
        <a href="#cv" data-route="cv" class="page-head-link">${e.cvLink}</a>
      </div>
      <p class="page-sub">${e.sub}</p>
    </header>
    <section>
      <div class="entry-list">${itemsHtml}</div>
    </section>
  `;
}

function renderEducationPage() {
  const ed = SITE[currentLang].education;

  const eduHtml = ed.items
    .map(
      (item) => `
      <div class="entry-row">
        ${renderOrgLogo(item.brand)}
        <div class="entry-body">
          <div class="entry-top">
            <div class="entry-heading">${item.degree} · <span class="org">${item.org}</span></div>
            <div class="entry-period">${item.period}</div>
          </div>
          ${item.desc ? `<p class="entry-desc">${item.desc}</p>` : ''}
          ${item.courses ? `<p class="entry-courses">${item.courses}</p>` : ''}
        </div>
      </div>
    `
    )
    .join('');

  const skillsHtml = ed.skills
    .map(
      (s) => `
      <div class="skill-row">
        <div class="skill-label">${s.label}</div>
        <div class="skill-val">${s.val}</div>
      </div>
    `
    )
    .join('');

  return `
    ${renderBackLink()}
    <header class="page-head">
      <div class="page-head-row">
        <h1 class="page-title">${ed.title}</h1>
        <a href="#cv" data-route="cv" class="page-head-link">${ed.cvLink}</a>
      </div>
      <p class="page-sub">${ed.sub}</p>
    </header>
    <section>
      <h2 class="subhead">${ed.eduHeading}</h2>
      <div class="entry-list">${eduHtml}</div>

      <h2 class="subhead subhead--spaced">${ed.skillsHeading}</h2>
      <div class="skills-list">${skillsHtml}</div>
    </section>
  `;
}

function updateFilterTabs() {
  document.querySelectorAll('.filter-tab').forEach((btn) => {
    const active = btn.dataset.filter === currentFilter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function renderProjectsList() {
  const container = document.getElementById('project-stream');
  if (!container) return;
  const items = SITE[currentLang].projects.items;
  const filtered = items.filter((item) => currentFilter === 'all' || item.category === currentFilter);
  container.innerHTML = filtered.map((item) => renderProjectItem(item, { compact: false })).join('');
}

function renderProjectsPage() {
  const p = SITE[currentLang].projects;
  const tabsHtml = p.filters
    .map((f) => {
      const active = f.id === currentFilter;
      return `
      <button
        type="button"
        role="tab"
        aria-selected="${active}"
        data-filter="${f.id}"
        class="filter-tab${active ? ' is-active' : ''}"
      >
        ${f.label}
      </button>
    `;
    })
    .join('');

  const filtered = p.items.filter((item) => currentFilter === 'all' || item.category === currentFilter);

  return `
    ${renderBackLink()}
    <header class="page-head">
      <h1 class="page-title">${p.title}</h1>
      <p class="page-sub">${p.sub}</p>
    </header>
    <div class="projects-toolbar">
      <div class="filter-tabs" role="tablist">${tabsHtml}</div>
    </div>
    <div id="project-stream" class="project-stream">
      ${filtered.map((item) => renderProjectItem(item, { compact: false })).join('')}
    </div>
  `;
}

function renderCvPage() {
  const c = SITE[currentLang].cv;

  return `
    ${renderBackLink()}
    <header class="page-head">
      <h1 class="page-title">${c.title}</h1>
      <p class="page-sub">${c.sub}</p>
    </header>
    <section>
      <div class="cv-head">
        <h2 class="cv-title">${c.previewTitle}</h2>
        <div class="cv-actions">
          <a href="cv.pdf" download class="btn-cv-download">
            ${ICONS.download}<span>${c.downloadBtn}</span>
          </a>
          <a href="cv.pdf" target="_blank" rel="noopener noreferrer" class="cv-open-link">${c.openBtn}</a>
        </div>
      </div>

      <div class="cv-frame-wrap">
        <object data="cv.pdf#view=FitH" type="application/pdf" class="cv-viewer">
          <div class="cv-fallback">
            <p>${c.fallbackText}</p>
          </div>
        </object>
      </div>
    </section>
  `;
}

function scheduleBenchSync() {
  if (syncRafId) cancelAnimationFrame(syncRafId);
  syncRafId = requestAnimationFrame(() => {
    syncRafId = 0;
    window.OpticsBench?.sync();
  });
}

function renderApp() {
  updateHeaderAndFooter();
  const main = document.getElementById('app-view');
  if (!main) return;

  main.classList.toggle('main--home', currentRoute === 'home');

  switch (currentRoute) {
    case 'experience':
      main.innerHTML = renderExperiencePage();
      break;
    case 'education':
      main.innerHTML = renderEducationPage();
      break;
    case 'projects':
      main.innerHTML = renderProjectsPage();
      break;
    case 'cv':
      main.innerHTML = renderCvPage();
      break;
    case 'home':
    default:
      main.innerHTML = renderHomePage();
      break;
  }

  if (currentRoute === 'home') {
    const isPaused = Boolean(window.OpticsBench && typeof window.OpticsBench.isPaused === 'function' && window.OpticsBench.isPaused());
    window.PortraitRenderer?.setPaused(isPaused);
    window.PortraitRenderer?.render('portrait-canvas', 'portrait-fallback', 'assets/photo.png');
  } else {
    window.PortraitRenderer?.setActive(false);
  }

  window.OpticsBench?.setActive(currentRoute === 'home');
  updateAnimToggleButton();
  scheduleBenchSync();
}

let copyIconTimer;
function markEmailCopied() {
  const btn = document.getElementById('copy-email-btn');
  const icon = document.getElementById('copy-email-icon');
  if (btn && icon) {
    btn.classList.add('is-copied');
    icon.innerHTML = ICONS.check;
    clearTimeout(copyIconTimer);
    copyIconTimer = setTimeout(() => {
      btn.classList.remove('is-copied');
      icon.innerHTML = ICONS.copy;
    }, 1800);
  }
  showToast(SITE[currentLang].home.copiedToast);
}

function copyEmail() {
  const email = decodeEmail();
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(email)
      .then(markEmailCopied)
      .catch(() => fallbackCopy(email));
  } else {
    fallbackCopy(email);
  }
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    markEmailCopied();
  } catch (err) {
    console.error('Copy failed', err);
  }
  document.body.removeChild(textarea);
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function bindStaticControls() {
  const header = document.getElementById('site-header');
  if (header) {
    header.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const routeEl = event.target.closest('[data-route]');
      if (routeEl && !routeEl.hasAttribute('onclick')) {
        navigateTo(routeEl.getAttribute('data-route'), event);
      }
    });
  }

  const btnEn = document.getElementById('lang-en');
  if (btnEn && !btnEn.hasAttribute('onclick')) {
    btnEn.addEventListener('click', () => setLanguage('en'));
  }

  const btnFr = document.getElementById('lang-fr');
  if (btnFr && !btnFr.hasAttribute('onclick')) {
    btnFr.addEventListener('click', () => setLanguage('fr'));
  }

  const animBtn = document.getElementById('anim-toggle-btn');
  if (animBtn && !animBtn.hasAttribute('onclick')) {
    animBtn.addEventListener('click', () => {
      window.OpticsBench?.togglePause();
      const isPaused = Boolean(window.OpticsBench && typeof window.OpticsBench.isPaused === 'function' && window.OpticsBench.isPaused());
      window.PortraitRenderer?.setPaused(isPaused);
      updateAnimToggleButton();
    });
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const routeEl = event.target.closest('[data-route]');
      if (routeEl) navigateTo(routeEl.getAttribute('data-route'), event);
    });
  }

  const main = document.getElementById('app-view');
  if (main) {
    main.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;

      const filterBtn = event.target.closest('[data-filter]');
      if (filterBtn) {
        setProjectFilter(filterBtn.dataset.filter);
        return;
      }

      if (event.target.closest('#gmail-btn')) {
        openGmailCompose();
        return;
      }

      if (event.target.closest('#copy-email-btn')) {
        copyEmail();
        return;
      }

      const routeLink = event.target.closest('a[data-route]');
      if (routeLink) {
        navigateTo(routeLink.getAttribute('data-route'), event);
        return;
      }

      const interactive = event.target.closest('a, button');
      if (interactive) return;

      const card = event.target.closest('.home-card--clickable');
      if (card && card.dataset.cardRoute) {
        navigateTo(card.dataset.cardRoute, event);
      }
    });
  }
}

window.addEventListener('hashchange', () => {
  currentRoute = getRouteFromHash();
  window.scrollTo({ top: 0, behavior: 'instant' });
  renderApp();
});

window.addEventListener('popstate', () => {
  currentRoute = getRouteFromHash();
  renderApp();
});

function initApp() {
  currentRoute = getRouteFromHash();
  bindStaticControls();
  window.OpticsBench?.init('stage', 'bg-canvas');
  renderApp();

  if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
    document.fonts.ready.then(() => {
      window.OpticsBench?.sync();
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
