const panel = document.querySelector('.replay');
const dialog = panel.closest('dialog');
panel.innerHTML = `
  <small>SalesMind AI / Interaction replay</small>
  <h2 id="replay-title">After you click “Book”<span>.</span></h2>
  <label>Previous local test
    <select><option value="5.6">5.6 seconds</option><option value="8.8">8.8 seconds</option></select>
  </label>
  <div class="lane">
    <strong>Before</strong><span></span><b></b>
    <div><i></i></div>
  </div>
  <div class="lane revised">
    <strong>After</strong><span></span><b></b>
    <div><i></i></div>
  </div>
  <div class="transport">
    <button type="button" class="button"></button>
    <input type="range" min="0" step="0.1" aria-label="Elapsed seconds">
    <span class="elapsed" aria-hidden="true"></span>
  </div>
  <p class="insight" aria-live="polite"></p>
  <p class="method">Reconstruction using local submission times. The new flow took about 3 seconds. Intermediate state timing is illustrative.</p>`;

const select = panel.querySelector('select');
const lanes = panel.querySelectorAll('.lane');
const play = panel.querySelector('button');
const slider = panel.querySelector('input');
const insight = panel.querySelector('.insight');
let elapsed = 0;
let frame = 0;
let start;

function render(seconds) {
  const duration = Number(select.value);
  elapsed = Math.min(seconds, duration);
  slider.max = duration;
  slider.value = elapsed;
  panel.querySelector('.elapsed').textContent = `${elapsed.toFixed(1)}s`;
  const label = frame ? 'Ⅱ Pause' : elapsed === duration ? '↻ Replay' : elapsed ? '▶ Resume' : '▶ Play';
  if (play.textContent !== label) play.textContent = label;
  lanes.forEach((lane, index) => {
    const end = index ? 3 : duration;
    const done = elapsed >= end;
    const state = index ? (elapsed < 1.5 ? 'Reserving…' : 'Confirming…') : 'Booking…';
    const message = done ? 'Confirmed ✓' : elapsed ? state : 'Book call';
    const status = lane.querySelector('span');
    if (status.textContent !== message) status.textContent = message;
    const time = `${index ? '~' : ''}${end}s`;
    if (lane.querySelector('b').textContent !== time) lane.querySelector('b').textContent = time;
    lane.querySelector('i').style.width = `${100 * Math.min(elapsed, end) / duration}%`;
    lane.classList.toggle('done', done);
  });
  const copy = elapsed === duration ? `The new flow finished about ${(duration - 3).toFixed(1)} seconds earlier in this comparison. I moved analytics and CRM updates out of the wait.`
    : elapsed >= 3 ? 'The new flow has confirmed the call. The original button still says “Booking…” with no indication of what is happening.'
    : elapsed >= 1.5 ? 'The slot is held. The new message explains that the calendar still needs to confirm the appointment.'
    : elapsed ? 'Both requests have started. The revised button tells the visitor their time slot is being reserved.'
    : 'Run both versions together or drag the timeline to inspect what the visitor sees at each moment.';
  if (insight.textContent !== copy) insight.textContent = copy;
}

function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
}
function tick(now) {
  const seconds = Math.max(0, (now - start) / 1000);
  frame = seconds < Number(select.value) ? requestAnimationFrame(tick) : 0;
  render(seconds);
}
play.onclick = () => {
  if (frame) {
    stop();
    render(elapsed);
  } else {
    start = performance.now() - (elapsed === Number(select.value) ? 0 : elapsed * 1000);
    tick(performance.now());
  }
};
slider.oninput = () => { stop(); render(Number(slider.value)); };
select.onchange = () => { stop(); render(0); };
if (dialog) {
  document.querySelector('#try-replay').onclick = event => {
    event.preventDefault();
    dialog.showModal();
    dialog.scrollTop = 0;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && !document.body.classList.contains('paused')) play.click();
  };
  dialog.onclose = () => { stop(); render(0); };
}
render(0);
