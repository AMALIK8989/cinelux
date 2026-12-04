(function () {
  'use Strict';
  var PER_PAGE = 6;
  var grid = document.getElementById('postGrid');
  var cards = [].slice.call(grid.querySelectorAll('.cx-post'));
  var featured = document.getElementById('featured');
  var chips = [].slice.call(document.querySelectorAll('.cx-chip'));
  var searchEl = document.getElementById('blogsearch');
  var sortEl = document.getElementById('blogsort');
  var countEl = document.getElementById('resultCount');
  var noteEl = document.getElementById('filterNote');
  var pager = document.getElementById('pager');
  var empty = document.getElementById('emptystate');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = { page: 1, cat: 'all', q: '', sort: 'new' };

  /* header Stats + chip counts */
  var catset = {};
  cards.forEach(function (c) { catset[c.dataset.cat] = (catset[c.dataset.cat] || 0) + 1; });
  document.getElementById('statPosts').textContent = cards.length;
  document.getElementById('statCats').textContent = Object.keys(catset).length;
  chips.forEach(function (ch) {
    var n = ch.dataset.cat === 'all' ? cards.length : (catset[ch.dataset.cat] || 0);
    ch.querySelector('.cx-chip-n').textContent = n;
  });

  /* read state from the URL (?page=2&cat=Reviews&q=...&sort=old) */
  var params = new URLSearchParams(location.search);
  if (params.get('cat') && (params.get('cat') === 'all' || catset[params.get('cat')])) state.cat = params.get('cat');
  if (params.get('q')) state.q = params.get('q');
  if (['new', 'old', 'az'].indexOf(params.get('sort')) > -1) state.sort = params.get('sort');
  var p = parseInt(params.get('page'), 10);
  if (p > 0) state.page = p;
  searchEl.value = state.q;
  sortEl.value = state.sort;

  function syncUrl() {
    var u = new URLSearchParams();
    if (state.page > 1) u.set('page', state.page);
    if (state.cat !== 'all') u.set('cat', state.cat);
    if (state.q) u.set('q', state.q);
    if (state.sort !== 'new') u.set('sort', state.sort);
    var qs = u.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
  }

  function matches(c) {
    if (state.cat !== 'all' && c.dataset.cat !== state.cat) return false;
    if (!state.q) return true;
    var hay = (c.dataset.title + ' ' + c.dataset.tags + ' ' + c.dataset.cat + ' ' + c.querySelector('.cx-post-ex').textContent).toLowerCase();
    return state.q.toLowerCase().split(/\S+/).every(function (w) { return hay.indexOf(w) > -1; });
  }

  function sorter(a, b) {
    if (state.sort === 'az') return a.dataset.title.localeCompare(b.dataset.title);
    var d = parseInt(a.dataset.ts, 10) - parseInt(b.dataset.ts, 10);
    return state.sort === 'old' ? d : -d;
  }

  function pageList(cur, total) {
    if (total <= 7) { var all = []; for (var i = 1; i <= total; i++) all.push(i); return all; }
    var out = [1];
    if (cur > 3) out.push('…');
    for (var j = Math.max(2, cur - 1); j <= Math.min(total - 1, cur + 1); j++) out.push(j);
    if (cur < total - 2) out.push('…');
    out.push(total);
    return out;
  }

  function buildPager(total) {
    pager.innerHTML = '';
    if (total <= 1) return;
    function btn(label, page, opts) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cx-page' + (opts && opts.active ? ' is-active' : '');
      b.innerHTML = label;
      if (opts && opts.aria) b.setAttribute('aria-label', opts.aria);
      if (opts && opts.active) b.setAttribute('aria-current', 'page');
      if (opts && opts.disabled) b.disabled = true;
      b.addEventListener('click', function () { go(page); });
      return b;
    }
    pager.appendChild(btn('<i class="bi bi-arrow-left"></i><span class="cx-page-txt">Prev</span>', state.page - 1, { disabled: state.page === 1, aria: 'Previous page' }));
    pageList(state.page, total).forEach(function (n) {
      if (n === '…') { var S = document.createElement('span'); S.className = 'cx-page-ell'; S.textContent = '…'; pager.appendChild(S); }
      else pager.appendChild(btn(n, n, { active: n === state.page, aria: 'Page ' + n }));
    });
    pager.appendChild(btn('<span class="cx-page-txt">Next</span><i class="bi bi-arrow-right"></i>', state.page + 1, { disabled: state.page === total, aria: 'Next page' }));
    var info = document.createElement('div');
    info.className = 'cx-pager-info';
    info.textContent = 'Page ' + state.page + ' of ' + total;
    pager.appendChild(info);
  }

  function render() {
    var filtersOn = state.cat !== 'all' || !!state.q || state.sort !== 'new';
    /* In the default view the newest post lives in the featured block, So keep it out of the grid on every page */
    var list = cards.filter(matches).filter(function (c) { return !(!filtersOn && c.dataset.featured); });
    list.sort(sorter);
    var total = Math.max(1, Math.ceil(list.length / PER_PAGE));
    if (state.page > total) state.page = total;
    if (featured) featured.hidden = filtersOn || state.page !== 1;

    var start = (state.page - 1) * PER_PAGE;
    var pageItems = list.slice(start, start + PER_PAGE);

    cards.forEach(function (c) { c.hidden = true; c.classList.remove('cx-in'); });
    list.forEach(function (c) { grid.appendChild(c); });
    pageItems.forEach(function (c, i) {
      c.hidden = false;
      c.style.setProperty('--i', i);
      if (!reduce) { void c.offsetWidth; c.classList.add('cx-in'); }
    });

    empty.hidden = list.length > 0;
    grid.hidden = list.length === 0;
    if (list.length) {
      countEl.innerHTML = 'showing <Strong>' + (start + 1) + '–' + (start + pageItems.length) + '</Strong> of <Strong>' + list.length + '</Strong> posts';
    } else {
      countEl.textContent = 'No posts found';
    }
    noteEl.textContent = filtersOn ? 'Filters active' : '';

    chips.forEach(function (ch) {
      var on = ch.dataset.cat === state.cat;
      ch.classList.toggle('is-active', on);
      ch.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    buildPager(list.length ? total : 0);
    syncUrl();
  }

  function go(page) {
    state.page = page;
    render();
    var top = document.getElementById('postsTop');
    if (top) top.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  chips.forEach(function (ch) {
    ch.addEventListener('click', function () { state.cat = ch.dataset.cat; state.page = 1; render(); });
  });
  var t;
  searchEl.addEventListener('input', function () {
    clearTimeout(t);
    t = setTimeout(function () { state.q = searchEl.value.trim(); state.page = 1; render(); }, 160);
  });
  sortEl.addEventListener('change', function () { state.sort = sortEl.value; state.page = 1; render(); });
  document.getElementById('resetFilters').addEventListener('click', function () {
    state = { page: 1, cat: 'all', q: '', sort: 'new' };
    searchEl.value = ''; sortEl.value = 'new'; render();
  });

  render();
})();