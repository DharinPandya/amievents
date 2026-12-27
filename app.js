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
  const dir = K.MAPS_LINK || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(K.MAP_QUERY));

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
  // ---------- enquiry bar and pop-up: saved to the database ----------
  const enqForms = [$('quickForm'), $('enqForm')];
  enqForms.forEach((f) => K.CATALOG.concat([{ name: 'Other' }]).forEach((c) => f.elements.type.appendChild(el('option', { value: c.name, textContent: c.name }))));
  // event date: tap to open a calendar (shows the placeholder until a date is picked)
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  enqForms.forEach((f) => {
    const d = f.elements.date;
    const asDate = () => { d.type = 'date'; d.min = today; try { if (d.showPicker) d.showPicker(); } catch (x) {} };
    d.addEventListener('focus', asDate);
    d.addEventListener('click', asDate);
    d.addEventListener('blur', () => { if (!d.value) d.type = 'text'; });
    f.addEventListener('reset', () => setTimeout(() => { d.type = 'text'; }, 0));
  });
  let enqDone = false;
  enqForms.forEach((f) => f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = f.querySelector('.qmsg'), btn = f.querySelector('button[type=submit]'), v = f.elements;
    msg.className = 'qmsg';
    if (v.website.value) { msg.textContent = ''; return; } // spam trap
    const ph = v.phone.value.replace(/[^0-9+]/g, '');
    if (ph.replace(/\D/g, '').length < 7) { msg.textContent = 'Please enter a valid mobile number.'; return; }
    if (!sb) { msg.textContent = 'Could not send right now. Please call ' + phone.display + '.'; return; }
    btn.disabled = true; msg.textContent = 'Sending...';
    const { error } = await sb.from('enquiries').insert({
      name: v.name.value.trim(), phone: ph, event_type: v.type.value, event_date: v.date.value.trim() || null,
      message: (v.msg && v.msg.value.trim()) || null, source: f.dataset.src
    });
    btn.disabled = false;
    if (error) { msg.textContent = 'Could not send right now. Please call ' + phone.display + '.'; return; }
    enqDone = true;
    try { localStorage.setItem('enqDone', '1'); } catch (x) {}
    f.reset();
    msg.className = 'qmsg ok'; msg.textContent = 'Thank you! We will call you back soon.';
    if (f.id === 'enqForm') setTimeout(enqClose, 2500);
  }));
  const enq = $('enq');
  function enqClose() { enq.hidden = true; document.body.classList.remove('modal'); }
  function enqOpen() {
    if (enqDone || !enq.hidden || document.body.classList.contains('modal') || $('panel').classList.contains('open') || $('lb').classList.contains('open')) return false;
    enq.hidden = false; document.body.classList.add('modal'); return true;
  }
  $('enqX').onclick = enqClose;
  enq.addEventListener('click', (e) => { if (e.target === enq) enqClose(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !enq.hidden) enqClose(); });
  try { enqDone = localStorage.getItem('enqDone') === '1'; } catch (x) {}
  let enqShown = false;
  try { enqShown = sessionStorage.getItem('enqShown') === '1'; } catch (x) {}
  if (!enqShown && !enqDone) {
    const tryOpen = () => {
      if (enqOpen()) { try { sessionStorage.setItem('enqShown', '1'); } catch (x) {} } else setTimeout(tryOpen, 5000);
    };
    setTimeout(tryOpen, 1200);
  }
  $('msgForm').addEventListener('submit', (e) => {
    e.preventDefault();
    window.open(waLink('Hello Ami Events,\nName: ' + $('fName').value + '\nEvent: ' + $('fType').value +
      '\nDate: ' + ($('fDate').value || '-') + '\nMessage: ' + ($('fMsg').value || '-')), '_blank');
  });

  // ---------- nav ----------
  const hdr = document.getElementById('top');
  const hdrState = () => hdr.classList.toggle('solid', window.scrollY > 40 || $('menu').classList.contains('open'));
  window.addEventListener('scroll', hdrState, { passive: true });
  $('burger').onclick = () => { $('menu').classList.toggle('open'); hdrState(); };
  $('menu').addEventListener('click', () => { $('menu').classList.remove('open'); hdrState(); });
  hdrState();

  // ---------- lightbox ----------
  let lbList = [], lbIdx = 0;
  const lbShow = () => {
    const it = lbList[lbIdx];
    $('lbImg').src = it.url; $('lbImg').alt = it.caption || '';
    $('lbCap').textContent = it.caption || '';
    $('lbCnt').textContent = (lbIdx + 1) + ' / ' + lbList.length;
  };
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
    const all = await loadTree();
    const oth = (K.OTHER_DAYS || []).map(K.norm);
    const tree = all.filter((s) => oth.indexOf(K.norm(s.name)) < 0);
    const others = oth.map((n) => all.find((s) => K.norm(s.name) === n)).filter(Boolean);
    const og = $('otherGrid'); og.innerHTML = '';
    others.forEach((s) => og.appendChild(card(s, null)));
    $('beyond').hidden = !others.length;
    markReveal(og);
    const grid = $('sectionGrid');
    grid.innerHTML = '';
    tree.forEach((s) => grid.appendChild(card(s, null)));
    // second copy so the strip loops without a gap
    if (tree.length > 2) tree.forEach((s) => { const c = card(s, null); c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; c.classList.add('dup'); grid.appendChild(c); });
    strip();
  }

  // ---------- event type ticker ----------
  (function () {
    const t = $('tkTrack'); if (!t || !K.TICKER) return;
    const one = () => { const d = el('div', { className: 'tk-set' }); K.TICKER.forEach((x) => { d.appendChild(el('span', { textContent: x })); d.appendChild(el('i', { textContent: '\u2726' })); }); return d; };
    t.appendChild(one()); t.appendChild(one());
  })();

  // ---------- services strip: slow auto-scroll, loops, drag or swipe to move ----------
  let stripOn = false;
  function strip() {
    const box = $('sectionMarq'), track = $('sectionGrid');
    if (!box || stripOn || reduce) return;
    stripOn = true;
    let pos = 0, last = 0, held = false, seen = false, resume;
    const half = () => track.scrollWidth / 2;
    const hold = (ms) => { held = true; clearTimeout(resume); if (ms) resume = setTimeout(() => { held = false; pos = box.scrollLeft; }, ms); };
    box.addEventListener('mouseenter', () => hold(0));
    box.addEventListener('mouseleave', () => { held = false; pos = box.scrollLeft; });
    ['touchstart', 'wheel'].forEach((e) => box.addEventListener(e, () => hold(3500), { passive: true }));
    // mouse drag
    let down = false, sx = 0, sl = 0, moved = false;
    box.addEventListener('mousedown', (e) => { down = true; moved = false; sx = e.pageX; sl = box.scrollLeft; });
    window.addEventListener('mouseup', () => { if (down) { down = false; box.classList.remove('drag'); } });
    window.addEventListener('mousemove', (e) => {
      if (!down) return;
      const d = e.pageX - sx;
      if (Math.abs(d) > 5) { moved = true; box.classList.add('drag'); }
      box.scrollLeft = sl - d;
    });
    box.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    box.addEventListener('scroll', () => {
      const h = half(); if (!h) return;
      if (box.scrollLeft >= h) box.scrollLeft -= h;
      else if (box.scrollLeft <= 0 && held) box.scrollLeft += h;
    }, { passive: true });
    new IntersectionObserver((es) => { seen = es[0].isIntersecting; }, { threshold: 0.1 }).observe(box);
    const tick = (t) => {
      const dt = last ? Math.min(t - last, 60) : 0; last = t;
      if (!held && !down && seen && !document.hidden && !document.body.classList.contains('modal') && half() > box.clientWidth) {
        pos += dt * 0.045;
        const h = half(); if (pos >= h) pos -= h;
        box.scrollLeft = pos;
      } else pos = box.scrollLeft;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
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
    const q = (cols) => sb.from('photos').select(cols).eq('section_id', sec.id)
      .order('created_at', { ascending: false }).range(from, from + PAGE - 1);
    let { data, error } = await q('url, caption');
    if (error) ({ data, error } = await q('url')); // before the caption column exists
    if (sec !== cur) return;
    if (error) { if (showEmpty !== false) $('photoEmpty').hidden = false; return; }
    (data || []).forEach((p) => {
      const idx = loaded.length; loaded.push({ url: p.url, caption: p.caption || '' });
      const b = el('button', { type: 'button' }, [el('img', { src: p.url, alt: p.caption || sec.name, loading: 'lazy' })]);
      if (p.caption) b.appendChild(el('span', { className: 'mcap', textContent: p.caption }));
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
        im.onclick = () => lbOpen([{ url: r.image_url, caption: '' }], 0);
        c.appendChild(im);
      }
      c.appendChild(el('div', { className: 'who' }, [el('b', { textContent: r.name }), el('span', { textContent: r.source || '' })]));
      grid.appendChild(c);
    });
  }

  // ---------- social icon buttons ----------
  const ICONS = {
    Instagram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 9.5zM17.2 6a1.1 1.1 0 1 1-1.1 1.1A1.1 1.1 0 0 1 17.2 6z"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z"/></svg>',
    Facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.2 15.8 2 14.7 2 12.3 2 10.7 3.4 10.7 6v2.5H8v3.4h2.7V22H14V11.9h2.6l.4-3.4H14z"/></svg>'
  };
  const socials = [['Instagram', K.INSTAGRAM], ['YouTube', K.YOUTUBE], ['Facebook', K.FACEBOOK]].filter((x) => x[1]);
  ['heroSocial', 'sideSocial', 'footSocial'].forEach((id) => {
    socials.forEach(([name, url]) => {
      const a = el('a', { className: 'soc soc-' + name.toLowerCase(), href: url, target: '_blank', rel: 'noopener', title: name });
      a.setAttribute('aria-label', 'Ami Events on ' + name);
      a.innerHTML = ICONS[name];
      $(id).appendChild(a);
    });
  });
  $('ytMore').href = K.YOUTUBE || '#';

  // side buttons: hidden on the first page, they slide in once the visitor scrolls past it
  const sideBar = $('sideSocial'), heroEl = document.getElementById('home');
  const toggleSide = () => sideBar.classList.toggle('show', window.scrollY > Math.max(200, heroEl.offsetHeight * 0.7));
  toggleSide(); window.addEventListener('scroll', toggleSide, { passive: true });

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- sliders (arrows + gentle auto-slide) ----------
  function carousel(track, auto) {
    const wrap = track.parentElement;
    const prev = wrap.querySelector('.car-b.prev'), next = wrap.querySelector('.car-b.next');
    const step = () => {
      const c = track.firstElementChild;
      return c ? c.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0) : track.clientWidth;
    };
    const can = () => track.scrollWidth > track.clientWidth + 6;
    const go = (d) => {
      if (d > 0 && track.scrollLeft + track.clientWidth >= track.scrollWidth - 6) track.scrollTo({ left: 0, behavior: 'smooth' });
      else if (d < 0 && track.scrollLeft <= 6) track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
      else track.scrollBy({ left: d * step(), behavior: 'smooth' });
    };
    prev.onclick = () => go(-1); next.onclick = () => go(1);
    const upd = () => { prev.hidden = next.hidden = !can(); };
    track.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    new MutationObserver(upd).observe(track, { childList: true });
    upd();
    let paused = false, seen = false, resume;
    const hold = (ms) => { paused = true; clearTimeout(resume); if (ms) resume = setTimeout(() => (paused = false), ms); };
    wrap.addEventListener('mouseenter', () => hold(0), { passive: true });
    wrap.addEventListener('mouseleave', () => { paused = false; });
    ['touchstart', 'pointerdown', 'wheel'].forEach((e) => wrap.addEventListener(e, () => hold(9000), { passive: true }));
    new IntersectionObserver((es) => { seen = es[0].isIntersecting; }, { threshold: 0.25 }).observe(wrap);
    if (auto && !reduce) setInterval(() => {
      if (!paused && seen && can() && !document.hidden && !document.body.classList.contains('modal')) go(1);
    }, auto);
    return { go, step, can };
  }

  // ---------- fade-up on scroll ----------
  const REVEAL = '.head,.about>div,.about-img,.val,.mini div,.grid .scard,.ogrid .scard,.vtabs,.car,.cbox,.vmore,.foot,.dots';
  const revIO = 'IntersectionObserver' in window && !reduce ? new IntersectionObserver((es) => {
    es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revIO.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
  function markReveal(root) {
    if (!revIO) return;
    const list = [];
    if (root.matches && root.matches(REVEAL)) list.push(root);
    root.querySelectorAll && root.querySelectorAll(REVEAL).forEach((n) => list.push(n));
    list.forEach((n) => {
      if (n.classList.contains('rv')) return;
      const idx = n.parentElement ? Array.prototype.indexOf.call(n.parentElement.children, n) : 0;
      n.style.animationDelay = (idx % 6) * 0.09 + 's';
      n.classList.add('rv'); revIO.observe(n);
    });
  }
  markReveal(document.body);
  if (revIO) new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && markReveal(n))))
    .observe(document.body, { childList: true, subtree: true });

  // ---------- numbers count up ----------
  function countUp(node) {
    const m = /^(\d[\d,]*)(.*)$/.exec(node.textContent.trim());
    if (!m || reduce) return;
    const end = parseInt(m[1].replace(/,/g, ''), 10), tail = m[2];
    const run = () => {
      const t0 = performance.now(), dur = 1700;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        node.textContent = v + tail;
        if (p < 1) requestAnimationFrame(tick); else node.textContent = m[1] + tail;
      };
      requestAnimationFrame(tick);
    };
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); run(); } }, { threshold: 0.6 }).observe(node);
  }
  document.querySelectorAll('.hstats b,.mini b').forEach(countUp);

  // ---------- first page: photos fade in turn + falling petals ----------
  (function hero() {
    const box = $('heroBg'), imgs = (K.HERO_IMAGES && K.HERO_IMAGES.length ? K.HERO_IMAGES : ['images/hero.jpg']);
    const slides = imgs.map((u, i) => {
      const d = el('div', { className: 'slide' });
      if (i === 0) { d.style.backgroundImage = 'url("' + u + '")'; d.classList.add('on'); }
      box.appendChild(d); return d;
    });
    if (slides.length > 1 && !reduce) {
      let cur = 0;
      window.addEventListener('load', () => {
        slides.forEach((d, i) => { if (i) d.style.backgroundImage = 'url("' + imgs[i] + '")'; });
        setInterval(() => {
          if (document.hidden) return;
          slides[cur].classList.remove('on'); cur = (cur + 1) % slides.length; slides[cur].classList.add('on');
        }, 7000);
      });
    }
    const pet = $('petals');
    if (!reduce) {
      const cols = ['#f4a6b8', '#e8738f', '#f7c15c', '#ec9a3c', '#fff0cf'];
      const n = window.innerWidth < 600 ? 9 : 16;
      for (let i = 0; i < n; i++) {
        const p = el('span', { className: 'petal' });
        p.style.cssText = '--s:' + (9 + Math.random() * 10).toFixed(1) + 'px;--c:' + cols[i % cols.length] +
          ';--d:' + (11 + Math.random() * 9).toFixed(1) + 's;--dl:-' + (Math.random() * 18).toFixed(1) + 's;--x:' +
          (Math.random() * 160 - 80).toFixed(0) + 'px;--r:' + (360 + Math.random() * 540).toFixed(0) + 'deg;left:' + (Math.random() * 100).toFixed(1) + '%';
        pet.appendChild(p);
      }
    }
  })();

  // ---------- what we're known for ----------
  (function known() {
    const items = K.KNOWN_FOR || [];
    if (!items.length) { $('known').hidden = true; return; }
    const track = $('knownTrack'), dots = $('knownDots');
    items.forEach((it, i) => {
      const c = el('div', { className: 'kcard' });
      c.appendChild(el('img', { src: it.img, alt: it.title, loading: 'lazy' }));
      c.appendChild(el('div', { className: 'ko' }, [
        el('div', { className: 'kn', textContent: String(i + 1).padStart(2, '0') }),
        el('h3', { textContent: it.title }), el('p', { textContent: it.text })]));
      track.appendChild(c);
    });
    const car = carousel(track, 4200);
    const buildDots = () => {
      dots.innerHTML = '';
      const vis = Math.max(1, Math.round(track.clientWidth / car.step()));
      const n = Math.max(1, items.length - vis + 1);
      for (let i = 0; i < n; i++) {
        const b = el('button', { type: 'button', ariaLabel: 'Go to card ' + (i + 1) });
        b.setAttribute('aria-label', 'Go to card ' + (i + 1));
        b.onclick = () => track.scrollTo({ left: i * car.step(), behavior: 'smooth' });
        dots.appendChild(b);
      }
      mark();
    };
    const mark = () => {
      const i = Math.round(track.scrollLeft / car.step());
      Array.prototype.forEach.call(dots.children, (b, k) => b.classList.toggle('on', k === Math.min(i, dots.children.length - 1)));
    };
    track.addEventListener('scroll', mark, { passive: true });
    window.addEventListener('resize', buildDots);
    buildDots();
  })();

  // ---------- video player window ----------
  const vm = $('vm'), vmIn = $('vmIn');
  function vmClose() { vm.hidden = true; vmIn.innerHTML = ''; vmIn.className = 'vm-in'; document.body.classList.remove('modal'); }
  $('vmX').onclick = vmClose;
  vm.addEventListener('click', (e) => { if (e.target === vm) vmClose(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !vm.hidden) vmClose(); });
  function vmOpen(v) {
    vmIn.innerHTML = '';
    if (v.kind === 'upload') {
      vmIn.appendChild(el('video', { src: v.url, controls: true, autoplay: true, playsInline: true }));
    } else if (v.kind === 'instagram') {
      vmIn.className = 'vm-in insta';
      const f = el('iframe', { src: v.url.replace(/\/?$/, '/') + 'embed', title: v.title, scrolling: 'no', allowFullscreen: true });
      vmIn.appendChild(f);
    } else {
      if (v.format === 'reel') vmIn.className = 'vm-in reel';
      const f = el('iframe', { title: v.title, allowFullscreen: true,
        src: 'https://www.youtube-nocookie.com/embed/' + v.youtube_id + '?autoplay=1&rel=0&playsinline=1' });
      f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
      vmIn.appendChild(f);
    }
    vm.hidden = false; document.body.classList.add('modal');
  }

  // ---------- videos and reels ----------
  const IG_SVG = '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2a2.5 2.5 0 1 0 2.5 2.5A2.5 2.5 0 0 0 12 9.5zM17.2 6a1.1 1.1 0 1 1-1.1 1.1A1.1 1.1 0 0 1 17.2 6z"/></svg>';
  let vRows = [], vFilter = 'all';
  const playIO = 'IntersectionObserver' in window ? new IntersectionObserver((es) => {
    es.forEach((e) => { const v = e.target; if (e.isIntersecting && !reduce) v.play().catch(() => {}); else v.pause(); });
  }, { threshold: 0.6 }) : null;

  function drawVideos() {
    const track = $('videoGrid'); track.innerHTML = '';
    const rows = vRows.filter((v) => vFilter === 'all' || (v.format === 'reel' ? 'reel' : 'wide') === vFilter);
    if (!rows.length) {
      track.appendChild(el('div', { className: 'empty', textContent: vRows.length ? 'Nothing here yet.' : 'Our event videos are on YouTube. Tap the button below to watch them.' }));
      return;
    }
    rows.forEach((v) => {
      const reel = v.format === 'reel';
      const b = el('button', { className: 'vc ' + (reel ? 'reel' : 'wide'), type: 'button' });
      b.setAttribute('aria-label', 'Play: ' + v.title);
      if (v.kind === 'upload') {
        const vid = el('video', { muted: true, loop: true, playsInline: true, preload: 'metadata', src: v.url + '#t=0.1' });
        vid.setAttribute('muted', ''); if (v.poster_url) vid.poster = v.poster_url;
        b.appendChild(vid); if (playIO) playIO.observe(vid);
      } else if (v.kind === 'instagram') {
        const g = el('span', { className: 'vig' }); g.innerHTML = IG_SVG; b.appendChild(g);
        b.appendChild(el('span', { className: 'vb', textContent: 'INSTAGRAM' }));
      } else {
        b.appendChild(el('img', { src: 'https://i.ytimg.com/vi/' + v.youtube_id + '/hqdefault.jpg', alt: v.title, loading: 'lazy' }));
      }
      if (v.kind !== 'upload') b.appendChild(el('span', { className: 'play', textContent: '▶' }));
      b.appendChild(el('span', { className: 'vt', textContent: v.title }));
      b.onclick = () => vmOpen(v);
      track.appendChild(b);
    });
    track.scrollTo({ left: 0 });
  }
  async function loadVideos() {
    if (sb) { const { data, error } = await sb.from('videos').select('*').order('sort').order('created_at', { ascending: false }); if (!error && data) vRows = data; }
    vRows.forEach((v) => { v.kind = v.kind || 'youtube'; v.format = v.format || 'wide'; });
    const kinds = new Set(vRows.map((v) => (v.format === 'reel' ? 'reel' : 'wide')));
    $('vTabs').hidden = kinds.size < 2;
    drawVideos();
  }
  $('vTabs').addEventListener('click', (e) => {
    const t = e.target.closest('button'); if (!t) return;
    vFilter = t.dataset.f;
    Array.prototype.forEach.call($('vTabs').children, (x) => x.classList.toggle('on', x === t));
    drawVideos();
  });
  carousel($('videoGrid'), 5000);
  carousel($('reviewGrid'), 5500);

  // ---------- Google review button (link can be changed in the admin page) ----------
  const gRev = $('gRev');
  gRev.href = K.GOOGLE_REVIEW || 'https://www.google.com/search?q=' + encodeURIComponent('Ami Events Ahmedabad reviews');
  if (sb) Promise.resolve(sb.from('settings').select('value').eq('key', 'google_review_url').maybeSingle())
    .then(({ data }) => { if (data && data.value) gRev.href = data.value; }).catch(() => {});

  renderSections();
  loadReviews();
  loadVideos();
})();
