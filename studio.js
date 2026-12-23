const journey = document.querySelector('[data-journey]') && import('./journeys.js');

const stage = document.querySelector('.stage');
if (stage) {
  // Keep bookmarks from the former single-page portfolio working.
  const followBookmark = () => {
    const slug = location.hash.slice(1);
    if (['snowflake','au-quest','toway','kelapa'].includes(slug)) location.replace(`./${slug}.html`);
  };
  followBookmark();
  window.addEventListener('hashchange', followBookmark);
  const computer=stage.querySelector('.art');
  computer.onclick=()=>{
    const showHeart=computer.getAttribute('aria-pressed')!=='true';
    computer.setAttribute('aria-pressed',showHeart);
    computer.setAttribute('aria-label',showHeart?'Bring back the smile':'Show a pixel heart on the computer');
  };
  const work = document.querySelector('#work');
  const picker = work.querySelector('.view-switch');
  const filters=work.querySelector('.filters');
  const projects=[...work.querySelectorAll('[data-type]')];
  function filterProjects(type){
    filters.querySelectorAll('button').forEach(button=>{
      button.setAttribute('aria-pressed',button.dataset.filter===type);
    });
    projects.forEach(project=>{
      project.hidden=type!=='all'&&!project.dataset.type.split(' ').includes(type);
    });
    filters.querySelector('[role=status]').textContent=projects.filter(p=>!p.hidden).length+' projects';
  }
  filters.hidden=false;
  filters.onclick=event=>{
    const button=event.target.closest('button');
    if(button)filterProjects(button.dataset.filter);
  };
  function layout(name) {
    work.classList.toggle('compact',name==='index');
    picker.querySelectorAll('button').forEach(button=>{
      button.setAttribute('aria-pressed',button.dataset.layout===name);
    });
  }
  picker.hidden=false;
  layout(sessionStorage.getItem('layout') || 'gallery');
  picker.onclick=event=>{
    const button=event.target.closest('button');
    if(!button)return;
    sessionStorage.setItem('layout',button.dataset.layout);
    layout(button.dataset.layout);
  };
}

