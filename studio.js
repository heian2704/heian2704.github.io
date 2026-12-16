if (document.querySelector('[data-journey]')) import('./journeys.js');

// Small, self-contained reconstructions. No live customer or experiment data.
const demos = {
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
  ring.classList.toggle('tracking',!event.target.closest('.device,.capture,.setup-grid,.tracking-demo'));
  ring.classList.toggle('over', !!event.target.closest('a,button'));
  art?.style.setProperty('--dx', x / innerWidth - .5);
  art?.style.setProperty('--dy', y / innerHeight - .5);
});
document.documentElement.addEventListener('pointerleave', resetPointer);
window.addEventListener('blur', resetPointer);
