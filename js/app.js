(function (V) {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const feed = $('#feed'), tabs = $$('.tab'), ind = $('.ind'), f = $('#form'), nm = $('#name'),
        tx = $('#text'), btn = $('#send'), cnt = $('#count'), toastEl = $('#toast');
  const MAX = 280, HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  let sort = 'trending', req = 0, tt;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const hue = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
  const fmt = n => n.toLocaleString('es');

  function ago(t) {
    const s = Math.max(0, (Date.now() - t) / 1000);
    if (s < 45) return 'ahora mismo';
    const m = Math.round(s / 60); if (m < 60) return `hace ${m} min`;
    const h = Math.round(m / 60); if (h < 24) return `hace ${h} h`;
    const d = Math.round(h / 24); return `hace ${d} ${d === 1 ? 'día' : 'días'}`;
  }

  function card(p, i, fresh) {
    const el = document.createElement('article');
    el.className = 'post card' + (fresh ? ' fresh' : '');
    el.dataset.id = p.id;
    el.style.setProperty('--i', Math.min(i, 10));
    el.innerHTML = '<header><span class="av"></span><div><strong class="who"></strong><time></time></div></header><p class="txt"></p><footer><button class="like" aria-label="Me gusta">' + HEART + '<span class="n"></span></button></footer>';
    $('.av', el).style.setProperty('--h', hue(p.name));
    $('.av', el).textContent = p.name.trim().charAt(0).toUpperCase();
    $('.who', el).textContent = p.name;
    const t = $('time', el); t.dataset.t = p.createdAt; t.textContent = ago(p.createdAt);
    $('.txt', el).textContent = p.text;
    setLike($('.like', el), p.liked, p.likes, false);
    return el;
  }

  function setLike(b, on, n, bump = true) {
    b.setAttribute('aria-pressed', on);
    const c = $('.n', b); c.textContent = fmt(n);
    if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  }

  function burst(b) {
    for (let k = 0; k < 7; k++) {
      const s = document.createElement('i'), a = (k / 7) * 6.283 + Math.random() * .6, d = 26 + Math.random() * 14;
      s.className = 'bs'; s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      b.append(s); setTimeout(() => s.remove(), 650);
    }
  }

  function render(list, fresh) {
    feed.replaceChildren();
    if (!list.length) { feed.innerHTML = '<div class="state"><b>Aún no hay voces</b>Escribe la primera.</div>'; return; }
    list.forEach((p, i) => feed.append(card(p, i, p.id === fresh)));
  }

  async function load(fresh) {
    const my = ++req;
    feed.classList.add('out'); await sleep(160);
    if (my !== req) return;
    feed.innerHTML = '<div class="card sk"><i style="width:35%"></i><i></i><i style="width:70%"></i></div>'.repeat(3);
    feed.classList.remove('out');
    try {
      const list = await V.store.list(sort);
      if (my === req) render(list, fresh);
    } catch (e) {
      if (my === req) feed.innerHTML = '<div class="state"><b>No pudimos cargar las voces</b>Revisa tu conexión e inténtalo otra vez.<br><button class="btn" id="retry">Reintentar</button></div>';
    }
  }

  function paint() {
    tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.sort === sort));
    const a = tabs.find(t => t.dataset.sort === sort);
    ind.style.width = a.offsetWidth + 'px'; ind.style.transform = `translateX(${a.offsetLeft}px)`;
  }

  tabs.forEach(t => t.addEventListener('click', () => {
    if (t.dataset.sort === sort && sort !== 'random') return; // en Aleatorios, pulsar de nuevo mezcla otra vez
    sort = t.dataset.sort; paint(); load();
  }));

  feed.addEventListener('click', async e => {
    if (e.target.id === 'retry') return load();
    const b = e.target.closest('.like'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true';
    setLike(b, on, parseInt($('.n', b).textContent.replace(/\D/g, ''), 10) + (on ? 1 : -1));
    if (on) burst(b);
    const r = await V.store.toggleLike(b.closest('.post').dataset.id);
    if (r) setLike(b, r.liked, r.likes, false);
  });

  function sync() {
    const n = tx.value.length;
    cnt.textContent = `${n}/${MAX}`;
    cnt.parentElement.classList.toggle('warn', n >= MAX - 20);
    f.style.setProperty('--p', n / MAX);
    btn.disabled = !tx.value.trim();
    tx.style.height = 'auto'; tx.style.height = Math.min(tx.scrollHeight + 2, 260) + 'px';
  }
  tx.addEventListener('input', sync);
  tx.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') f.requestSubmit(); });

  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('on');
    clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('on'), 2400);
  }

  f.addEventListener('submit', async e => {
    e.preventDefault();
    const text = tx.value.trim(); if (!text || btn.classList.contains('busy')) return;
    const name = nm.value.trim() || V.randomName();
    btn.classList.add('busy'); btn.disabled = true;
    try {
      const p = await V.store.create({ name, text });
      tx.value = ''; sync();
      toast('Tu voz ya está publicada');
      sort = 'recent'; paint();
      $('#explorar').scrollIntoView({ behavior: 'smooth' });
      await load(p.id);
    } catch (err) {
      toast('No se pudo publicar. Inténtalo de nuevo');
    } finally { btn.classList.remove('busy'); sync(); }
  });

  setInterval(() => $$('time[data-t]').forEach(t => t.textContent = ago(+t.dataset.t)), 30000);
  addEventListener('resize', paint); addEventListener('load', paint);
  sync(); paint(); load();
})(window.VOCES);
