/* Utah Refugee Connection mock-ups: shared content and behaviour.
   Every fact below comes from serverefugees.org or the Cultural Nights sign-up page
   it links to (both checked Nov 30, 2026). Volunteer names are deliberately not used. */
window.URC = {
  name: 'Utah Refugee Connection',
  tagline: 'Together, we thrive',
  hero: 'Create belonging for refugees in Utah',
  heroLine: 'Be the reason someone feels at home again, right here in our community.',
  proof: [
    { n: '70,000+', l: 'refugees living in Utah' },
    { n: '400', l: 'General Kits a month, at the busiest times' },
    { n: '4-star', l: 'Charity Navigator rating' }
  ],
  /* Cultural Nights, from the SignUpGenius list. Spots: 250 per night. */
  nights: [
    { d: '2026-11-04', filled: 49 },
    { d: '2027-01-13', filled: 30 },
    { d: '2027-03-17', filled: 4 }
  ],
  cap: 250,
  night: {
    title: 'Refugee Cultural Night',
    time: '7:00 p.m.',
    place: 'Granite School District Board Room',
    addr: '2500 South State Street, Salt Lake City, UT 84115',
    ages: 'Family-friendly, for adults and children 8 and older',
    who: 'Families, youth groups, service organizations and school groups',
    what: 'Speakers from Utah’s refugee communities share their country and culture, why they had to leave, and what rebuilding a life in Utah is like. Some nights focus on one community, such as Congolese, Bhutanese or Somali, or on refugee teens and college students.',
    gift: 'Gas or grocery gift cards are welcome but never required. Please mark the value on each card.',
    cosponsor: 'Co-sponsored with Granite School District Family Engagement Centers'
  },
  ways: [
    { k: 'kits', t: 'Assemble General Kits', w: 'Families, wards, schools, workplaces', d: 'Toilet paper, toothpaste, a toothbrush, a dish cloth, two razors, dish soap, body soap, deodorant and all-purpose spray, packed in a sturdy reusable bag.', img: 'craft' },
    { k: 'drive', t: 'Run a donation drive', w: 'Any group', d: 'Diapers (sizes 4 to 7 are needed most), 100 to 120 oz bottles of laundry detergent, and new strollers, car seats and pack-n-plays.', img: 'back-to-school' },
    { k: 'eagle', t: 'Eagle Scout project', w: 'Scouts and a parent or leader', d: 'Review the one-page requirements, then the Scout calls 801-871-5903 with a parent or leader present.', img: 'hallway' },
    { k: 'events', t: 'Help at a community event', w: 'Individuals and groups', d: 'World Refugee Day, Back-to-School, Halloween, Refugee Mother’s Day and International Women’s Day celebrations.', img: 'tent' }
  ],
  partners: [
    { t: 'Refugee Youth Mentor', o: 'Catholic Community Services', d: 'A year as a friend to a newly arrived student. Best for ages 21 and up, with a background check.' },
    { t: 'Youth Tutor', o: 'Catholic Community Services', d: 'Support a refugee child’s schoolwork, matched to your skills.' },
    { t: 'Teach English and other skills', o: 'English Skills Learning Center', d: 'Volunteer-taught classes for adult learners.' },
    { t: 'Tuesday morning English tutors', o: 'Good Samaritan Foundation', d: 'One-to-one or small-group English practice with adults.' },
    { t: 'Know Your Neighbor', o: 'Salt Lake City Mayor’s Office', d: 'Family mentoring, skills share and program volunteers.' },
    { t: 'Sewing teacher', o: 'Refugee Education and Training Center', d: 'Basic sewing through alterations, for a new cohort of women.' }
  ],
  dropoff: { name: 'The Sharehouse', addr: '3134 South 300 East, South Salt Lake', hours: 'Mondays and Wednesdays, 10 a.m. to 2 p.m.' },
  phone: '801-871-5903',
  email: 'info@utahrefugee.org',
  stories: [
    { q: 'This is all a dream to me. I am very grateful to everyone who believed in me, even when I didn’t believe in myself.', a: 'Jolly', c: 'Congo' },
    { q: 'Money cannot buy happiness. I encourage you to find happiness where you are and with what you have.', a: 'Adhal', c: 'South Sudan' }
  ],
  social: [
    { n: 'Instagram', u: 'https://www.instagram.com/serverefugees/' },
    { n: 'Facebook', u: 'https://www.facebook.com/Serve-Refugees-1705536079684637/' },
    { n: 'TikTok', u: 'https://www.tiktok.com/@serverefugees' }
  ]
};

