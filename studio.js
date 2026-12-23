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
}

const computer=document.querySelector('.art');
const scene=document.querySelector('.scene');
const still=()=>document.body.classList.contains('paused');
// A few paper shapes fly out when the computer shows its heart.
function celebrate(from){
  const box=from.getBoundingClientRect();
  const colours=['#ffb9ad','#b7e0c5','#cfc3ef','#f6e3a6','#bcdcf6'];
  for(let i=0;i<16;i++){
    const bit=document.createElement('i');
    bit.className='bit';
    bit.style.cssText=`left:${box.left+box.width/2}px;top:${box.top+box.height*.42}px;background:${colours[i%5]};border-radius:${i%3?'50%':'3px'}`;
    document.body.append(bit);
    const angle=Math.PI*2*i/16+Math.random()*.4, reach=110+Math.random()*130;
    bit.animate([
      {transform:'translate(-50%,-50%) scale(.3)',opacity:1},
      {transform:`translate(calc(-50% + ${Math.cos(angle)*reach}px),calc(-50% + ${Math.sin(angle)*reach-40}px)) rotate(${Math.random()*360}deg)`,opacity:1,offset:.7},
      {transform:`translate(calc(-50% + ${Math.cos(angle)*reach*1.1}px),calc(-50% + ${Math.sin(angle)*reach+50}px)) rotate(${Math.random()*540}deg)`,opacity:0}
    ],{duration:900+Math.random()*500,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=()=>bit.remove();
  }
}
if(computer)computer.onclick=()=>{
  const showHeart=computer.getAttribute('aria-pressed')!=='true';
  computer.setAttribute('aria-pressed',showHeart);
  computer.setAttribute('aria-label',showHeart?'Bring back the smile':'Show a pixel heart on the computer');
  scene?.classList.add('played');
  if(showHeart&&!still())celebrate(computer);
};
if(scene){
  // The cards are stickers. A mouse or pen can move them around the computer.
  for(const card of scene.querySelectorAll('.note-card')){
    let start;
    card.onpointerdown=event=>{
      if(event.pointerType==='touch'||event.button)return;
      card.setPointerCapture(event.pointerId);
      start=[event.clientX-(parseFloat(card.style.getPropertyValue('--tx'))||0),event.clientY-(parseFloat(card.style.getPropertyValue('--ty'))||0)];
      card.classList.add('held');
      scene.classList.add('played');
    };
    card.onpointermove=event=>{
      if(!start)return;
      card.style.setProperty('--tx',event.clientX-start[0]+'px');
      card.style.setProperty('--ty',event.clientY-start[1]+'px');
    };
    card.onpointerup=card.onpointercancel=()=>{start=null;card.classList.remove('held')};
  }
  // Empty space around the computer is paper. A mouse or pen can draw on it, and the ink fades.
  const paper=scene.querySelector('.ink');
  if(paper&&matchMedia('(hover:hover) and (pointer:fine)').matches){
    const pen=paper.getContext('2d'),inks=['#ea7a68','#58a67a','#9683d6'];
    let last,drawn=0,fading,stroke=0;
    const size=()=>{
      const box=paper.getBoundingClientRect(),ratio=Math.min(devicePixelRatio,2);
      paper.width=box.width*ratio;
      paper.height=box.height*ratio;
      pen.scale(ratio,ratio);
      pen.lineCap=pen.lineJoin='round';
      pen.lineWidth=3.5;
    };
    const point=event=>{const box=paper.getBoundingClientRect();return [event.clientX-box.left,event.clientY-box.top]};
    const fade=()=>{
      if(!last&&Date.now()-drawn>1600){
        pen.save();
        pen.globalCompositeOperation='destination-out';
        pen.fillStyle='rgba(0,0,0,.06)';
        pen.fillRect(0,0,paper.width,paper.height);
        pen.restore();
      }
      fading=Date.now()-drawn<5200?requestAnimationFrame(fade):(pen.clearRect(0,0,paper.width,paper.height),0);
    };
    size();
    addEventListener('resize',size);
    paper.onpointerdown=event=>{
      if(event.pointerType==='touch'||event.button)return;
      paper.setPointerCapture(event.pointerId);
      last=point(event);
      pen.strokeStyle=inks[stroke++%inks.length];
      scene.classList.add('played');
    };
    paper.onpointermove=event=>{
      if(!last)return;
      const next=point(event);
      pen.beginPath();
      pen.moveTo(...last);
      pen.lineTo(...next);
      pen.stroke();
      last=next;
      drawn=Date.now();
      if(!fading)fading=requestAnimationFrame(fade);
    };
    paper.onpointerup=paper.onpointercancel=()=>{last=null};
  }
  // Each highlighted word in the headline points at its card.
  for(const word of document.querySelectorAll('.hl')){
    const card=scene.querySelector('.'+word.dataset.card);
    word.onpointerenter=()=>card.classList.add('lit');
    word.onpointerleave=()=>card.classList.remove('lit');
  }
}
// Project artwork leans toward the pointer.
for(const panel of document.querySelectorAll('.feature-art,.tile-art')){
  panel.onpointermove=event=>{
    if(event.pointerType!=='mouse'||still())return;
    const box=panel.getBoundingClientRect();
    panel.style.setProperty('--ax',((event.clientX-box.left)/box.width-.5).toFixed(3));
    panel.style.setProperty('--ay',((event.clientY-box.top)/box.height-.5).toFixed(3));
  };
  panel.onpointerleave=()=>{panel.style.removeProperty('--ax');panel.style.removeProperty('--ay')};
}
// Copying is quicker than opening a mail app.
const mail=document.querySelector('.foot-cta a[href^="mailto:"]');
if(mail&&navigator.clipboard){
  mail.insertAdjacentHTML('afterend','<button class="button plain copy-email" type="button">Copy email</button>');
  const copy=mail.nextElementSibling;
  copy.onclick=async()=>{
    await navigator.clipboard.writeText(mail.href.slice(7));
    copy.textContent='Copied';
    copy.dataset.done='';
    setTimeout(()=>{copy.textContent='Copy email';delete copy.dataset.done},1800);
  };
}

// Drag, tap or use the arrow keys to compare two versions of a screen.
const slides=[...document.querySelectorAll('.slide')];
for(const slide of slides){
  const frame=slide.querySelector('.ba');
  slide.querySelector('input').oninput=event=>{
    frame.classList.add('touched');
    frame.style.setProperty('--pos',event.target.value+'%');
  };
}
const stepper=document.querySelector('.compare-nav');
if(stepper){
  stepper.hidden=false;
  let shown=0;
  stepper.onclick=event=>{
    const button=event.target.closest('button');
    if(!button)return;
    shown=(shown+Number(button.dataset.step)+slides.length)%slides.length;
    slides.forEach((slide,i)=>slide.hidden=i!==shown);
    stepper.querySelector('[role=status]').textContent=`${shown+1} / ${slides.length}`;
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
  const tints={salesmind:'lav',onboarding:'rose',snowflake:'sky','au-quest':'lav',toway:'butter',kelapa:'mint'};
  const slug=next.getAttribute('href').split('.')[0];
  next.insertAdjacentHTML('beforeend',`<span class="next-art ${tints[slug]}"><img src="art/${slug}.svg" width="620" height="400" loading="lazy" alt=""></span>`);
  const title=study.querySelector('h1').textContent.replace(/\.$/,'');
  const front=study.querySelector('.case-front');
  if(front){
    front.insertAdjacentHTML('beforebegin',`<p class="crumbs"><a href="./">Home</a>/<a href="./#work">Work</a>/<span></span></p>`);
    study.querySelector('.crumbs span').textContent=title;
    // Each part of the project label becomes its own tag.
    const label=front.querySelector('.front-copy>small,.sm-byline small');
    const colours=['rose','lav','mint','ghost'];
    label.innerHTML=label.textContent.split(/\s*[·|]\s*|\s{2,}/).filter(Boolean)
      .map((part,i)=>`<span class="tag ${colours[i%4]}">${part}</span>`).join('');
  }
  // App projects: one phone in front at a time. The front phone opens its screen in the walkthrough.
  const plates=study.querySelector('.plates');
  if(plates){
    const links=[...plates.children];
    const tabs=document.createElement('div');
    tabs.className='plate-tabs';
    tabs.setAttribute('role','group');
    tabs.setAttribute('aria-label','Choose a screen');
    let front=0,turns;
    const show=to=>{
      front=to;
      links.forEach((link,i)=>{
        link.dataset.pos=(i-to+links.length)%links.length;
        link.tabIndex=i===to?0:-1;
        tabs.children[i].setAttribute('aria-pressed',i===to);
      });
    };
    const stop=()=>{clearInterval(turns);plates.parentElement.classList.add('played')};
    links.forEach((link,i)=>{
      tabs.insertAdjacentHTML('beforeend',`<button type="button"><i>0${i+1}</i> <span>${link.dataset.label}</span></button>`);
      tabs.lastChild.onclick=()=>{stop();show(i)};
      link.addEventListener('click',event=>{
        if(i===front)return;
        event.preventDefault();
        stop();
        show(i);
      });
    });
    plates.classList.add('deck');
    plates.after(tabs);
    tabs.insertAdjacentHTML('afterend','<p class="hint deck-hint" aria-hidden="true"><svg viewBox="0 0 60 60"><path d="M50 56C22 52 10 34 16 8M6 20 16 6l12 12"/></svg><span>tap a phone</span></p>');
    // The phones shift a little with the pointer.
    plates.onpointermove=event=>{
      if(event.pointerType!=='mouse'||document.body.classList.contains('paused'))return;
      const box=plates.getBoundingClientRect();
      plates.style.setProperty('--px',((event.clientX-box.left)/box.width-.5).toFixed(3));
      plates.style.setProperty('--py',((event.clientY-box.top)/box.height-.5).toFixed(3));
    };
    plates.onpointerleave=()=>{plates.style.removeProperty('--px');plates.style.removeProperty('--py')};
    show(0);
    turns=setInterval(()=>{
      if(document.body.classList.contains('paused')||plates.parentElement.matches(':hover,:focus-within'))return;
      show((front+1)%links.length);
    },3800);
  }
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
    'page-start':'Overview',summary:'Short version',details:'Project details',solution:'Problem to solution',cookies:'Cookies and consent',before:'Before and after',build:'What I built',decision:'Key decision',questions:'Interview questions',brief:study.classList.contains('sales-study')?'My role':'The problem',story:journey?'Project context':'Homepage',
    'design-process':'Design decisions','user-flows':'User flows',lessons:journey?'Reflection':'Next test',
    process:study.classList.contains('toway')?'Next test':'Design details',
    evaluation:journey?'Evaluation':'Handoff and evaluation','full-flow':journey?'Interactive walkthrough':'Booking flow',
    posthog:'PostHog',booking:'Experiments',tracking:'Staff exclusion',pricing:'Pricing',evidence:'Evidence',
    templates:'Website templates','design-system':'Design system',multica:'Reporting',discovery:'Search',
    business:'Business',identity:'Identity',audience:'Audience',launch:'Launch'
  };
  Promise.resolve(journey).then(()=>{
    if(journey){
      names.grades='All 4 terms';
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
  for(const el of [art,scene]) el?.style.removeProperty('--dx'),el?.style.removeProperty('--dy');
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
  ring.classList.toggle('view', !!event.target.closest('.feature-art,.tile-art,.next-art'));
  for(const el of [art,scene]) el?.style.setProperty('--dx', x / innerWidth - .5),el?.style.setProperty('--dy', y / innerHeight - .5);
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
    document.querySelectorAll('.dossier,.solve,.feature,.tile,.ai-panel,.ai-more,.bring article,.fast-path li,.timeline li,.slide,.snapshot,.ask,.lanes,.kit,.showcase,.cover,.sm-cover,.trace,.project-story h2,.decision-grid article,.essay h2,.shots a,.verdict h2,.system-study h2,.next').forEach(el=>observer.observe(el));
  });
}
const hello=document.querySelector('.lead .hello span');
if(hello){
  const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',hour:'numeric',hourCycle:'h23'}).format(new Date()));
  hello.textContent=hour<5||hour>21?'it’s late in Bangkok, hello anyway':`good ${hour<12?'morning':hour<17?'afternoon':'evening'} from Bangkok`;
}
// A round button returns to the top. Its ring fills as the page is read.
document.body.insertAdjacentHTML('beforeend','<a class="to-top" href="#top" aria-label="Back to top" hidden><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" pathLength="1"/><path d="M24 31V17m-6 6 6-6 6 6"/></svg></a>');
{
  const up=document.body.lastElementChild;
  document.body.id||='top';
  up.href='#'+document.body.id;
  let queued;
  const place=()=>{
    queued=0;
    const room=document.documentElement.scrollHeight-innerHeight;
    up.hidden=scrollY<innerHeight*.9;
    up.style.setProperty('--read',room>0?Math.min(1,scrollY/room):0);
  };
  addEventListener('scroll',()=>queued||=requestAnimationFrame(place),{passive:true});
  place();
}
const localClock=document.querySelector('#bangkok');
if(localClock){
  const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Bangkok',hour:'2-digit',minute:'2-digit'});
  const update=()=>localClock.textContent=' · '+clock.format(new Date());
  update();
  setInterval(update,15000);
}
