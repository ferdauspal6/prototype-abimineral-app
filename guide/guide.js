(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const body = document.body;
  const header = $('.site-header');
  const sidebar = $('#sidebar');
  const sidebarBackdrop = $('#sidebarBackdrop');
  const menuToggle = $('#menuToggle');
  const sidebarClose = $('#sidebarClose');
  const progressFill = $('#progressFill');
  const backTop = $('#backTop');
  const nav = $('#guideNav');
  const navSearch = $('#navSearch');
  const navEmpty = $('#navEmpty');
  const pager = $('#pager');
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxCaption = $('#lightboxCaption');
  const lightboxClose = $('#lightboxClose');

  const mobileQuery = window.matchMedia('(max-width: 1023px)');
  const navLinks = $$('.nav-link', nav);
  const groups = $$('.nav-group', nav);
  const standaloneLink = $('.nav-link-standalone', nav);

  /* ---------- Mobile sidebar ---------- */
  let lastNavFocus = null;

  function openNav() {
    lastNavFocus = document.activeElement;
    sidebar.classList.add('open');
    sidebarBackdrop.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    body.classList.add('nav-open');
    if (sidebarClose) sidebarClose.focus({ preventScroll: true });
  }

  function closeNav(restoreFocus = false) {
    sidebar.classList.remove('open');
    sidebarBackdrop.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    body.classList.remove('nav-open');
    if (restoreFocus && lastNavFocus && typeof lastNavFocus.focus === 'function') {
      lastNavFocus.focus({ preventScroll: true });
    }
    lastNavFocus = null;
  }

  if (menuToggle) menuToggle.addEventListener('click', openNav);
  if (sidebarClose) sidebarClose.addEventListener('click', () => closeNav(true));
  if (sidebarBackdrop) sidebarBackdrop.addEventListener('click', () => closeNav(true));

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileQuery.matches) closeNav(false);
    });
  });

  mobileQuery.addEventListener('change', e => {
    if (!e.matches) closeNav(false);
  });

  /* ---------- Sidebar search ---------- */
  function filterNav() {
    const query = (navSearch.value || '').trim().toLowerCase();
    let visibleCount = 0;

    if (!query) {
      navLinks.forEach(link => { link.hidden = false; });
      groups.forEach(group => { group.hidden = false; });
      if (standaloneLink) standaloneLink.hidden = false;
      navEmpty.hidden = true;
      return;
    }

    groups.forEach(group => {
      const summary = $('.nav-group-summary', group);
      const summaryText = summary ? summary.textContent.toLowerCase() : '';
      const groupMatch = summaryText.includes(query);
      const groupLinks = $$('.nav-link', group);
      let groupVisible = 0;
      groupLinks.forEach(link => {
        const match = groupMatch || link.textContent.toLowerCase().includes(query);
        link.hidden = !match;
        if (match) groupVisible += 1;
      });
      group.hidden = groupVisible === 0;
      if (groupVisible > 0) {
        group.open = true;
        visibleCount += groupVisible;
      }
    });

    if (standaloneLink) {
      const standaloneMatch = standaloneLink.textContent.toLowerCase().includes(query);
      standaloneLink.hidden = !standaloneMatch;
      if (standaloneMatch) visibleCount += 1;
    }

    navEmpty.hidden = visibleCount > 0;
  }

  if (navSearch) navSearch.addEventListener('input', filterNav);

  /* ---------- Scroll spy, progress, pager ---------- */
  const targets = [];
  const seen = new Set();
  navLinks.forEach(link => {
    const href = link.getAttribute('href') || '';
    if (!href.startsWith('#')) return;
    const id = decodeURIComponent(href.slice(1));
    if (seen.has(id)) return;
    const el = document.getElementById(id);
    if (!el) return;
    seen.add(id);
    targets.push({ id, el });
  });
  targets.sort((a, b) => {
    return a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
  });

  let activeIndex = -1;
  let pagerIndex = -2;

  function makePagerLink(link, kind) {
    const a = document.createElement('a');
    a.className = 'pager-link ' + kind;
    a.href = link.getAttribute('href');
    const label = document.createElement('span');
    label.className = 'pager-label';
    label.textContent = kind === 'prev' ? 'Sebelumnya' : 'Berikutnya';
    const title = document.createElement('span');
    title.className = 'pager-title';
    title.textContent = link.textContent.trim();
    a.append(label, title);
    return a;
  }

  function renderPager(index) {
    if (!pager || index === pagerIndex) return;
    pagerIndex = index;
    pager.innerHTML = '';
    const prev = navLinks[index - 1];
    const next = navLinks[index + 1];
    if (prev) pager.append(makePagerLink(prev, 'prev'));
    if (next) pager.append(makePagerLink(next, 'next'));
    pager.hidden = !pager.children.length;
  }

  function setActive(id, index) {
    if (index === activeIndex && navLinks.some(l => l.classList.contains('active') && decodeURIComponent((l.getAttribute('href') || '').slice(1)) === id)) return;
    activeIndex = index;
    navLinks.forEach(link => {
      const active = decodeURIComponent((link.getAttribute('href') || '').slice(1)) === id;
      link.classList.toggle('active', active);
      if (active) {
        const parentGroup = link.closest('.nav-group');
        if (parentGroup && !parentGroup.open) parentGroup.open = true;
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
    const currentLinkIndex = navLinks.findIndex(link => decodeURIComponent((link.getAttribute('href') || '').slice(1)) === id);
    renderPager(currentLinkIndex >= 0 ? currentLinkIndex : 0);
  }

  let ticking = false;

  function updateScrollUI() {
    ticking = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
    if (progressFill) progressFill.style.width = (ratio * 100).toFixed(2) + '%';

    if (backTop) backTop.classList.toggle('visible', scrollTop > 480);

    if (!targets.length) return;
    const headerHeight = header ? header.getBoundingClientRect().height : 64;
    const offset = headerHeight + 88;
    const atBottom = scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 4;

    let current = targets[0];
    for (const target of targets) {
      const rect = target.el.getBoundingClientRect();
      if (rect.top <= offset) current = target;
      else break;
    }
    if (atBottom) current = targets[targets.length - 1];

    const idx = navLinks.findIndex(link => decodeURIComponent((link.getAttribute('href') || '').slice(1)) === current.id);
    setActive(current.id, idx >= 0 ? idx : 0);
  }

  function requestScrollUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  window.addEventListener('load', requestScrollUpdate);

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const brand = $('.brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  /* ---------- Screenshot lightbox ---------- */
  const figures = $$('figure.shot');
  let lastLightboxFocus = null;

  function openLightbox(figure) {
    const img = $('img', figure);
    if (!img) return;
    lastLightboxFocus = figure;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt || '';
    const caption = $('figcaption', figure);
    lightboxCaption.textContent = caption ? caption.textContent.trim() : '';
    lightboxCaption.hidden = !lightboxCaption.textContent;
    lightbox.hidden = false;
    body.classList.add('lightbox-open');
    lightboxClose.focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    body.classList.remove('lightbox-open');
    if (lastLightboxFocus && typeof lastLightboxFocus.focus === 'function') {
      lastLightboxFocus.focus({ preventScroll: true });
    }
    lastLightboxFocus = null;
  }

  figures.forEach(figure => {
    figure.addEventListener('click', () => openLightbox(figure));
    figure.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(figure);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (!lightbox.hidden) closeLightbox();
    else if (sidebar.classList.contains('open')) closeNav(true);
  });

  /* ---------- Initial state ---------- */
  updateScrollUI();
})();
