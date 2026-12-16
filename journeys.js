import {paths} from './case-study.js';

// Each case study renders one sequence. All screens share the same sample session.
const board = document.querySelector('[data-journey]');
const key = board.dataset.journey;
const row = (label,value) => `<div class="line"><span>${label}</span><b>${value}</b></div>`;
const card = content => `<div class="slab">${content}</div>`;
const choice = (field,value,label) => `<button class="choice" data-field="${field}" data-value="${value}" aria-pressed="${state[field]===value}">${label}</button>`;
const choices = (field,values) => `<div class="budgets">${values.map(n=>choice(field,n,n)).join('')}</div>`;
const quantity = max => `<div class="stepper">
  <button data-change="-1" aria-label="Decrease quantity" ${state.qty===1?'disabled':''}>−</button>
  <b>${state.qty}</b>
  <button data-change="1" aria-label="Increase quantity" ${state.qty===max?'disabled':''}>+</button></div>`;
const photo = (name,alt) => `<img class="product-photo" src="screens/${name}.webp" alt="${alt}">`;
const scene = `<div class="mountains" aria-hidden="true">
  <svg viewBox="0 0 320 150" preserveAspectRatio="none">
    <path fill="#9bd5f7" d="M0 110 76 39 168 124 252 30 320 98V150H0Z"/>
    <path fill="white" d="M49 64 76 39 108 69 85 59 79 68 70 57ZM217 67 252 30 293 71 254 56 244 65 239 57Z"/>
    <path fill="#538ecc" d="M0 80 100 132 171 104 230 132 320 76V150H0Z"/>
    <path fill="#174269" d="M0 96 13 115 6 115 22 136H0ZM270 142 284 120 278 120 288 104 284 104 295 84 306 104 302 104 313 120 307 120 320 142Z"/>
    <path fill="#eff9ff" d="M0 124Q68 111 160 136T320 124V150H0Z"/>
  </svg></div>`;
