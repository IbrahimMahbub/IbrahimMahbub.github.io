/* Shared site chrome + interactions for every page.
   Pages are pre-rendered by _build/build.mjs (nav + footer already in the HTML).
   <body data-page="home|blog|post|work|case|service" data-root="" or "../"> */
(function () {
  const page = document.body.dataset.page || 'home';
  const onHome = page === 'home';
  const isStatic = location.search.includes('static');
  if (isStatic) document.documentElement.classList.add('static');

  /* ---------- Nav + footer (template lives in chrome.js; pre-rendered by the build) ---------- */
  const root = document.body.dataset.root || '';
  const ph = document.getElementById('chrome');
  if (ph && window.IM_CHROME) { const c = IM_CHROME(page, root); ph.outerHTML = c.head; const f = document.getElementById('footer'); if (f) f.outerHTML = c.foot; }
  const tt = document.getElementById('toTop');
  if (tt) tt.addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---------- Sticky header height -> --navh (used by the sticky toolbar + mobile menu) ---------- */
  const hdr = document.querySelector('body>header') || document.getElementById('nav');
  const setNavH = () => document.documentElement.style.setProperty('--navh', Math.round(hdr.getBoundingClientRect().height) + 'px');
  setNavH(); addEventListener('resize', setNavH);
  if (window.ResizeObserver) new ResizeObserver(setNavH).observe(hdr);

  /* ---------- Mobile stack menu ---------- */
  const btn = document.getElementById('stackBtn');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    document.body.classList.toggle('locked', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  document.querySelectorAll('#mnav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 1100) setMenu(false); });

  /* ---------- Active state (dot follows the section) ---------- */
  const setActive = (k) => {
    document.querySelectorAll('[data-k]').forEach((a) => a.classList.toggle('active', a.dataset.k === k));
  };
  const nav = document.getElementById('nav');
  const spyKeys = ['home', 'about', 'services', 'work', 'process', 'contact'];
  function spy() {
    nav.classList.toggle('scrolled', scrollY > 20);
    if (!onHome) return;
    const line = innerHeight * 0.35;
    let cur = 'home';
    for (const k of spyKeys) {
      const el = document.getElementById(k);
      if (el && el.getBoundingClientRect().top <= line) cur = k;
    }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = 'contact';
    setActive(cur);
  }
  addEventListener('scroll', spy, { passive: true });
  spy();
  window.IM_setActive = setActive;

  /* ---------- Cursor ---------- */
  const cur = document.getElementById('cursor');
  let cx = -100, cy = -100, tx = -100, ty = -100;
  addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
  (function loop() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cur.style.transform = `translate(${cx - 7}px,${cy - 7}px)`; requestAnimationFrame(loop); })();
  document.addEventListener('mouseover', (e) => { if (e.target.closest('a,button,[data-cursor],.scard,.step,.xrow,.wcard,.post')) cur.classList.add('big'); });
  document.addEventListener('mouseout', (e) => { if (e.target.closest('a,button,[data-cursor],.scard,.step,.xrow,.wcard,.post')) cur.classList.remove('big'); });

  /* ---------- Magnetic buttons ---------- */
  window.IM_magnet = (scope = document) => scope.querySelectorAll('.btn').forEach((b) => {
    if (b._mag) return; b._mag = 1;
    b.addEventListener('mousemove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`; });
    b.addEventListener('mouseleave', () => (b.style.transform = ''));
  });
  IM_magnet();

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } }), { threshold: 0.12 });
  window.IM_reveal = (scope = document) => scope.querySelectorAll('.rv,.pc').forEach((el) => io.observe(el));
  IM_reveal();

  /* ---------- Copy helper ---------- */
  window.IM_copy = (text, msg = 'Copied ✓') => {
    if (!navigator.clipboard) return false;
    navigator.clipboard.writeText(text).then(() => { const c = document.getElementById('copied'); if (!c) return; c.textContent = msg; c.classList.add('show'); setTimeout(() => c.classList.remove('show'), 1800); });
    return true;
  };

})();
