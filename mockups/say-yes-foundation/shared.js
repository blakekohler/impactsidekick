/* Say Yes Foundation mock-ups: shared content and behaviour.
   Every fact below comes from sayyesfoundation.org (home, About, Work With Me, The Insight Trap; checked Dec 14, 2026). */
window.SY = {
  name: 'The Say Yes Foundation',
  legal: 'The Say Yes to Abundant Living Foundation',
  tagline: 'Changing lives, one heart at a time.',
  hero: 'What if the problem was never you?',
  heroSub: 'For heart-sensitive, high-functioning adults who understand their shame completely and still can’t seem to change it. A ten-minute daily practice, and a community where being seen is the point, not the risk.',
  proof: [
    { n: '1987', l: 'founded by Mike and Christine Gifford' },
    { n: '40+', l: 'years in recovery rooms, as a member, sponsor and leader' },
    { n: '3', l: 'books Mike and Christine have written together' },
    { n: '10', l: 'minutes a day: the whole practice' }
  ],
  patterns: [
    { t: 'The insight trap', d: 'You can explain your patterns better than most people ever could. And you are still stuck.' },
    { t: 'Living split in two', d: 'Performing “fine” on the outside while feeling like a fraud underneath.' },
    { t: 'Self-punishment as motivation', d: 'Believing that being harder on yourself is what keeps you growing.' },
    { t: 'Inherited shame', d: 'Somewhere you learned your worth was conditional. It was a lesson taught to you, not a flaw.' }
  ],
  joy: [
    { t: 'Love', d: 'Your first lived rep, ten minutes a day.' },
    { t: 'Forgiveness', d: 'Self-forgiveness comes first, on purpose. You can’t offer anyone what you’ve never received inwardly.' },
    { t: 'Gratitude', d: 'Practiced daily, until it feels normal.' },
    { t: 'Authenticity', d: 'Stop performing fine and start actually feeling free.' }
  ],
  joyNote: 'Four steps, in order, ten minutes a day. Not a retreat you disappear into. A rep. Then another one tomorrow.',
  phases: [
    { n: '01', t: 'Name it clearly', d: 'Shame was a system taught to you, not a truth born in you. The pretending gets to stop.', win: 'The relief of finally understanding you were never the problem.' },
    { n: '02', t: 'Practice the Portal', d: 'Love and Forgiveness become your first lived reps, ten minutes a day, built into a real life with a job and kids and laundry.', win: 'The first day you notice you were kinder to yourself without trying.' },
    { n: '03', t: 'Become yourself fully', d: 'Authenticity stops being a scary word and starts being a way of living.', win: 'Catching yourself living honestly, and realizing it no longer costs you anything.' }
  ],
  founders: 'For years, Mike lived a double life. He was sure that if anyone knew him the way he knew himself, they would hate him the way he hated himself. In 1988 he sat in front of a national television audience and said the thing nobody was supposed to say out loud, and he has been telling the truth about it ever since. Christine stayed through the parts of the story he was once most afraid to tell. They have been married more than fifty years, and they founded the Say Yes Foundation together in 1987.',
  books: ['When Love Hurts', 'When Love Heals', 'All There Is Is Love'],
  mission: 'We believe no one is broken. We believe people were handed stories about their own worth that were never true, and that those stories can be put down.',
  ripple: 'When one person stops relating to themselves with contempt, it does not stay inside them. It reaches their marriage, their friendships, their kids.',
  community: 'Cohort rooms, general chat, and spaces that grow with you as the work deepens. Shame grows in isolation. It loosens in company.',
  guarantee: 'If you begin the journey, show up, do the practice, and nothing shifts toward self-acceptance, you get a full refund.',
  contact: { email: 'gif@sayyesfoundation.org', address: '2828 Dimond Dr, West Jordan, UT 84084' },
  ein: '74-2539674',
  amounts: [25, 50, 100, 250]
};

SY.money = v => '$' + Number(v).toLocaleString('en-US');

