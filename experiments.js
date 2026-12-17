const get = id => document.getElementById(id);
const templateIndex = document.querySelector('.template-index');
const pages = [...document.querySelectorAll('[data-page]')];
const pageButtons = pages.map((page,index)=>{
  const button = document.createElement('button');
  button.textContent = page.dataset.page;
  button.onclick = () => showPage(index);
  templateIndex.append(button);
  return button;
});
function showPage(index) {
  pages.forEach((page,i)=>{
    page.hidden = i !== index;
    pageButtons[i].setAttribute('aria-pressed',i === index);
  });
}
showPage(0);

const viewer = document.querySelector('#screen-viewer');
const preview = viewer.querySelector('img');
const zoom = viewer.querySelector('[data-zoom]');
const viewport = viewer.querySelector('.screen-viewport');
function setZoom(enlarge) {
  viewport.classList.toggle('enlarged', enlarge);
  viewport.scrollTo(0,0);
  zoom.textContent = enlarge ? 'Fit to screen' : 'Zoom in';
}
zoom.onclick = () => setZoom(!viewport.classList.contains('enlarged'));
preview.onclick = zoom.onclick;
viewer.querySelector('[data-close]').onclick = () => viewer.close();
document.querySelectorAll('.sm-cover a, .capture > a').forEach(link=>{
  link.addEventListener('click',event=>{
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const source = link.querySelector('img');
    preview.src = link.href;
    preview.alt = source.alt;
    viewer.querySelector('a').href = link.href;
    viewer.showModal();
    setZoom(false);
  });
});

const setup = document.querySelector('.setup-grid');
const val = id => get(id).value;
let alternate = false;
function writeExample() {
  const direct = get('voice').selectedIndex;
  const service = val('offer').toLowerCase();
  get('message').value = (direct ? 'Hi Sam. ' : 'Hey Sam, hope your week’s going well! ') +
    (alternate ? `Could I send you a sample ${service}?` : `Would a ${service} help your team this month?`);
}
function updateSupport() {
  get('support-note').textContent = get('support').selectedIndex ? `Sample call: ${val('support')} Bangkok time.` : 'No setup call selected.';
}
function updateSetup() {
  const connected = get('connect').getAttribute('aria-pressed')==='true';
  const existing = get('exclude').checked;
  const role = get('audience').selectedIndex ? 'Founder' : 'Product lead';
  get('source-note').textContent = get('site').selectedIndex ? 'Start with the offer you choose below.' : 'Use the site as a starting point for the company profile.';
  get('connect').textContent = connected ? 'Connected · Disconnect' : 'Connect sample LinkedIn';
  get('meeting-note').textContent = get('meeting').selectedIndex===2 ? 'Ask for a reply without a calendar link.' : `Offer a ${val('meeting')} when a prospect is interested.`;
  get('offer-note').textContent = get('offer').selectedIndex ? 'Prototype a new workflow in one week.' : 'Find friction between signup and the first useful action.';
  get('exclusion').textContent = existing ? 'Skip existing customers before generating matches.' : 'Existing customers can appear in the audience.';
  get('match').textContent = `Sam Lee · ${role} at Pine · ${val('size')}`;
  get('activity').textContent = `${val('audience')} · ${val('schedule')}. ${val('message')}`;
  get('recap').textContent = `${val('site')} · ${connected?'LinkedIn connected':'LinkedIn pending'}. ${val('offer')} · ${val('voice')} · ${val('meeting')}. ${val('audience')} · ${val('size')}. ${get('exclusion').textContent} ${val('fit')}. Weekdays ${val('schedule')}.`;
  get('launch-state').textContent = 'Preview · Awaiting launch';
  get('fix-launch').hidden=true;
}
setup.oninput = event => {
  if (event.target.id==='support') return updateSupport();
  if (['voice','offer'].includes(event.target.id)) writeExample();
  if (['audience','size'].includes(event.target.id)) get('fit').selectedIndex=0;
  updateSetup();
};
get('connect').onclick = event => {
  event.target.setAttribute('aria-pressed',event.target.getAttribute('aria-pressed')!=='true');
  updateSetup();
};
get('regenerate').onclick = () => { alternate=!alternate; writeExample(); updateSetup(); };
get('launch').onclick = () => {
  const status = get('launch-state');
  const fix = get('fix-launch');
  const missing = get('connect').getAttribute('aria-pressed')!=='true' ? 'connect' : !val('message').trim() ? 'message' : '';
  fix.hidden = !missing;
  if (missing) {
    fix.href=`#${missing}`;
    fix.textContent=missing==='connect' ? 'Connect sample account ↑' : 'Edit message ↑';
  }
  status.textContent = missing ? 'One step left before launch.'
    : get('fit').selectedIndex ? 'Sample campaign active · Sam excluded. Waiting for another match.'
    : `Sample campaign active · Sam queued for ${val('schedule')}.`;
  status.scrollIntoView({block:'center'});
};
function resetSetup() {
  setup.querySelectorAll('select').forEach(select=>select.selectedIndex=0);
  get('connect').setAttribute('aria-pressed','false');
  get('exclude').checked=true;
  alternate=false;
  writeExample();
  updateSupport();
  updateSetup();
}
get('reset-setup').onclick = () => { resetSetup(); get('site').focus(); };
resetSetup();
// This example never inspects the browser or sends analytics.
const detections = get('detections');
const initial = detections.innerHTML;
let staff = 0;
let visitors = 0;
function counts(message) {
  get('opens').textContent = staff + visitors;
  get('excluded').textContent = staff;
  get('recorded').textContent = visitors;
  get('test-status').textContent = message;
}
get('visit-staff').onclick = () => {
  staff++;
  detections.insertAdjacentHTML('afterbegin','<li>sales-mind.ai <span>Firefox · Just now</span></li>');
  if (detections.children.length > 3) detections.lastElementChild.remove();
  counts('Staff: the form opened. No analytics event was recorded.');
};
get('visit-public').onclick = () => {
  visitors++;
  counts('Visitor: one form open was recorded in this simulation.');
};
get('clear-list').onclick = () => {
  detections.replaceChildren();
  counts('Detection history cleared. The staff signal is still active.');
};
get('reset-test').onclick = () => {
  staff = visitors = 0;
  detections.innerHTML = initial;
  counts('Try a staff visit first.');
};
