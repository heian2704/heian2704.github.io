if (document.querySelector('.player')) import('./journeys.js');

// Small, self-contained reconstructions. No live customer or experiment data.
const demos = {
  shop: {
    title: 'A trade at the paper shop',
    steps: [
      ['Team 03', '10 tokens', 'You need one sheet of paper. The shop price is 2 tokens.', 'Buy paper'],
      ['Receipt 01', '8 tokens', 'Show the receipt at the booth. The host can match the team, quantity and price.', 'Collect paper'],
      ['Inventory', '1 sheet', 'The order is fulfilled. Turn the paper into a snowflake and bring it to the host.', 'Sell for 5 tokens'],
      ['Transaction log', '13 tokens', '10 starting tokens, minus 2 for supplies, plus 5 for the sale. The team made 3 tokens.']
    ]
  },
  quest: {
    title: 'Try the reward loop',
    steps: [
      ['Chapter 03', '270 XP', 'A new result is ready. Your wallet holds 200 diamonds.', 'View result'],
      ['Course result · B', '290 XP', 'This example adds 20 XP to your profile. You still have 200 diamonds to spend.', 'Open wardrobe'],
      ['Wardrobe', '200 diamonds', 'A new pair of glasses costs 100 diamonds. Your academic progress is separate.', 'Equip glasses'],
      ['Glasses equipped', '290 XP', 'You now have 100 diamonds. The course result and earned experience are unchanged.']
    ]
  },
  tow: {
    title: 'A declined job, from three perspectives',
    steps: [
      ['Customer · 09:10', 'Pickup confirmed', 'The driver checks the map pin at the highway exit and requests a tow.', 'Send request'],
      ['Operator · 09:11', 'New job', 'The first operator is unavailable. What should the customer see next?', 'Decline job'],
      ['Dispatch · 09:12', 'Still searching', 'The pickup stays on file. Dispatch can offer the job to another operator without asking the customer to start over.', 'Assign available truck'],
      ['Customer · 09:14', 'Truck on the way', 'The next operator has accepted. The customer can now see who is coming.']
    ]
  },
  kelapa: {
    title: 'Follow a coconut shell',
    steps: [
      ['Origin', 'Recovered shell', 'The raw material is a discarded coconut shell. Start the story with something the shopper recognizes.', 'See the object'],
      ['Collection', 'A table lamp', 'Show the finished object in a room before introducing the environmental commitment.', 'Inspect the material'],
      ['Product detail', 'Natural variation', 'A close-up explains why the texture and finish can differ from one piece to the next.', 'Follow the contribution'],
      ['Proposed contribution', '5% of profit', 'For every ฿100 of profit, ฿5 would support sustainable development. The calculation uses profit, not the retail price.']
    ]
  },
  funnel: {
    title: 'Which pricing page would you choose?',
    steps: [
      ['Illustrative split · 50/50', '2,000 visitors', 'Each version gets 1,000 visitors. Compare the same audience size at every step.', 'Compare starts'],
      ['Booking opened', 'A 20% · B 15%', '200 people start on A and 150 on B. A looks stronger if the experiment stops here.', 'Check time selection'],
      ['Time selected', 'A 8% · B 9%', '80 people choose a slot on A, compared with 90 on B. The ordering has changed.', 'Compare bookings'],
      ['Confirmed appointments', 'A 3% · B 4%', '30 bookings on A and 40 on B. B leads by one percentage point in this fictional example. A real decision also needs a sample size check.']
    ]
  }
};

for (const panel of document.querySelectorAll('.prototype')) {
  const {title, steps} = demos[panel.dataset.demo];
  panel.innerHTML = `
    <small>Interactive walkthrough · Sample data</small>
    <h3></h3>
    <div class="steps" aria-hidden="true"></div>
    <div class="readout" aria-live="polite" aria-atomic="true">
      <small></small><strong></strong><p></p>
    </div>
    <div class="controls">
      <button type="button" class="button">Back</button>
      <button type="button" class="button yellow"></button>
    </div>`;
  panel.querySelector('h3').textContent = title;
  const progress = panel.querySelector('.steps');
  const output = panel.querySelector('.readout');
  const [back, next] = panel.querySelectorAll('button');
  for (const step of steps) progress.append(document.createElement('i'));
  let current = 0;
  function show(index) {
    current = index;
    const [label, value, explanation, action] = steps[index];
    output.querySelector('small').textContent = `${index + 1}/${steps.length} · ${label}`;
    output.querySelector('strong').textContent = value;
    output.querySelector('p').textContent = explanation;
    next.textContent = action ? action + ' →' : 'Replay ↺';
    back.disabled = index === 0;
    [...progress.children].forEach((bar, i) => bar.classList.toggle('lit', i <= index));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !document.body.classList.contains('paused')) {
      output.animate([{opacity: .4, transform: 'translateY(6px)'}, {opacity: 1, transform: 'none'}], {duration: 240});
    }
  }
  back.onclick = () => show(current - 1);
  next.onclick = () => show((current + 1) % steps.length);
  show(0);
}

const stage = document.querySelector('.stage');
if (stage) {
  // Keep bookmarks from the former single-page portfolio working.
  const followBookmark = () => {
    const slug = location.hash.slice(1);
    if (['snowflake','au-quest','toway','kelapa'].includes(slug)) location.replace(`./${slug}.html`);
  };
  followBookmark();
  window.addEventListener('hashchange', followBookmark);
}

const motion = document.querySelector('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const art = document.querySelector('.art');
const aura = document.querySelector('.aura') || document.createElement('div');
aura.className = 'aura';
if (!stage) document.body.prepend(aura);
const ring = document.createElement('div');
ring.className = 'pointer-ring';
ring.setAttribute('aria-hidden', 'true');
document.body.append(ring);
function resetPointer() {
  art?.style.removeProperty('--dx');
  art?.style.removeProperty('--dy');
  aura.classList.remove('tracking');
  aura.style.removeProperty('transform');
  ring.classList.remove('tracking');
}
function setMotion() {
  const paused = reduced.matches || sessionStorage.getItem('pauseMotion') === 'yes';
  document.body.classList.toggle('paused', paused);
  if (motion) {
    motion.textContent = paused ? 'Play motion' : 'Pause motion';
    motion.hidden = reduced.matches;
  }
  resetPointer();
}
setMotion();
reduced.addEventListener('change', setMotion);
if (motion) motion.onclick = () => {
  sessionStorage.setItem('pauseMotion', document.body.classList.contains('paused') ? 'no' : 'yes');
  setMotion();
};
window.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || document.body.classList.contains('paused')) return;
  const {clientX:x, clientY:y} = event;
  const position = `translate3d(${x}px,${y}px,0)`;
  aura.style.transform = ring.style.transform = position;
  aura.classList.add('tracking');
  ring.classList.add('tracking');
  ring.classList.toggle('over', !!event.target.closest('a,button'));
  art?.style.setProperty('--dx', x / innerWidth - .5);
  art?.style.setProperty('--dy', y / innerHeight - .5);
});
document.documentElement.addEventListener('pointerleave', resetPointer);
window.addEventListener('blur', resetPointer);