const study=document.querySelector('main.case');
if(study){
  const header=document.querySelector('header');
  header.classList.add('reading');
  header.insertAdjacentHTML('beforeend','<div class="read-progress" aria-hidden="true"></div>');
  const nav=header.querySelector('nav');
  nav.querySelector('.button').insertAdjacentHTML('beforebegin',`
    <details class="chapters">
      <summary>Sections</summary>
      <div class="chapter-list"><small></small><div class="chapter-links"></div>
        <button id="motion" type="button" hidden>Pause motion</button>
      </div>
    </details>`);
  const menu=nav.querySelector('.chapters');
  const bar=header.querySelector('.read-progress');
  menu.querySelector('small').textContent=study.querySelector('h1').textContent;
  document.body.id='page-start';
  const next=study.querySelector('.next');
  next.id ||= 'next-case';
  study.querySelector('[data-journey]')?.insertAdjacentHTML('afterbegin',
    `<a class="skip-board" href="#${next.id}">Skip interactive screens ↓</a>`);
  const covers={
    'salesmind':'site-home','onboarding':'setup-light-3','snowflake':'work-snow',
    'au-quest':'work-quest','toway':'work-tow','kelapa':'work-kelapa'
  };
  const slug=next.getAttribute('href').split('.')[0];
  next.insertAdjacentHTML('beforeend',`<img src="screens/${covers[slug]}.webp" loading="lazy" alt="">`);
  document.querySelector('footer .wrap').insertAdjacentHTML('beforeend',`
    <div class="actions"><a href="./#work">All work</a><a href="Hein-Thant-Resume.pdf">Résumé ↗</a>
    <a href="https://www.linkedin.com/in/hein-thant-8a1a3a262/">LinkedIn ↗</a><a href="#page-start">Back to top ↑</a></div>`);
  document.addEventListener('click',event=>{
    if(!menu.contains(event.target)||event.target.closest('a'))menu.open=false;
  });
  menu.onkeydown=event=>{
    if(event.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}
  };
  menu.addEventListener('focusout',event=>{
    if(event.relatedTarget&&!menu.contains(event.relatedTarget))menu.open=false;
  });
  const names={
    'page-start':'Overview',summary:'Short version',before:'Before and after',try:'Try the permissions',build:'What I built',decision:'Key decision',questions:'Interview questions',brief:study.classList.contains('sales-study')?'My role':'The problem',story:journey?'Project context':'Homepage',
    'design-process':'Design decisions','user-flows':'User flows',lessons:journey?'Reflection':'Next test',
    process:study.classList.contains('toway')?'Next test':'Design details',
    evaluation:journey?'Evaluation':'Handoff & evaluation','full-flow':journey?'Interactive walkthrough':'Booking flow',
    posthog:'PostHog',booking:'Experiments',tracking:'Staff exclusion',pricing:'Pricing',evidence:'Evidence',
    templates:'Website templates','design-system':'Design system',multica:'Reporting',discovery:'Search',
    business:'Business',identity:'Identity',audience:'Audience',launch:'Launch'
  };
  Promise.resolve(journey).then(()=>{
    if(journey){
      names.grades='All four terms';
      study.querySelectorAll('.role-section').forEach(group=>{
        names[group.id]=group.getAttribute('aria-label');
      });
    }
    const sections=[document.body,...study.querySelectorAll('[id]')].filter(el=>Object.hasOwn(names,el.id));
    const links=sections.map(section=>{
      const link=document.createElement('a');
      link.href='#'+section.id;
      link.textContent=names[section.id];
      menu.querySelector('.chapter-links').append(link);
      return link;
    });
    let scheduled=false;
    function update(){
      scheduled=false;
      const total=document.documentElement.scrollHeight-innerHeight;
      bar.style.transform=`scaleX(${Math.max(0,Math.min(1,scrollY/(total||1)))})`;
      if(menu.open){
        const active=sections.findLastIndex(el=>el.getBoundingClientRect().top<=150);
        links.forEach((link,i)=>i===active?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'));
      }
    }
    function schedule(){
      if(!scheduled)requestAnimationFrame(update);
      scheduled=true;
    }
    addEventListener('scroll',schedule,{passive:true});
    new ResizeObserver(schedule).observe(document.body);
    menu.ontoggle=update;
    update();
  });
}

const motion = document.querySelector('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const art = document.querySelector('.art');
const glow = [document.body,stage,...document.querySelectorAll('footer,.case-front')].filter(Boolean);
const ring = document.createElement('div');
ring.className = 'pointer-ring';
ring.setAttribute('aria-hidden', 'true');
document.body.append(ring);
function resetPointer() {
  art?.style.removeProperty('--dx');
  art?.style.removeProperty('--dy');
  ring.classList.remove('tracking');
}
function clearGlow() {
  for (const surface of glow) surface.style.removeProperty('--mx'),surface.style.removeProperty('--my');
}
function setMotion() {
  const paused = reduced.matches || sessionStorage.getItem('pauseMotion') === 'yes';
  document.body.classList.toggle('paused', paused);
  document.documentElement.classList.toggle('still',paused);
  if (motion) {
    motion.textContent = paused ? 'Play motion' : 'Pause motion';
    motion.hidden = reduced.matches;
  }
  resetPointer();
  if (paused) clearGlow();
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
  ring.style.transform = position;
  for (const surface of glow) surface.style.setProperty('--mx',x+'px'),surface.style.setProperty('--my',y+'px');
  ring.classList.toggle('tracking',!event.target.closest('.device,.capture,.setup-grid,.tracking-demo'));
  ring.classList.toggle('over', !!event.target.closest('a,button'));
  art?.style.setProperty('--dx', x / innerWidth - .5);
  art?.style.setProperty('--dy', y / innerHeight - .5);
});
document.documentElement.addEventListener('pointerleave', resetPointer);
window.addEventListener('blur', resetPointer);

function countUp(number) {
  const total=Number(number.dataset.count), began=performance.now();
  const tick=now=>{
    const t=Math.min(1,(now-began)/1100);
    number.textContent=Math.round(total*(1-(1-t)**3));
    if(t<1 && !document.body.classList.contains('paused'))requestAnimationFrame(tick);
    else number.textContent=total;
  };
  requestAnimationFrame(tick);
}
// Animate just the first entrance. A deep link or keyboard focus stays immediately usable.
if ('IntersectionObserver' in window) {
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      observer.unobserve(entry.target);
      if(!document.body.classList.contains('paused') && !entry.target.matches(':focus-within,:target')){
        entry.target.classList.add('in-view');
        entry.target.querySelectorAll('[data-count]').forEach(countUp);
      }
    }
  });
  Promise.resolve(journey).then(()=>{
    document.querySelectorAll('.card,.facts,.bio,.lanes,.kit,.toolkit,.showcase,.cover,.sm-cover,.trace,.project-story h2,.decision-grid article,.essay h2,.shots a,.verdict h2,.system-study h2,.next').forEach(el=>observer.observe(el));
  });
}
const localClock=document.querySelector('#bangkok');
if(localClock){
  const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',hour:'2-digit',minute:'2-digit'});
  const update=()=>localClock.textContent=clock.format(new Date());
  update();
  setInterval(update,15000);
}