const mountain = (label,value) => `<div class="landscape">${scene}<small>${label}</small><strong>${value}</strong></div>`;
function snow() {
  const {budget,team,qty,price,open} = state;
  const cost = qty*2;
  const balance = budget-cost;
  const score = balance+price;
  const teams = [1,2,3].map(n=>[`Team 0${n}`,n===team?score:budget+[1,2,-2][n-1]]).sort((a,b)=>b[1]-a[1]);
  const name = `Team 0${team}`;
  const paper = `${qty} ${qty===1?'sheet':'sheets'} of paper`;
  const ledger = row('Starting balance',`${budget} tokens`)+row(`Paper × ${qty}`,`−${cost} tokens`);
  return [
    ['Round setup','Open shop',mountain('Host · Room 0123','3 teams')+`<b>Tokens per team</b>${choices('budget',[6,8,10])}`+
      card(row('Craft time','3 minutes')+row('Paper','2 tokens')+row('Sale values','1 / 3 / 5')),'Give every team the same starting budget and show the price rules up front.'],
    ['Host shop','View team entry',mountain('Room 0123 · Stock','32 sheets')+
      [1,2,3].map(n=>choice('team',n,`Team 0${n} · ${budget} tokens`)).join(''),'Select the team at the counter. Its number follows the transaction through to the leaderboard.'],
    ['Supply shop','Buy paper',mountain(`${name} · Round 1`,`${budget} tokens`)+
      card(`<div class="line"><div><b>Craft paper</b><div>2 tokens / sheet</div></div><i class="paper-stack"></i></div><div class="line">Sheets ${quantity(budget/2)}</div>`)+
      card(row('Purchase',`${cost} tokens`)+row('Balance after',`${balance} tokens`)),'The quantity stops at the wallet limit. Teams can check what they’ll have left before buying.'],
    ['Pickup receipt','Show host',mountain('Ready for pickup',name)+card(`<small>Order 01 · Paid</small><strong>${paper}</strong>${ledger}${row('Balance',`${balance} tokens`)}`),'The team shows the paid receipt to collect real paper at the booth.'],
    ['Booth check','Confirm pickup',mountain('Shop host · Order 01',name)+card(`<strong>${paper}</strong>${row('Paid',`${cost} tokens`)}${row('Stock after pickup',`${32-qty} sheets`)}Match the team and hand over the paper.`),'The host confirms the physical handoff separately from payment.'],
    ['Round controls','View player clock',mountain('Timekeeper · Round 1',`<span role="timer">${clockText()}</span>`)+
      card(row('Teams','3')+row('Room','0123')+`The same clock is visible to every team. Pause it if play is interrupted.`)+
      `<button class="choice" data-clock>${timer?'Pause timer':!state.started?'Start timer':remaining?'Resume timer':'Restart timer'}</button>`,'Only the host can pause the shared countdown. A second host can continue serving teams at the booth.'],
    ['Shop reopened','Send snowflake',mountain(`${name} · Time to sell`,'Shop open')+card(`${photo('paper-flake','Folded paper snowflake on display')}<b>One finished snowflake</b>Check the photo before sending.`),'The storefront opens for selling. Teams submit a photo of the work they bring to the host.'],
    ['Review sale','Approve transfer',photo('paper-flake','Submitted snowflake')+`<b>${name} · Award tokens</b>${choices('price',[1,3,5])}`+
      card(row('Paper purchase',`−${cost} tokens`)+row('Current balance',`${balance} tokens`)+row('After transfer',`${score} tokens`)),'The host checks the work and chooses a value. Only the approval button transfers tokens.'],
    [open?'Round active':'Close round?',open?'Review closing':'End round',mountain('Timekeeper · Round 1',open?'Shop open':'3 teams')+
      card(row('Open trades','0')+row(name,`${score} tokens`)+(open?'Scores are saved. The shop stays available.':'Closing the shop locks all three scores.'))+
      (open?'':'<button class="choice" data-open>Keep round open</button>'),'Review open trades before closing the round. A separate confirmation protects everyone’s score.'],
    ['Round result','Play again',mountain(`${name} · Final balance`,`${score} tokens`)+
      card(teams.map(([label,total],i)=>`<div class="rank ${label===name?'mine':''}">${row(`${i+1}　${label}`,`${total} tokens`)}</div>`).join(''))+
      card(ledger+row('Snowflake sale',`+${price} tokens`)),'The selected team’s transaction log explains its place in the final standings.'],
    ['Join a team','Enter supply shop',mountain('Room 0123',name)+`<b>Choose your team</b>${choices('team',[1,2,3])}`+
      card(row('Wallet',`${budget} tokens`)+row('Time limit','3 minutes')),'The room number connects the team to the host. Checking the team before buying helps prevent charges to another wallet.'],
    ['Craft round','Open selling round',mountain(`${name} · Craft time`,`<span role="timer">${clockText()}</span>`)+
      card(`<b>Fold a snowflake</b><div class="flake" aria-hidden="true">❄</div>${row('Collected',paper)}${row('Wallet',`${balance} tokens`)}`)+
      '<button class="choice" data-go="5">View host controls</button>','Players see time and supplies together. The large clock is readable while both hands are busy folding paper.']
  ];
}

