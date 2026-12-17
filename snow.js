// Shared sample classroom. Each screen can also be explored on its own.
const supplies=[['Scissors','scissors',3],['Paper','paper',2],['Pencil','pencil',1]];
const team=n=>`Team ${String(n).padStart(2,'0')}`;
const image=(name,alt='')=>`<img src="screens/${name}.webp" alt="${alt}">`;
const btn=(action,label,extra='')=>`<button data-snow="${action}" ${extra}>${label}</button>`;
const link=(id,label)=>btn(`go:${id}`,label);
const line=(a,b)=>`<div class="line"><span>${a}</span><b>${b}</b></div>`;
const money=n=>`${n} token${n===1?'':'s'}`;
const pad=n=>String(n).padStart(2,'0');
const time=t=>`${pad(Math.floor(t/60))}:${pad(t%60)}`;
const text=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
// Trades already completed in the sample room. Stock is the remaining inventory.
function sampleOrders(budget) {
  const orders={};
  for(const [id,scissors,paper,pencil,paid] of [
    [2,0,0,1,5],[3,0,1,0,0],[4,0,1,0,5],[5,1,0,0,0],
    [6,0,0,1,3],[7,1,1,0,0],[8,0,1,0,3],[9,0,0,1,0],
    [10,1,0,1,0],[11,1,1,1,0],[12,1,2,0,0]
  ]){
    const items=[scissors,paper,pencil];
    const spent=items.reduce((sum,n,i)=>sum+n*supplies[i][2],0);
    if(spent<=budget)orders[id]={items,spent,paid,submitted:paid>0,collected:true};
  }
  return orders;
}
export const snowState=()=>({
  count:12,budget:10,team:1,joined:true,stock:[8,32,5],price:5,orders:sampleOrders(10),page:0,rankPage:0,
  traded:false,
  seconds:[180,120],running:-1,confirm:false,round:1,rounds:4,notes:['',''],draft:['',''],
  code:'0123',player:'Pied Piper',blankcode:'',blankplayer:'',gallery:1,returnTo:14,role:'',error:'',duration:[180,120],
  trail:[],zoom:false,confirmPayment:false,confirmRound:false,rankTarget:0
});
function account(s,id=s.team) {
  return s.orders[id]??={items:[0,0,0],spent:0,paid:0,submitted:false,collected:false};
}
function balance(s,id) {
  const order=s.orders[id];
  return s.budget-(order?.spent||0)+(order?.paid||0);
}
function standings(s) {
  const list=Array.from({length:s.count},(_,i)=>{
    const id=i+1,total=balance(s,id);
    return {id,total};
  }).sort((a,b)=>b.total-a.total);
  list.forEach((entry,i)=>entry.rank=i && list[i-1].total===entry.total?list[i-1].rank:i+1);
  const waiting=list.every(({id})=>!s.orders[id]?.spent&&!s.orders[id]?.paid);
  const mine=list.find(t=>t.id===s.team);
  const tied=list.some(t=>t.id!==s.team&&t.rank===mine.rank);
  const position=waiting?'Awaiting first trade':`${tied?'Tied ':''}#${mine.rank} of ${s.count}`;
  return {list,mine,position,waiting};
}
const field=(label,id,value,min,max)=>`<div class="setting">
  <label for="setup-${id}">${label}</label>
  <button data-step="-1" aria-label="Decrease ${label}" ${value<=min?'disabled':''}>−</button>
  <input id="setup-${id}" type="number" inputmode="numeric" data-setting="${id}" value="${value}" min="${min}" max="${max}" required>
  <button data-step="1" aria-label="Increase ${label}" ${value>=max?'disabled':''}>+</button>
</div>`;
const roleTabs=role=>`<div class="roles">${['Host','Player'].map(r=>btn(`role:${r}`,r,`aria-pressed="${role===r}"`)).join('')}</div>`;
function clock(s,k,host) {
  const active=s.running===k;
  const message=s.notes[k]||`It’s time to <em>${k?'sell':'create'}</em> a snowflake.`;
  return `<div class="clock-head"><span>${k?'Shop round':`Round ${s.round} / ${s.rounds}`}</span>${link(14,'Ranks')}${k?link(host?6:13,'Shop'):link(host?3:10,'Teams')}</div>
    <div class="dial" role="timer" data-dial="${k}"><b>${time(s.seconds[k])}</b><span>Min</span><span>Sec</span></div>
    ${image(k?'booth':'snowman')}
    ${host?`<div class="adjust">${btn(`less:${k}`,'−','aria-label="Subtract one minute"')}${btn(`pause:${k}`,active?'Ⅱ Pause':s.seconds[k]?'▶ Start':'Restart')}${btn(`more:${k}`,'+','aria-label="Add one minute"')}</div>
    <div class="minute">Adjust by one minute</div>
    <label class="send-note">Message to teams<span><input data-draft="${k}" maxlength="36" placeholder="${s.notes[k]?'Message sent':'Write a message'}">${btn(`send:${k}`,'Send')}</span></label>
    ${!k && s.confirm?btn('cancel','Keep crafting'):''}`:
    `<div class="callout" aria-live="polite">${message}</div><div class="phase">${!s.seconds[k]?'Time’s up':active?'Clock running':'Waiting for host'}</div>`}`;
}
function roster(s,mode) {
  const size=mode==='shop'?6:4;
  const start=Math.min(Math.floor(s.page/size)*size,Math.floor((s.count-1)/size)*size);
  const ids=Array.from({length:s.count},(_,i)=>i+1);
  return `<div class="line"><b>Team list</b><select data-jump aria-label="Find team">${ids.map(n=>`<option value="${n}" ${n===s.team?'selected':''}>${team(n)}</option>`).join('')}</select></div>
    <div class="teams ${mode}">${ids.slice(start,start+size).map(id=>{
      const selected=id===s.team && (mode!=='join'||s.joined);
      const title=mode==='join'?(selected?'Leave':'Join'):mode==='shop'?'':`Code ${pad(id)}`;
      return btn(`${mode}:${id}`,`<span>${team(id)}<b>${title}</b></span><span>${mode==='shop'?'':mode==='join'&&selected?text(s.player||'Player'):'Wallet'}<b>${money(balance(s,id))}</b></span>`,`aria-pressed="${selected}"`);
    }).join('')}</div>
    ${s.count>size?`<div class="paging">${btn(`page:${start-size}`,'←',`aria-label="Previous teams" ${start?'':'disabled'}`)}${start+1}–${Math.min(start+size,s.count)} of ${s.count}${btn(`page:${start+size}`,'→',`aria-label="Next teams" ${start+size>=s.count?'disabled':''}`)}</div>`:''}`;
}
const rankSize=6;
function ranking(s) {
  const {list,mine,position,waiting}=standings(s),order=account(s);
  const pages=Math.ceil(s.count/rankSize),start=s.rankPage*rankSize;
  const tile=({id,rank,total})=>btn(`gallery:${id}`,
    `<span>${waiting?'·':rank}</span><span>${team(id)}</span><b>${total}</b><span aria-hidden="true">›</span>`,
    `class="${id===s.team?'mine':''} ${id===s.rankTarget?'found':''}" aria-label="Open ${team(id)} gallery, ${waiting?'unranked':'rank '+rank}, ${money(total)}${id===s.team?', your team':''}"`);
  return `<details class="rank-summary">
      <summary><span>${team(s.team)}<small>${position}</small></span><b>${money(mine.total)}</b></summary>
      <div>${s.budget} start − ${order.spent} spent + ${order.paid} earned</div>
    </details>
    <div class="rank-tools">${btn('mine','My team')}<select data-find-rank aria-label="Find team in standings"><option value="">Find team</option>${Array.from({length:s.count},(_,i)=>`<option value="${i+1}" ${s.rankTarget===i+1&&i+1!==s.team?'selected':''}>${team(i+1)}</option>`).join('')}</select></div>
    <div class="rank-hint"><span>Rank</span><span>Team</span><span>Tokens</span></div>
    <div class="rank-list">${list.slice(start,start+rankSize).map(tile).join('')}</div>
    ${pages>1?`<div class="paging">${btn('prevRank','←',`aria-label="Previous ranks" ${start?'':'disabled'}`)}<span role="status">${start+1}–${Math.min(start+rankSize,s.count)} of ${s.count}</span>${btn('nextRank','→',`aria-label="Next ranks" ${s.rankPage+1===pages?'disabled':''}`)}</div>`:''}`;
}
function gallery(s,flake) {
  const order=s.orders[s.gallery];
  const status=order?.paid?`Awarded ${money(order.paid)}`:order?.submitted?'Awaiting review':'Sample photo';
  const photo=btn(s.zoom?'shrink':'photo:1',flake+`<span>${s.zoom?'Close':'Enlarge'}</span>`,`class="flake-photo" aria-expanded="${s.zoom}"`);
  if(s.zoom)return photo;
  return `<div class="gallery-team"><b>${team(s.gallery)}</b><span>Round ${s.round}</span></div>
    ${photo}
    <div class="photo-info"><b>Paper snowflake</b><span>${status}</span></div>
    <label class="gallery-picker">View team<select data-gallery>${Array.from({length:s.count},(_,i)=>`<option value="${i+1}" ${s.gallery===i+1?'selected':''}>${team(i+1)}</option>`).join('')}</select></label>`;
}
function results(s) {
  const {mine,position}=standings(s),order=account(s);
  return `<div class="round-hero">${image('room-logo')}<span>Round ${s.round} of ${s.rounds}</span><b>${money(mine.total)}</b><span>${team(s.team)} · ${position}</span></div>
    <div class="round-ledger">${line('Starting balance',s.budget)}${line('Supplies',order.spent?'−'+order.spent:0)}${line('Snowflake award',order.paid?'+'+order.paid:0)}</div>
    ${link(14,'View leaderboard ›')}`;
}
export function snow(s) {
  const order=account(s),wallet=balance(s,s.team);
  const logo=`<div class="snow-logo">${image('room-logo')}<strong>Snowflake</strong></div>`;
  const room=`<div class="room-fields"><label>Room code<input data-room="code" inputmode="numeric" maxlength="4" placeholder="0123"></label>
    <label>Your name<input data-room="player" maxlength="18" placeholder="Enter your name"></label><span role="status">${s.error||'Sample code: 0123'}</span></div>`;
  const inventory=host=>`<div class="inventory">${supplies.map(([name,icon,price],i)=>`<div>${image(icon+'-cutout')}<b>${name}</b>${s.stock[i]} left
    ${host?`<input aria-label="${name} stock" type="number" data-setting="stock${i}" min="0" max="999" value="${s.stock[i]}">`:btn(`buy:${i}`,`Buy · ${price}`,`${!s.stock[i]||wallet<price?'disabled':''} aria-label="Buy ${name} for ${money(price)}"`)}</div>`).join('')}</div>`;
  const receipt=order.items.map((n,i)=>n?`${supplies[i][0]} × ${n}`:'').filter(Boolean).join(' · ');
  const summary=line(team(s.team),money(wallet));
  const flake=image('paper-flake','Paper snowflake held up for review');
  const banner=`<div class="trade-note">${receipt||'No purchases yet'}${receipt?`<br>${money(order.spent)} paid · ${order.collected?'Collected':'Ready for pickup'}`:''}${order.paid?`<br>Snowflake sold · +${money(order.paid)}`:''}</div>`;
  return [
    ['Snowflake','Create a room',logo+link(1,'Join a room'),'The host creates a room. Players and a second host can join with a code.'],
    ['Choose a role',s.role?`Join as ${s.role.toLowerCase()}`:'Select a role',logo+roleTabs(s.role),'Choosing a role determines which controls appear after joining.'],
    ['Settings','Confirm',`<div class="setup">
      <div class="setup-heading"><b>Playground</b><span>Room code: 0123</span></div>
      ${field('Playground Round','rounds',s.rounds,1,9)}
      <b>Duration</b>
      ${field('Craft (min)','craft',s.duration[0]/60,1,60)}${field('Shop (min)','shop',s.duration[1]/60,1,60)}
      <b>Team</b>${field('Team Number','count',s.count,2,100)}${field('Team Token','budget',s.budget,1,100)}
      <b>Shop</b>${['Scissor','Paper','Pen'].map((name,i)=>field(name,'stock'+i,s.stock[i],0,999)).join('')}</div>`,'Use − or + for small changes, or tap a number to type it. Confirm to apply the settings or go back to discard them.'],
    ['Room 0123',s.running===1?'Return to shop timer':s.running===0?'Return to craft timer':'Start playground',roster(s,'host')+link(2,'Edit settings'),'A team code and balance sit together. The number selector lets the host find any of 100 teams.'],
    ['Snowflake',s.confirm?'Confirm shop round':'Switch to shop ›',clock(s,0,true),'The host can pause the clock, adjust time and send instructions. A second tap confirms the switch to trading.'],
    ['Snowflake','Open shop',clock(s,1,true),'The shop illustration replaces the snowman when trading starts. The host can still adjust time and send a message.'],
    ['Shop',`View ${team(s.team)}`,'<b>Items</b>'+inventory(true)+roster(s,'shop'),'The host checks stock against physical supplies and picks the team at the counter.'],
    ['Team transfer',order.paid?'View leaderboard':s.confirmPayment?`Pay ${team(s.team)} · ${money(s.price)}`:'Review transfer',summary+flake+
      `<b>${order.paid?'Paid':s.confirmPayment?'Confirm transfer':'Transfer to '+team(s.team)}</b><div class="awards">${[1,3,5].map(n=>btn(`award:${n}`,n,`aria-pressed="${(order.paid||s.price)===n}" ${order.paid?'disabled':''}`)).join('')}</div>
      ${line(order.paid?'Balance':'After transfer',money(wallet+(order.paid?0:s.price)))}<b>Notifications</b>${banner}${s.confirmPayment?btn('cancelPay','Cancel transfer'):order.spent&&!order.collected?btn('collect','Confirm pickup'):''}`,'Check the team, award and new balance before confirming payment. Handing over supplies is a separate action.'],
    ['Join a room','Join a room',logo+roleTabs('Player')+room,'A player enters a room code and a name. The sample details can be edited.'],
    ['Enter room','Join a room',logo+roleTabs('Player')+room.replaceAll('data-room="','data-room="blank'),'A missing code or name is flagged before the player enters the lobby.'],
    ['Room 0123',s.joined?`Continue as ${team(s.team)}`:'Choose a team',roster(s,'join')+'<div class="phase">Waiting for the host to start</div>','Join or leave a team before the timer begins. The selected team follows the player into the shop.'],
    ['Snowflake','View shop round',clock(s,0,false),'A large countdown and the snowman tell players when to fold. The host’s message appears below.'],
    ['Snowflake','Open shop',clock(s,1,false),'Players see the same shop timer as the host. A different illustration signals the new task.'],
    ['Team shop',order.paid?'View leaderboard':order.submitted?'Review as host':'Send snowflake',summary+'<b>Buy supplies · tokens</b>'+inventory(false)+'<b>Sell your snowflake</b>'+flake+'<b>Notifications</b>'+banner,'A purchase deducts tokens and creates a pickup notice. Send the sample photo to the host for review.'],
    ['Leaderboard','View my gallery',ranking(s),'Tap your balance to see the calculation. Select any row to open the team’s gallery. Equal balances share a rank.'],
    ['Gallery',s.zoom?'Close photo':'View my results',gallery(s,flake),'Enlarge the sample photo or switch teams to check submission status without changing your wallet.'],
    ['Round results',s.confirmRound?'Confirm reset':s.round<s.rounds?'Start next round':'Restart game',s.confirmRound?`<div class="round-check"><b>Reset team balances?</b>Starting ${s.round<s.rounds?'the next round':'a new game'} clears this round’s purchases and awards for all ${s.count} teams.${btn('cancelReset','Keep results')}</div>`:results(s),'Check your balance against supply costs and the host’s award before moving on.']
  ];
}

