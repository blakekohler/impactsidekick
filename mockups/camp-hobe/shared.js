/* Camp Hobé mock-ups: shared content and behaviour.
   Every fact below comes from camphobekids.org (checked Nov 30, 2026). */
window.CH = {
  tagline: 'Kids. Cancer. Camp.',
  mission: 'Psychosocial support programs for children being treated for cancer and similarly-treated disorders, and their families, across Utah and the Intermountain area.',
  proof: [
    { n: '1985', l: 'first summer camp, with fifteen campers' },
    { n: '~300', l: 'kids at camp each summer' },
    { n: '4', l: 'summer camp sessions, plus free family outings' },
    { n: '$1,000', l: 'sends one camper to a full week of camp' }
  ],
  proofNote: 'From Camp Hobé’s camp history and donate pages.',
  programs: [
    { t: 'Day Camp & Hobé Juniors', a: 'Ages 4–8', d: 'Two days at camp. The youngest go home each night; ages 6 to 8 stay overnight.', img: 'logs' },
    { t: 'Kids Week', a: 'Ages 7–11', d: 'Five days and nights at Camp Wapiti with their cabin group.', img: 'zipline' },
    { t: 'Teen Week', a: 'Ages 12–19', d: 'Five days of ropes courses, archery, swimming and friends who get it.', img: 'hillside' },
    { t: 'Virtual Camp', a: 'Ages 6–19', d: 'Four days of live online programming, two hours a day, from home.', img: 'cabin' },
    { t: 'Family outings', a: 'The whole family', d: 'Free outings through the year, like hockey and basketball games, carnivals and movie premieres.', img: 'archery' }
  ],
  amounts: [
    { v: 35, t: 'covers the camp fee for one child at a 5-day camp' },
    { v: 200, t: 'covers a day of in-person camp for one child' },
    { v: 1000, t: 'adopts one camper for a full 5-day camp' },
    { v: 2400, t: 'adopts a whole cabin of campers for 2-day camp' },
    { v: 8000, t: 'adopts a whole cabin of campers for a 5-day camp' }
  ],
  moreAmounts: [
    { v: 20, t: 'a family outing for one participant' },
    { v: 250, t: 'lunch for Day Camp campers for one day' },
    { v: 500, t: 'lunch for Kids Week campers for one day' },
    { v: 4000, t: 'the interactive Virtual Camp platform' }
  ],
  camp: {
    place: 'Camp Wapiti, Settlement Canyon, near Tooele',
    drive: 'About 45 minutes from downtown Salt Lake City',
    features: ['17 cabins and a main lodge', 'Outdoor pool and sand volleyball', 'Ropes course, zip line and giant swing', 'Archery, crafts, hikes and campfire every night'],
    medical: 'An onsite infirmary staffed by oncology-trained or pediatric nurses, with a doctor, PA or nurse practitioner on site at all times. Primary Children’s Hospital provides medical support.'
  },
  quotes: [
    { q: 'Hobé has been a light in dark times.', a: 'Camper' },
    { q: 'It helps me realize that I am not alone.', a: 'Camper' },
    { q: 'Everyone is accepted or appreciated in their own way.', a: 'Camper' }
  ],
  partners: ['Primary Children’s Hospital', 'Huntsman Cancer Institute', 'Utah Elks · Camp Wapiti', 'American Camp Association', 'Children’s Oncology Camping Association', 'Community Health Charities'],
  cost: 'Families pay only a small registration fee ($10 to $35), fee waivers are available, and family outings are free. No child is turned away for money.',
  otherWays: ['Mail a check to Camp Hobé, Inc., P.O. Box 520755, Salt Lake City, UT 84152-0755', 'Venmo or PayPal', 'Workplace giving', 'Live PC Give PC and Mightycause', 'Donate your car', 'In-kind donations'],
  address: ['Camp Hobé, Inc.', 'P.O. Box 520755', 'Salt Lake City, UT 84152-0755'],
  social: [
    { n: 'Facebook', u: 'https://www.facebook.com/CampHobe/' },
    { n: 'Instagram', u: 'https://www.instagram.com/CampHobe/' },
    { n: 'YouTube', u: 'https://www.youtube.com/user/CampHobeVideos' }
  ]
};

