if (document.querySelector('[data-journey]')) import('./journeys.js');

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
