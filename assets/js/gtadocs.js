// DisDev GTA Docs interface script, loaded with defer (never blocks the first paint).
// Parts: copy buttons, theme toggle, back-to-top, instant navigation (prefetch on hover), picture lightbox.
// Texts come from window.GTADOCS, set in _includes/head_custom.html from _data/i18n/<lang>.yml.
(function () {
  'use strict';
  var T = window.GTADOCS || {};
  var reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- copy, theme toggle, back to top (one delegated click listener) ----------
  document.addEventListener('click', function (e) {
    var copy = e.target.closest('.vcopy');
    if (copy) { copyValue(copy); return; }
    var chip = e.target.closest('.dd-chip');
    if (chip) { pickChip(chip); return; }
    var more = e.target.closest('.dd-all');
    if (more) { toggleAll(more); return; }
    var pin = e.target.closest('.dd-pin');
    if (pin) { toggleMap(pin); return; }
    if (e.target.closest('.theme-toggle')) { toggleTheme(); return; }
    if (e.target.closest('.to-top')) window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  // IPL pages: filter chips, live search and `Show all` of the sections (.dd-browse). Cards are hidden with the hidden attribute.
  document.addEventListener('input', function (e) {
    if (e.target.classList && e.target.classList.contains('dd-search')) applyBrowse(e.target.closest('.dd-browse') || document.querySelector('.dd-browse'));
  });
  function pickChip(chip) {
    var box = document.querySelector('.dd-browse');
    chip.parentNode.querySelectorAll('.dd-chip').forEach(function (c) { c.classList.toggle('is-on', c === chip); });
    applyBrowse(box);
  }
  function toggleAll(button) {
    var sec = button.closest('.dd-sec'), all = sec.classList.toggle('is-all');
    button.textContent = all ? button.getAttribute('data-less') : button.getAttribute('data-more');
  }
  function applyBrowse(box) {
    if (!box) return;
    var input = document.querySelector('.dd-search'), q = input ? input.value.trim().toLowerCase() : '';
    var on = document.querySelector('.dd-chip.is-on'), kind = on ? on.getAttribute('data-k') : 'all';
    var shown = 0;
    box.classList.toggle('is-filtering', q !== '' || kind !== 'all');
    box.querySelectorAll('.dd-sec').forEach(function (sec) {
      var n = 0, inKind = kind === 'all' || sec.getAttribute('data-k') === kind;
      sec.querySelectorAll('.vcard').forEach(function (card) {
        if (card._t === undefined) card._t = card.textContent.toLowerCase();
        var ok = inKind && (q === '' || card._t.indexOf(q) !== -1);
        card.hidden = !ok;
        if (ok) n++;
      });
      sec.hidden = n === 0;
      sec.querySelector('.dd-count').textContent = n;
      shown += n;
    });
    var empty = box.querySelector('.dd-empty');
    if (empty) empty.hidden = shown > 0;
  }

  // Mini map of the places tables: the pin button shows or hides the map (its picture loads on first show).
  function toggleMap(button) {
    var card = button.closest('.vcard'), map = card.querySelector('.dd-map'), open = map.hidden;
    map.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }

  function copyValue(button) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(button.getAttribute('data-copy')).then(function () {
      button.classList.add('is-copied');
      clearTimeout(button._t);
      button._t = setTimeout(function () { button.classList.remove('is-copied'); }, 1500);
    });
  }

  // Same theme switch as DisDev Item Images: class on <html>, colour schemes dd-dark / dd-light, key "dd-theme".
  function toggleTheme() {
    var root = document.documentElement;
    var light = !root.classList.contains('theme-light');
    root.classList.toggle('theme-light', light);
    window.jtd.setTheme(light ? 'dd-light' : 'dd-dark');
    try { localStorage.setItem('dd-theme', light ? 'light' : 'dark'); } catch (err) {}
    updateToggleLabel();
  }

  // The toggle's label names the theme it switches to.
  function updateToggleLabel() {
    var button = document.querySelector('.theme-toggle');
    if (!button) return;
    var light = document.documentElement.classList.contains('theme-light');
    var label = button.getAttribute(light ? 'data-to-dark' : 'data-to-light');
    button.setAttribute('aria-pressed', String(light));
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
  }
  updateToggleLabel();

  var toTop = document.querySelector('.to-top');
  if (toTop) {
    var updateTop = function () { toTop.hidden = window.scrollY < window.innerHeight * 0.9; };
    window.addEventListener('scroll', updateTop, { passive: true });
    updateTop();
  }

  // ---------- instant navigation: prefetch a page when the pointer rests on its link ----------
  var prefetched = {};
  var hoverTimer;
  function prefetch(link) {
    if (!link || !link.href || link.target === '_blank' || link.origin !== location.origin) return;
    var url = link.href.split('#')[0];
    if (prefetched[url] || url === location.href.split('#')[0]) return;
    prefetched[url] = true;
    var hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.href = url;
    document.head.appendChild(hint);
  }
  document.addEventListener('mouseover', function (e) {
    var link = e.target.closest('a[href]');
    clearTimeout(hoverTimer);
    if (link) hoverTimer = setTimeout(function () { prefetch(link); }, 65);
  }, { passive: true });
  document.addEventListener('touchstart', function (e) { prefetch(e.target.closest('a[href]')); }, { passive: true });

  // ---------- lightbox: pictures of vehicles, weapons, heists, logos ----------
  var ZOOMABLE = '.vcard .vpic img, .weapon-head img, .main-content .dd-logo--lg img';
  var pictures = [], box, current = 0, lastFocus = null;

  // Collects the zoomable pictures of the page; cards hidden by a filter are skipped. Pages that draw or filter cards
  // after the load (the All vehicles page) call window.GTADOCS_PICTURES() again; a picture is only wired once.
  function collect() {
    pictures = Array.prototype.filter.call(document.querySelectorAll(ZOOMABLE), function (img) { var c = img.closest('.vcard'); return !c || !c.hidden; });
    pictures.forEach(function (img) {
      var target = img.closest('.vpic') || img;
      if (target._zoom) return;
      target._zoom = true;
      target.classList.add('lb-zoomable');
      target.setAttribute('tabindex', '0');
      target.setAttribute('role', 'button');
      target.setAttribute('aria-label', (T.lbOpen || 'Enlarge picture') + ': ' + (img.alt || ''));
      var openThis = function () { var i = pictures.indexOf(img); if (i !== -1) open(i); };
      target.addEventListener('click', function (e) { if (e.target.closest('a')) return; e.preventDefault(); openThis(); });
      target.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openThis(); } });
    });
    if (box) box.classList.toggle('lb--single', pictures.length < 2);
  }
  window.GTADOCS_PICTURES = collect;
  collect();

  function buildBox() {
    box = document.createElement('div');
    box.className = 'lb';
    box.hidden = true;
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'lb-title');
    box.innerHTML =
      '<div class="lb-backdrop" data-close></div>' +
      '<div class="lb-panel">' +
        '<button type="button" class="lb-btn lb-close" data-close aria-label="' + (T.lbClose || 'Close') + '"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
        '<div class="lb-media"><img alt="">' +
          '<button type="button" class="lb-btn lb-prev" aria-label="' + (T.lbPrev || 'Previous') + '"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
          '<button type="button" class="lb-btn lb-next" aria-label="' + (T.lbNext || 'Next') + '"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '</div>' +
        '<div class="lb-info"><h2 id="lb-title" class="lb-title"></h2><div class="lb-sub"></div><div class="lb-fields"></div><p class="lb-credit"></p></div>' +
      '</div>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) close();
      else if (e.target.closest('.lb-prev')) show(current - 1);
      else if (e.target.closest('.lb-next')) show(current + 1);
    });
    box.addEventListener('keydown', onKey);
    if (pictures.length < 2) box.classList.add('lb--single');
  }

  // Source credit from the picture's host: everything linked is Rockstar Games material.
  function credit(src) {
    if (/fivem\.net/.test(src)) return (T.lbImage || 'Picture') + ': FiveM documentation (Cfx.re) – © Rockstar Games';
    if (/wikia\.nocookie\.net|fandom\.com/.test(src)) return (T.lbImage || 'Picture') + ': GTA Wiki (Fandom) – © Rockstar Games';
    return '';
  }

  function show(i) {
    current = (i + pictures.length) % pictures.length;
    var img = pictures[current];
    var card = img.closest('.vcard');
    var name = card && card.querySelector('.vname');
    var sub = card && card.querySelector('.vsub');
    var fields = card ? card.querySelector('.vfields') : document.querySelector('.main-content .dd-facts');
    var big = box.querySelector('.lb-media img');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    box.querySelector('.lb-media').classList.toggle('is-logo', !!img.closest('.dd-logo'));
    box.querySelector('.lb-title').textContent = name ? name.textContent : (img.alt || document.title);
    box.querySelector('.lb-sub').textContent = sub ? sub.textContent : '';
    var slot = box.querySelector('.lb-fields');
    slot.innerHTML = '';
    if (fields) {
      var copyOfFields = fields.cloneNode(true);
      copyOfFields.classList.add('vfields--wide');
      slot.appendChild(copyOfFields);
    }
    box.querySelector('.lb-credit').textContent = credit(big.src);
  }

  function open(i) {
    if (!box) buildBox();
    lastFocus = document.activeElement;
    show(i);
    // Lock the page behind without moving it (the scrollbar's width is kept as padding).
    var bar = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.classList.add('lb-open', 'lightbox-open');
    if (bar > 0) document.documentElement.style.paddingRight = bar + 'px';
    box.hidden = false;
    box.querySelector('.lb-close').focus();
  }

  function close() {
    box.hidden = true;
    document.documentElement.classList.remove('lb-open', 'lightbox-open');
    document.documentElement.style.paddingRight = '';
    if (lastFocus) lastFocus.focus();
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); return; }
    if (e.key !== 'Tab') return;
    // Focus trap: Tab cycles inside the dialog.
    var items = Array.prototype.filter.call(box.querySelectorAll('button, a[href], [tabindex="0"]'), function (el) { return el.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
})();
