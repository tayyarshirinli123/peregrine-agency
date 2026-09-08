/* ==========================================================================
   peregrine agency — interaction layer
   Deliberately small. Motion exists in three places only, and each one
   reports something true: reading position, menu state, form state.
   ========================================================================== */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Reading position, drawn as the header's redline. ---------------------- */
  var head = $('.head');
  if (head) {
    var onScroll = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      head.style.setProperty('--p', h > 0 ? Math.min(1, window.pageYOffset / h).toFixed(4) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* Menu. ----------------------------------------------------------------- */
  var open = $('[data-menu-open]'), panel = $('.menu');
  if (open && panel) {
    var toggle = function (state) {
      document.body.classList.toggle('is-menu', state);
      document.body.classList.toggle('is-locked', state);
      open.setAttribute('aria-expanded', String(state));
      if (state) { var f = $('a', panel); if (f) f.focus(); } else { open.focus(); }
    };
    open.addEventListener('click', function () { toggle(true); });
    $$('[data-menu-close], .menu a').forEach(function (el) {
      el.addEventListener('click', function () { toggle(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('is-menu')) toggle(false);
    });
  }

  /* Contact form — no backend, so hand the message to the mail client. ----- */
  var form = $('[data-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var body = [
        'Ad: ' + (d.get('name') || ''),
        'Şirkət: ' + (d.get('company') || ''),
        'E-poçt: ' + (d.get('email') || ''),
        'Telefon: ' + (d.get('phone') || ''),
        'Xidmət: ' + (d.get('service') || ''),
        '', (d.get('message') || '')
      ].join('\n');
      window.location.href = 'mailto:' + form.getAttribute('data-form')
        + '?subject=' + encodeURIComponent('Sayt müraciəti — ' + (d.get('company') || d.get('name') || ''))
        + '&body=' + encodeURIComponent(body);
      var note = $('[data-form-note]');
      if (note) note.hidden = false;
    });
  }

  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