CH.money = v => '$' + Number(v).toLocaleString('en-US');

/* Two views on one page: home and the giving page, switched by #give. */
CH.route = () => {
  const give = location.hash === '#give';
  document.querySelectorAll('[data-view]').forEach(v => { v.hidden = (v.dataset.view === 'give') !== give; });
  if (give || location.hash === '' || location.hash === '#top') { window.scrollTo(0, 0); return; }
  const t = document.getElementById(location.hash.slice(1));
  if (t) requestAnimationFrame(() => t.scrollIntoView());
};

/* Giving widget: frequency toggle, amount buttons, other amount, impact line, demo submit. */
CH.giving = root => {
  const amts = root.querySelector('[data-amounts]'), line = root.querySelector('[data-impact]'),
        other = root.querySelector('[data-other]'), btn = root.querySelector('[data-give-btn]'),
        freq = [...root.querySelectorAll('[data-freq]')];
  let amount = 1000, monthly = false;
  amts.innerHTML = CH.amounts.map(a => `<button type="button" class="amt" data-v="${a.v}" aria-pressed="false">${CH.money(a.v)}</button>`).join('');
  const render = () => {
    amts.querySelectorAll('.amt').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.v === amount && !other.value)));
    freq.forEach(f => f.setAttribute('aria-pressed', String((f.dataset.freq === 'monthly') === monthly)));
    const m = CH.amounts.find(a => a.v === amount);
    if (!amount) line.textContent = 'Enter an amount to see what it does.';
    else if (monthly) line.textContent = `${CH.money(amount)} a month is ${CH.money(amount * 12)} a year for campers and their families.`;
    else line.textContent = m ? `${CH.money(amount)} ${m.t}.` : `${CH.money(amount)} goes straight to camp and family outings.`;
    btn.textContent = amount ? `Give ${CH.money(amount)}${monthly ? ' a month' : ''}` : 'Give';
  };
  amts.addEventListener('click', e => { const b = e.target.closest('.amt'); if (!b) return; amount = +b.dataset.v; other.value = ''; render(); });
  other.addEventListener('input', () => { amount = Math.max(0, Math.round(+other.value.replace(/[^0-9.]/g, '') || 0)); render(); });
  freq.forEach(f => f.addEventListener('click', () => { monthly = f.dataset.freq === 'monthly'; render(); }));
  const form = root.querySelector('form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!amount) { other.focus(); return; }
    const ok = root.querySelector('.give-ok');
    form.hidden = true; ok.hidden = false;
    ok.querySelector('[data-sum]').textContent = CH.money(amount) + (monthly ? ' a month' : '');
    ok.focus();
  });
  render();
};

CH.giveForm = () => `<div data-giving>
<form novalidate>
<div class="freq" role="group" aria-label="How often"><button type="button" data-freq="once">One time</button><button type="button" data-freq="monthly">Monthly</button></div>
<div class="amts" data-amounts role="group" aria-label="Amount"></div>
<label class="other"><span>Other amount</span><input data-other inputmode="decimal" autocomplete="off" placeholder="$ amount"></label>
<p class="impact" data-impact aria-live="polite"></p>
<button class="givebtn" data-give-btn type="submit">Give</button>
<p class="demo">Mock-up: no payment is taken here.</p>
</form>
<div class="give-ok" hidden tabindex="-1"><h3>Thank you.</h3><p>Your gift of <b data-sum></b> would go straight to camp. In the real version, a receipt arrives by email right away.</p><a href="#top">Back to the homepage</a></div>
</div>`;

CH.boot = () => {
  window.addEventListener('hashchange', CH.route);
  CH.route();
  document.querySelectorAll('[data-giving]').forEach(CH.giving);
  document.querySelectorAll('form.signup').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); f.innerHTML = '<p style="margin:0">You’re on the list. Thanks for staying close to camp.</p>'; }));
  document.querySelectorAll('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
};
