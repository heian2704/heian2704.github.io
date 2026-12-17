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
export const snowState=()=>({
  count:12,budget:10,team:1,joined:true,stock:[8,32,5],price:5,orders:{},page:0,rankPage:0,
  seconds:[180,120],running:-1,confirm:false,round:1,rounds:4,notes:['',''],draft:['',''],
  code:'0123',player:'Pied Piper',blankcode:'',blankplayer:'',gallery:1,returnTo:14,role:'',error:'',duration:[180,120]
});
function account(s,id=s.team) {
  return s.orders[id]??={items:[0,0,0],spent:0,paid:0,submitted:false,collected:false};
}
function standings(s) {
  const list=Array.from({length:s.count},(_,i)=>{
    const id=i+1,order=s.orders[id];
    const total=order?s.budget-order.spent+order.paid:s.budget+(id*7%13)-4;
    return {id,total};
  }).sort((a,b)=>b.total-a.total);
  list.forEach((entry,i)=>entry.rank=i && list[i-1].total===entry.total?list[i-1].rank:i+1);
  return list;
}
const field=(label,id,value,min,max,unit='')=>`<label class="setting">${label}<input type="number" inputmode="numeric" data-setting="${id}" value="${value}" min="${min}" max="${max}" required><span>${unit}</span></label>`;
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
      const order=s.orders[id],selected=id===s.team && (mode!=='join'||s.joined);
      const title=mode==='join'?(selected?'Leave':'Join'):mode==='shop'?'':`Code ${pad(id)}`;
      return btn(`${mode}:${id}`,`<span>${team(id)}<b>${title}</b></span><span>${mode==='shop'?'●':mode==='join'&&selected?text(s.player||'Player'):'● Wallet'}<b>${money(s.budget-(order?.spent||0)+(order?.paid||0))}</b></span>`,`aria-pressed="${selected}"`);
    }).join('')}</div>
    ${s.count>size?`<div class="paging">${btn(`page:${start-size}`,'←',`aria-label="Previous teams" ${start?'':'disabled'}`)}${start+1}–${Math.min(start+size,s.count)} of ${s.count}${btn(`page:${start+size}`,'→',`aria-label="Next teams" ${start+size>=s.count?'disabled':''}`)}</div>`:''}`;
}
function ranking(s,final) {
  const list=standings(s),mine=list.find(t=>t.id===s.team);
  const start=3+s.rankPage*8;
  const tile=({id,rank,total})=>btn(`gallery:${id}`,`<span>#${rank}　${team(id)}</span><b>● ${total}</b>`,`class="${id===s.team?'mine':''}"`);
  return `<div class="score">${line(`${team(s.team)} · #${mine.rank} of ${s.count}`,money(mine.total))}</div>
    <div class="leaders">${list.slice(0,3).map(tile).join('')}</div>
    <div class="others">${list.slice(start,start+8).map(tile).join('')}</div>
    ${s.count>11?`<div class="paging">${btn('prevRank','←',`aria-label="Previous ranks" ${s.rankPage?'':'disabled'}`)}${btn('mine','My position')}${btn('nextRank','→',`aria-label="Next ranks" ${start+8>=s.count?'disabled':''}`)}</div>`:''}
    <div class="phase">${final?'Round results':'Select a team to see its gallery'}</div>`;
}
export function snow(s) {
  const order=account(s),wallet=s.budget-order.spent+order.paid;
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
    ['Choose a role',s.role?`Join as ${s.role.toLowerCase()}`:'Back to menu',logo+roleTabs(s.role),'Choosing a role determines which controls appear after joining.'],
    ['Settings','Confirm settings',`<div class="setup">${line('Room code','0123')}<b>Playground</b>${field('Rounds','rounds',s.rounds,1,9)}
      <b>Duration</b>${field('Craft','craft',s.duration[0]/60,1,60,'min')}${field('Shop','shop',s.duration[1]/60,1,60,'min')}
      <b>Teams</b>${field('Teams','count',s.count,2,100)}${field('Starting tokens','budget',s.budget,1,100)}
      <b>Shop stock</b>${supplies.map(([name],i)=>field(name,'stock'+i,s.stock[i],0,999)).join('')}</div>`,'Set the number of rounds, minutes, teams, tokens and available supplies before play starts.'],
    ['Room 0123','Start playground',roster(s,'host')+link(2,'Edit settings'),'A team code and balance sit together. The number selector lets the host find any of 100 teams.'],
    ['Snowflake',s.confirm?'Confirm shop round':'Next round ›',clock(s,0,true),'The host can pause the clock, adjust time and send instructions. A second tap confirms the switch to trading.'],
    ['Snowflake','Open shop',clock(s,1,true),'The shop illustration replaces the snowman when trading starts. The host can still adjust time and send a message.'],
    ['Shop',`View ${team(s.team)}`,'<b>Items</b>'+inventory(true)+roster(s,'shop'),'The host checks stock against physical supplies and picks the team at the counter.'],
    ['Team transfer',order.paid?'View results':`Transfer ${money(s.price)}`,summary+flake+
      `<b>${order.paid?'Paid':'Transfer to '+team(s.team)}</b><div class="awards">${[1,3,5].map(n=>btn(`award:${n}`,n,`aria-pressed="${s.price===n}" ${order.paid?'disabled':''}`)).join('')}</div>
      ${line(order.paid?'Balance':'After transfer',money(wallet+(order.paid?0:s.price)))}<b>Notifications</b>${banner}${order.spent&&!order.collected?btn('collect','Confirm pickup'):link(6,'Back to shop')}`,'Check the snowflake before choosing 1, 3 or 5 tokens. The pickup control records a separate handoff.'],
    ['Join a room','Join a room',logo+roleTabs('Player')+room,'A player enters a room code and a name. The sample details can be edited.'],
    ['Enter room','Join a room',logo+roleTabs('Player')+room.replaceAll('data-room="','data-room="blank'),'A missing code or name is flagged before the player enters the lobby.'],
    ['Room 0123',s.joined?`Continue as ${team(s.team)}`:'Choose a team',roster(s,'join')+'<div class="phase">Waiting for the host to start</div>','Join or leave a team before the timer begins. The selected team follows the player into the shop.'],
    ['Snowflake','View shop round',clock(s,0,false),'A large countdown and the snowman tell players when to fold. The host’s message appears below.'],
    ['Snowflake','Open shop',clock(s,1,false),'Players see the same shop timer as the host. A different illustration signals the new task.'],
    ['Team shop',order.paid?'View leaderboard':order.submitted?'Review as host':'Send snowflake',summary+'<b>Buy supplies · tokens</b>'+inventory(false)+'<b>Sell your snowflake</b>'+flake+'<b>Notifications</b>'+banner,'A purchase deducts tokens and creates a pickup notice. Send the sample photo to the host for review.'],
    ['Leaderboard','View my gallery',ranking(s,false),'The top three stay visible. Tap any team to open its gallery. Equal balances share a rank.'],
    [team(s.gallery),'View results',`<div class="line">${link(s.returnTo,'‹ Rankings')}<b>Gallery</b></div><div class="gallery-strip">${s.zoom?btn('shrink',flake+'Close photo'): [0,1,2].map(n=>btn(`photo:${n}`,flake,`aria-label="Enlarge sample ${n+1}"`)).join('')}</div>`,'Open a submission for a closer look. This walkthrough uses the same sample photo for each entry.'],
    ['Final results',s.round<s.rounds?'Start next round':'Back to menu',ranking(s,true)+link(0,'Back to menu'),'Check the standings again after payment, then begin another round or return to the menu.']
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
  s.team=n;
  s.joined=true;
  s.page=n-1;
  s.rankPage=0;
  s.gallery=n;
}
export function snowFields(grid,s,render) {
  grid.querySelectorAll('[data-room]').forEach(input=>{
    input.value=s[input.dataset.room]||'';
    input.oninput=()=>{s[input.dataset.room]=input.value};
  });
  grid.querySelectorAll('[data-draft]').forEach(input=>{
    const k=Number(input.dataset.draft);
    input.value=s.draft[k];
    input.oninput=()=>{s.draft[k]=input.value};
    input.onkeydown=e=>{if(e.key==='Enter') input.nextElementSibling.click()};
  });
  grid.querySelectorAll('[data-setting]').forEach(input=>{
    input.onchange=()=>{
      if(!input.reportValidity())return;
      const field=input.dataset.setting,n=Number(input.value);
      if(field.startsWith('stock'))s.stock[Number(field.at(-1))]=n;
      else if(field==='craft'||field==='shop'){
        const k=Number(field==='shop');
        if(s.running===k)run(s,-1,grid);
        s.duration[k]=s.seconds[k]=60*n;
      }else{
        s[field]=n;
        if(field==='count')chooseTeam(s,Math.min(n,s.team));
        if(field==='rounds')s.round=Math.min(n,s.round);
        if(field==='budget')s.orders={};
      }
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
export function snowAction({button,i,state:s,grid,visit,render}) {
  const [action,value]=button.dataset.snow?.split(':')||['next'];
  const n=Number(value),order=account(s);
  const id=button.closest('article').id;
  const invalid=button.closest('.app').querySelector('input:invalid');
  if(invalid) return invalid.reportValidity();
  if(action==='next'){
    switch(i){
      case 0:return visit(2);
      case 1:return visit(!s.role?0:s.role==='Host'?3:9);
      case 3:run(s,0,grid);return visit(4);
      case 4:
        if(!s.confirm){s.confirm=true;break}
        s.confirm=false;
        run(s,1,grid);
        return visit(5);
      case 7:
        if(!order.paid)order.paid=s.price;
        run(s,-1,grid);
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
      case 16:
        run(s,-1,grid);
        if(s.round===s.rounds){Object.assign(s,snowState());return visit(0)}
        s.round++;s.seconds=[...s.duration];s.confirm=false;s.notes=['',''];s.orders={};
        return visit(3);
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
    case 'award':s.price=n;break;
    case 'buy':{
      const price=supplies[n][2];
      if(s.stock[n]>0 && s.budget-order.spent+order.paid>=price) {
        s.stock[n]--;
        order.items[n]++;
        order.spent+=price;
        order.collected=false;
      }
      break;
    }
    case 'collect':order.collected=true;break;
    case 'prevRank':s.rankPage--;break;
    case 'nextRank':s.rankPage++;break;
    case 'mine':s.rankPage=Math.max(0,Math.floor((standings(s).findIndex(t=>t.id===s.team)-3)/8));break;
    case 'gallery':s.gallery=n;s.returnTo=i;s.zoom=false;return visit(15);
    case 'photo':s.zoom=true;break;
    case 'shrink':s.zoom=false;break;
  }
  render();
  const phone=grid.querySelector('#'+id);
  const focus=phone.querySelector(`[data-snow="${button.dataset.snow}"]:not(:disabled)`)||phone.querySelector('.app-next');
  focus.focus({preventScroll:true});
}