const chapters = [
  [['English 1','Programming','Computer Network','Business System','Maths','Ethics'],
   ['English 2','Programming 2','Cloud Computing','Database System','Stats','ASEAN Way']],
  [['English 3','Programming 3','Cisco Networking','Business Planning','Software Engineering','Design Thinking'],
   ['English 4','Operating System','Computer Architecture','Data Structure','Software Engineering','iOS Development']]
];
function record(chapter,term) {
  const pending = chapter===1 && term===1;
  const courses = chapters[chapter][term].map((name,i)=>{
    const xp = !chapter && !term && !i ? 40 : 45;
    return `<div class="course"><b>${name}</b><span>${pending?'Pending':xp===40?'A−':'A'}</span><span>${pending?'60%':'+'+xp}</span></div>`;
  }).join('');
  return `<div class="grade-list"><div class="course"><b>Course</b><span>Grade</span><span>${pending?'Progress':'XP'}</span></div>${courses}</div>`;
}
const accessories = {glasses:['Glasses',100],hat:['Sun hat',150]};
function quest() {
  const {chapter,term,item,equipped,gems,owned} = state;
  const avatar = look => `<div class="quest-sky"><span class="pixel-face ${look}"><i></i></span><b>LV. 02</b></div>`;
  const stats = `<div class="slab stats">${row('✦ 270 XP',`◆ ${gems} gems`)}<progress max="540" value="270" aria-label="Level progress"></progress>270 / 540 XP to level 3</div>`;
  const tabs = (field,labels) => `<div class="term-tabs">${labels.map((label,i)=>`<button data-field="${field}" data-value="${i}" aria-pressed="${state[field]===i}">${label}</button>`).join('')}</div>`;
  const [label,cost] = accessories[item];
  const price = owned.includes(item)?0:cost;
  const look = equipped ? accessories[equipped][0] : 'Classic look';
  return [
    ['My progress','View all grades',avatar(equipped)+stats+`<div class="items">${choice('chapter',0,'Chapter 1 · 2022')}${choice('chapter',1,'Chapter 2 · 2023')}</div>`,'Each chapter pairs a year with two terms, so students can find a course without opening their rewards.'],
    ['My grades','View profile',tabs('chapter',['Ch. 1 · 2022','Ch. 2 · 2023'])+tabs('term',['Term 1','Term 2'])+record(chapter,term)+
      '<button class="skip" data-go="0">Back to chapters</button>','Grades sit beside earned XP. A course still in progress shows completion instead of a predicted result.'],
    ['My profile','Edit avatar',avatar(equipped)+stats+card(`<small>Equipped</small><strong>${look}</strong>${row('Inventory',`${owned.length} / 2 items`)}<button class="skip" data-go="1">Return to my grades</button>`),'The academic record is always accessible. Students can leave the profile without spending gems.'],
    ['Wardrobe',price>gems?'Return to profile':`Equip ${label.toLowerCase()}`,avatar(item)+stats+
      `<div class="items">${Object.entries(accessories).map(([id,[name,value]])=>choice('item',id,`${name} · ${owned.includes(id)?'Owned':value+' gems'}`)).join('')}</div>
      <b>${price>gems?'Not enough gems':`${gems-price} gems after equipping`}</b>`,'Preview accessories before committing. Owned items can be equipped again at no extra cost.'],
    ['My look','Restart quest',avatar(equipped)+stats+card(`<small>${equipped?'Equipped':'No gems spent'}</small><strong>${look}</strong><button class="skip" data-go="2">View profile</button>`),'The saved look appears on the profile and home screen. The 270 XP stays unchanged.']
  ];
}