URC.today = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
URC.date = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
/* Past dates hide themselves: only nights from today on are offered. */
URC.upcoming = () => URC.nights.filter(n => URC.date(n.d) >= URC.today());
URC.fmt = (s, o) => URC.date(s).toLocaleDateString('en-US', o || { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
URC.left = n => URC.cap - n.filled;

/* Two views on one page: home and the volunteer page, switched by #volunteer. */
URC.route = () => {
  const vol = location.hash === '#volunteer' || location.hash.startsWith('#v-');
  document.querySelectorAll('[data-view]').forEach(v => { v.hidden = (v.dataset.view === 'volunteer') !== vol; });
  if (location.hash === '' || location.hash === '#top' || location.hash === '#volunteer') { window.scrollTo(0, 0); return; }
  const t = document.getElementById(location.hash.slice(1));
  if (t) requestAnimationFrame(() => t.scrollIntoView());
};

/* Next Cultural Night line, used in heroes. */
URC.next = () => { const n = URC.upcoming()[0]; return n ? { when: URC.fmt(n.d, { weekday: 'short', month: 'short', day: 'numeric' }), left: URC.left(n), d: n.d } : null; };

/* Sign-up form markup. Options: { compact } */
URC.form = () => `<div class="su" data-signup>
<form novalidate>
<fieldset class="su-what"><legend>What would you like to do?</legend>
<label><input type="radio" name="what" value="night" checked><span>Attend a Cultural Night</span></label>
<label><input type="radio" name="what" value="kits"><span>Assemble kits</span></label>
<label><input type="radio" name="what" value="drive"><span>Run a donation drive</span></label>
<label><input type="radio" name="what" value="eagle"><span>Eagle Scout project</span></label>
<label><input type="radio" name="what" value="events"><span>Help at an event</span></label>
</fieldset>
<fieldset class="su-dates" data-dates><legend>Pick a night</legend><div data-date-list></div></fieldset>
<div class="su-row">
<label class="su-f"><span>How many people?</span>
<span class="su-step"><button type="button" data-step="-1" aria-label="One fewer">−</button><input data-count inputmode="numeric" value="1" aria-label="Number of people"><button type="button" data-step="1" aria-label="One more">+</button></span></label>
<label class="su-f"><span>Group name <i>(optional)</i></span><input name="group" autocomplete="organization" placeholder="Ward, school or company"></label>
</div>
<div class="su-row">
<label class="su-f"><span>Your name</span><input name="name" autocomplete="name" required></label>
<label class="su-f"><span>Email</span><input name="email" type="email" autocomplete="email" required></label>
</div>
<p class="su-private">Your name and email are only seen by the Utah Refugee Connection team. They are never shown on this page.</p>
<p class="su-err" data-err role="alert" hidden></p>
<button class="su-go" type="submit" data-go>Save my spot</button>
<p class="su-demo">Mock-up: nothing is sent from this page.</p>
</form>
<div class="su-ok" hidden tabindex="-1"><h3 data-ok-h>You’re signed up.</h3><p data-ok-p></p><p class="su-ok-links"><a data-ics download="cultural-night.ics" href="#">Add to my calendar</a> <a href="https://www.google.com/maps/search/?api=1&query=2500+South+State+Street+Salt+Lake+City+UT+84115" target="_blank" rel="noopener">Directions</a></p><button type="button" class="su-again" data-again>Sign up someone else</button></div>
</div>`;

URC.signup = root => {
  const form = root.querySelector('form'), list = root.querySelector('[data-date-list]'),
        dates = root.querySelector('[data-dates]'), count = root.querySelector('[data-count]'),
        go = root.querySelector('[data-go]'), err = root.querySelector('[data-err]'), ok = root.querySelector('.su-ok');
  const up = URC.upcoming();
  list.innerHTML = up.length ? up.map((n, i) => `<label class="su-date"><input type="radio" name="night" value="${n.d}" ${i === 0 ? 'checked' : ''}><span><b>${URC.fmt(n.d, { weekday: 'long', month: 'long', day: 'numeric' })}</b><small>${URC.fmt(n.d, { year: 'numeric' })} · 7:00 p.m.</small><em>${URC.left(n)} spots left</em></span></label>`).join('')
    : '<p>New dates are coming soon. Leave your email and we’ll tell you first.</p>';
  const what = () => form.querySelector('[name=what]:checked').value;
  const render = () => {
    const w = what(); dates.hidden = w !== 'night';
    go.textContent = w === 'night' ? 'Save my spot' : 'Send to our team';
  };
  form.addEventListener('change', render);
  root.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
    count.value = Math.min(250, Math.max(1, (parseInt(count.value, 10) || 1) + +b.dataset.step));
  }));
  root.select = k => { const r = form.querySelector(`[name=what][value=${k}]`); if (r) { r.checked = true; render(); } };
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim(), email = form.email.value.trim();
    if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.hidden = false; err.textContent = 'Please add your name and an email we can reach you at.'; (name ? form.email : form.name).focus(); return; }
    err.hidden = true;
    const n = parseInt(count.value, 10) || 1, w = what(), first = name.split(' ')[0];
    const ics = root.querySelector('[data-ics]');
    if (w === 'night') {
      const d = form.querySelector('[name=night]:checked')?.value;
      root.querySelector('[data-ok-h]').textContent = `See you there, ${first}.`;
      root.querySelector('[data-ok-p]').textContent = `${n} ${n === 1 ? 'spot is' : 'spots are'} saved for ${URC.fmt(d)} at 7:00 p.m., Granite School District Board Room, 2500 South State Street. In the real version, a confirmation and a reminder the day before go to ${email}.`;
      const ds = d.replace(/-/g, '');
      ics.hidden = false;
      ics.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//URC mock//EN\r\nBEGIN:VEVENT\r\nUID:${ds}-urc-mock\r\nDTSTAMP:${ds}T000000Z\r\nDTSTART;TZID=America/Denver:${ds}T190000\r\nDTEND;TZID=America/Denver:${ds}T203000\r\nSUMMARY:Refugee Cultural Night\r\nLOCATION:Granite School District Board Room, 2500 South State Street, Salt Lake City, UT 84115\r\nEND:VEVENT\r\nEND:VCALENDAR`);
    } else {
      const label = form.querySelector('[name=what]:checked').nextElementSibling.textContent.toLowerCase();
      root.querySelector('[data-ok-h]').textContent = `Thank you, ${first}.`;
      root.querySelector('[data-ok-p]').textContent = `In the real version this goes straight to the team, who reply to ${email} to plan your ${label === 'help at an event' ? 'event help' : label} for ${n} ${n === 1 ? 'person' : 'people'}, with the current needs list.`;
      ics.hidden = true;
    }
    form.hidden = true; ok.hidden = false; ok.focus();
  });
  root.querySelector('[data-again]').addEventListener('click', () => { form.reset(); count.value = 1; render(); ok.hidden = true; form.hidden = false; form.querySelector('input').focus(); });
  render();
};

