(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('#theme-toggle');
  const menu = document.querySelector('.menu');
  const links = document.querySelector('#nav-links');
  const header = document.querySelector('.header');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  // ---- Theme (light by default; remembers the visitor's choice) ----
  function applyTheme(value) {
    root.dataset.theme = value;
    toggle.setAttribute('aria-label', 'Switch to ' + (value === 'dark' ? 'light' : 'dark') + ' mode');
    metaTheme.content = value === 'dark' ? '#0b0d12' : '#ffffff';
  }
  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch (_) {}
  });

  // ---- Mobile menu ----
  function closeMenu() {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open menu');
  }
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  // ---- Header border on scroll ----
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- Active nav link + reveal on scroll ----
  if ('IntersectionObserver' in window) {
    const navMap = new Map();
    links.querySelectorAll('a[href^="#"]').forEach(a => navMap.set(a.getAttribute('href').slice(1), a));
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navMap.forEach(a => a.classList.remove('active'));
        const link = navMap.get(entry.target.id);
        if (link && !link.classList.contains('nav-cta')) link.classList.add('active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('in'); reveal.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.section').forEach(el => { el.classList.add('reveal'); reveal.observe(el); });
  }

  document.querySelector('#year').textContent = new Date().getFullYear();
})();