function tow() {
  const {pickup,retry,rating} = state;
  const gate = pickup==='east'?'East gate':'Main entrance';
  const driver = retry?'Nok':'Mai';
  const truck = retry?'TW 508':'TW 234';
  const map = `<div class="street ${pickup==='east'?'east':''}" role="img" aria-label="Pickup at ${gate}"><i></i></div>`;
  const route = card(row('Pickup',gate)+row('Drop-off','Silom Garage')+row('Tow fee','฿500'));
  const status = (title,message)=>`<div class="dispatch"><small>Service #234</small><strong>${title}</strong>${message}</div>`;
  return [
    ['My vehicle','Save vehicle',card(photo('mustang','Red Mustang Shelby GT')+'<strong>Mustang Shelby GT</strong>'+row('Plate','M-12345')+row('Color','Red')+row('Gearbox','Automatic')),'A photo and plate help the customer check the car before a truck is dispatched.'],
    ['Request a tow','Request tow',map+'<b>Pickup on Sukhumvit Rd.</b>'+choice('pickup','main','Main entrance')+choice('pickup','east','East gate')+
      card(row('To','Silom Garage')+row('Engine failure','฿500')),'A named entrance gives the driver a more precise meeting point than the street address alone.'],
    ['Finding a truck','View dispatch',status(retry?'Reassigning':'Searching…','Request received. No need to send another.')+route+
      (retry?'<b>First operator unavailable.</b>':'<button class="choice" data-retry>Simulate unavailable driver</button>'),'The customer gets a reference number immediately, even while the request is waiting for a driver.'],
    ['Dispatch queue','Offer job',status(retry?'Reassign':'New request','Engine failure · Sukhumvit Rd.')+route+card(row('Available truck',truck)+row('Driver',driver)),'A declined job goes back to dispatch with the pickup, fee and reference number intact.'],
    ['Incoming job','Accept job',map+card(`<small>Operator · ${driver} · #234</small><b>Mustang · M-12345</b>Engine failure · Sukhumvit Rd.`)+route+
      (retry?'<b>Reassigned offer</b>':'<button class="choice" data-decline>Decline job</button>'),'The operator checks the vehicle, problem and route before accepting the offer.'],
    ['Truck tracking','Simulate arrival',map+card(`<small>Truck · ${truck}</small><strong>Arriving in 8 min</strong>${driver} · Service #234`)+route,'The customer sees the assigned driver, plate and arrival estimate together with the pickup point.'],
    ['Trip feedback',rating?'Submit rating':'Skip rating',status('Trip complete',`${driver} · Delivered to Silom Garage`)+route+
      `<b>Rate the trip</b><div class="trip-stars">${[1,2,3,4,5].map(i=>`<button aria-label="${i} stars" data-rate="${i}" aria-pressed="${rating===i}">${i<=rating?'★':'☆'}</button>`).join('')}</div>`,'A rating belongs to a specific service. The customer can also skip it and open the record.'],
    ['Service history','New request',status('Completed',`${driver} · ${truck}`)+route+card(row('Vehicle','M-12345')+row('Rating',rating?`${rating} / 5`:'Not rated')),'The completed trip keeps its service ID, route, driver and fee for future questions.'],
    ['Service desk','Find available truck',status('Review job','Engine failure · Sukhumvit Rd.')+
      card(row('Vehicle','Mustang')+row('Plate','M-12345'))+route,'Dispatch can check the vehicle and entrance on the existing ticket instead of calling the customer for the same details.'],
    ['Assignment','View customer ETA',status('Accepted',`${driver} · ${truck}`)+
      card(row('Pickup',gate)+row('Arrival','8 minutes')+row('Job',retry?'Reassigned':'First offer'))+
      (retry?'<b>Original request retained.</b>':'<button class="choice" data-decline>Truck unavailable · Reassign</button>'),'The dispatcher can see which truck accepted. If it becomes unavailable, the replacement receives the same job number.'],
    ['At pickup','Confirm vehicle',map+card(`<small>${driver} · Service #234</small><strong>${gate}</strong>`+row('Vehicle','Mustang')+row('Check plate','M-12345'))+`Check the vehicle and plate before towing.`,'The operator checks the entrance and plate together. A map pin alone cannot identify the right car.'],
    ['At destination','Complete service',status('Silom Garage',`${driver} · ${truck}`)+route+
      card(row('Vehicle','M-12345')+row('Service','#234')),'Confirming the destination closes this job and opens the customer’s feedback screen.']
  ];
}

