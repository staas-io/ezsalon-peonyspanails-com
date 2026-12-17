(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Off-canvas menu
  var canvas = $('.offcanvas__area');
  var overlay = $('.body-overlay');
  function toggleCanvas(open) {
    if (!canvas) return;
    canvas.classList.toggle('is-open', open);
    if (overlay) overlay.classList.toggle('is-open', open);
  }
  $$('.tp-offcanvas-open-btn').forEach(function (b) { b.addEventListener('click', function () { toggleCanvas(true); }); });
  $$('.offcanvas-close-btn').forEach(function (b) { b.addEventListener('click', function () { toggleCanvas(false); }); });
  if (overlay) overlay.addEventListener('click', function () { toggleCanvas(false); $$('.tp-search-area').forEach(function (a) { a.classList.remove('is-open'); }); });

  // Search overlay
  var search = $('.tp-search-area');
  $$('.tp-search-open-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!search) return;
      search.classList.add('is-open');
      if (overlay) overlay.classList.add('is-open');
      var i = $('input[type=search]', search); if (i) i.focus();
    });
  });
  $$('.tp-search-close-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      if (search) search.classList.remove('is-open');
      if (overlay) overlay.classList.remove('is-open');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    toggleCanvas(false);
    if (search) search.classList.remove('is-open');
    if (overlay) overlay.classList.remove('is-open');
  });

  // Sticky header + back to top
  var header = $('#header-sticky');
  var toTop = $('.back-to-top-wrapper');
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle('is-stuck', y > 120);
    if (toTop) toTop.classList.toggle('is-visible', y > 300);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  var btt = $('#back_to_top');
  if (btt) btt.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // Cookie notice
  var notice = $('.js-site-notice');
  var KEY = 'peony_cookie_consent';
  try { if (notice && localStorage.getItem(KEY)) notice.style.display = 'none'; } catch (e) {}
  var agree = $('.js-site-notice-agree');
  if (agree) agree.addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
    notice.style.display = 'none';
  });

  // Hero slider (fade, auto-advance)
  $$('.tp-slider-active-3').forEach(function (slider) {
    var items = $$('.owl-item', slider);
    if (items.length < 2) return;
    var dots = $$('.owl-dot', slider);
    var cur = 0, timer;
    function go(n) {
      cur = (n + items.length) % items.length;
      items.forEach(function (it, i) { it.classList.toggle('active', i === cur); });
      dots.forEach(function (d, i) { d.classList.toggle('active', i === cur); });
    }
    function auto() { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 5000); }
    var prev = $('.owl-prev', slider), next = $('.owl-next', slider);
    if (prev) prev.addEventListener('click', function () { go(cur - 1); auto(); });
    if (next) next.addEventListener('click', function () { go(cur + 1); auto(); });
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); auto(); }); });
    go(0); auto();
  });

  // Image zoom
  var full = $('#full-image');
  $$('img[style*="zoom-in"]').forEach(function (img) {
    img.addEventListener('click', function () {
      if (!full) return;
      full.src = img.src;
      var box = full.closest('[id]') && full.parentElement;
      if (box) box.style.display = 'flex';
    });
  });
})();
