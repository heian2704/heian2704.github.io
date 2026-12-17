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
const art = name=>`<img src="screens/${name}.webp" alt="">`;
const supplies = [['scissors-cutout','Scissors',8,3],['paper-cutout','Paper',32,2],['pencil-cutout','Pencil',1,1]];
const tokens = amount=>`${amount} ${amount===1?'token':'tokens'}`;
function limit() {
  const [,,stock,unit]=supplies[state.supply];
  return Math.min(stock,Math.floor(state.budget/unit));
}
const teamName = n=>`Team ${String(n).padStart(2,'0')}`;
function pages(field,page,count) {
  if (count<=4) return '';
  const max=Math.ceil(count/4)-1;
  return `<div class="page-turn">
    <button data-page="${field}" data-value="${page-1}" aria-label="Previous page" ${page===0?'disabled':''}>←</button>
    <span aria-live="polite">${page*4+1}–${Math.min(count,page*4+4)} of ${count}</span>
    <button data-page="${field}" data-value="${page+1}" aria-label="Next page" ${page===max?'disabled':''}>→</button></div>`;
}
function snow() {
  const {budget,team,qty,price,open,supply,count,teamPage} = state;
  const [icon,item,stock,unit]=supplies[supply];
  const cost = qty*unit;
  const balance = budget-cost;
  const score = balance+price;
  const ids=Array.from({length:count},(_,i)=>i+1);
  const name=teamName(team);
  // Other teams have stable sample results. Equal balances share a rank.
  const teams=ids.map(n=>({id:n,total:n===team?score:budget+([1,2,-2][n-1]??(n*7%13)-4)}))
    .sort((a,b)=>b.total-a.total);
  teams.forEach((entry,i)=>entry.rank=i && teams[i-1].total===entry.total?teams[i-1].rank:i+1);
  const mine=teams.findIndex(entry=>entry.id===team);
  const rankPage=state.rankPage??Math.floor(mine/4);
  const order = supply===1?`${qty} ${qty===1?'sheet':'sheets'} of paper`:`${item} × ${qty}`;
  const ledger = row('Starting balance',tokens(budget))+row(`${item} × ${qty}`,`−${tokens(cost)}`);
  const inventory = `<div class="stock">${supplies.map(([image,label,left,unitPrice],i)=>
    choice('supply',i,`${art(image)}${label}<span>${left} left</span><b>${tokens(unitPrice)}</b>`)).join('')}</div>`;
  const roster = `<div class="team-picker">
    ${count>4?`<label>Jump to team<select data-team>${ids.map(n=>`<option value="${n}" ${team===n?'selected':''}>${teamName(n)}</option>`).join('')}</select></label>`:''}
    <div class="roster">${ids.slice(teamPage*4,teamPage*4+4).map(n=>choice('team',n,`${teamName(n)}<span>${budget} tokens</span>`)).join('')}</div>
    ${pages('teamPage',teamPage,count)}</div>`;
  const clock = `<div class="clock"><span data-status>${clockStatus()}</span><b role="timer" aria-label="Minutes and seconds remaining">${clockText()}</b></div>${art('snowman')}`;
  const ticket = `<div class="ticket-id">Order 01<strong>${name}</strong>${order}</div>`;
  return [
    ['Round setup','Open shop',`<div class="room">Room code<strong>0123</strong>Share this code with the teams.</div><b>Number of teams</b>${choices('count',[3,12,48,100])}<b>Starting tokens per team</b>${choices('budget',[6,8,10])}`+
      card(row('Craft time','3 minutes')+row('Sale values','1, 3 or 5 tokens')),'Choose a room size and a shared starting budget. Try 100 teams to see how the shop handles a busy counter.'],
    ['Shop',`View ${name}`,`<b>Supplies</b>${inventory}<b>Teams · ${count}</b>${roster}`,'Browse four teams at a time or jump straight to a team number. The selected number stays on the button while you browse.'],
    [name,`Buy for ${tokens(cost)}`,row('Wallet',tokens(budget))+`<b>Buy supplies</b>${inventory}<div class="line">${item} ${quantity(limit())}</div>`+
      card(row(`${qty} × ${tokens(unit)}`,tokens(cost))+row('Balance after',tokens(balance)))+
      `<div class="hint">${qty===limit()?qty===stock?'All available stock selected.':'You’ve reached your wallet limit.':'Collect your supplies at the shop after paying.'}</div>`,'The quantity stops at the wallet or stock limit. Teams can check what they’ll have left before buying.'],
    ['Pickup receipt','Show host',`<div class="paid">✓ Paid</div>${ticket}`+card(ledger+row('Balance',tokens(balance)))+'<div class="hint">Show this receipt at the booth to collect your supplies.</div>','The team shows the paid receipt to collect supplies at the booth.'],
    ['Booth check','Confirm pickup',`<div class="stock-check">${art(icon)}${ticket}</div>`+card(row('Paid',tokens(cost))+row('Stock after pickup',stock-qty))+'<div class="hint">Match the team and order number before handing over supplies.</div><button class="receipt-link" data-go="3">Check player receipt</button>','The host confirms the physical handoff separately from payment.'],
    ['Snowflake','View player clock','Round 1 · Host'+clock+
      `<button class="choice" data-clock>${timer?'Pause timer':!state.started?'Start timer':remaining?'Resume timer':'Restart timer'}</button><div class="hint">This timer controls all ${count} teams. The shop stays open while paused.</div>`,'Only the host can pause the shared countdown. A second host can continue serving teams at the booth.'],
    ['Snowflake','Submit for review',`Shop round · ${name}${art('booth')}<b>Sell your snowflake</b>${photo('paper-flake','Folded paper snowflake on display')}<div class="hint">Bring this snowflake to the booth. The host awards 1, 3 or 5 tokens.</div>`,'The storefront opens for selling. Teams submit a photo of the work they bring to the host.'],
    ['Review sale',`Award ${tokens(price)} to ${name}`,photo('paper-flake','Submitted snowflake')+`<b>${name} · Award tokens</b>${choices('price',[1,3,5])}`+
      card(row('Current balance',tokens(balance))+row('Award',`+${tokens(price)}`)+row('After transfer',tokens(score)))+
      '<div class="hint">Check the finished snowflake before sending tokens.</div>','The host checks the work and chooses a value. Only the approval button transfers tokens.'],
    [open?'Round active':'Close round?',open?'Review closing':'End round',`<div class="closing">Round 1<strong>${open?'Shop open':count+' teams'}</strong>${open?'Scores are saved. Teams can keep trading.':'Ending the round closes the shop and locks every score.'}</div>`+
      card(row('Open trades','0')+row(name,tokens(score)))+
      (open?'':'<button class="choice" data-open>Keep round open</button>'),'Review open trades before closing the round. A separate confirmation protects everyone’s score.'],
    ['Leaderboard','Play again',`<div class="standing">${row(`${name} · #${teams[mine].rank} of ${count}`,tokens(score))}
      ${count>4?`<div class="rank-links"><button data-page="rankPage" data-value="0">Top teams</button><button data-page="rankPage" data-value="${Math.floor(mine/4)}">My position</button></div>`:''}
      ${teams.slice(rankPage*4,rankPage*4+4).map(({id,total,rank})=>`<div class="rank ${id===team?'mine':''}">${row(`<b>#${rank}</b>${teamName(id)}`,tokens(total))}</div>`).join('')}
      ${pages('rankPage',rankPage,count)}</div>`+
      `<b>${name} · Transactions</b>`+card(ledger+row('Snowflake sale',`+${tokens(price)}`)+row('Final balance',tokens(score))),'The selected team’s transaction log explains its place in the final standings.'],
    ['Join a team',`Join ${name}`,`<b>Room 0123 · Select your team</b>${roster}`+
      card(row('Your team',name)+row('Wallet',`${budget} tokens`)+row('Time limit','3 minutes')),'The room number connects the team to the host. Checking the team before buying helps prevent charges to another wallet.'],
    ['Snowflake','Open selling round',`Round 1 · ${name}${clock}<strong>Fold your snowflake</strong><div class="hint">Follow the host’s timer. Take your finished piece to the shop to sell it.</div>`+
      '<button class="choice" data-go="5">View host controls</button>','Players see the shared countdown. The large clock is readable while both hands are busy folding paper.'],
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
const chevron = `<svg class="q-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>`;
function quest() {
  const {chapter,term,item,equipped,gems,owned} = state;
  const avatar = look => `<div class="student ${look}">${art('student-cutout')}</div>`;
  const stage = look=>`<div class="fitting">${avatar(look)}</div>`;
  const wallet = value=>`<span class="wallet"><svg width="18" height="16" viewBox="0 0 24 20" aria-hidden="true"><path fill="#8334d0" d="M5 1h14l5 7-12 12L0 8Z"/><path fill="#cda3ff" d="M5 1h14l-4 7H0Z"/><path fill="#a56be6" d="m12 1 5 7H7Z"/><path fill="#541496" d="m7 8 5 12 5-12Z"/></svg>${value} gems</span>`;
  const back = (i,label)=>`<button class="chapter-back" aria-label="${label}" data-go="${i}">${chevron}</button>`;
  const tabs = (field,labels) => `<div class="term-tabs">${labels.map((label,i)=>`<button data-field="${field}" data-value="${i}" aria-pressed="${state[field]===i}">${label}</button>`).join('')}</div>`;
  const [label,cost] = accessories[item];
  const price = owned.includes(item)?0:cost;
  const look = equipped ? accessories[equipped][0] : 'Classic look';
  const courses = period=>chapters[chapter][period].map((name,i)=>{
    const pending = chapter===1 && period===1;
    const first = !chapter && !period && !i;
    return pending
      ? `<div class="subject ongoing"><span>${name}</span><progress aria-label="${name}" max="100" value="60"></progress><b>60%</b></div>`
      : `<div class="subject"><span>${name}</span><b>${first?'A−':'A'}</b><div>${first?40:45}</div></div>`;
  }).join('');
  const gear = id=>art(id==='hat'?'sunhat-cutout':'frames-cutout');
  const saved = equipped===item;
  const affordable = price<=gems;
  const after = saved || !affordable ? gems : gems-price;
  const outfit = equipped?gear(equipped):`<svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><path fill="#5094ce" d="M11 4q5 7 10 0l10 6-4 7-4-2v14H9V15l-4 2-4-7Z"/></svg>`;
  return [
    ['AU Quest',`View ${2022+chapter} grades`,`
      <button class="identity" data-go="2" aria-label="View Hein Thant’s profile">${avatar(equipped)}<span><b>Hein Thant</b>Level 2 · 270 XP</span>${chevron}</button>
      <div class="q-group"><b>My chapters</b>
      <div class="years">${['Freshman','Sophomore'].map((year,i)=>choice('chapter',i,`<div class="chapter-art">${art(year.toLowerCase()+'-cutout')}</div><b>Chapter ${i+1}</b><span>${year} · ${2022+i}</span><progress aria-label="Chapter ${i+1} progress" max="100" value="${i?80:100}"></progress><span>${i?'80% complete':'Completed'}</span>`)).join('')}</div></div>
      <div class="q-group"><b>Recent activity</b>
      <button class="notification" data-activity="1"><i aria-hidden="true">✦</i><span><b>Chapter 2 unlocked</b>Explore your 2023 courses</span>${chevron}</button>
      <button class="notification" data-activity="0"><i aria-hidden="true">✓</i><span><b>Chapter 1 completed</b>Review your 2022 grades</span>${chevron}</button></div>`,'Students can pick a year, jump straight to a recent result or open their profile. Each chapter shows how much of the year is complete.'],
    [`Chapter ${chapter+1} · ${chapter?'Hard':'Normal'}`,'View profile',back(0,'Back to chapters')+tabs('chapter',['2022 · Year 1','2023 · Year 2'])+
      [term,1-term].map(period=>`<div class="subjects"><div class="term-heading"><b>Term ${period+1} · ${2022+chapter}</b>${chapter && period?'<span>In progress</span>':'<span>Grade</span><span>XP</span>'}</div>${courses(period)}</div>`).join(''),'Both terms share the same columns. Only unfinished courses use progress bars, so a percentage can’t be mistaken for a final grade.'],
    ['Profile','Edit avatar',back(1,'Return to grades')+stage(equipped)+`
      <div class="student-name">Hein Thant<span>Chapter 2 · Elite</span></div>
      <div class="level">${row('Level 2','270 / 540 XP')}<progress aria-label="Level progress" max="540" value="270"></progress><span>270 XP to level 3</span></div>
      <div class="outfit"><div>${outfit}</div><span>Wearing<b>${look}</b></span>${wallet(gems)}</div>
      <button class="skip" data-go="1">View grades</button>`,'The profile separates academic progress from the gems available for accessories. Students can return directly to their grades.'],
    ['Edit avatar',!affordable?'Return to profile':saved?'View saved look':'Review look',back(2,'Back to profile')+stage(item)+`
      <div class="q-group"><div class="closet-heading"><b>Accessories</b>${wallet(gems)}</div>
      <div class="wardrobe">${Object.entries(accessories).map(([id,[name,value]])=>choice('item',id,`${gear(id)}${name}<span>${id===equipped?'Equipped':owned.includes(id)?'Owned':value+' gems'}</span>`)).join('')}</div></div>
      <div class="checkout-line" role="status">${!affordable?`You need ${price-gems} more gems`:row(price?'Balance after purchase':'Current balance',`${after} gems`)}</div>`,'Students can try either item without spending gems. The preview shows how much they would have left before they decide.'],
    [saved?'Look saved':affordable?'Review look':'My look',saved?'View profile':affordable?`Equip for ${price} gems`:'Edit avatar',back(3,'Back to wardrobe')+`
      ${stage(affordable?item:equipped)}
      <div class="student-name" role="status">${affordable?label:look}<span>${saved?'✓ Equipped on your profile':affordable?'Preview · No gems spent':'Your balance is unchanged'}</span></div>
      <div class="look-summary">${saved || !affordable?row('Academic progress','270 XP'):row('Your balance',`${gems} gems`)+row(label,`−${price} gems`)}${row(saved || !affordable?'Gem balance':'Remaining balance',wallet(after))}</div>
      <div class="student-nav">${saved || !affordable?'<button data-go="0">Home</button><button data-reset>Restart quest</button>':'<button data-go="3">Change accessory</button>'}</div>`,'One confirmation spends gems and saves the look. The new accessory appears on the profile and home screen, while academic XP stays the same.'],
  ];
}

function tow() {
  const {pickup,retry,rating,history='Completed'} = state;
  const gate = pickup==='east'?'East gate':'Main entrance';
  const driver = retry?'Nok':'Mai';
  const truck = retry?'TW 508':'TW 234';
  const car = photo('mustang','Red Mustang Shelby GT');
  const route = `<div class="route"><b>${gate} · Sukhumvit Rd.</b><b>Silom Garage · Bangkok</b></div>`;
  const job = row('Service #234','฿500');
  const details = `<div class="report">${art('location')}${car}<b>Mustang Shelby GT</b>${route}${row('License plate','M-12345')}${row('Issue','Engine failure')}${job}</div>`;
  const truckRow = `<div class="driver"><b>${driver}</b>${truck}<span>8 min</span></div>`;
  return [
    ['Car info','Save vehicle','<strong>Mustang Shelby GT</strong>'+car+'<b>Specifications</b><div class="specs">GT500 <span>760 hp</span><span>Automatic</span></div><b>Car features</b>'+row('Color','Red')+row('License plate','M-12345'),'A photo and plate help the customer check the car before a truck is dispatched.'],
    ['Request a tow','Request tow',route+`<div class="gate">${choice('pickup','main','Main entrance')}${choice('pickup','east','East gate')}</div><div class="issue">Engine failure. Tow my car to Silom Garage.${job}</div>`,'A named entrance gives the driver a more precise meeting point than the street address alone.'],
    ['Finding a truck','View dispatch',route+`<div class="sheet"><strong>${retry?'Reassigning':'Searching…'}</strong>${job}Request received. No need to send another.</div>`+
      (retry?'<b>First operator unavailable.</b>':'<button class="choice" data-retry>Simulate unavailable driver</button>'),'The customer gets a reference number immediately, even while the request is waiting for a driver.'],
    ['Dispatch queue','Offer job',job+`<strong>${retry?'Reassign':'New request'}</strong>`+route+row('Issue','Engine failure')+'<b>Available operator</b>'+truckRow,'A declined job goes back to dispatch with the pickup, fee and reference number intact.'],
    ['Details of report','Accept job',details+(retry?'<b>Reassigned offer</b>':'<button class="choice" data-decline>Decline job</button>'),'The operator checks the vehicle, problem and route before accepting the offer.'],
    ['Truck tracking','Simulate arrival',`<div class="sheet"><strong>Truck tracking</strong>${job}${truckRow}${route}</div>`,'The customer sees the assigned driver, plate and arrival estimate together with the pickup point.'],
    ['Trip feedback',rating?'Submit rating':'Skip rating',`<div class="sheet"><b>Completed · ${driver}</b>${job}<strong>How was your service?</strong>
      <div class="trip-stars">${[1,2,3,4,5].map(i=>`<button aria-label="${i} stars" data-rate="${i}" aria-pressed="${rating===i}">${i<=rating?'★':'☆'}</button>`).join('')}</div>
      <textarea aria-label="Trip feedback" maxlength="90" placeholder="Optional feedback"></textarea></div>`,'A rating belongs to a specific service. The customer can also skip it and open the record.'],
    ['History','New request',`<div class="history">${['Upcoming','Completed','Cancelled'].map(status=>choice('history',status,status)).join('')}</div>`+
      (history==='Completed'?route+job+row('Operator',`${driver} · ${truck}`)+row('Vehicle','M-12345')+row('Rating',rating?`${rating} / 5`:'Not rated')+'<div class="trip-note"></div>':`No ${history.toLowerCase()} services.`),'The completed trip keeps its service ID, route, driver and fee for future questions.'],
    ['Service desk','Find available truck',details,'Dispatch can check the vehicle and entrance on the existing ticket instead of calling the customer for the same details.'],
    ['Assignment','View customer ETA',job+'<strong>Accepted</strong>'+truckRow+route+row('Job',retry?'Reassigned':'First offer')+
      (retry?'<b>Original request retained.</b>':'<button class="choice" data-decline>Truck unavailable · Reassign</button>'),'The dispatcher can see which truck accepted. If it becomes unavailable, the replacement receives the same job number.'],
    ['At pickup','Confirm vehicle',`<div class="sheet"><b>${driver} · Service #234</b><strong>${gate}</strong>${car}${row('Mustang','M-12345')}Check the plate before towing.</div>`,'The operator checks the entrance and plate together. A map pin alone cannot identify the right car.'],
    ['At destination','Complete service',art('location')+`<strong>Silom Garage</strong>`+job+row('Driver',`${driver} · ${truck}`)+row('Vehicle','M-12345'),'Confirming the destination closes this job and opens the customer’s feedback screen.'],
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
const initial = ()=>({qty:1,supply:1,budget:10,count:12,team:1,teamPage:0,price:5,open:false,chapter:0,term:1,history:'Completed',item:'glasses',equipped:'',owned:[],gems:200,pickup:'main',rating:0,retry:false,product:0,delivery:'standard',saved:[],query:''});
let state = initial();
let remaining = 180;
let timer;
const clockStatus = ()=>timer?'Time remaining':!state.started?'Ready to start':remaining?'Paused':'Time’s up';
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
      board.querySelectorAll('[data-status]').forEach(label=>label.textContent=clockStatus());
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
grid.addEventListener('change',event=>{
  if (!event.target.matches('[data-team]')) return;
  const phone=event.target.closest('article');
  state.team=Number(event.target.value);
  state.teamPage=Math.floor((state.team-1)/4);
  state.rankPage=null;
  render();
  phone.querySelector('[data-team]').focus({preventScroll:true});
});
grid.addEventListener('input',event=>{
  if (event.target.matches('.sheet textarea')) {
    state.feedback=event.target.value;
    phones[6].querySelector('.app-next').textContent=state.feedback.trim()?'Submit feedback':state.rating?'Submit rating':'Skip rating';
    return;
  }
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
    phone.querySelector('.app-next').textContent=action;
    phone.querySelector('p').textContent=note;
  });
  if (key==='kelapa') filterCollection();
  if (key==='tow') {
    for (const i of [1,2]) phones[i].querySelector('.app').classList.toggle('east',state.pickup==='east');
    grid.querySelector('.sheet textarea').value=state.feedback || '';
    if (state.feedback?.trim()) phones[6].querySelector('.app-next').textContent='Submit feedback';
    const note=grid.querySelector('.trip-note');
    if (note) note.textContent=state.submitted || '';
  }
}
function visit(index) {
  render();
  phones.forEach((phone,i)=>phone.querySelector('.device').classList.toggle('current-phone',i===index));
  const active = phones[index];
  active.querySelector('.app-next').focus({preventScroll:true});
  active.querySelector('.device').scrollIntoView({block:'center'});
}
function advance(i) {
  if (key==='tow' && i===6) {
    state.history='Completed';
    state.submitted=state.feedback;
  }
  if (key==='quest' && i>=3) {
    const price=state.owned.includes(state.item)?0:accessories[state.item][1];
    if (i===3) return visit(price>state.gems?2:4);
    if (state.equipped===state.item) return visit(2);
    if (price>state.gems) return visit(3);
    state.gems-=price;
    if (price) state.owned.push(state.item);
    state.equipped=state.item;
    return visit(4);
  }
  if (i===sequence.at(-1)) {
    stopClock();
    state=initial();
    remaining=180;
    return visit(0);
  }
  if (key==='snow') {
    if (i===4) startClock();
    if (i===11 || (i===8 && !state.open)) stopClock();
    if (i===8 && state.open) {
      state.open=false;
      return visit(i);
    }
  }
  visit(sequence[sequence.indexOf(i)+1]);
}
grid.addEventListener('click',event=>{
  const button = event.target.closest('button');
  if (!button) return;
  const phone = button.closest('article');
  const i = phones.indexOf(phone);
  const data = button.dataset;
  if ('activity' in data) {
    state.chapter=Number(data.activity);
    state.term=1;
    return visit(1);
  }
  if ('reset' in data) {
    state=initial();
    return visit(0);
  }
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
  if (data.page) state[data.page]=Number(data.value);
  if ('favorites' in data) state.favorites=!state.favorites;
  if ('save' in data) {
    const id = Number(data.save);
    state.saved=state.saved.includes(id)?state.saved.filter(n=>n!==id):[...state.saved,id];
  }
  if (data.field) {
    state[data.field]=typeof state[data.field]==='number'?Number(data.value):data.value;
    if (data.field==='count') {
      if (state.team>state.count) state.team=1;
      state.teamPage=Math.floor((state.team-1)/4);
    }
    if (['supply','budget'].includes(data.field)) state.qty=Math.min(state.qty,limit());
    if (data.field==='product') state.qty=1;
  }
  if (data.change) state.qty+=Number(data.change);
  if (key==='snow' && (data.change || data.field)) state.rankPage=null;
  if (data.rate) {
    state.rating=Number(data.rate);
    state.history='Completed';
  }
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
