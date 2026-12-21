const get = id => document.getElementById(id);
const templateIndex = document.querySelector('.template-index');
const pages = [...document.querySelectorAll('[data-page]')];
const pageButtons = pages.map((page,index)=>{
  const button = document.createElement('button');
  button.textContent = page.dataset.page;
  button.onclick = () => showPage(index);
  button.onkeydown = event => {
    const step = {ArrowLeft:-1,ArrowRight:1}[event.key];
    if (!step) return;
    event.preventDefault();
    const target = (index+step+pages.length)%pages.length;
    pageButtons[target].focus();
    showPage(target);
  };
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
const views = document.querySelectorAll('.ph-switch button');
for (const button of views) {
  button.addEventListener('click',()=>{
    for (const view of views) {
      view.setAttribute('aria-pressed',view===button);
      document.getElementById(view.getAttribute('aria-controls')).hidden=view!==button;
    }
  });
}
