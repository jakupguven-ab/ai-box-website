/* "Den gör jobbet": a short film of the AI working in the firm's own programs, and asking first.
   Plays once when it comes into view; the replay button runs it again, and a click on one of the four steps
   jumps straight to that step and plays on from there. */
(function () {
  [].forEach.call(document.querySelectorAll('[data-work]'), function (el) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var typed = el.querySelector('[data-type]'), full = typed ? typed.getAttribute('data-type') : '';
    /* data-type-step="3": the mail is typed at the third step (the /redovisning/ order: read, find, write) */
    var tStep = el.getAttribute('data-type-step') === '3' ? 3 : 2;
    var timers = [];
    function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
    function stage(n) { el.setAttribute('data-step', n); }
    function type(ms) {
      var i = 0, n = full.length, dt = ms / n;
      (function tick() { typed.textContent = full.slice(0, i); if (i++ <= n) timers.push(setTimeout(tick, dt)); })();
    }
    /* the film as a list of steps: when each starts (ms from the start of the film) */
    var late = tStep === 3, d = late ? 1300 : 0;
    var T = [0, 0, 1500, 4700, 6600 + d, 8800 + d];
    function play(from) {
      from = from || 1;
      timers.forEach(clearTimeout); timers = [];
      if (typed) typed.textContent = from > tStep ? full : '';
      if (reduce) { stage(from === 1 ? 5 : from); if (typed) typed.textContent = full; return; }
      var t0 = T[from];
      for (var n = from; n <= 5; n++) (function (n) {
        at(T[n] - t0, function () { stage(n); if (n === tStep && typed) type(2600); });
      })(n);
    }
    var done = false;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { if (es[0].isIntersecting && !done) { done = true; play(1); } }, { threshold: .45 }).observe(el);
    else play(1);
    var r = el.querySelector('.replay'); if (r) r.addEventListener('click', function () { done = true; play(1); });
    [].forEach.call(el.querySelectorAll('.steps li'), function (li, i) {
      li.setAttribute('role', 'button'); li.setAttribute('tabindex', '0');
      var go = function () { done = true; play(i + 1); };
      li.addEventListener('click', go);
      li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
  });
  /* reveal-on-scroll for ordinary sections */
  var rv = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) { [].forEach.call(rv, function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
  [].forEach.call(rv, function (e) { io.observe(e); });
  /* header: solid after the hero, mobile menu */
  var top = document.querySelector('.top');
  if (top) {
    var solid = function () { top.classList.toggle('solid', window.scrollY > 40 || !document.querySelector('.hero:not(.sub)')); };
    window.addEventListener('scroll', solid, { passive: true }); solid();
    var b = top.querySelector('.menu-b');
    if (b) b.addEventListener('click', function () { var o = top.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
  }
})();
