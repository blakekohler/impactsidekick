/* Round 3: shared header, footer, option switcher and mock forms. */
(function(){
  const b=document.body, page=b.dataset.page, opts={a:'Proof first',b:'Tonight',c:'Two doors',d:'The two of us'};
  let opt=b.dataset.opt;
  try{ if(opt) localStorage.setItem('sy-opt',opt); else opt=localStorage.getItem('sy-opt'); }catch(e){}
  if(!opts[opt]) opt='a';
  const home='option-'+opt+'.html', at=h=>page==='home'?h:home+h;
  const nav=(h,t,k)=>'<a href="'+h+'"'+(k===page?' aria-current="page"':'')+'>'+t+'</a>';
  b.insertAdjacentHTML('afterbegin','<div class="concept"><a href="index.html">All four options</a>'+Object.entries(opts).map(([k,t])=>'<a href="option-'+k+'.html"'+(k===opt?' aria-current="true"':'')+'>'+k.toUpperCase()+' '+t+'</a>').join('')+'</div>'+
  '<header class="site"><div class="wrap"><a class="logo" href="'+home+'"><img src="img/mark.png" alt=""><span>Say Yes Foundation<small>Changing lives, one heart at a time</small></span></a><button class="menu-btn" type="button" aria-expanded="false" data-menu>Menu</button><nav aria-label="Main">'+nav('speaking.html','Speaking','speaking')+nav('journal.html','Daily Journal','journal')+nav('books.html','Books','books')+nav('courses.html','Courses','courses')+nav(at('#community'),'Community')+nav(at('#about'),'About')+nav(at('#give'),'Give')+'</nav><a class="btn" href="'+(page==='courses'?'journal.html#begin':'#begin').replace(/^#begin$/,document.getElementById('begin')?'#begin':'journal.html#begin')+'">Start free</a></div></header>');
  b.insertAdjacentHTML('beforeend','<footer class="site"><div class="wrap"><div><b style="font:700 20px \'Playfair Display\',serif;color:#fff">The Say Yes Foundation</b><p>Helping people put down the shame they were taught. Founded by Mike and Christine Gifford in 1988.</p></div><div><h4>Start</h4><a href="journal.html">Daily Journal</a><a href="'+at('#watch')+'">Free intro</a><a href="courses.html">Courses</a></div><div><h4>Mike and Christine</h4><a href="speaking.html">Speaking</a><a href="books.html">Books</a><a href="'+at('#about')+'">Our story</a></div><div><h4>Follow along</h4><a href="https://www.youtube.com/@SayYesFoundation">YouTube</a><a href="https://www.instagram.com/sayyesfoundation/">Instagram</a><a href="https://www.linkedin.com/in/mike-gifford/">LinkedIn</a></div><div class="legal">The Say Yes to Abundant Living Foundation is a 501(c)(3) nonprofit, EIN 74-2539674. 2828 Dimond Dr, West Jordan, UT 84084. 801.566.3962. gif@sayyesfoundation.org<br>If things feel heavy, call or text 988, any time. This work supports clinical care and doesn’t replace it.<br>Design concept by Impact Sidekick. Forms don’t send and videos don’t play yet.</div></div></footer>');
  document.addEventListener('click',e=>{
    const m=e.target.closest('[data-menu]'); if(m){const o=document.querySelector('header.site nav').classList.toggle('open'); m.setAttribute('aria-expanded',o);}
    const d=e.target.closest('.doors button'); if(d){document.querySelectorAll('.doors button').forEach(x=>x.setAttribute('aria-pressed',x===d)); document.getElementById('q').textContent=d.dataset.q;}
    const c=e.target.closest('[data-copy]'); if(c) navigator.clipboard.writeText(document.getElementById(c.dataset.copy).textContent).then(()=>{c.textContent='Copied'},()=>{c.textContent='Select the text to copy it'});
  });
  document.addEventListener('submit',e=>{const f=e.target.closest('form[data-mock]'); if(!f)return; e.preventDefault(); f.hidden=true; const o=f.nextElementSibling; o.hidden=false; o.focus();});
  if(location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
