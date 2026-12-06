/**
 * Aurelia - Main shared script
 * Handles navigation, favorites storage, utilities, toasts, and shared UI behaviors.
 */
const STORAGE_KEYS = { favorites: 'aurelia_favorites', trips: 'aurelia_trips' };

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) { return fallback; }
}
function saveToStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
}

function getFavorites() { return loadFromStorage(STORAGE_KEYS.favorites, []); }
function isFavorite(id) { return getFavorites().includes(id); }
function toggleFavorite(id) {
  const favs = getFavorites();
  const index = favs.indexOf(id);
  if (index > -1) { favs.splice(index, 1); saveToStorage(STORAGE_KEYS.favorites, favs); return false; }
  favs.push(id); saveToStorage(STORAGE_KEYS.favorites, favs); return true;
}
function removeFavorite(id) { saveToStorage(STORAGE_KEYS.favorites, getFavorites().filter(f => f !== id)); }

function getTrips() { return loadFromStorage(STORAGE_KEYS.trips, []); }
function saveTrips(trips) { saveToStorage(STORAGE_KEYS.trips, trips); }
function generateId(prefix = 'id') { return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8); }

function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="toast-message">${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 2800);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str == null ? '' : String(str);
  return div.innerHTML;
}
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}
function getQueryParam(name) { return new URLSearchParams(window.location.search).get(name); }
function debounce(fn, delay = 300) { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); }; }

function createDestinationCard(destination, options = {}) {
  const { showRemove = false, onRemove = null } = options;
  const fav = isFavorite(destination.id);
  const card = document.createElement('article');
  card.className = 'destination-card';
  card.dataset.id = destination.id;
  card.innerHTML = `
    <div class="card-media">
      <a href="destination.html?id=${encodeURIComponent(destination.id)}" class="card-image-link" aria-label="View ${escapeHtml(destination.name)} details">
        <img src="${escapeHtml(destination.image)}" alt="${escapeHtml(destination.name)}, ${escapeHtml(destination.country)}" loading="lazy">
      </a>
      <span class="card-category">${escapeHtml(destination.category)}</span>
      <button class="favorite-btn ${fav ? 'active' : ''}" aria-label="${fav ? 'Remove from favorites' : 'Save to favorites'}" aria-pressed="${fav ? 'true' : 'false'}" data-id="${escapeHtml(destination.id)}">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="${fav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <span class="card-country"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" style="vertical-align:-2px;margin-right:4px;"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>${escapeHtml(destination.country)}</span>
        <span class="card-continent">${escapeHtml(destination.continent)}</span>
      </div>
      <h3 class="card-title"><a href="destination.html?id=${encodeURIComponent(destination.id)}">${escapeHtml(destination.name)}</a></h3>
      <p class="card-description">${escapeHtml(destination.shortDescription)}</p>
      <div class="card-footer">
        <a class="btn-link" href="destination.html?id=${encodeURIComponent(destination.id)}">View Details <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
        ${showRemove ? `<button class="btn-remove-fav" data-remove-id="${escapeHtml(destination.id)}">Remove</button>` : ''}
      </div>
    </div>`;

  const favBtn = card.querySelector('.favorite-btn');
  favBtn.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    const nowFav = toggleFavorite(destination.id);
    favBtn.classList.toggle('active', nowFav);
    favBtn.setAttribute('aria-pressed', String(nowFav));
    favBtn.setAttribute('aria-label', nowFav ? 'Remove from favorites' : 'Save to favorites');
    const svg = favBtn.querySelector('svg');
    if (svg) svg.setAttribute('fill', nowFav ? 'currentColor' : 'none');
    showToast(nowFav ? `${destination.name} saved to favorites` : `${destination.name} removed from favorites`, nowFav ? 'success' : 'info');
    document.querySelectorAll(`.favorite-btn[data-id="${CSS.escape(destination.id)}"]`).forEach(btn => {
      if (btn === favBtn) return;
      btn.classList.toggle('active', nowFav);
      btn.setAttribute('aria-pressed', String(nowFav));
      const s = btn.querySelector('svg'); if (s) s.setAttribute('fill', nowFav ? 'currentColor' : 'none');
    });
    if (showRemove && !nowFav && typeof onRemove === 'function') onRemove(destination.id);
  });

  const removeBtn = card.querySelector('.btn-remove-fav');
  if (removeBtn) {
    removeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      removeFavorite(destination.id);
      showToast(`${destination.name} removed from favorites`, 'info');
      if (typeof onRemove === 'function') onRemove(destination.id);
    });
  }
  return card;
}

function initNavigation() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.classList.toggle('nav-open', isOpen);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); document.body.classList.remove('nav-open');
    }));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); document.body.classList.remove('nav-open'); toggle.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) { nav.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); document.body.classList.remove('nav-open'); }
    });
  }
  function handleScroll() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add('scrolled'); else header.classList.remove('scrolled');
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a[data-page]').forEach(link => {
    if (link.getAttribute('data-page') === currentPage) { link.classList.add('active'); link.setAttribute('aria-current', 'page'); }
  });
}

function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  const emailInput = form.querySelector('input[type="email"]');
  const feedback = form.querySelector('.form-feedback');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) { showFormFeedback(feedback, 'Please enter your email address.', 'error'); emailInput.focus(); return; }
    if (!pattern.test(email)) { showFormFeedback(feedback, 'Please enter a valid email address.', 'error'); emailInput.focus(); return; }
    const subscribers = loadFromStorage('aurelia_newsletter', []);
    if (subscribers.includes(email.toLowerCase())) { showFormFeedback(feedback, 'You are already subscribed. Welcome back!', 'info'); form.reset(); return; }
    subscribers.push(email.toLowerCase());
    saveToStorage('aurelia_newsletter', subscribers);
    showFormFeedback(feedback, 'Thank you for subscribing. Your next adventure awaits.', 'success');
    showToast('Successfully subscribed to the newsletter!', 'success');
    form.reset();
  });
}
function showFormFeedback(el, message, type) { if (!el) return; el.textContent = message; el.className = `form-feedback ${type}`; }

function initRevealAnimations() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;
  if (!('IntersectionObserver' in window)) { elements.forEach(el => el.classList.add('visible')); return; }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  elements.forEach(el => observer.observe(el));
}

function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      }
    });
  });
}

function initFooterYear() { const el = document.getElementById('footer-year'); if (el) el.textContent = new Date().getFullYear(); }

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initNewsletter();
  initRevealAnimations();
  initSmoothAnchors();
  initFooterYear();
});
