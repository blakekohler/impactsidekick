/* Anything for a Friend mock-ups: shared content and behaviour.
   Every fact below comes from anythingforafriend.com or its public Form 990s (checked Dec 4, 2026). */
window.AF = {
  name: 'Anything for a Friend',
  tagline: 'Help a Friend. Heal a Heart.',
  mission: 'We help the people in someone’s life step forward together, through small acts of kindness, when that person is facing a life-threatening illness or circumstance.',
  proof: [
    { n: '$2M+', l: 'raised for friends and their families' },
    { n: '87', l: 'friends and families with their own page' },
    { n: '2010', l: 'the year it started, with one spaghetti dinner' },
    { n: '11', l: 'annual Anything for a Friend 5Ks' }
  ],
  proofNote: 'From anythingforafriend.com: “Funds raised: Over 2 Million,” the friend list, the About page and the 5K pages.',
  story: 'It started in 2010 with three friends: Becky, her sister Brenda and their friend Denise. When Becky got hard news, Brenda and Denise did what friends do. They threw a community dinner with an auction, a boutique, a bake sale and a kids’ corner, and the whole town showed up. That night became Anything for a Friend.',
  steps: [
    { t: 'Tell us about your friend', d: 'Who they are, what they’re facing, and who’s ready to help. It takes five minutes.' },
    { t: 'Gather your circle', d: 'We help you form a small committee and plan an event that fits: a dinner, an auction, a balloon launch, a 5K team or a Giving Tree.' },
    { t: 'Everyone shows up', d: 'Gifts go through Anything for a Friend, a 501(c)(3), so they’re tax-deductible, and the money helps with your friend’s medical costs.' }
  ],
  ways: [
    { t: 'A community fundraiser', d: 'Dinners, silent auctions, boutiques, bake sales and balloon launches, planned with your friend’s own circle.', img: 'balloons' },
    { t: 'The Giving Tree', d: 'A tree full of gift cards and cash, delivered to a family who needs hope. We match up to $500, so every tree holds at least $1,000.', img: 'giving-tree' },
    { t: 'The annual 5K', d: 'A run and one-mile walk with a balloon launch. Teams of 25 or more get their own team shirt.', img: 'arch' },
    { t: 'Legacy funds', d: 'Lindsay’s Light and the Lesa Pace Math Scholarship carry on the light of friends we’ve lost.', img: 'lindsay' }
  ],
  current: {
    name: 'Clay Marriott',
    img: 'marriott-family',
    blurb: 'Clay and Heather are raising three kids, running a small farm and leading a 4-H group for local youth. This spring Clay was diagnosed with advanced cancer, and his community came together for him at Warren Park in Ogden.',
    quote: 'What really sets Clay apart is his heart for others.',
    quoteBy: 'Matt & Amy Marriott, Clay’s brother and sister-in-law'
  },
  givingTree: {
    match: 500,
    min: 1000,
    area: 'from Logan to Provo',
    how: 'Send a short note about what your friend is going through and why a Giving Tree would help their family.'
  },
  sponsors: [
    { t: 'Whole Heart', r: '$5,000 and up' },
    { t: 'Loving Heart', r: '$3,000 to $4,999' },
    { t: 'Giving Heart', r: '$1,000 to $2,999' }
  ],
  contact: { person: 'Becky Anderson', email: 'becky@anythingforafriend.com', phone: '801-913-0690', city: 'Layton, Utah' },
  ein: '27-3718732',
  social: [
    { n: 'Facebook', u: 'https://www.facebook.com/p/Anything-for-a-Friend-100064727194570/' },
    { n: 'Instagram', u: 'https://www.instagram.com/afaffoundation/' }
  ],
  amounts: [25, 50, 100, 250, 500]
};

AF.money = v => '$' + Number(v).toLocaleString('en-US');

/* Two views on one page: home, and the "Help a friend" page (#help, with #give as a spot on it). */
AF.route = () => {
  const h = location.hash, help = h === '#help' || h === '#give' || h === '#start';
  document.querySelectorAll('[data-view]').forEach(v => { v.hidden = (v.dataset.view === 'help') !== help; });
  if (h === '' || h === '#top' || h === '#help') { window.scrollTo(0, 0); return; }
  const t = document.getElementById(h === '#give' ? 'give-card' : h.slice(1));
  if (t) requestAnimationFrame(() => t.scrollIntoView());
};