URC.boot = () => {
  window.addEventListener('hashchange', URC.route);
  URC.route();
  document.querySelectorAll('[data-signup-slot]').forEach(s => { s.innerHTML = URC.form(); });
  document.querySelectorAll('[data-signup]').forEach(URC.signup);
  /* Buttons like <a href="#volunteer" data-pick="kits"> preselect the form. */
  document.querySelectorAll('[data-pick]').forEach(a => a.addEventListener('click', () => {
    setTimeout(() => { const s = document.querySelector('[data-signup]'); s && s.select && s.select(a.dataset.pick); const f = document.getElementById('v-form'); f && f.scrollIntoView(); }, 30);
  }));
  const nx = URC.next();
  document.querySelectorAll('[data-next]').forEach(e => { e.textContent = nx ? `${nx.when}, 7:00 p.m.` : 'New dates coming soon'; });
  document.querySelectorAll('[data-next-left]').forEach(e => { e.textContent = nx ? `${nx.left} spots left` : ''; });
  document.addEventListener('click', e => { const a = e.target.closest('[data-pick-date]'); if (!a) return; setTimeout(() => { const s = document.querySelector('[data-signup]'); s && s.select && s.select('night'); const r = document.querySelector(`[name=night][value="${a.dataset.pickDate}"]`); if (r) r.checked = true; }, 30); });
  document.querySelectorAll('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
  document.querySelectorAll('[data-ways]').forEach(e => { e.innerHTML = URC.ways.map(w => e.dataset.ways === 'img'
    ? `<article class="way"><img src="img/${w.img}.jpg" alt="" loading="lazy"><div><h3>${w.t}</h3><small>${w.w}</small><p>${w.d}</p><a href="#volunteer" data-pick="${w.k}">Sign up</a></div></article>`
    : `<article class="way"><h3>${w.t}</h3><small>${w.w}</small><p>${w.d}</p><a href="#volunteer" data-pick="${w.k}">Sign up</a></article>`).join(''); });
  document.querySelectorAll('[data-partners]').forEach(e => { e.innerHTML = URC.partners.map(p => `<li><b>${p.t}</b><small>with ${p.o}</small><span>${p.d}</span></li>`).join(''); });
  /* data-pick links inside generated content */
  document.querySelectorAll('[data-ways] [data-pick]').forEach(a => a.addEventListener('click', () => {
    setTimeout(() => { const s = document.querySelector('[data-signup]'); s && s.select && s.select(a.dataset.pick); const f = document.getElementById('v-form'); f && f.scrollIntoView(); }, 30);
  }));
};
