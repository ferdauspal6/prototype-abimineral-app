(function () {
  'use strict';
  const registry = window.FLOW_REGISTRY || [];
  const mount = document.getElementById('flowNav');
  if (!mount || !registry.length) return;

  const cleanPath = location.pathname.replace(/index\.html$/, '').replace(/\/+$/, '/');
  const landing = /\/flow\/$/.test(cleanPath) || /\/flow$/.test(cleanPath);
  const base = landing ? './' : '../';
  const active = registry.find(item => cleanPath.endsWith('/flow/' + item.id + '/')) || registry[0];

  mount.innerHTML = `
    <div class="flow-nav">
      <button class="flow-btn flow-nav-trigger" type="button" aria-expanded="false" aria-haspopup="true">
        <span class="flow-nav-dot" data-tone="${active.tone}"></span>
        <span class="flow-nav-current">${active.short}</span>
        <span class="flow-nav-caret" aria-hidden="true">▾</span>
      </button>
      <div class="flow-nav-menu" hidden>
        <div class="flow-nav-search">
          <input type="search" placeholder="Cari flow..." aria-label="Cari flow" autocomplete="off">
        </div>
        <div class="flow-nav-list"></div>
      </div>
    </div>
  `;

  const trigger = mount.querySelector('.flow-nav-trigger');
  const menu = mount.querySelector('.flow-nav-menu');
  const search = mount.querySelector('.flow-nav-search input');
  const list = mount.querySelector('.flow-nav-list');

  function itemMarkup(item) {
    return `
      <a class="flow-nav-item ${item.id === active.id ? 'active' : ''}" href="${base}${item.path}">
        <span class="flow-nav-dot" data-tone="${item.tone}"></span>
        <span class="flow-nav-copy">
          <b>${item.label}</b>
          <small>${item.description}</small>
        </span>
        <span class="flow-nav-badge">${item.badge || ''}</span>
      </a>
    `;
  }

  function render(query = '') {
    const q = query.trim().toLowerCase();
    const rows = registry.filter(item => !q || [item.label, item.short, item.badge].join(' ').toLowerCase().includes(q));
    list.innerHTML = rows.length ? rows.map(itemMarkup).join('') : '<div class="flow-nav-empty">Flow tidak ditemukan.</div>';
  }

  function open() {
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    render(search.value);
    requestAnimationFrame(() => search.focus());
  }

  function close() {
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
  }

  trigger.addEventListener('click', event => {
    event.stopPropagation();
    menu.hidden ? open() : close();
  });
  search.addEventListener('input', () => render(search.value));
  document.addEventListener('click', event => {
    if (!mount.contains(event.target)) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  });
  window.addEventListener('hashchange', () => close());
})();