let interval;
function run(s,k,grid) {
  clearInterval(interval);
  s.running=k;
  if(k<0) return;
  if(!s.seconds[k]) s.seconds[k]=s.duration[k];
  const end=Date.now()+s.seconds[k]*1000;
  interval=setInterval(()=>{
    const t=s.seconds[k]=Math.max(0,Math.ceil((end-Date.now())/1000));
    grid.querySelectorAll(`[data-dial="${k}"] b`).forEach(b=>b.textContent=time(t));
    if(!t) {
      run(s,-1,grid);
      grid.querySelector(`[data-snow="pause:${k}"]`).textContent='Restart';
      grid.querySelector(`[data-dial="${k}"]`).closest('.app-content').setAttribute('aria-label','Time’s up');
      grid.querySelector(`#screen-${12+k} .phase`).textContent='Time’s up';
    }
  },250);
}
function chooseTeam(s,n) {
  s.confirmPayment=false;
  s.team=n;
  s.joined=true;
  s.page=n-1;
  s.rankPage=0;
  s.rankTarget=0;
  s.gallery=n;
}
// Direct links and clicks on the board can start midway through either role.
const parents=[0,0,0,2,3,4,5,6,1,1,9,10,11,12,13,14,14];
function previous(s,i) {
  if(s.trail.at(-1)===i && s.trail.length>1)return s.trail.at(-2);
  return i===15?s.returnTo:parents[i];
}
const homeIcon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 10 12 3l9 7v11h-6v-7H9v7H3Z"/></svg>';
const statusBar=`<div class="ios-status" aria-hidden="true">
  <span>9:41</span>
  <svg viewBox="0 0 76 14" fill="currentColor">
    <rect x="0" y="8" width="3.5" height="5" rx="1"/><rect x="5" y="6" width="3.5" height="7" rx="1"/>
    <rect x="10" y="3.5" width="3.5" height="9.5" rx="1"/><rect x="15" y="1" width="3.5" height="12" rx="1"/>
    <path d="M24 4.6Q32.5 -3 41 4.6L39 6.6Q32.5 1 26 6.6ZM27.3 8Q32.5 3.3 37.7 8L35.8 10Q32.5 7 29.2 10ZM30.4 11.3Q32.5 9.3 34.6 11.3L32.5 13.5Z"/>
    <rect x="47" y="1" width="25" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".45"/>
    <rect x="48.5" y="2.5" width="22" height="9" rx="2"/><path d="M73.5 5q4 2 0 4Z" opacity=".5"/>
  </svg></div>`;
