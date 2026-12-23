/* Round 3 shared header, footer, palette switch and mock forms. */
(function(){
  const page = document.body.dataset.page || '';
  const link = (href, label, key, cls) => `<a href="${href}"${key===page?' aria-current="page"':''}${cls?` class="${cls}"`:''}>${label}</a>`;
  const header = `<div class="concept">Round 3 concept from Impact Sidekick, built from Mike's notes. Mock-up only: forms don't send and videos don't play.
    <button type="button" data-theme>Show the green and gold palette</button></div>
  <header class="site"><div class="wrap">
    <a class="logo" href="index.html"><img src="../img/mark.png" alt=""><span>Say Yes Foundation<small>Changing lives, one heart at a time</small></span></a>
    <button class="menu-btn" type="button" aria-expanded="false" data-menu>Menu</button>
    <nav aria-label="Main">${link('index.html#path','Start here','home')}${link('speaking.html','Speaking','speaking')}${link('books.html','Books','books')}${link('journal.html','Daily Journal','journal')}${link('index.html#community','Community','community')}${link('index.html#about','About','about')}${link('index.html#give','Give','give','quiet')}</nav>
    <a class="btn" href="index.html#watch">Watch the free training</a>
  </div></header>`;
  const footer = `<footer class="site"><div class="wrap">
    <div><b style="color:#fff;font:700 18px 'Playfair Display',serif">The Say Yes Foundation</b><p style="margin:8px 0 0">Helping people put down the shame they were taught. Founded by Mike and Christine Gifford in 1988.</p></div>
    <div><h4>Start</h4><a href="index.html#watch">Free 13-minute training</a><a href="index.html#path">The Insight Trap</a><a href="journal.html">Daily Journal</a></div>
    <div><h4>Mike and Christine</h4><a href="speaking.html">Speaking</a><a href="books.html">Books</a><a href="index.html#about">Our story</a></div>
    <div><h4>Join in</h4><a href="index.html#community">Community</a><a href="index.html#give">Give</a><a href="mailto:gif@sayyesfoundation.org">gif@sayyesfoundation.org</a></div>
    <div class="legal">The Say Yes to Abundant Living Foundation is a 501(c)(3) nonprofit · EIN 74-2539674 · 2828 Dimond Dr, West Jordan, UT 84084 · 801.566.3962<br>If things feel heavy, call or text 988, any time. This work is not a substitute for clinical care.</div>
  </div></footer>`;
  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);
  const params = new URLSearchParams(location.search);
  const setTheme = g => { document.body.classList.toggle('green', g); const b=document.querySelector('[data-theme]'); if(b) b.textContent = g ? 'Show the navy and gold palette' : 'Show the green and gold palette'; };
  setTheme(params.get('palette') === 'green');
  document.addEventListener('click', e => {
    if (e.target.closest('[data-theme]')) setTheme(!document.body.classList.contains('green'));
    const m = e.target.closest('[data-menu]');
    if (m) { const n = document.querySelector('header.site nav'); const open = n.classList.toggle('open'); m.setAttribute('aria-expanded', open); }
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('form[data-mock]'); if (!f) return;
    e.preventDefault(); f.hidden = true; const ok = f.nextElementSibling; if (ok) { ok.hidden = false; ok.focus(); }
  });
})();
