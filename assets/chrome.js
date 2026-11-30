/* Shared nav + footer template.
   Used in two places:
   1. _build/build.mjs pre-renders it into every page (so crawlers get real HTML links).
   2. site.js renders it at runtime only if a page still has a <div id="chrome"> placeholder. */
(function (g) {
  const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></symbol>
    <symbol id="i-journey" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6"/></symbol>
    <symbol id="i-research" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2M8.5 11h5M11 8.5v5"/></symbol>
    <symbol id="i-interface" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M9 9v11"/></symbol>
    <symbol id="i-code" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/></symbol>
    <symbol id="i-agent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9.5 16.5h5"/><circle cx="12" cy="3" r="1"/></symbol>
    <symbol id="i-pipeline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 6h3a3 3 0 0 1 3 3v0a3 3 0 0 0 3 3h1M7 18h3a3 3 0 0 0 3-3v0a3 3 0 0 1 3-3"/></symbol>
    <symbol id="i-process" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/><path d="M10 6.5h4a3 3 0 0 1 3 3V14"/></symbol>
    <symbol id="i-spark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></symbol>
    <symbol id="i-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></symbol>
    <symbol id="i-left" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M12 6v12M6 12h12"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></symbol>
    <symbol id="i-up" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></symbol>
  </defs></svg>`;

  const NAV = [
    ['home', 'Home', '#home'],
    ['about', 'About', '#about'],
    ['services', 'Services', '#services'],
    ['work', 'Work', '#work'],
    ['process', 'Process', '#process'],
    ['contact', 'Contact', '#contact'],
    ['blog', 'Blog', 'blog.html'],
  ];
  const SERVICES = [
    ['service-design', 'Service design'],
    ['service-development', 'Service development'],
    ['agentic-software-development', 'Agentic software development'],
    ['ai-driven-development-pipelines', 'AI-driven development pipelines'],
    ['process-design', 'Process design'],
  ];

  /** page: home|blog|post|work|case|service · root: '' for top-level pages, '../' for pages in sub-folders */
  g.IM_CHROME = function (page, root = '') {
    const onHome = page === 'home';
    const href = (h) => (h.startsWith('#') ? (onHome ? h : root + 'index.html' + h) : root + h);
    const active = page === 'blog' || page === 'post' ? 'blog' : page === 'work' || page === 'case' ? 'work' : page === 'service' ? 'services' : 'home';
    const pills = NAV.map(([k, l, h]) => `<a href="${href(h)}" data-k="${k}" class="${k === active ? 'active' : ''}">${l}${k === 'blog' ? '<span class="new">NEW</span>' : ''}</a>`).join('');
    const mlinks = NAV.map(([k, l, h], i) => `<a class="ml ${k === active ? 'active' : ''}" href="${href(h)}" data-k="${k}"><span class="mono">0${i + 1}</span>${l}</a>`).join('');
    const head = `${SPRITE}
<div class="cursor" id="cursor"></div>
<div class="progress" id="progress" hidden></div>
<a class="skip" href="#main">Skip to content</a>
<header>
<nav class="site" id="nav" aria-label="Main">
  <div class="wrap">
    <div class="nav-left">
      <a class="logo" href="${onHome ? '#home' : root + 'index.html'}" aria-label="Ibrahim Mahbub — home"><span class="mark" aria-hidden="true">IM</span><span><b>Ibrahim Mahbub</b><span class="mono muted">Service design &amp; AI-driven development</span></span></a>
    </div>
    <div class="navpill" id="navpill">${pills}</div>
    <div class="nav-right">
      <a class="btn btn-primary nav-cta" href="${href('#contact')}">Let's talk<span class="ic"><svg aria-hidden="true"><use href="#i-arrow"/></svg></span></a>
      <button class="stack-btn" id="stackBtn" aria-label="Open menu" aria-expanded="false" aria-controls="mnav"><span class="bars"><i></i><i></i><i></i></span></button>
    </div>
  </div>
</nav>
<div class="mnav" id="mnav" aria-label="Mobile menu">
  ${mlinks}
  <div class="mfoot">
    <span class="chip status" style="align-self:flex-start"><i></i>Available for work · Finland</span>
    <a class="btn btn-primary" style="align-self:flex-start" href="${href('#contact')}">Let's talk<span class="ic"><svg aria-hidden="true"><use href="#i-arrow"/></svg></span></a>
  </div>
</div>
</header>`;
    const foot = `<footer class="site-foot">
  <div class="wrap fcols">
    <div class="fbrand"><b>Kh Ibrahim Mahbub</b><p>Service designer and developer in Lahti, Finland. Service design, service development, agentic software development and AI-driven development pipelines.</p></div>
    <nav aria-label="Services"><h2 class="mono">Services</h2>${SERVICES.map(([s, l]) => `<a href="${root}services/${s}.html">${l}</a>`).join('')}</nav>
    <nav aria-label="Explore"><h2 class="mono">Explore</h2><a href="${href('#about')}">About</a><a href="${root}work.html">All work</a><a href="${root}blog.html">Blog</a><a href="${href('#contact')}">Contact</a></nav>
    <nav aria-label="Elsewhere"><h2 class="mono">Elsewhere</h2><a href="https://www.linkedin.com/in/ibrahim-mahbub/" rel="me noopener" target="_blank">LinkedIn</a><a href="https://github.com/IbrahimMahbub" rel="me noopener" target="_blank">GitHub</a><a href="https://www.behance.net/IbrahimMahbub" rel="me noopener" target="_blank">Behance</a><a href="https://dribbble.com/IbrahimMahbub" rel="me noopener" target="_blank">Dribbble</a></nav>
  </div>
  <div class="wrap mono fbar"><span>© 2026 Kh Ibrahim Mahbub</span><span>Designed in Figma · Built with care in Finland</span><a href="#" id="toTop">Back to top ↑</a></div>
</footer>
<div class="copied" id="copied" role="status" aria-live="polite">Copied ✓</div>`;
    return { head, foot };
  };
})(typeof window !== 'undefined' ? window : globalThis);