/* Two views on one page: home, and Give (#give). */
SY.route = () => {
  const give = location.hash === '#give';
  document.querySelectorAll('[data-view]').forEach(v => { v.hidden = (v.dataset.view === 'give') !== give; });
  if (location.hash === '' || location.hash === '#top' || give) { window.scrollTo(0, 0); return; }
  const t = document.getElementById(location.hash.slice(1));
  if (t) requestAnimationFrame(() => t.scrollIntoView());
};

/* Free guide form (mock). */
SY.guideForm = () => `<form class="af-form" data-guide novalidate>
<div class="af-row"><label><span>First name</span><input name="first" autocomplete="given-name" required></label>
<label><span>Email</span><input name="email" type="email" autocomplete="email" required></label></div>
<button class="af-btn" type="submit">Send me The Insight Trap</button>
<p class="af-demo">Mock-up: nothing is sent from this page.</p>
</form>
<div class="af-ok" hidden tabindex="-1"><h3>It’s on its way.</h3><p>Check your inbox for The Insight Trap. Near the end there’s a three-minute practice: your first rep.</p></div>`;

/* Giving form (mock): what it supports, monthly or once, amounts. */
SY.giveForm = () => `<form class="af-form" data-give novalidate>
<div class="af-freq" role="group" aria-label="How often"><button type="button" aria-pressed="true" data-f="m">Monthly</button><button type="button" aria-pressed="false" data-f="o">One time</button></div>
<div class="af-amts">${SY.amounts.map((a, i) => `<button type="button" class="af-amt" aria-pressed="${i === 1}" data-a="${a}">${SY.money(a)}</button>`).join('')}</div>
<label><span>Other amount</span><input name="other" inputmode="decimal" placeholder="$"></label>
<div class="af-row"><label><span>Name</span><input name="name" autocomplete="name"></label><label><span>Email</span><input name="email" type="email" autocomplete="email"></label></div>
<label class="af-chk"><input type="checkbox" name="honor"> Give in honor of someone</label>
<button class="af-btn" type="submit" data-label>Give $50 monthly</button>
<p class="af-demo">Concept only: nothing is charged. The Say Yes to Abundant Living Foundation is a 501(c)(3); EIN ${SY.ein}.</p>
</form>
<div class="af-ok" hidden tabindex="-1"><h3>Thank you.</h3><p>Thank you for supporting the Say Yes Foundation. In the real version, a receipt would arrive by email.</p></div>`;

SY.wire = () => {
  document.querySelectorAll('[data-slot=guide]').forEach(s => s.innerHTML = SY.guideForm());
  document.querySelectorAll('[data-slot=give]').forEach(s => s.innerHTML = SY.giveForm());
  document.querySelectorAll('form[data-give]').forEach(f => {
    let amt = 50, freq = 'm';
    const label = () => f.querySelector('[data-label]').textContent = `Give ${SY.money(amt)}${freq === 'm' ? ' monthly' : ''}`;
    f.addEventListener('click', e => {
      const b = e.target.closest('button[type=button]'); if (!b) return;
      if (b.dataset.a) { amt = +b.dataset.a; f.querySelectorAll('.af-amt').forEach(x => x.setAttribute('aria-pressed', x === b)); f.other.value = ''; }
      if (b.dataset.f) { freq = b.dataset.f; f.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
      label();
    });
    f.other.addEventListener('input', () => { const v = parseFloat(f.other.value.replace(/[^0-9.]/g, '')); if (v > 0) { amt = v; f.querySelectorAll('.af-amt').forEach(x => x.setAttribute('aria-pressed', false)); label(); } });
  });
  document.querySelectorAll('form[data-give],form[data-guide]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); f.hidden = true; const ok = f.nextElementSibling; ok.hidden = false; ok.focus();
  }));
  window.addEventListener('hashchange', SY.route); SY.route();
};
document.addEventListener('DOMContentLoaded', SY.wire);
