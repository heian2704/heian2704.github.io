const screens = [
  ['Company website','The screen asks for the company website and lets the customer continue without one.'],
  ['LinkedIn account','The screen shows the LinkedIn sender and asks which experience represents the business.'],
  ['Booking link','The screen asks for the calendar link prospects use to book a meeting.'],
  ['Tone of voice','The screen shows the writing instructions beside a generated message.'],
  ['Offer','The screen lists the services or products this campaign can promote.'],
  ['Ideal customer','The screen shows suggested personas and a button to create one.'],
  ['Exclusions','The screen has a search for people and companies to keep out of the campaign.'],
  ['Match review','The screen shows a sample prospect profile with buttons to accept or reject it.'],
  ['Outreach settings','The screen has settings for language, goal and schedule.'],
  ['Campaign activities','The screen shows which tasks need approval and which run automatically.'],
  ['What to expect','The screen shows the estimated wait for a first reply.'],
  ['Campaign recap','The screen shows the campaign list and setup recap before launch.'],
  ['Success call','The screen shows a calendar for booking a follow-up call with the team.']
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

// Permission demo: mirrors the defaults on the Campaign activities screen.
const demo = document.querySelector('.try');
if (demo) {
  const picked = {reply:'copilot',nurture:'autopilot',fit:false};
  const notes = {
    reply:{copilot:'The agent drafts a reply. You review or edit it before it sends.',autopilot:'The agent drafts and sends the reply on its own.'},
    nurture:{copilot:'You approve each follow-up before it sends.',autopilot:'The agent sends follow-ups on its own.'}
  };
  const show = () => {
    for (const name of ['reply','nurture']) {
      const row = demo.querySelector(`[data-case=${name}]`);
      row.classList.toggle('auto',picked[name]==='autopilot');
      row.querySelector('p').textContent = notes[name][picked[name]];
      demo.querySelectorAll(`[data-set=${name}]`).forEach(button=>button.setAttribute('aria-pressed',button.dataset.mode===picked[name]));
    }
    const fit = demo.querySelector('[data-case=fit]');
    fit.classList.toggle('auto',picked.fit);
    fit.querySelector('p').textContent = picked.fit ? 'The lead is left out of the campaign.' : 'The lead stays in the campaign.';
    demo.querySelector('.fit').setAttribute('aria-checked',picked.fit);
    const approvals = ['reply','nurture'].filter(name=>picked[name]==='copilot').length;
    demo.querySelector('.tally').textContent = ['The agent sends both message types on its own.','You approve 1 of 2 message types.','You approve both message types.'][approvals];
  };
  demo.addEventListener('click',event=>{
    const button = event.target.closest('[data-set]');
    if (!button) return;
    const name = button.dataset.set;
    picked[name] = name==='fit' ? !picked.fit : button.dataset.mode;
    show();
  });
  show();
}
