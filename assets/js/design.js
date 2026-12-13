(() => {
  const toggle = document.querySelector('.gov-toggle');
  const nav = document.querySelector('.gov-nav');

  function closeMenu() {
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open menu');
    nav?.classList.remove('expanded');
  }

  function closeDropdowns(except) {
    document.querySelectorAll('.gov-nav details[open]').forEach(d => {
      if (d !== except) d.open = false;
    });
  }

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav?.classList.toggle('expanded', open);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeMenu();
      closeDropdowns(null);
      toggle?.focus();
    } else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (tag !== 'input' && tag !== 'textarea' && tag !== 'select' && !document.activeElement?.isContentEditable) {
        const searchInput = document.querySelector('#blog-search') || document.querySelector('#header-search');
        if (searchInput && searchInput.offsetParent !== null) {
          e.preventDefault();
          searchInput.focus();
        }
      }
    }
  });

  // Compact sticky header on scroll
  const headerEl = document.querySelector('.gov-header');
  if (headerEl) {
    function onScrollHeader() {
      headerEl.classList.toggle('is-scrolled', window.scrollY > 48);
    }
    window.addEventListener('scroll', onScrollHeader, { passive: true });
    onScrollHeader();
  }

  // Close open desktop dropdowns when clicking outside
  document.addEventListener('click', e => {
    if (!e.target.closest('.gov-nav details')) closeDropdowns(null);
  });

  document.querySelectorAll('.gov-nav details').forEach(d => {
    d.addEventListener('toggle', () => {
      if (d.open) closeDropdowns(d);
    });
  });

  // Mark active navigation link
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/index.html';
  document.querySelectorAll('.gov-nav a').forEach(a => {
    try {
      const linkPath = new URL(a.getAttribute('href'), window.location.href).pathname.replace(/\/$/, '') || '/index.html';
      if (linkPath === currentPath) a.setAttribute('aria-current', 'page');
    } catch {}
  });

  // Responsive TOC open/closed state
  const toc = document.querySelector('.guide-toc');
  const media = matchMedia('(max-width: 760px)');
  function resize() {
    if (toc) toc.open = !media.matches;
    if (!media.matches) closeMenu();
  }
  resize();
  media.addEventListener('change', resize);

  // Active section highlight in static article TOC
  if (toc) {
    const links = Array.from(toc.querySelectorAll('nav a[href^="#"]'));
    const headings = links
      .map(l => document.getElementById(l.getAttribute('href').slice(1)))
      .filter(Boolean);
    if (headings.length && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id));
          }
        });
      }, { rootMargin: '-18% 0px -72% 0px' });
      headings.forEach(h => obs.observe(h));
    }
  }

  // Subtle reading progress bar on guide pages
  const guideArticle = document.querySelector('.guide-content');
  if (guideArticle && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const bar = document.createElement('div');
    bar.className = 'reading-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.prepend(bar);
    function updateProgress() {
      const rect = guideArticle.getBoundingClientRect();
      const total = Math.max(1, guideArticle.offsetHeight - window.innerHeight * 0.6);
      const passed = Math.min(total, Math.max(0, -rect.top + 120));
      bar.style.width = ((passed / total) * 100).toFixed(1) + '%';
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // Hide back-to-top button whenever the footer or trust CTA is visible so it never overlaps text
  const footerOrCta = document.querySelectorAll('.gov-footer, .home-trust-cta');
  if (footerOrCta.length && 'IntersectionObserver' in window) {
    const visibleBlocks = new Set();
    const footerObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visibleBlocks.add(entry.target);
        else visibleBlocks.delete(entry.target);
      });
      const btt = document.querySelector('.back-to-top');
      if (btt) btt.classList.toggle('is-hidden-near-footer', visibleBlocks.size > 0);
    }, { threshold: 0.05 });
    footerOrCta.forEach(el => footerObs.observe(el));
  }
})();
