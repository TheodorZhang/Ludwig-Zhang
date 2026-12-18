/* Lugwig Zhang — Academic Homepage
   Interactions: scroll-spy nav, mobile drawer, reveal on scroll,
   scroll progress bar, copy-to-clipboard, dynamic year. */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;

  /* ---------- Current year ---------- */
  var year = String(new Date().getFullYear());
  ['year', 'year-bottom'].forEach(function (id) {
    var el = doc.getElementById(id);
    if (el) el.textContent = year;
  });

  /* ---------- Mobile drawer ---------- */
  var menuBtn = doc.querySelector('.menu-btn');
  var sidebar = doc.getElementById('sidebar');
  var overlay = doc.createElement('div');
  overlay.className = 'nav-overlay';
  body.appendChild(overlay);

  function setMenu(open) {
    body.classList.toggle('nav-open', open);
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      var use = menuBtn.querySelector('use');
      if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
    }
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(!body.classList.contains('nav-open'));
    });
  }
  overlay.addEventListener('click', function () { setMenu(false); });

  /* Close drawer after choosing a section on mobile */
  doc.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.matchMedia('(max-width: 920px)').matches) setMenu(false);
    });
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) setMenu(false);
  });

  /* ---------- Scroll-spy ---------- */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.nav-link'));
  var sections = navLinks
    .map(function (l) { return doc.querySelector(l.getAttribute('href')); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (l) {
      var on = l.getAttribute('href') === '#' + id;
      l.classList.toggle('active', on);
      if (on) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    });
  }

  function updateSpy() {
    if (!sections.length) return;
    var line = window.innerHeight * 0.35;
    var current = sections[0].id;
    for (var i = 0; i < sections.length; i++) {
      var top = sections[i].getBoundingClientRect().top;
      if (top <= line) current = sections[i].id;
    }
    /* at the very bottom the last section wins even if its heading is below the line */
    if (window.innerHeight + window.scrollY >= doc.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1].id;
    }
    setActive(current);
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          obs.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Scroll progress bar + scroll-spy ---------- */
  var bar = doc.querySelector('.scroll-progress');
  var ticking = false;
  function onScrollFrame() {
    ticking = false;
    if (bar) {
      var max = doc.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.width = (pct * 100).toFixed(2) + '%';
    }
    updateSpy();
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScrollFrame); }
  }, { passive: true });
  window.addEventListener('resize', onScrollFrame);
  onScrollFrame();

  /* ---------- Copy email ---------- */
  doc.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy') || '';
      var done = function () {
        btn.classList.add('copied');
        var label = btn.querySelector('span');
        var use = btn.querySelector('use');
        if (label) label.textContent = 'Copied';
        if (use) use.setAttribute('href', '#i-check');
        window.setTimeout(function () {
          btn.classList.remove('copied');
          if (label) label.textContent = 'Copy';
          if (use) use.setAttribute('href', '#i-copy');
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  });

  function fallbackCopy(text, cb) {
    var ta = doc.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    body.appendChild(ta);
    ta.select();
    try { doc.execCommand('copy'); cb(); } catch (e) { /* ignore */ }
    body.removeChild(ta);
  }
})();
