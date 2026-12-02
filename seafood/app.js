(() => {
  const FRAME_COUNT = 226;
  const src = i => `frames/f${String(i + 1).padStart(3, '0')}.webp`;

  const film = document.getElementById('film');
  const canvas = document.getElementById('film-canvas');
  const ctx = canvas.getContext('2d');
  const sticky = film.querySelector('.film__sticky');
  const hero = document.getElementById('hero');
  const finale = document.getElementById('finale');
  const hint = document.getElementById('scroll-hint');
  const bar = document.getElementById('progress');
  const header = document.getElementById('header');
  const chapters = [...document.querySelectorAll('.chapter')];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Frames: first frame immediately, then the rest in a coarse-to-fine order
  const frames = new Array(FRAME_COUNT);
  const load = i => new Promise(res => {
    if (frames[i]) return res();
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => { frames[i] = img; res(); };
    img.onerror = res;
    img.src = src(i);
  });
  const order = [];
  for (const step of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < FRAME_COUNT; i += step) if (!order.includes(i)) order.push(i);
  }
  load(0).then(() => { draw(0); queueRest(); });
  function queueRest() {
    let next = 1;
    const worker = async () => { while (next < order.length) { await load(order[next++]); } };
    for (let w = 0; w < 6; w++) worker();
  }
  // Nearest loaded frame, so scrolling never shows a blank canvas
  function nearest(i) {
    for (let d = 0; d < FRAME_COUNT; d++) {
      if (frames[i - d]) return frames[i - d];
      if (frames[i + d]) return frames[i + d];
    }
    return null;
  }

  // ---- Canvas sizing (object-fit: cover)
  let cw = 0, ch = 0, lastDrawn = -1;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = sticky.clientWidth; ch = sticky.clientHeight;
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingQuality = 'high';
    lastDrawn = -1;
    draw(Math.round(current));
  }
  function draw(i) {
    const img = nearest(i);
    if (!img) return;
    const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * s, h = img.naturalHeight * s;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    lastDrawn = frames[i] ? i : -1;
  }

  // ---- Scroll → progress
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const range = (p, a, b) => clamp((p - a) / (b - a));
  function progress() {
    const r = film.getBoundingClientRect();
    return clamp(-r.top / (r.height - window.innerHeight));
  }

  let current = 0, target = 0;
  function update(p) {
    // Hero copy leaves in the first 10% of the scroll
    const h = range(p, 0.01, 0.10);
    hero.style.opacity = 1 - h;
    hero.style.transform = `translateY(${-h * 60}px)`;
    hero.style.visibility = h >= 1 ? 'hidden' : 'visible';
    hint.style.opacity = 1 - range(p, 0, 0.03);

    // Chapter captions fade in/out inside their windows
    for (const el of chapters) {
      const a = +el.dataset.from, b = +el.dataset.to, len = b - a;
      const t = Math.min(range(p, a, a + len * .25), 1 - range(p, b - len * .25, b));
      el.style.opacity = t;
      el.style.transform = `translateY(${(1 - t) * 30}px)`;
    }

    // Finale CTA over the last frames
    const f = range(p, 0.9, 0.98);
    finale.style.opacity = f;
    finale.style.visibility = f > 0 ? 'visible' : 'hidden';
    finale.style.transform = `translateY(${(1 - f) * 30}px)`;

    // Darken the film behind text, lighten it while it plays
    const dim = 0.45 - range(p, 0.02, 0.12) * 0.37 + f * 0.4;
    sticky.style.setProperty('--dim', dim.toFixed(3));
    bar.style.transform = `scaleY(${p})`;
  }

  function onScroll() {
    target = progress() * (FRAME_COUNT - 1);
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }

  // Smoothly ease the playhead toward the scroll position
  function tick() {
    current += (target - current) * (reduceMotion ? 1 : 0.12);
    if (Math.abs(target - current) < 0.01) current = target;
    const i = Math.round(current);
    if (i !== lastDrawn) draw(i);
    update(current / (FRAME_COUNT - 1));
    requestAnimationFrame(tick);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize);
  onScroll();
  current = target;
  resize();
  requestAnimationFrame(tick);

  // ---- Reveal sections
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ---- Reservation form (demo: no backend yet)
  const form = document.getElementById('reserve-form');
  const note = document.getElementById('form-note');
  const dateInput = form.elements.date;
  dateInput.min = new Date().toISOString().slice(0, 10);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const when = new Date(d.get('date') + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    note.textContent = `Thank you, ${d.get('name')}. Table for ${d.get('guests')} on ${when} at ${d.get('time')} is requested.`;
    form.reset();
  });
})();