const products = [
  ['Coconut lamp','pendant',50000,'Light filters through the pattern cut into the reclaimed shell.'],
  ['Plant hanger','planter',60000,'A suspended coconut shell holds a small trailing plant.'],
  ['Coconut bowl','bowl',20000,'The polished interior follows the natural curve of the shell.'],
  ['Coconut pot jar','kelapa-jar',80000,'Carved lines circle the shell, from the fitted lid to the raised base.']
];
const money = n=>`IDR ${n.toLocaleString('en-US')}`;
function kelapa() {
  const {product,qty,delivery} = state;
  const [name,image,price,description] = products[product];
  const fee = delivery==='fast'?20000:10000;
  const total = qty*price+fee;
  const tile = i=>{
    const [title,src,cost] = products[i];
    return `<div class="shop-tile" data-name="${title.toLowerCase()}">
      ${choice('product',i,`${photo(src,'')}<b>${title}</b><span>${money(cost)}</span>`)}
      <button class="save-item" data-save="${i}" aria-label="Save ${title}" aria-pressed="${state.saved.includes(i)}">${state.saved.includes(i)?'♥':'♡'}</button>
    </div>`;
  };
  const materials = [['shell','Coconut shell'],['shells','Raw coconuts'],...(product===0?[['bulb','Light bulb']]:[])];
  const item = `<div class="bag-item">${photo(image,'')}<div>${name}${quantity(5)}</div></div>`;
  const summary = `<div class="shop-summary"><b>Summary</b>${row(`Items × ${qty}`,money(qty*price))}${row('Delivery fee',money(fee))}${row('Total',money(total))}</div>`;
  return [
    ['Collection','View product',`<input type="search" class="shop-search" aria-label="Search collection" placeholder="Search here…">
      <div class="shop-catalog"><div><em>Recycle<br>the products</em>${tile(0)}${tile(2)}</div><div>${tile(1)}${tile(3)}</div></div>
      <span hidden role="status" class="empty-shop">No products found. Try “lamp” or “bowl”.</span>`,'Search the collection, save a favorite or select a product to see the details.'],
    [name,'Buy',`${photo(product===0?'kelapa-room':image,name)}
      <em>Material</em><div class="materials">${materials.map(([src,alt])=>photo(src,alt)).join('')}</div>
      <div class="shop-about"><em>About</em>${description}</div>
      <b class="shop-name">${name}</b><span class="shop-price">${money(price)}</span>`,'The room photo shows the pattern of light. The materials, description and price sit directly below it.'],
    ['Shopping bag','Review delivery',item+summary,'One quantity control replaces duplicate rows. The subtotal changes before the shopper goes to checkout.'],
    ['Checkout','Place order',`${item}<div class="ship-card">${row('KELAPA STUDIO',delivery==='fast'?'1 day':'3 days')}
      <div>${photo('kelapa-map','Bangkok map')}<span>Your location<br>Bangkok, Thailand</span></div></div>
      <div class="delivery-options">${choice('delivery','standard','Standard')}${choice('delivery','fast','Express')}</div>
      <div class="pay-card">${row('VISA','•••• 0326')}Sample payment</div>${summary}`,'Compare delivery speed and cost before committing. The total includes the selected shipping fee. No payment is taken.'],
    ['Order receipt','Shop again',card(`${photo(image,name)}<small>Order confirmed · Sample</small>${row(`${name} × ${qty}`,money(total))}`)+
      card('<b>Our pledge</b>5% of profit would support sustainable development. No extra charge.'),'The proposed contribution comes from profit. It’s explained separately from what the shopper pays.']
  ];
}