export function snowFields(grid,s,render) {
  const phones=[...grid.querySelectorAll('article')].sort((a,b)=>Number(a.id.slice(7))-Number(b.id.slice(7)));
  phones.forEach((phone,i)=>{
    const app=phone.querySelector('.app');
    if(!app.querySelector('.ios-status'))app.insertAdjacentHTML('afterbegin',statusBar);
    if(!i)return;
    let nav=app.querySelector('.snow-nav');
    if(!nav){
      nav=document.createElement('div');
      nav.className='snow-nav';
      app.prepend(nav);
    }
    const dest=previous(s,i);
    const close=(i===15&&s.zoom)||(i===4&&s.confirm)||(i===7&&s.confirmPayment)||(i===16&&s.confirmRound);
    const label=close?(i===15?'Close':'Cancel'):`Back to ${phones[dest].querySelector('h4').textContent}`;
    nav.innerHTML=btn('back',close?label:'<span aria-hidden="true">‹</span> Back',`aria-label="${label}"`)+
      (dest||close?btn('home',homeIcon,'aria-label="Main menu"'):'');
  });
  phones[1].querySelector('.app-next').disabled=!s.role;
  const picker=grid.querySelector('[data-gallery]');
  if(picker)picker.onchange=()=>{
    s.gallery=Number(picker.value);
    render();
    grid.querySelector('[data-gallery]').focus({preventScroll:true});
  };
  grid.querySelectorAll('[data-find-rank]').forEach(select=>{
    select.onchange=()=>{
      const phone=select.closest('article');
      locateRank(s,Number(select.value));
      render();
      phone.querySelector('[data-find-rank]').focus({preventScroll:true});
    };
  });
  grid.querySelectorAll('[data-room]').forEach(input=>{
    input.value=s[input.dataset.room]||'';
    input.oninput=()=>{
      s[input.dataset.room]=input.value;
      s.error='';
      input.closest('.room-fields').querySelector('span').textContent='Sample code: 0123';
    };
  });
  grid.querySelectorAll('[data-draft]').forEach(input=>{
    const k=Number(input.dataset.draft);
    input.value=s.draft[k];
    input.oninput=()=>{s.draft[k]=input.value};
    input.onkeydown=e=>{if(e.key==='Enter') input.nextElementSibling.click()};
  });
  grid.querySelectorAll('.setting input').forEach(input=>{
    input.onfocus=()=>input.select();
    input.oninput=()=>{
      input.setCustomValidity('');
      input.previousElementSibling.disabled=input.valueAsNumber<=Number(input.min);
      input.nextElementSibling.disabled=input.valueAsNumber>=Number(input.max);
    };
  });
  grid.querySelectorAll('.inventory [data-setting]').forEach(input=>{
    input.onchange=()=>{
      if(!input.reportValidity())return;
      s.stock[Number(input.dataset.setting.at(-1))]=Number(input.value);
    };
  });
  grid.querySelectorAll('[data-jump]').forEach(select=>{
    select.onchange=()=>{
      chooseTeam(s,Number(select.value));
      const article=select.closest('article');
      render();
      article.querySelector('[data-jump]').focus({preventScroll:true});
    };
  });
  grid.querySelector('#screen-11 .app-next').disabled=!s.joined;
}
function locateRank(s,id) {
  s.rankTarget=id;
  s.rankPage=id?Math.floor(standings(s).list.findIndex(t=>t.id===id)/rankSize):0;
}
export function snowAction({button,i,state:s,grid,visit:show,render}) {
  const [action,value]=button.dataset.snow?.split(':')||['next'];
  const n=Number(value),order=account(s);
  const id=button.closest('article').id;
  function visit(to) {
    s.confirm=s.confirmPayment=s.confirmRound=s.zoom=false;
    s.error='';
    if(s.trail.at(-1)!==i)s.trail=[i];
    if(to===0)s.trail=[0];
    else if(to!==i){
      const prior=s.trail.indexOf(to);
      if(prior>=0)s.trail.length=prior+1;
      else s.trail.push(to);
    }
    show(to);
  }
  if(action==='home')return visit(0);
  if(action==='back'){
    if((i===15&&s.zoom)||(i===4&&s.confirm)||(i===7&&s.confirmPayment)||(i===16&&s.confirmRound))return visit(i);
    const dest=previous(s,i);
    if(s.trail.at(-1)!==i || s.trail.length<2)s.trail=[dest,i];
    return visit(dest);
  }
  if(button.dataset.step){
    const input=button.parentElement.querySelector('input');
    const value=Number.isFinite(input.valueAsNumber)?input.valueAsNumber:Number(input.defaultValue);
    input.value=Math.max(Number(input.min),Math.min(Number(input.max),Math.round(value)+Number(button.dataset.step)));
    input.dispatchEvent(new Event('input',{bubbles:true}));
    return;
  }
  const invalid=button.closest('.app').querySelector('input:invalid');
  if(invalid) return invalid.reportValidity();
  if(action==='next'){
    switch(i){
      case 0:return visit(2);
      case 1:return visit(s.role==='Host'?3:9);
      case 2:{
        const values=Object.fromEntries([...button.closest('.app').querySelectorAll('[data-setting]')].map(input=>[input.dataset.setting,Number(input.value)]));
        if(values.budget!==s.budget && s.traded){
          const budget=grid.querySelector('[data-setting=budget]');
          budget.setCustomValidity('Start a new round before changing the budget after a trade.');
          budget.reportValidity();
          return;
        }
        if(values.budget!==s.budget && s.round===1)s.orders=sampleOrders(values.budget);
        s.budget=values.budget;
        s.count=values.count;
        s.rounds=values.rounds;
        s.round=Math.min(s.rounds,s.round);
        chooseTeam(s,Math.min(s.count,s.team));
        s.stock=supplies.map((_,k)=>values['stock'+k]);
        [values.craft,values.shop].forEach((minutes,k)=>{
          if(s.duration[k]===minutes*60)return;
          if(s.running===k)run(s,-1,grid);
          s.duration[k]=s.seconds[k]=minutes*60;
        });
        return visit(3);
      }
      case 3:
        if(s.running===1)return visit(5);
        if(s.running!==0)run(s,0,grid);
        return visit(4);
      case 4:
        if(!s.confirm){s.confirm=true;break}
        s.confirm=false;
        run(s,1,grid);
        return visit(5);
      case 7:
        if(!order.paid && !s.confirmPayment){s.confirmPayment=true;break}
        if(!order.paid){order.paid=s.price;s.traded=true}
        locateRank(s,s.team);
        return visit(14);
      case 8:case 9:{
        const code=i===8?s.code:s.blankcode,player=i===8?s.player:s.blankplayer;
        s.error=code!=='0123'?'Enter room code 0123.':!player?.trim()?'Enter your name.':'';
        if(s.error){
          const form=button.closest('.app').querySelector('.room-fields');
          form.querySelector('span').textContent=s.error;
          form.querySelectorAll('input')[code==='0123'?1:0].focus();
          return;
        }
        s.player=player.trim();s.code=code;return visit(10);
      }
      case 13:
        if(order.paid)return visit(14);
        order.submitted=true;
        return visit(7);
      case 14:s.gallery=s.team;s.returnTo=14;s.zoom=false;return visit(15);
      case 15:return visit(s.zoom?15:16);
      case 16:
        if(!s.confirmRound){s.confirmRound=true;break}
        run(s,-1,grid);
        if(s.round===s.rounds){Object.assign(s,snowState());return show(0)}
        s.round++;s.seconds=[...s.duration];s.confirm=false;s.notes=['',''];s.orders={};s.traded=false;
        s.trail=[3];s.confirmRound=false;locateRank(s,0);
        return show(3);
      default:return visit(i+1);
    }
  }else switch(action){
    case 'go':return visit(n);
    case 'role':s.role=value;if(i!==1)return visit(value==='Host'?1:i);break;
    case 'page':s.page=n;break;
    case 'host':case 'shop':chooseTeam(s,n);if(action==='shop')return visit(7);break;
    case 'join':if(n===s.team && s.joined)s.joined=false;else chooseTeam(s,n);break;
    case 'pause':run(s,s.running===n?-1:n,grid);break;
    case 'less':case 'more':
      s.seconds[n]=Math.min(3600,Math.max(0,s.seconds[n]+(action==='more'?60:-60)));
      if(s.running===n)run(s,s.seconds[n]?n:-1,grid);
      break;
    case 'send':
      if(!s.draft[n].trim()){button.previousElementSibling.focus();return}
      s.notes[n]=text(s.draft[n].trim());s.draft[n]='';break;
    case 'cancel':s.confirm=false;break;
    case 'cancelPay':s.confirmPayment=false;break;
    case 'cancelReset':s.confirmRound=false;break;
    case 'award':s.price=n;s.confirmPayment=false;break;
    case 'buy':{
      s.confirmPayment=false;
      const price=supplies[n][2];
      if(s.stock[n]>0 && balance(s,s.team)>=price) {
        s.traded=true;
        s.stock[n]--;
        order.items[n]++;
        order.spent+=price;
        locateRank(s,s.team);
        order.collected=false;
      }
      break;
    }
    case 'collect':order.collected=true;break;
    case 'prevRank':s.rankTarget=0;s.rankPage--;break;
    case 'nextRank':s.rankTarget=0;s.rankPage++;break;
    case 'mine':locateRank(s,s.team);break;
    case 'gallery':s.gallery=n;s.returnTo=i;s.zoom=false;return visit(15);
    case 'photo':s.zoom=true;break;
    case 'shrink':s.zoom=false;break;
  }
  render();
  const phone=grid.querySelector('#'+id);
  const focus=phone.querySelector(`[data-snow="${button.dataset.snow}"]:not(:disabled)`)||phone.querySelector('.flake-photo,.paging button:enabled')||phone.querySelector('.app-next');
  focus.focus({preventScroll:true});
}
