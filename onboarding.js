const screens = [
  ['Company website','Identify the business behind a URL or start without one.'],
  ['LinkedIn account','Check the sender and choose which experience represents the business.'],
  ['Booking link','Add the calendar prospects should use to book a meeting.'],
  ['Tone of voice','Edit writing instructions and compare a generated reply.'],
  ['Offer','Choose which products or services this campaign will promote.'],
  ['Ideal customer','Review suggested personas or create one manually.'],
  ['Exclusions','Keep specific people and companies out of the campaign.'],
  ['Match review','Accept or reject sample prospects based on their profiles.'],
  ['Outreach settings','Set the language, goal and schedule.'],
  ['Campaign activities','Choose which tasks need approval and which can run automatically.'],
  ['What to expect','See the estimated wait for a first reply.'],
  ['Campaign recap','Review the setup and campaign list before launching.'],
  ['Success call','Choose a time for a follow-up with the team.']
];
let current = 0;
let dark = false;
const src = index => `screens/setup-${dark ? 'dark' : 'light'}-${index}.webp`;
const viewer = document.querySelector('dialog');
const canvas = viewer.querySelector('.canvas');
const image = canvas.querySelector('img');
const zoom = viewer.querySelector('#zoom');
const themes = document.querySelectorAll('.theme');
for (const row of document.querySelectorAll('.shots')) {
  const start = Number(row.dataset.start);
  row.innerHTML = screens.slice(start,start+Number(row.dataset.count)).map(([title,note],offset)=>{
    const index = start + offset;
    return `<a href="${src(index)}" data-screen="${index}" aria-haspopup="dialog">
      <img src="${src(index)}" alt="${note}" width="1980" height="1377" loading="lazy">
      <strong>${String(index+1).padStart(2,'0')} / ${title} ↗</strong></a>`;
  }).join('');
}
function setZoom(value) {
  canvas.classList.toggle('zoomed',value);
  zoom.textContent = value ? 'Fit screen' : 'Zoom in';
  canvas.scrollTo(0,0);
}
function display(index) {
  current = (index+screens.length)%screens.length;
  image.src = src(current);
  image.alt = screens[current][1];
  viewer.querySelector('[role=status]').textContent = `${current+1} / 13 · ${screens[current][0]}`;
  setZoom(false);
}
const links = document.querySelectorAll('[data-screen]');
links.forEach(link=>link.onclick=event=>{
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  viewer.showModal();
  display(Number(link.dataset.screen));
});
themes.forEach(button=>button.onclick=()=>{
  dark = !dark;
  themes.forEach(toggle=>toggle.setAttribute('aria-pressed',dark));
  links.forEach(link=>{
    link.href = src(link.dataset.screen);
    link.querySelector('img').src = link.href;
  });
  if (viewer.open) image.src = src(current);
  const cover=document.querySelector('.cover img');
  if(!document.documentElement.classList.contains('still')){
    cover.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:450,easing:'ease-out'});
  }
});
viewer.querySelector('#close').onclick = () => viewer.close();
viewer.querySelector('#previous').onclick = () => display(current-1);
viewer.querySelector('#next').onclick = () => display(current+1);
zoom.onclick = image.onclick = () => setZoom(!canvas.classList.contains('zoomed'));
viewer.onkeydown = event => {
  if (canvas.classList.contains('zoomed')) return;
  if (event.key === 'ArrowLeft') display(current-1);
  if (event.key === 'ArrowRight') display(current+1);
};
