/* Neiro Agency: portada. El chat de ejemplo se escribe solo al cargar (sin scroll largo). Los avisos entran después.
   Con "menos movimiento" o sin JS, todo queda visible y quieto. */
(function () {
  'use strict';
  var root = document.querySelector('.nh');
  if (!root) return;
  var items = [].slice.call(root.querySelectorAll('[data-t]'));
  if (!items.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { return; }

  root.classList.add('nh-js');

  // Profundidad suave: los planos se mueven distinto al bajar un poco (solo la primera pantalla).
  var ticking = false;
  function paint() {
    ticking = false;
    var p = Math.min(1, Math.max(0, window.pageYOffset / Math.max(1, window.innerHeight)));
    root.style.setProperty('--hp', p.toFixed(4));
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
  paint();

  var started = false;
  function play() {
    if (started) return;
    started = true;
    items.forEach(function (el) {
      setTimeout(function () { el.classList.add('is-on'); }, parseInt(el.getAttribute('data-t'), 10) || 0);
    });
  }
  // arranca cuando el preloader ya terminó y el teléfono se ve
  function whenReady() {
    if (document.body.classList.contains('is-loading')) { setTimeout(whenReady, 250); return; }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); play(); } }, { threshold: 0.25 });
      io.observe(root.querySelector('.nh-phone'));
    } else { play(); }
  }
  setTimeout(whenReady, 600);
})();
