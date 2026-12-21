(() => {
  'use strict';

  // Add the restaurant's number: country code + number, digits only (92XXXXXXXXXX).
  const CONFIG = Object.freeze({ whatsappNumber: '' });

  const select = (query) => document.querySelector(query);
  const selectAll = (query) => [...document.querySelectorAll(query)];

  function setupNavigation() {
    const toggle = select('.menu-toggle');
    const nav = select('#nav');
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function setupFilters() {
    const group = select('.filters');
    const buttons = selectAll('[data-filter]');
    const cards = selectAll('.card');
    group.hidden = false;
    group.addEventListener('click', (event) => {
      const active = event.target.closest('[data-filter]');
      if (!active) return;
      const { filter } = active.dataset;
      buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === active)));
      cards.forEach((card) => {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
      });
      const count = cards.filter((card) => !card.hidden).length;
      select('#filter-status').textContent = `${count} items shown`;
    });
  }

  function setupCategories() {
    selectAll('[data-jump]').forEach((link) => {
      link.addEventListener('click', () => select(`[data-filter="${link.dataset.jump}"]`).click());
    });
  }

  function setupSlider() {
    const group = select('.thumbs');
    const photo = select('#dish-photo img');
    const parts = selectAll('.swap');
    const original = { src: photo.getAttribute('src'), srcset: photo.getAttribute('srcset'), alt: photo.alt };
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let latest = 0;
    group.hidden = false;
    group.addEventListener('click', async (event) => {
      const thumb = event.target.closest('.thumb');
      if (!thumb) return;
      const request = ++latest;
      const { image, name, price, text } = thumb.dataset;
      const isDefault = image === 'chicken-karahi';
      selectAll('.thumb').forEach((item) => item.setAttribute('aria-pressed', String(item === thumb)));
      parts.forEach((part) => part.classList.add('changing'));
      await new Promise((resolve) => setTimeout(resolve, calm.matches ? 0 : 220));
      if (request !== latest) return;
      if (isDefault) photo.setAttribute('srcset', original.srcset);
      else photo.removeAttribute('srcset');
      photo.src = isDefault ? original.src : `images/${image}.webp`;
      photo.alt = isDefault ? original.alt : name;
      try { await photo.decode(); } catch { /* the alt text remains if the image fails */ }
      if (request !== latest) return;
      select('#dish-name').textContent = name;
      select('#dish-text').textContent = text;
      select('#dish-price').textContent = price;
      Object.assign(select('#dish-order').dataset, { order: name, price });
      parts.forEach((part) => part.classList.remove('changing'));
    });
  }

  // On narrow screens the green shape ends just below the thumbnails.
  function fitBackground() {
    const copy = select('.feature-copy');
    const masthead = select('.masthead');
    const resize = () => masthead.style.setProperty('--narrow-blob', `${copy.getBoundingClientRect().bottom - masthead.getBoundingClientRect().top + 36}px`);
    new ResizeObserver(resize).observe(masthead);
  }

  function setupOrdering() {
    const number = CONFIG.whatsappNumber.replace(/\D/g, '');
    const isValid = /^[1-9]\d{9,14}$/.test(number);
    selectAll('[data-order]').forEach((button) => {
      button.addEventListener('click', () => {
        const { order, price } = button.dataset;
        const message = order
          ? `Assalam o Alaikum, I would like to order ${order} (${price}).`
          : 'Assalam o Alaikum, I would like to place an order.';
        if (isValid) {
          window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
          return;
        }
        select('#dialog-order').textContent = order ? `Selected: ${order}, ${price}` : '';
        select('#order-dialog').showModal();
      });
    });
  }

  document.documentElement.classList.add('js');
  setupNavigation();
  setupFilters();
  setupCategories();
  setupOrdering();
  setupSlider();
  fitBackground();
})();
