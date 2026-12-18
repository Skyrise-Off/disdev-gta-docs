// "All vehicles" page (gta-v/vehicles/all.html): draws every vehicle card from assets/data/vehicles-all.json,
// then filters them live (search, energy, class, brand, update). The address keeps the filters (?q=&energy=&class=&brand=&update=).
// Card markup = the catalogue cards (tools/build/lib/html.js, vehicleCard). Texts come from the page (.dd-vall-texts).
(function () {
  'use strict';
  var root = document.querySelector('.dd-vall');
  if (!root) return;
  var T = JSON.parse(root.querySelector('.dd-vall-texts').textContent);
  var ICONS = root.getAttribute('data-icons');
  var FUEL_ICON = { electric: 'bolt', petrol: 'gas-station' };
  var grid = root.querySelector('.dd-vgrid'), search = root.querySelector('.dd-vsearch');
  var countEl = root.querySelector('.dd-vcount'), resetBtn = root.querySelector('.dd-vreset'), empty = root.querySelector('.dd-empty');
  var selects = {};
  root.querySelectorAll('.dd-vsel').forEach(function (s) { selects[s.getAttribute('data-f')] = s; });
  var data, cards = [];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function icon(name) { return '<svg class="icon" aria-hidden="true" focusable="false"><use href="' + ICONS + '#' + name + '"></use></svg>'; }
  function row(label, html, title, cls) { return '<div' + (cls ? ' class="' + cls + '"' : '') + '><dt>' + label + '</dt><dd' + (title ? ' title="' + esc(title) + '"' : '') + '><span class="vval">' + html + '</span></dd></div>'; }
  function codeRow(label, value) {
    return '<div><dt>' + label + '</dt><dd title="' + esc(value) + '"><code>' + esc(value) + '</code><button type="button" class="vcopy" data-copy="' + esc(value) + '" data-done="' + esc(T.copied) + '" aria-label="' + esc(T.copy + ' ' + value) + '" title="' + esc(T.copy) + '">' + T.copyIcon + '</button></dd></div>';
  }

  function card(v) {
    var cls = data.classes[v.c], b = v.b !== undefined ? data.brands[v.b] : null, F = T.fuel, K = T.trunk;
    var fuel = F[v.f], tip = fuel + '. ' + F.tip;
    var badge = FUEL_ICON[v.f] ? '<span class="vbadge vbadge--' + v.f + '" role="img" aria-label="' + esc(fuel) + '" title="' + esc(tip) + '">' + icon(FUEL_ICON[v.f]) + '</span>' : '';
    var pic = v.i
      ? '<span class="vpic"><img src="' + esc(v.i) + '" alt="' + esc(v.n) + '" width="160" height="90" loading="lazy" decoding="async">' + badge + '</span>'
      : '<span class="vpic vnopic" title="' + esc(T.noImage) + '">' + badge + '</span>';
    var sub = b
      ? '<a class="vsub" href="brands/' + b[1] + '.html">' + (b[2] ? '<img src="' + esc(b[2]) + '" alt="" loading="lazy" decoding="async">' : '') + '<span>' + esc(b[0]) + '</span></a>'
      : '<span class="vsub vsub--none">' + esc(T.noBrand) + '</span>';
    var fields = codeRow('Model', v.s) + codeRow('Hash', String(v.h)) + row('DLC', esc(v.d), v.d)
      + row(T.labelClass, '<a href="catalogue/' + cls[1] + '.html">' + cls[0] + '</a>')
      + row(F.label, '<span class="vfuel vfuel--' + v.f + '">' + (FUEL_ICON[v.f] ? icon(FUEL_ICON[v.f]) : '') + esc(fuel) + '</span>', tip, 'vfuel-row');
    if (v.e) fields += row(K.edition, esc(K.enhanced), K.enhancedLong);
    if (v.t) {
      var place = K.loc[v.t] || K[v.t], src = v.ts ? K.source + ': ' + v.ts.map(function (x) { return K.src[x]; }).join(', ') : '';
      fields += row(K.label, esc(place), src ? place + ' (' + src + ')' : place);
    }
    if (v.g) {
      var gs = v.g.map(function (i) { return data.groups[i]; });
      fields += row(T.usedBy, gs.map(function (g) { return '<a href="../groups/' + g[1] + '.html">' + esc(g[0]) + '</a>'; }).join(', '), gs.map(function (g) { return g[0]; }).join(', '), 'vused-row');
    }
    return '<div class="vcard" id="' + v.s + '">' + pic + '<div class="vbody"><a class="vname" href="catalogue/' + cls[1] + '.html#' + v.s + '" title="' + esc(v.n) + '">' + esc(v.n) + '</a>' + sub + '<dl class="vfields">' + fields + '</dl></div></div>';
  }

  function fillSelect(name, all, options) {
    selects[name].innerHTML = '<option value="">' + esc(all) + '</option>' + options.map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + '</option>'; }).join('');
  }

  // Current filters, read from the controls.
  function state() {
    var on = root.querySelector('.dd-vchip.is-on');
    return { q: search.value.trim(), energy: on ? on.getAttribute('data-v') : '', 'class': selects['class'].value, brand: selects.brand.value, update: selects.update.value };
  }
  function setState(s) {
    search.value = s.q || '';
    root.querySelectorAll('.dd-vchip').forEach(function (c) { c.classList.toggle('is-on', c.getAttribute('data-v') === (s.energy || '')); });
    ['class', 'brand', 'update'].forEach(function (k) {
      var sel = selects[k], v = s[k] || '';
      sel.value = Array.prototype.some.call(sel.options, function (o) { return o.value === v; }) ? v : '';
    });
  }

  function apply(fromUser) {
    var s = state(), q = s.q.toLowerCase(), shown = 0;
    var cls = s['class'] ? data.classes.map(function (c) { return c[1]; }).indexOf(s['class']) : -1;
    data.vehicles.forEach(function (v, i) {
      var b = v.b !== undefined ? data.brands[v.b] : null;
      var ok = (!s.energy || v.f === s.energy) && (cls === -1 || v.c === cls)
        && (!s.brand || (s.brand === '-' ? !b : b && b[1] === s.brand)) && (!s.update || v.d === s.update)
        && (!q || v._t.indexOf(q) !== -1);
      cards[i].hidden = !ok;
      if (ok) shown++;
    });
    countEl.textContent = shown === 1 ? T.one : T.count.replace('{n}', shown);
    empty.hidden = shown > 0;
    var any = s.q || s.energy || s['class'] || s.brand || s.update;
    resetBtn.hidden = !any;
    if (fromUser) {
      var p = new URLSearchParams();
      Object.keys(s).forEach(function (k) { if (s[k]) p.set(k, s[k]); });
      var qs = p.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    }
    if (window.GTADOCS_PICTURES) window.GTADOCS_PICTURES();
  }

  function start(json) {
    data = json;
    fillSelect('class', T.allClasses, data.classes.map(function (c) { return [c[1], c[0]]; }));
    fillSelect('brand', T.allBrands, data.brands.map(function (b) { return [b[1], b[0]]; }).concat([['-', T.noBrand]]));
    var updates = [];
    data.vehicles.forEach(function (v) { if (updates.indexOf(v.d) === -1) updates.push(v.d); });
    updates.sort(function (a, b) { return a === 'Base game' ? -1 : b === 'Base game' ? 1 : a.localeCompare(b); });
    fillSelect('update', T.allUpdates, updates.map(function (u) { return [u, u]; }));
    data.vehicles.forEach(function (v) { v._t = (v.n + ' ' + v.s + ' ' + (v.b !== undefined ? data.brands[v.b][0] : '')).toLowerCase(); });
    grid.innerHTML = data.vehicles.map(card).join('');
    cards = Array.prototype.slice.call(grid.children);
    var p = new URLSearchParams(location.search), s = {};
    ['q', 'energy', 'class', 'brand', 'update'].forEach(function (k) { s[k] = p.get(k) || ''; });
    setState(s);
    apply(false);
    // A link to one vehicle (#model) scrolls to its card once the cards exist.
    if (location.hash) { var target = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (target) target.scrollIntoView(); }
  }

  var timer;
  search.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { apply(true); }, 120); });
  root.addEventListener('change', function (e) { if (e.target.classList.contains('dd-vsel')) apply(true); });
  root.addEventListener('click', function (e) {
    var chip = e.target.closest('.dd-vchip');
    if (chip) {
      root.querySelectorAll('.dd-vchip').forEach(function (c) { c.classList.toggle('is-on', c === chip); });
      apply(true);
    } else if (e.target.closest('.dd-vreset')) {
      setState({});
      apply(true);
      search.focus();
    }
  });

  fetch(root.getAttribute('data-src')).then(function (r) { return r.json(); }).then(start);
})();
