(function () {
  const S = window.SITE || {};
  const K = window.CONTENT;
  const $ = (id) => document.getElementById(id);
  const PAGE = 24;
  const sb = S.SUPABASE_URL && S.SUPABASE_ANON_KEY && window.supabase
    ? window.supabase.createClient(S.SUPABASE_URL, S.SUPABASE_ANON_KEY) : null;

  function el(tag, props, kids) {
    const n = document.createElement(tag);
    Object.assign(n, props || {});
    (kids || []).forEach((k) => n.appendChild(typeof k === 'string' ? document.createTextNode(k) : k));
    return n;
  }

  // ---------- contact links ----------
  const phone = K.PHONES[0];
  const waBase = 'https://wa.me/' + K.WHATSAPP;
  const waLink = (t) => waBase + '?text=' + encodeURIComponent(t);
  const tel = 'tel:' + phone.tel;
  const dir = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(K.MAP_QUERY);

  $('tbPhone').textContent = phone.display; $('tbPhone').href = tel;
  $('tbMail').textContent = K.EMAIL; $('tbMail').href = 'mailto:' + K.EMAIL;
  $('tbLine').textContent = K.TOPLINE;
  ['callBtn', 'fabCall'].forEach((i) => ($(i).href = tel));
  ['waBtn', 'fabWa'].forEach((i) => ($(i).href = waLink('Hello Ami Events, I would like to know about your services.')));
  $('dirBtn').href = dir;
  $('mailTxt').textContent = K.EMAIL; $('mailTxt').href = 'mailto:' + K.EMAIL;
  K.PHONES.forEach((p, i) => {
    if (i) $('phones').appendChild(document.createElement('br'));
    $('phones').appendChild(el('a', { href: 'tel:' + p.tel, textContent: p.display }));
  });
  K.ADDRESS_LINES.forEach((l, i) => { if (i) $('addr').appendChild(document.createElement('br')); $('addr').appendChild(document.createTextNode(l)); });
  K.HOURS.forEach((l, i) => { if (i) $('hours').appendChild(document.createElement('br')); $('hours').appendChild(document.createTextNode(l)); });
  $('mapFrame').src = 'https://www.google.com/maps?q=' + encodeURIComponent(K.MAP_QUERY) + '&output=embed';
  $('yr').textContent = new Date().getFullYear();

  const years = Math.max(1, new Date().getFullYear() - K.SINCE) + '+';
  $('stEvents').textContent = K.EVENTS_COUNT; $('aboutEvents').textContent = K.EVENTS_COUNT;
  $('stYears').textContent = years; $('aboutYears2').textContent = years;
  $('aboutYears').textContent = years.replace('+', '');
  $('aboutSince').textContent = 'Since ' + K.SINCE;
  if (K.RATING) $('rate').textContent = '★ ' + K.RATING.score + ' on ' + K.RATING.where + ' · ' + K.RATING.count + ' ratings';

  [['Instagram', K.INSTAGRAM], ['Facebook', K.FACEBOOK], ['YouTube', K.YOUTUBE]].forEach(([n, u]) => {
    if (u) $('social').appendChild(el('a', { href: u, target: '_blank', rel: 'noopener', textContent: n }));
  });

  // quote form -> WhatsApp
  K.CATALOG.concat([{ name: 'Other' }]).forEach((c) => $('fType').appendChild(el('option', { value: c.name, textContent: c.name })));
  $('msgForm').addEventListener('submit', (e) => {
    e.preventDefault();
    window.open(waLink('Hello Ami Events,\nName: ' + $('fName').value + '\nEvent: ' + $('fType').value +
      '\nDate: ' + ($('fDate').value || '-') + '\nMessage: ' + ($('fMsg').value || '-')), '_blank');
  });

  // ---------- nav ----------
  $('burger').onclick = () => $('menu').classList.toggle('open');
  $('menu').addEventListener('click', () => $('menu').classList.remove('open'));

  // ---------- lightbox ----------
  let lbList = [], lbIdx = 0;
  const lbShow = () => { $('lbImg').src = lbList[lbIdx]; $('lbCnt').textContent = (lbIdx + 1) + ' / ' + lbList.length; };
  function lbOpen(list, i) { lbList = list; lbIdx = i; lbShow(); $('lb').classList.add('open'); }
  const lbClose = () => $('lb').classList.remove('open');
  const lbStep = (d) => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; lbShow(); };
  $('lbX').onclick = lbClose; $('lbP').onclick = () => lbStep(-1); $('lbN').onclick = () => lbStep(1);
  $('lb').addEventListener('click', (e) => { if (e.target.id === 'lb') lbClose(); });
  document.addEventListener('keydown', (e) => {
    if ($('lb').classList.contains('open')) {
      if (e.key === 'Escape') lbClose();
      if (e.key === 'ArrowLeft') lbStep(-1);
      if (e.key === 'ArrowRight') lbStep(1);
    } else if (e.key === 'Escape') closePanel();
  });

  // ---------- build the category tree ----------
  // From the database when available, otherwise from the built-in list in content.js
  function virtualTree() {
    return K.CATALOG.map((c) => ({
      id: null, name: c.name,
      children: (c.children || []).map((k) => ({ id: null, name: k.name, children: [] }))
    }));
  }
  async function loadTree() {
    if (!sb) return virtualTree();
    const { data, error } = await sb.from('sections').select('*').order('sort').order('created_at');
    if (error || !data || !data.length) return virtualTree();
    const byParent = {};
    data.forEach((r) => { (byParent[r.parent_id || 'root'] = byParent[r.parent_id || 'root'] || []).push(r); });
    const build = (r) => Object.assign({}, r, { children: (byParent[r.id] || []).map(build) });
    return (byParent.root || []).map(build);
  }

  const coverOf = (s) => s.cover_url || (K.metaFor(s.name) && K.metaFor(s.name).cover) || '';

  function card(s, parent) {
    const meta = K.metaFor(s.name) || {};
    const b = el('button', { className: 'scard', type: 'button' });
    const cv = coverOf(s);
    if (cv) b.appendChild(el('img', { src: cv, alt: s.name, loading: 'lazy' }));
    const ov = el('div', { className: 'ov' }, [el('h3', { textContent: s.name })]);
    if (meta.desc && !parent) ov.appendChild(el('p', { textContent: meta.desc }));
    const tag = el('span', { className: 'tag', textContent: s.children && s.children.length ? s.children.length + ' sub-categories' : 'View gallery' });
    ov.appendChild(tag);
    b.appendChild(ov);
    b.onclick = () => openPanel(s, parent);
    if (sb && s.id) {
      sb.from('photos').select('id', { count: 'exact', head: true }).eq('section_id', s.id).then(({ count }) => {
        if (count && !(s.children && s.children.length)) tag.textContent = count + ' photos';
      });
      if (!cv) {
        sb.from('photos').select('url').eq('section_id', s.id).order('created_at', { ascending: false }).limit(1)
          .then(({ data }) => { if (data && data[0]) b.insertBefore(el('img', { src: data[0].url, alt: s.name, loading: 'lazy' }), ov); });
      }
    }
    return b;
  }

  async function renderSections() {
    const tree = await loadTree();
    const grid = $('sectionGrid');
    grid.innerHTML = '';
    tree.forEach((s) => grid.appendChild(card(s, null)));
  }

  // ---------- gallery panel ----------
  let cur = null, curParent = null, page = 0, loaded = [];
  function openPanel(s, parent) {
    cur = s; curParent = parent || null; page = 0; loaded = [];
    const meta = K.metaFor(s.name) || {};
    $('panelTitle').textContent = s.name;
    $('panelDesc').textContent = meta.desc || '';
    $('panelDesc').hidden = !meta.desc;
    const chips = $('panelChips'); chips.innerHTML = '';
    (meta.features || []).forEach((f) => chips.appendChild(el('span', { className: 'chip', textContent: f })));
    if (meta.price) chips.appendChild(el('span', { className: 'chip', textContent: 'Packages ' + meta.price }));
    chips.hidden = !chips.childNodes.length;
    $('panelBack').hidden = !curParent;
    if (curParent) { $('backName').textContent = curParent.name; $('panelBack').onclick = () => openPanel(curParent, null); }

    const sub = $('subGrid'); sub.innerHTML = '';
    const hasKids = s.children && s.children.length;
    sub.hidden = !hasKids;
    if (hasKids) s.children.forEach((c) => sub.appendChild(card(c, s)));

    $('photoGrid').innerHTML = '';
    $('photoEmpty').hidden = true; $('moreBtn').hidden = true;
    $('photosHead').hidden = true;
    $('panelWa').href = waLink('Hello Ami Events, I am interested in ' + s.name + '.');
    $('panel').classList.add('open');
    $('panel').scrollTop = 0;
    document.body.style.overflow = 'hidden';
    if (!sb || !s.id) { if (!hasKids) $('photoEmpty').hidden = false; return; }
    loadMore(!hasKids);
  }
  async function loadMore(showEmpty) {
    const from = page * PAGE;
    const sec = cur;
    const { data, error } = await sb.from('photos').select('url').eq('section_id', sec.id)
      .order('created_at', { ascending: false }).range(from, from + PAGE - 1);
    if (sec !== cur) return;
    if (error) { if (showEmpty !== false) $('photoEmpty').hidden = false; return; }
    (data || []).forEach((p) => {
      const idx = loaded.length; loaded.push(p.url);
      const b = el('button', { type: 'button' }, [el('img', { src: p.url, alt: sec.name, loading: 'lazy' })]);
      b.onclick = () => lbOpen(loaded, idx);
      $('photoGrid').appendChild(b);
    });
    page++;
    $('photosHead').hidden = !(loaded.length && cur.children && cur.children.length);
    $('photoEmpty').hidden = loaded.length > 0 || showEmpty === false;
    $('moreBtn').hidden = !data || data.length < PAGE;
  }
  $('moreBtn').onclick = () => loadMore(true);
  function closePanel() { $('panel').classList.remove('open'); document.body.style.overflow = ''; }
  $('panelClose').onclick = closePanel;

  // ---------- reviews ----------
  async function loadReviews() {
    const grid = $('reviewGrid');
    let rows = [];
    if (sb) { const { data } = await sb.from('reviews').select('*').order('created_at', { ascending: false }); rows = data || []; }
    if (!rows.length) { grid.appendChild(el('div', { className: 'empty', textContent: 'Client reviews will appear here soon.' })); return; }
    rows.forEach((r) => {
      const c = el('div', { className: 'rcard' });
      const n = Math.min(5, Math.max(1, r.rating || 5));
      c.appendChild(el('div', { className: 'stars', textContent: '★'.repeat(n) + '☆'.repeat(5 - n) }));
      if (r.text) c.appendChild(el('p', { textContent: r.text }));
      if (r.image_url) {
        const im = el('img', { className: 'shot', src: r.image_url, alt: 'Review from ' + r.name, loading: 'lazy' });
        im.onclick = () => lbOpen([r.image_url], 0);
        c.appendChild(im);
      }
      c.appendChild(el('div', { className: 'who' }, [el('b', { textContent: r.name }), el('span', { textContent: r.source || '' })]));
      grid.appendChild(c);
    });
  }

  renderSections();
  loadReviews();
})();
