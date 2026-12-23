import {initAlbum,record,pendingPhotos,selectedPhoto,picture,strip,ledger} from './snow-album.js';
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
    if(spent<=budget)orders[id]={items,spent,paid,collected:true};
  }
  orders[1]={items:[0,0,0],spent:0,paid:0,collected:false};
  for(const id of [3,7]){
    if(orders[id]){
      orders[id].collected=false;
      orders[id].pickup=[...orders[id].items];
    }
  }
  for(const [id,o] of Object.entries(orders))initAlbum(o,id==='1'?8:o.paid||['3','5','9'].includes(id)?1:0);
  return orders;
}
export const snowState=()=>({
  count:12,budget:10,team:1,joined:true,stock:[8,32,5],price:5,orders:sampleOrders(10),page:0,rankPage:0,
  traded:false,recipient:0,transferView:'',queueFilter:'waiting',requestNumber:0,
  hostPhoto:-1,galleryPhoto:0,archive:[],playerHistory:false,localPhotos:[],
  seconds:[180,120],running:-1,confirm:false,round:1,rounds:4,notes:['',''],draft:['',''],
  code:'0123',player:'Pied Piper',blankcode:'',blankplayer:'',gallery:1,returnTo:14,role:'',error:'',duration:[180,120],
  trail:[],zoom:false,confirmPayment:false,confirmRound:false,rankTarget:0
});
function account(s,id=s.team) {
  return s.orders[id]??=initAlbum({items:[0,0,0],spent:0,paid:0,collected:false});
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
  return `<div class="clock-head"><span>${k?'Shop round':`Round ${s.round} of ${s.rounds}`}</span>${link(14,'Ranks')}${k?link(host?6:13,'Shop'):link(host?3:10,'Teams')}</div>
    <div class="dial" role="timer" data-dial="${k}"><b>${time(s.seconds[k])}</b><span aria-hidden="true">Min</span><span aria-hidden="true">Sec</span></div>
    ${image(k?'booth':'snowman')}
    ${host?`<div class="adjust">${btn(`less:${k}`,'−','aria-label="Subtract one minute"')}${btn(`pause:${k}`,active?'Ⅱ Pause':s.seconds[k]?'▶ Start':'Restart')}${btn(`more:${k}`,'+','aria-label="Add one minute"')}</div>
    <div class="minute">Adjust by one minute</div>
    <label class="send-note">Message to teams<span><input data-draft="${k}" maxlength="36" placeholder="${s.notes[k]?'Message sent':'Write a message'}">${btn(`send:${k}`,'Send')}</span></label>
    ${!k && s.confirm?btn('cancel','Keep crafting'):''}`:
    `<div class="callout" aria-live="polite">${message}</div><div class="phase" data-state="${!s.seconds[k]?'done':active?'running':'waiting'}">${!s.seconds[k]?'Time’s up':active?'Timer running':'Waiting for host'}</div>`}`;
}
function pending(order) {
  return !!(order && (pendingPhotos(order)||(order.spent&&!order.collected)));
}
function queue(s) {
  return Array.from({length:s.count},(_,i)=>i+1).filter(id=>pending(s.orders[id]))
    .sort((a,b)=>(s.orders[a].arrival||0)-(s.orders[b].arrival||0));
}
function transfer(s) {
  const id=s.recipient||s.team,order=account(s,id),wallet=balance(s,id);
  const waiting=queue(s),next=waiting.find(n=>n!==id);
  const title='Team transfer';
  const note='Swipe through one team’s submissions. A check marks a paid photo. Open History to trace each award, purchase and pickup.';
  const index=selectedPhoto(order,s.hostPhoto),current=order.photos[index];
  const flake=current?picture(current,index):'';
  const number=pad(index+1);
  if(s.transferView==='history')return ['Transactions','Back to transfer',ledger(s,id,order),note];
  if(s.transferView==='queue'){
    const all=s.queueFilter==='all';
    const ids=all?Array.from({length:s.count},(_,i)=>i+1):waiting;
    const rows=ids.map(n=>{
      const o=s.orders[n],count=pendingPhotos(o),pickup=o?.spent&&!o.collected;
      const status=count?`${count} photo${count===1?'':'s'}${pickup?' + pickup':''}`:pickup?'Ready for pickup':o?.paid?'Paid':'No requests';
      const first=count?selectedPhoto(o,-1):0;
      return btn(`recipient:${n}`,`${count?picture(o.photos[first],first):image('room-logo')}<span>${team(n)}<small>${status}</small></span><b>›</b>`,`data-queue-id="${n}"`);
    }).join('');
    return ['Team queue','Back to transfer',`<input class="queue-search" type="search" inputmode="numeric" maxlength="3" aria-label="Find team number" placeholder="Find team number">
      <div class="roles">${btn('filter:waiting',`Waiting (${waiting.length})`,`aria-pressed="${!all}"`)}${btn('filter:all',`All (${s.count})`,`aria-pressed="${all}"`)}</div>
      <div class="queue-list">${rows}<div class="phase" role="status">${ids.length?'No matching team':'No teams waiting'}</div></div>`,note];
  }
  if(s.transferView==='photo')return [team(id),'Close photo',`<div class="transfer-photo">${flake}</div>${strip(order,index)}`,note];
  const pickup=order.spent&&!order.collected;
  const items=(order.pickup||order.items).map((n,i)=>n?`${supplies[i][0]} × ${n}`:'').filter(Boolean).join(' · ');
  const head=`<div class="transfer-head"><div><b>${team(id)}</b><span>${money(wallet)}</span></div>
    ${btn('history','History')}${btn('queue',`Queue <b>${waiting.length}</b>`,`aria-label="Queue ${waiting.length}, open team queue"`)}</div>`;
  const photo=current?btn('inspect',`${flake}<span>${index+1} / ${order.photos.length} · Enlarge</span>`,'class="flake-photo"')+strip(order,index):'';
  const notice=`<div class="pickup-note" role="status">${pickup?`<div><b>Ready for pickup</b><span>${items}</span></div>${btn('collect','Confirm pickup')}`:
    order.spent?`<div><b>✓ Collected</b><span>${items}</span></div>`:'No supplies to collect'}</div>`;
  if(s.confirmPayment)return [title,`Pay ${team(id)} · ${money(s.price)}`,`<div class="payment-review"><b>Confirm transfer</b><div class="review-id">${flake} Snowflake ${number}</div>${line('Recipient',team(id))}${line('Award',money(s.price))}${line('Current balance',money(wallet))}${line('New balance',money(wallet+s.price))}</div>${btn('cancelPay','Cancel transfer')}`,note];
  const award=current?.award?`<div class="paid-note" role="status">✓ Paid ${team(id)} · +${money(current.award)}</div>`:current?
    `<div class="award-label">${line('Award tokens',`Balance → ${wallet+s.price}`)}</div><div class="awards">${[1,3,5].map(n=>btn(`award:${n}`,n,`aria-pressed="${s.price===n}"`)).join('')}</div>`:
    '<div class="phase">Waiting for a snowflake</div>';
  const action=current&&!current.award?'Review transfer':pendingPhotos(order)?`Next photo · ${pendingPhotos(order)} left`:pickup?'View queue':next?`Next: ${team(next)}`:'View leaderboard';
  return [title,action,head+photo+award+notice+(next&&!pendingPhotos(order)?link(14,'View leaderboard'):''),note];
}
function roster(s,mode) {
  const size=mode==='shop'?6:4;
  const start=Math.min(Math.floor(s.page/size)*size,Math.floor((s.count-1)/size)*size);
  const ids=Array.from({length:s.count},(_,i)=>i+1);
  return `<div class="line"><b>Team list</b><select data-jump aria-label="Find team">${ids.map(n=>`<option value="${n}" ${n===s.team?'selected':''}>${team(n)}</option>`).join('')}</select></div>
    <div class="teams ${mode}">${ids.slice(start,start+size).map(id=>{
      const selected=id===s.team && (mode!=='join'||s.joined);
      const title=mode==='join'?(selected?'Leave':'Join'):mode==='shop'?(pending(s.orders[id])?'<i class="queue-dot" role="img" aria-label="Waiting"></i>':''):`Code ${pad(id)}`;
      return btn(`${mode}:${id}`,`<span>${team(id)}<b>${title}</b></span><span>${mode==='shop'?'':mode==='join'&&selected?text(s.player||'Player'):'Wallet'}<b>${money(balance(s,id))}</b></span>`,`aria-pressed="${selected}"`);
    }).join('')}</div>
    ${s.count>size?`<div class="paging">${btn(`page:${start-size}`,'←',`aria-label="Previous teams" ${start?'':'disabled'}`)}${start+1} to ${Math.min(start+size,s.count)} of ${s.count}${btn(`page:${start+size}`,'→',`aria-label="Next teams" ${start+size>=s.count?'disabled':''}`)}</div>`:''}`;
}
const rankSize=6;
function ranking(s) {
  const {list,mine,position,waiting}=standings(s),order=account(s);
  const pages=Math.ceil(s.count/rankSize),start=s.rankPage*rankSize;
  const tile=({id,rank,total})=>btn(`gallery:${id}`,
    `<span>${waiting?'<span class="sr">Unranked</span>·':'<span class="sr">Rank </span>'+rank}</span> <span>${team(id)}</span> <b>${total}<span class="sr"> ${total===1?'token':'tokens'}${id===s.team?', your team':''}, open gallery</span></b><span aria-hidden="true">›</span>`,
    `class="${id===s.team?'mine':''} ${id===s.rankTarget?'found':''}"`);
  return `<details class="rank-summary">
      <summary><span>${team(s.team)}<small>${position}</small></span><b>${money(mine.total)}</b></summary>
      <div>${s.budget} start − ${order.spent} spent + ${order.paid} earned</div>
    </details>
    <div class="rank-tools">${btn('mine','My team')}<select data-find-rank aria-label="Find team in standings"><option value="">Find team</option>${Array.from({length:s.count},(_,i)=>`<option value="${i+1}" ${s.rankTarget===i+1&&i+1!==s.team?'selected':''}>${team(i+1)}</option>`).join('')}</select></div>
    <div class="rank-hint"><span>Rank</span><span>Team</span><span>Tokens</span></div>
    <div class="rank-list">${list.slice(start,start+rankSize).map(tile).join('')}</div>
    ${pages>1?`<div class="paging">${btn('prevRank','←',`aria-label="Previous ranks" ${start?'':'disabled'}`)}<span role="status">${start+1} to ${Math.min(start+rankSize,s.count)} of ${s.count}</span>${btn('nextRank','→',`aria-label="Next ranks" ${s.rankPage+1===pages?'disabled':''}`)}</div>`:''}`;
}
function gallery(s,flake) {
  const order=account(s,s.gallery),index=selectedPhoto(order,s.galleryPhoto),current=order.photos[index];
  if(current)flake=picture(current,index);
  const status=current?.award?`Awarded ${money(current.award)}`:current?'Awaiting review':'Sample photo';
  const photo=btn(s.zoom?'shrink':'photo:1',flake+`<span>${s.zoom?'Close':'Enlarge'}</span>`,`class="flake-photo" aria-expanded="${s.zoom}"`);
  if(s.zoom)return photo+strip(order,index);
  return `<div class="gallery-team"><b>${team(s.gallery)}</b><span>Round ${s.round}</span></div>
    ${photo}${strip(order,index)}
    <div class="photo-info"><b>${current?`Snowflake ${index+1} of ${order.photos.length}`:'Paper snowflake'}</b><span>${status}</span></div>
    <label class="gallery-picker">View team<select data-gallery>${Array.from({length:s.count},(_,i)=>`<option value="${i+1}" ${s.gallery===i+1?'selected':''}>${team(i+1)}</option>`).join('')}</select></label>`;
}
function results(s) {
  const {mine,position}=standings(s),order=account(s);
  return `<div class="round-hero">${image('room-logo')}<span>Round ${s.round} of ${s.rounds}</span><b>${money(mine.total)}</b><span>${team(s.team)} · ${position}</span></div>
    <div class="round-ledger">${line('Starting balance',s.budget)}${line('Supplies',order.spent?'−'+order.spent:0)}${line('Snowflake awards',order.paid?'+'+order.paid:0)}</div>
    ${link(14,'View leaderboard')}`;
}
function uploadScreen(s,order) {
  const draft=order.draft??=[],sent=order.sent;
  const note='Take a photo or select several. Check the team and remove any mistakes before sending. This demo keeps photos in this tab.';
  const heading=line(team(s.team),`Round ${s.round}`);
  if(sent){
    const batch=order.photos.slice(sent.start,sent.end);
    const count=batch.filter(p=>!p.award).length;
    return ['Submission','View gallery',heading+`<div class="send-success" role="status"><b>✓ ${batch.length} ${batch.length===1?'photo':'photos'} sent</b>
      <span>${count?`${count} awaiting host review`:'All photos reviewed'}</span></div>
      <div class="draft-grid">${batch.map((p,i)=>`<div>${picture(p,i+sent.start)}<span>${p.award?'+'+money(p.award):'Waiting'}</span></div>`).join('')}</div>
      ${btn('morePhotos','Add more photos')}${btn('reviewBatch','Review as host')}`,note];
  }
  const camera=`<label>Take photo<input type="file" accept="image/*" capture="environment" data-camera></label>`;
  const files=`<label>Choose photos<input type="file" multiple accept="image/*" data-photos></label>`;
  return ['Upload photos',draft.length?`Send ${draft.length} ${draft.length===1?'photo':'photos'} for review`:'Select photos first',heading+
    `<div class="upload-options">${camera}${files}</div>
    <div class="upload-help" role="status">${order.photoError||'One snowflake per photo. Each is scored separately.'}</div>
    ${draft.length?`<div class="line"><b>${draft.length} selected</b>${btn('clearPhotos','Clear all')}</div>
      <div class="draft-grid">${draft.map((p,i)=>`<div>${picture(p,i)}${btn(`removePhoto:${i}`,'×',`aria-label="Remove photo ${i+1}"`)}</div>`).join('')}</div>`:
      `<div class="sample-upload">${image('paper-flake')}<b>Try a sample</b>${btn('samplePhotos','Use sample photos')}</div>`}
    <div class="upload-help">Demo only · Photos stay in this tab</div>`,note];
}
export function snow(s) {
  const order=account(s),wallet=balance(s,s.team);
  const logo=`<div class="snow-logo">${image('room-logo')}<strong>Snowflake</strong></div>`;
  const room=`<div class="room-fields"><label>Room code<input data-room="code" inputmode="numeric" maxlength="4" placeholder="0123"></label>
    <label>Your name<input data-room="player" maxlength="18" placeholder="Enter your name"></label><span role="status">${s.error||'Sample code: 0123'}</span></div>`;
  const inventory=host=>`<div class="inventory">${supplies.map(([name,icon,price],i)=>`<div>${image(icon+'-cutout')}<b>${name}</b>${s.stock[i]} left
    ${host?`<input aria-label="${name} stock" type="number" data-setting="stock${i}" min="0" max="999" value="${s.stock[i]}">`:btn(`buy:${i}`,`Buy · ${price}`,`${!s.stock[i]||wallet<price?'disabled':''} aria-label="Buy · ${money(price)}, ${name}"`)}</div>`).join('')}</div>`;
  const receipt=(order.pickup||order.items).map((n,i)=>n?`${supplies[i][0]} × ${n}`:'').filter(Boolean).join(' · ');
  const summary=line(team(s.team),money(wallet));
  const flake=image('paper-flake','Paper snowflake held up for review');
  const banner=`<div class="trade-note" role="status">${receipt?`<div>${order.collected?'Collected':'Ready for pickup'} · ${receipt}</div>`:''}<div>${order.paid?`+${money(order.paid)} earned · `:''}${pendingPhotos(order)} awaiting review</div></div>`;
  return [
    ['Snowflake','Create a room',logo+link(1,'Join a room'),'The host creates a room. Players and a second host can join with a code.'],
    ['Choose a role',s.role?`Join as ${s.role.toLowerCase()}`:'Select a role',logo+roleTabs(s.role),'Choosing a role determines which controls appear after joining.'],
    ['Settings','Confirm',`<div class="setup">
      <div class="setup-heading"><b>Playground</b><span>Room code: 0123</span></div>
      ${field('Playground round','rounds',s.rounds,1,9)}
      <b>Duration</b>
      ${field('Craft (min)','craft',s.duration[0]/60,1,60)}${field('Shop (min)','shop',s.duration[1]/60,1,60)}
      <b>Team</b>${field('Team number','count',s.count,2,100)}${field('Team token','budget',s.budget,1,100)}
      <b>Shop</b>${['Scissors','Paper','Pencil'].map((name,i)=>field(name,'stock'+i,s.stock[i],0,999)).join('')}</div>`,'Use − or + for small changes, or tap a number to type it. Confirm to apply the settings or go back to discard them.'],
    ['Room 0123',s.running===1?'Return to shop timer':s.running===0?'Return to craft timer':'Start playground',roster(s,'host')+link(2,'Edit settings'),'Each team shows its code and balance. The team selector jumps to any team in the room.'],
    ['Snowflake',s.confirm?'Confirm shop round':'Switch to shop ›',clock(s,0,true),'The host can pause the timer, adjust time and send instructions. A second tap confirms the switch to trading.'],
    ['Snowflake','Open shop',clock(s,1,true),'The shop illustration replaces the snowman when trading starts. The host can still adjust time and send a message.'],
    ['Shop',`View ${team(s.team)}`,'<b>Items</b>'+inventory(true)+roster(s,'shop'),'The host checks stock against physical supplies and picks the team at the counter.'],
    transfer(s),
    ['Join a room','Join a room',logo+roleTabs('Player')+room,'A player enters a room code and a name. The sample details can be edited.'],
    ['Enter room','Join a room',logo+roleTabs('Player')+room.replaceAll('data-room="','data-room="blank'),'A missing code or name is flagged before the player enters the lobby.'],
    ['Room 0123',s.joined?`Continue as ${team(s.team)}`:'Choose a team',roster(s,'join')+'<div class="phase">Waiting for the host to start</div>','Join or leave a team before the timer begins. The selected team follows the player into the shop.'],
    ['Snowflake','View shop round',clock(s,0,false),'A large timer and the snowman tell players when to fold. The host’s message appears below.'],
    ['Snowflake','Open shop',clock(s,1,false),'Players see the same shop timer as the host. A different illustration signals the new task.'],
    s.playerHistory?['Transactions','Back to shop',ledger(s,s.team,order),'Check the balance after every purchase and award.']:
    ['Team shop','Upload photos',summary+'<b>Buy supplies · tokens</b>'+inventory(false)+`<div class="line"><b>Snowflakes</b>${link(15,'Gallery')}</div>`+(order.photos.length?picture(order.photos.at(-1),order.photos.length-1):flake)+`<div class="line"><b>Notifications</b>${btn('history','History')}</div>`+banner,'Buy supplies, then open Upload photos to send finished snowflakes to the host.'],
    ['Leaderboard','View my gallery',ranking(s),'Tap your balance to see the calculation. Select any row to open the team’s gallery. Equal balances share a rank.'],
    ['Gallery',s.zoom?'Close photo':'View my results',gallery(s,flake),'Enlarge the sample photo or switch teams to check submission status without changing your wallet.'],
    ['Round results',s.confirmRound?'Confirm reset':s.round<s.rounds?'Start next round':'Restart game',s.confirmRound?`<div class="round-check"><b>Reset team balances?</b>Starting ${s.round<s.rounds?'the next round':'a new game'} resets balances. Previous transactions remain in History until the game restarts.${btn('cancelReset','Keep results')}</div>`:results(s),'Check your balance against supply costs and the host’s awards before moving on.'],
    uploadScreen(s,order)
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
      const phase=grid.querySelector(`#screen-${12+k} .phase`);
      phase.textContent='Time’s up';
      phase.dataset.state='done';
    }
  },250);
}
function chooseTeam(s,n) {
  s.hostPhoto=-1;s.galleryPhoto=0;s.playerHistory=false;
  s.recipient=0;s.transferView='';
  s.confirmPayment=false;
  s.team=n;
  s.joined=true;
  s.page=n-1;
  s.rankPage=0;
  s.rankTarget=0;
  s.gallery=n;
}
// Direct links and clicks on the board can start midway through either role.
const parents=[0,0,0,2,3,4,5,6,1,1,9,10,11,12,13,14,14,13];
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
    const close=(i===15&&s.zoom)||(i===4&&s.confirm)||(i===7&&(s.confirmPayment||s.transferView))||(i===16&&s.confirmRound)||(i===13&&s.playerHistory);
    const label=close?(i===15||i===13||i===7&&s.transferView?'Close':'Cancel'):`Back to ${phones[dest].querySelector('h4').textContent}`;
    nav.innerHTML=btn('back',close?label:'<span aria-hidden="true">‹</span> Back',`aria-label="${label}"`)+
      (dest||close?btn('home',homeIcon,'aria-label="Main menu"'):'');
  });
  phones[1].querySelector('.app-next').disabled=!s.role;
  for(const rail of grid.querySelectorAll('.snow-strip')){
    const active=rail.querySelector('[aria-pressed=true]');
    rail.scrollLeft=active.offsetLeft-(rail.clientWidth-active.clientWidth)/2;
  }
  const owner=account(s);
  phones[17].querySelector('.app-next').disabled=!owner.sent&&!owner.draft.length;
  grid.querySelectorAll('[data-photos],[data-camera]').forEach(upload=>upload.onchange=async()=>{
    owner.photoError='';
    for(const file of upload.files){
      const src=URL.createObjectURL(file);
      const preview=new Image();
      preview.src=src;
      try{await preview.decode()}catch{
        owner.photoError='One image could not be opened. Try a JPEG or PNG.';
        URL.revokeObjectURL(src);continue;
      }
      if(!Object.values(s.orders).includes(owner)||owner.sent){URL.revokeObjectURL(src);continue}
      s.localPhotos.push(src);
      owner.draft.push({src,award:0});
    }
    render();
  });
  const search=grid.querySelector('.queue-search');
  if(search)search.oninput=()=>{
    const query=search.value.trim().replace(/^0+/,'');
    const list=grid.querySelector('.queue-list');
    list.querySelectorAll('[data-queue-id]').forEach(row=>row.hidden=!row.dataset.queueId.startsWith(query));
    list.scrollTop=0;
  };
  const picker=grid.querySelector('[data-gallery]');
  if(picker)picker.onchange=()=>{
    s.gallery=Number(picker.value);s.galleryPhoto=0;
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
  const n=Number(value),recipient=s.recipient||s.team,order=account(s,i===7?recipient:s.team);
  const id=button.closest('article').id;
  function visit(to) {
    s.transferView='';s.playerHistory=false;
    if(to===7&&i!==7){s.recipient=0;s.hostPhoto=i===17?order.sent.start:-1}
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
    if((i===15&&s.zoom)||(i===4&&s.confirm)||(i===7&&(s.confirmPayment||s.transferView))||(i===16&&s.confirmRound)||(i===13&&s.playerHistory))return visit(i);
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
          budget.setCustomValidity('A trade is already recorded. Start a new round to change the budget.');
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
      case 7:{
        if(s.transferView)return visit(7);
        const index=selectedPhoto(order,s.hostPhoto),photo=order.photos[index];
        if(!photo||photo.award){
          if(pendingPhotos(order)){s.hostPhoto=-1;return visit(7)}
          if(pending(order)){s.transferView='queue';s.queueFilter='waiting';break}
          const next=queue(s).find(id=>id!==recipient);
          if(!next)return visit(14);
          s.recipient=next;s.price=5;s.hostPhoto=-1;
          return visit(7);
        }
        if(!s.confirmPayment){s.confirmPayment=true;break}
        s.hostPhoto=index;
        photo.award=s.price;order.paid+=s.price;s.traded=true;s.confirmPayment=false;
        record(order,`Snowflake ${pad(index+1)}`,s.price,index);
        locateRank(s,recipient);
        break;
      }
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
        if(s.playerHistory)return visit(13);
        order.sent=null;
        return visit(17);
      case 17:{
        if(order.sent){s.gallery=s.team;s.galleryPhoto=order.sent.start;return visit(15)}
        if(!order.draft.length)return;
        if(!pending(order))order.arrival=++s.requestNumber;
        const start=order.photos.length;
        order.photos.push(...order.draft);
        order.sent={start,end:order.photos.length};order.draft=[];order.photoError='';
        s.traded=true;s.gallery=s.team;s.galleryPhoto=start;
        if(recipient===s.team){s.hostPhoto=start;s.confirmPayment=false}
        return visit(17);
      }
      case 14:s.gallery=s.team;s.galleryPhoto=0;s.returnTo=14;s.zoom=false;return visit(15);
      case 15:return visit(s.zoom?15:16);
      case 16:
        if(!s.confirmRound){s.confirmRound=true;break}
        run(s,-1,grid);
        if(s.round===s.rounds){s.localPhotos.forEach(src=>URL.revokeObjectURL(src));Object.assign(s,snowState());return show(0)}
        s.archive.push({round:s.round,budget:s.budget,orders:s.orders});
        s.hostPhoto=-1;s.galleryPhoto=0;s.playerHistory=false;
        s.round++;s.seconds=[...s.duration];s.confirm=false;s.notes=['',''];s.orders={};s.traded=false;
        s.trail=[3];s.confirmRound=false;s.recipient=0;s.transferView='';locateRank(s,0);
        return show(3);
      default:return visit(i+1);
    }
  }else switch(action){
    case 'go':if(i===13&&n===15){s.gallery=s.team;s.galleryPhoto=0}return visit(n);
    case 'samplePhotos':order.draft=initAlbum({paid:0},3).photos;order.photoError='';break;
    case 'clearPhotos':case 'removePhoto':{
      const removed=action==='clearPhotos'?order.draft.splice(0):order.draft.splice(n,1);
      for(const {src} of removed)if(src.startsWith('blob:'))URL.revokeObjectURL(src);
      order.photoError='';break;
    }
    case 'morePhotos':order.sent=null;break;
    case 'reviewBatch':return visit(7);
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
    case 'queue':s.transferView='queue';s.queueFilter=queue(s).length?'waiting':'all';break;
    case 'filter':s.queueFilter=value;break;
    case 'recipient':s.recipient=n;s.hostPhoto=-1;s.price=5;return visit(7);
    case 'history':if(i===7)s.transferView='history';else s.playerHistory=true;break;
    case 'slide':
      if(i===7){s.hostPhoto=n;s.confirmPayment=false;s.price=5}
      else s.galleryPhoto=n;
      break;
    case 'inspect':s.transferView='photo';break;
    case 'cancelReset':s.confirmRound=false;break;
    case 'award':s.price=n;s.confirmPayment=false;break;
    case 'buy':{
      s.confirmPayment=false;
      const price=supplies[n][2];
      if(s.stock[n]>0 && balance(s,s.team)>=price) {
        if(!pending(order))order.arrival=++s.requestNumber;
        s.traded=true;
        s.stock[n]--;
        order.items[n]++;
        order.pickup??=[0,0,0];
        order.pickup[n]++;
        order.spent+=price;
        record(order,supplies[n][0],-price);
        locateRank(s,s.team);
        order.collected=false;
      }
      break;
    }
    case 'collect':order.collected=true;order.pickup=null;record(order,'Pickup confirmed',0);break;
    case 'prevRank':s.rankTarget=0;s.rankPage--;break;
    case 'nextRank':s.rankTarget=0;s.rankPage++;break;
    case 'mine':locateRank(s,s.team);break;
    case 'gallery':s.gallery=n;s.galleryPhoto=0;s.returnTo=i;s.zoom=false;return visit(15);
    case 'photo':s.zoom=true;break;
    case 'shrink':s.zoom=false;break;
  }
  render();
  const phone=grid.querySelector('#'+id);
  const focus=phone.querySelector(`[data-snow="${button.dataset.snow}"]:not(:disabled)`)||phone.querySelector('.flake-photo,.paging button:enabled')||phone.querySelector('.app-next');
  focus.focus({preventScroll:true});
}