const [brand,build] = {snow:['❄ Snowflake',snow],quest:['✦ AU Quest',quest],tow:['↗ TOWAY',tow],kelapa:['KELAPA',kelapa]}[key];
const initial = ()=>({qty:1,budget:10,team:1,price:5,open:false,chapter:0,term:1,item:'glasses',equipped:'',owned:[],gems:200,pickup:'main',rating:0,retry:false,product:0,delivery:'standard',saved:[],query:''});
let state = initial();
let remaining = 180;
let timer;
const clockText = ()=>[Math.floor(remaining/60),remaining%60].map(n=>String(n).padStart(2,'0')).join(':');
function stopClock() {
  clearInterval(timer);
  timer = null;
}
function startClock() {
  if (timer) return;
  state.started=true;
  if (!remaining) remaining=180;
  const end = Date.now()+remaining*1000;
  timer = setInterval(()=>{
    remaining = Math.max(0,Math.ceil((end-Date.now())/1000));
    board.querySelectorAll('[role=timer]').forEach(clock=>clock.textContent=clockText());
    if (!remaining) {
      stopClock();
      board.querySelector('[data-clock]').textContent='Restart timer';
    }
  },1000);
}
const grid = document.createElement('div');
grid.className = 'flow-groups';
if (paths.length>1) {
  board.insertAdjacentHTML('beforeend',`<div class="role-links">${paths.map(([role,,,steps],i)=>`<a href="#flow-${i+1}">${role} · ${steps.length} screens ↓</a>`).join('')}</div>`);
}
board.append(grid);
const positions = [];
paths.forEach(([role,goal,description,steps],i)=>{
  const section=document.createElement('section');
  section.id=`flow-${i+1}`;
  section.className='role-section';
  section.setAttribute('aria-label',`${role} flow`);
  if (paths.length>1) section.innerHTML=`<div class="role-heading"><div><small>Flow 0${i+1} / ${role}</small><h3>${goal}</h3></div><p>${description}</p></div>`;
  const group=document.createElement('div');
  group.className='flow-grid';
  section.append(group);
  grid.append(section);
  steps.forEach(([label,id],step)=>positions[id]={group,role,label,step:step+1,count:steps.length,following:steps[step+1]});
});
// The primary buttons follow one transaction across roles. The boards show each role separately.
const sequence = {
  snow:[0,1,10,2,3,4,5,11,6,7,8,9],
  tow:[0,1,2,8,3,4,9,5,10,11,6,7]
}[key] || paths[0][3].map(([,id])=>id);
const phones = build().map((_,i)=>{
  const {role,step,label,group}=positions[i];
  const article = document.createElement('article');
  article.id = `screen-${i+1}`;
  article.tabIndex = -1;
  article.innerHTML = `<div class="device"><div class="app ${key==='quest' && i===1?'grades-open':''}">
    <div class="app-bar"><b>${brand}</b><span></span></div>
    <div class="app-title"></div><div class="app-content"></div>
    <button class="app-next"></button></div></div>
    <div class="screen-caption"><small>${role} / ${String(step).padStart(2,'0')}</small><h4>${label}</h4><p></p></div>`;
  const next = positions[sequence[sequence.indexOf(i)+1]];
  if (next && next.role!==role) {
    const following = positions[i].following;
    article.querySelector('.screen-caption').insertAdjacentHTML('beforeend',
      `<strong>Handoff to ${next.role.toLowerCase()}: ${next.label.toLowerCase()}</strong>
       ${following?`<a class="text-link" href="#screen-${following[1]+1}">Stay with ${role.toLowerCase()}: ${following[0].toLowerCase()} ↗</a>`:''}`);
  }
  if (key==='kelapa') {
    const header = article.querySelector('.app-bar');
    if (i) header.insertAdjacentHTML('afterbegin',`<button data-go="${i-1}" aria-label="Back">←</button>`);
    else header.insertAdjacentHTML('afterbegin','<button data-favorites aria-label="Show saved products" aria-pressed="false">♡</button>');
    header.insertAdjacentHTML('beforeend','<button data-go="2" aria-label="Shopping bag"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 7h16l1 14H3L4 7ZM8 10V6a4 4 0 0 1 8 0v4"/></svg></button>');
  }
  group.append(article);
  return article;
});
function filterCollection() {
  const search = grid.querySelector('.shop-search');
  search.value=state.query;
  const favorites = grid.querySelector('[data-favorites]');
  favorites.setAttribute('aria-pressed',!!state.favorites);
  favorites.textContent=state.favorites?'♥':'♡';
  const tiles = [...grid.querySelectorAll('.shop-tile')];
  for (const tile of tiles) {
    const id = Number(tile.querySelector('[data-save]').dataset.save);
    tile.hidden = !tile.dataset.name.includes(state.query.trim().toLowerCase()) || (state.favorites && !state.saved.includes(id));
  }
  const visible = tiles.filter(tile=>!tile.hidden);
  const empty = grid.querySelector('.empty-shop');
  empty.hidden = !!visible.length;
  empty.textContent = state.favorites?'No matching favorites. Tap the heart above to see all products.':'No products found. Try “lamp” or “bowl”.';
  const action=phones[0].querySelector('.app-next');
  action.disabled=!visible.length;
  const selected=visible.find(tile=>tile.querySelector('[aria-pressed=true][data-field]')) || visible[0];
  action.dataset.product=selected?.querySelector('[data-field]').dataset.value || '0';
}
grid.addEventListener('input',event=>{
  if (!event.target.matches('.shop-search')) return;
  state.query=event.target.value;
  filterCollection();
});
function render() {
  build().forEach(([title,action,content,note],i)=>{
    const phone = phones[i];
    phone.setAttribute('aria-label',title);
    const {step,count,role}=positions[i];
    phone.querySelector('.app-bar span').textContent=`${role} · ${step}/${count}`;
    phone.querySelector('.app-title').textContent=title;
    phone.querySelector('.app-content').innerHTML=content;
    phone.querySelector('.app-next').textContent=key==='kelapa'?action:action+' →';
    phone.querySelector('p').textContent=note;
  });
  if (key==='kelapa') filterCollection();
}
function visit(index) {
  render();
  phones.forEach((phone,i)=>phone.querySelector('.device').classList.toggle('current-phone',i===index));
  const active = phones[index];
  active.querySelector('.app-next').focus({preventScroll:true});
  active.querySelector('.device').scrollIntoView({block:'center'});
}
function advance(i) {
  if (i===sequence.at(-1)) {
    stopClock();
    state=initial();
    remaining=180;
    return visit(0);
  }
  if (key==='snow') {
    if (i===4) startClock();
    if (i===11) stopClock();
    if (i===8 && state.open) {
      state.open=false;
      return visit(i);
    }
  }
  if (key==='quest' && i===3) {
    const price = accessories[state.item][1];
    if (!state.owned.includes(state.item)) {
      if (state.gems<price) return visit(2);
      state.gems-=price;
      state.owned.push(state.item);
    }
    state.equipped=state.item;
  }
  visit(sequence[sequence.indexOf(i)+1]);
}
grid.addEventListener('click',event=>{
  const button = event.target.closest('button');
  if (!button) return;
  const phone = button.closest('article');
  const i = phones.indexOf(phone);
  const data = button.dataset;
  if (button.matches('.app-next')) {
    if (key==='kelapa' && !i && state.product!==Number(data.product)) {
      state.product=Number(data.product);
      state.qty=1;
    }
    return advance(i);
  }
  if ('go' in data) return visit(Number(data.go));
  if ('decline' in data) {
    state.retry=true;
    return visit(3);
  }
  const index = [...phone.querySelectorAll('button')].indexOf(button);
  if ('favorites' in data) state.favorites=!state.favorites;
  if ('save' in data) {
    const id = Number(data.save);
    state.saved=state.saved.includes(id)?state.saved.filter(n=>n!==id):[...state.saved,id];
  }
  if (data.field) {
    state[data.field]=typeof state[data.field]==='number'?Number(data.value):data.value;
    if (data.field==='budget') state.qty=Math.min(state.qty,state.budget/2);
    if (data.field==='product') state.qty=1;
  }
  if (data.change) state.qty+=Number(data.change);
  if (data.rate) state.rating=Number(data.rate);
  if ('retry' in data) state.retry=true;
  if ('open' in data) state.open=true;
  if ('clock' in data) timer?stopClock():startClock();
  render();
  const target = phone.querySelectorAll('button')[index];
  (target && !target.disabled?target:phone.querySelector('.app-next')).focus({preventScroll:true});
});
if (key==='quest') {
  board.insertAdjacentHTML('beforeend',`<h3 id="grades">All four terms</h3>
    <div class="term-records">${chapters.map((terms,chapter)=>terms.map((_,term)=>
      `<section><button data-year="${chapter}" data-period="${term}">${2022+chapter} · Term ${term+1} ↗</button>${record(chapter,term)}</section>`
    ).join('')).join('')}</div>`);
  board.querySelectorAll('[data-year]').forEach(btn=>btn.onclick=()=>{
    state.chapter=Number(btn.dataset.year);
    state.term=Number(btn.dataset.period);
    visit(1);
  });
}
render();
const bookmark = location.hash;
if (['#demo','#walkthrough','#originals','#grades','#process','#full-flow','#design-process','#user-flows'].includes(bookmark) || /^#(screen|flow)-\d+$/.test(bookmark)) {
  document.fonts.ready.then(()=>{
    if (location.hash===bookmark) (document.querySelector(bookmark)||board).scrollIntoView({behavior:'instant'});
  });
}
