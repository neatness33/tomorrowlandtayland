/* Tomorrowland Tayland – küçük yardımcı scriptler (menü, geri sayım, animasyonlar) */
(function () {
  // ---- Mobil menü ----
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    };
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  // ---- Geri sayım ----
  var cd = document.querySelector('[data-countdown]');
  if (cd) {
    var start = new Date(cd.getAttribute('data-start')).getTime();
    var end = new Date(cd.getAttribute('data-end')).getTime();
    var label = cd.querySelector('.countdown-label');
    var grid = cd.querySelector('.countdown-grid');
    var out = {
      d: cd.querySelector('[data-d]'), h: cd.querySelector('[data-h]'),
      m: cd.querySelector('[data-m]'), s: cd.querySelector('[data-s]')
    };
    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };
    var timer;
    var tick = function () {
      var now = Date.now();
      if (now >= start) {
        clearInterval(timer);
        grid.hidden = true;
        label.hidden = true;
        var msg = document.createElement('div');
        msg.className = 'countdown-live';
        msg.textContent = now < end
          ? '🎉 Festival başladı! Grupta buluşuyoruz.'
          : '✨ Önümüzdeki yıllar için de gruptayız – katılmayı unutma!';
        cd.appendChild(msg);
        return;
      }
      var t = Math.floor((start - now) / 1000);
      out.d.textContent = Math.floor(t / 86400);
      out.h.textContent = pad(Math.floor(t % 86400 / 3600));
      out.m.textContent = pad(Math.floor(t % 3600 / 60));
      out.s.textContent = pad(t % 60);
    };
    tick();
    timer = setInterval(tick, 1000);
  }

  // ---- Masaüstü yüzen WhatsApp butonu (biraz kaydırınca görünür) ----
  var fab = document.querySelector('.wa-float');
  if (fab) {
    var onScroll = function () { fab.classList.toggle('show', window.scrollY > 380); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---- Kaydırınca beliren bölümler ----
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -60px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // ---- Yıl ----
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