/* "Start a fundraiser for my friend" request form (mock). */
AF.startForm = () => `<form class="af-form" data-start novalidate>
<div class="af-row"><label><span>Your name</span><input name="you" autocomplete="name" required></label>
<label><span>Your email</span><input name="email" type="email" autocomplete="email" required></label></div>
<div class="af-row"><label><span>Your phone</span><input name="phone" type="tel" autocomplete="tel"></label>
<label><span>Your friend’s name</span><input name="friend" required></label></div>
<label><span>What is your friend facing?</span><textarea name="what" rows="3" placeholder="A few sentences is plenty."></textarea></label>
<fieldset><legend>What would help most?</legend>
<label class="af-chk"><input type="radio" name="kind" value="event" checked> A community fundraiser</label>
<label class="af-chk"><input type="radio" name="kind" value="tree"> A Giving Tree</label>
<label class="af-chk"><input type="radio" name="kind" value="unsure"> Not sure yet, let’s talk</label>
</fieldset>
<label><span>Who else is ready to help? <i>(optional)</i></span><input name="circle" placeholder="Family, a ward, a team, coworkers…"></label>
<button class="af-btn" type="submit">Send to Becky</button>
<p class="af-demo">Mock-up: nothing is sent from this page.</p>
</form>
<div class="af-ok" hidden tabindex="-1"><h3>Thank you for stepping up.</h3><p>Becky will reach out to talk about <b data-friend>your friend</b> and what would help. If it’s urgent, call ${'801-913-0690'}.</p><a href="#top">Back to the homepage</a></div>`;

/* Giving widget: who it's for, amount buttons, other amount, monthly, demo submit. */
AF.giveForm = () => `<form class="af-form" data-give novalidate>
<label><span>Give to</span><select data-for><option>Wherever it’s needed most</option><option>Clay Marriott and family</option><option>The Giving Tree</option><option>Lindsay’s Light</option><option>Lesa Pace Math Scholarship</option></select></label>
<div class="af-freq" role="group" aria-label="How often"><button type="button" data-freq="once" aria-pressed="true">One time</button><button type="button" data-freq="monthly" aria-pressed="false">Monthly</button></div>
<div class="af-amts" data-amounts role="group" aria-label="Amount"></div>
<label><span>Other amount</span><input data-other inputmode="decimal" autocomplete="off" placeholder="$"></label>
<button class="af-btn" data-give-btn type="submit">Give</button>
<p class="af-demo">Mock-up: no payment is taken here. Gifts are tax-deductible; EIN ${AF.ein}.</p>
</form>
<div class="af-ok" hidden tabindex="-1"><h3>Thank you.</h3><p>Your gift of <b data-sum></b> to <b data-to></b> would arrive with a receipt by email right away.</p><a href="#top">Back to the homepage</a></div>`;

AF.giving = form => {
  const amts = form.querySelector('[data-amounts]'), other = form.querySelector('[data-other]'),
        btn = form.querySelector('[data-give-btn]'), freq = [...form.querySelectorAll('[data-freq]')];
  let amount = 100, monthly = false;
  amts.innerHTML = AF.amounts.map(v => `<button type="button" class="af-amt" data-v="${v}">${AF.money(v)}</button>`).join('');
  const render = () => {
    amts.querySelectorAll('.af-amt').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.v === amount && !other.value)));
    freq.forEach(f => f.setAttribute('aria-pressed', String((f.dataset.freq === 'monthly') === monthly)));
    btn.textContent = amount ? `Give ${AF.money(amount)}${monthly ? ' a month' : ''}` : 'Give';
  };
  amts.addEventListener('click', e => { const b = e.target.closest('.af-amt'); if (!b) return; amount = +b.dataset.v; other.value = ''; render(); });
  other.addEventListener('input', () => { amount = Math.max(0, Math.round(+other.value.replace(/[^0-9.]/g, '') || 0)); render(); });
  freq.forEach(f => f.addEventListener('click', () => { monthly = f.dataset.freq === 'monthly'; render(); }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!amount) { other.focus(); return; }
    const ok = form.nextElementSibling;
    ok.querySelector('[data-sum]').textContent = AF.money(amount) + (monthly ? ' a month' : '');
    ok.querySelector('[data-to]').textContent = form.querySelector('[data-for]').value.replace('Wherever it’s needed most', 'Anything for a Friend');
    form.hidden = true; ok.hidden = false; ok.focus();
  });
  render();
};

AF.boot = () => {
  document.querySelectorAll('[data-start-slot]').forEach(s => s.innerHTML = AF.startForm());
  document.querySelectorAll('[data-give-slot]').forEach(s => s.innerHTML = AF.giveForm());
  document.querySelectorAll('form[data-give]').forEach(AF.giving);
  document.querySelectorAll('form[data-start]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const req = [...f.querySelectorAll('[required]')].find(i => !i.value.trim());
    if (req) { req.focus(); return; }
    const ok = f.nextElementSibling;
    ok.querySelector('[data-friend]').textContent = f.friend.value.trim();
    f.hidden = true; ok.hidden = false; ok.focus();
  }));
  document.querySelectorAll('form.signup').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.innerHTML = '<p style="margin:0">You’re on the list. We’ll let you know when a friend needs help.</p>'; }));
  document.querySelectorAll('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
  window.addEventListener('hashchange', AF.route);
  AF.route();
};
