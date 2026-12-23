import {paths} from './case-study.js';
import {snow, snowState, snowAction, snowFields} from './snow.js';

// Each case study renders one sequence. All screens share the same sample session.
const board = document.querySelector('[data-journey]');
const key = board.dataset.journey;
const row = (label,value) => `<div class="line"><span>${label}</span><b>${value}</b></div>`;
const card = content => `<div class="slab">${content}</div>`;
const choice = (field,value,label) => `<button class="choice" data-field="${field}" data-value="${value}" aria-pressed="${state[field]===value}">${label}</button>`;
const photo = (name,alt) => `<img class="product-photo" src="screens/${name}.webp" alt="${alt}">`;
const art = name=>`<img src="screens/${name}.webp" alt="">`;

const chapters = [
  [['English 1','Programming','Computer Network','Business System','Maths','Ethics'],
   ['English 2','Programming 2','Cloud Computing','Database System','Stats','ASEAN Way']],
  [['English 3','Programming 3','Cisco Networking','Business Planning','Software Engineering','Design Thinking'],
   ['English 4','Operating System','Computer Architecture','Data Structure','Software Engineering 2','iOS Development']]
];
function record(chapter,term) {
  const pending = chapter===1 && term===1;
  const courses = chapters[chapter][term].map((name,i)=>{
    const xp = !chapter && !term && !i ? 40 : 45;
    return `<div class="course"><b>${name}</b><span>${pending?'Pending':xp===40?'A−':'A'}</span><span>${pending?'60%':'+'+xp}</span></div>`;
  }).join('');
  return `<div class="grade-list"><div class="course"><b>Course</b><span>Grade</span><span>${pending?'Progress':'XP'}</span></div>${courses}</div>`;
}
const accessories = {classic:['Classic',0],glasses:['Glasses',100],hat:['Sun hat',150]};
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
  const gear = id=>id==='classic'?'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="15" fill="none" stroke="#917fa8" stroke-width="3"/><path d="m13 35 22-22" stroke="#917fa8" stroke-width="3"/></svg>':art(id==='hat'?'sunhat-cutout':'frames-cutout');
  const saved = equipped===item;
  const affordable = price<=gems;
  const after = saved || !affordable ? gems : gems-price;
  const outfit = equipped!=='classic'?gear(equipped):`<svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><path fill="#5094ce" d="M11 4q5 7 10 0l10 6-4 7-4-2v14H9V15l-4 2-4-7Z"/></svg>`;
  return [
    ['AU Quest',`View ${2022+chapter} grades`,`
      <button class="identity" data-go="2">${avatar(equipped)}<span><b>Hein Thant</b> Level 2 · 270 XP<span class="sr">, view profile</span></span>${chevron}</button>
      <div class="q-group"><b>My chapters</b>
      <div class="years">${['Freshman','Sophomore'].map((year,i)=>choice('chapter',i,`<div class="chapter-art">${art(year.toLowerCase()+'-cutout')}</div><b>Chapter ${i+1}</b><span>${year} · ${2022+i}</span><progress aria-label="Chapter ${i+1} progress" max="100" value="${i?80:100}"></progress><span>${i?'80% complete':'Completed'}</span>`)).join('')}</div>
      <div class="locked"><b>Locked</b><span>Chapter 3 · 2024</span><span>Chapter 4 · 2025</span></div></div>
      <div class="q-group"><b>Recent activity</b>
      <button class="notification" data-activity="1"><i aria-hidden="true">✦</i><span><b>Chapter 2 unlocked</b>Explore your 2023 courses</span>${chevron}</button>
      <button class="notification" data-activity="0"><i aria-hidden="true">✓</i><span><b>Chapter 1 completed</b>Review your 2022 grades</span>${chevron}</button></div>`,'Students can pick a year, jump straight to a recent result or open their profile. Each chapter shows how much of the year is complete. Later years stay locked until they start.'],
    [`Chapter ${chapter+1} · ${chapter?'Hard':'Normal'}`,'View profile',back(0,'Back to chapters')+tabs('chapter',['2022 · Year 1','2023 · Year 2'])+
      [term,1-term].map(period=>`<div class="subjects"><div class="term-heading"><b>Term ${period+1} · ${2022+chapter}${chapter && period?'':`<i>${chapter||period?270:265} XP total</i>`}</b>${chapter && period?'<span>In progress</span>':'<span>Grade</span><span>XP</span>'}</div>${courses(period)}</div>`).join('')+'<div class="grade-key"><span><b>W</b>Withdrawn · 0 XP</span><span><b class="fail">F</b>Failed · 0 XP</span></div>','Both terms share the same columns. Only unfinished courses use progress bars. The key shows that a withdrawal and a failure both earn 0 XP but use different badges.'],
    ['Profile','Edit avatar',back(1,'Return to grades')+stage(equipped)+`
      <div class="student-name">Hein Thant<span>Chapter 2 · Sophomore</span></div>
      <div class="level">${row('Level 2','270 / 540 XP')}<progress aria-label="Level progress" max="540" value="270"></progress><span>270 XP to level 3</span></div>
      <div class="outfit"><div>${outfit}</div><span>Wearing<b>${look}</b></span>${wallet(gems)}</div>
      <button class="skip" data-go="1">View grades</button>`,'The profile separates academic progress from the gems available for accessories. Students can return directly to their grades.'],
    ['Edit avatar',!affordable?'Return to profile':saved?'View profile':price?`Review · ${price} gems`:'Review look',back(2,'Back to profile')+`
      <div class="try-on ${state.zoomLook?'close-up':''}">${stage(item)}
        <button data-zoom-look aria-pressed="${!!state.zoomLook}" aria-label="Close-up preview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M6 10h8${state.zoomLook?'':'M10 6v8'}"/></svg></button>
        <span>${saved?'Wearing':'Preview'} · ${label}</span>
      </div>
      <div class="q-group"><div class="closet-heading"><b>Accessories</b>${wallet(gems)}</div>
      <div class="wardrobe">${Object.entries(accessories).map(([id,[name,value]])=>choice('item',id,`${gear(id)}${name}<span>${id===equipped?'Wearing':!value?'Free':owned.includes(id)?'Owned':value+' gems'}</span>`)).join('')}</div></div>
      <div class="checkout-line" role="status">${!affordable?`You need ${price-gems} more gems`:row(price?'After purchase':'Current balance',wallet(after))}</div>`,'Zoom in to check the fit or choose Classic to remove an accessory. Trying on a look never spends gems.'],
    [saved?'Look saved':affordable?'Review look':'My look',saved?'View profile':!affordable?'Edit avatar':price?`Equip for ${price} gems`:'Save look',back(3,'Back to wardrobe')+`
      ${stage(affordable?item:equipped)}
      <div class="student-name" role="status">${affordable?label:look}<span>${saved?'✓ Equipped on your profile':affordable?'Preview · No gems spent':'Your balance is unchanged'}</span></div>
      <div class="look-summary">${saved || !affordable?row('Academic progress','270 XP'):row('Your balance',`${gems} gems`)+row(label,price?`−${price} gems`:'Free')}${row(saved || !affordable?'Gem balance':'Remaining balance',wallet(after))}</div>
      <div class="student-nav">${saved || !affordable?'<button data-go="0">Home</button><button data-reset>Restart quest</button>':'<button data-go="3">Change accessory</button>'}</div>`,'One confirmation spends gems and saves the look. The new accessory appears on the profile and home screen, while academic XP stays the same.'],
  ];
}

const operators = [['Mai','TW 117',8],['Nok','TW 508',12],['Preecha','TW 342',15],['Somchai','PG 21',25]];
const trips = [
  ['241','Upcoming','Sat 2 Jan · 09:00','Scheduled service','Home · Ari Soi 4','Honda Service · Rama 9','฿450','Operator assigned the day before'],
  ['198','Completed','12 Oct 2026','Flat tire','Office · Sathorn Rd.','Tire shop · Silom','฿350','Nok · TW 508','5 / 5'],
  ['151','Completed','3 Jul 2026','Dead battery','Home · Ari Soi 4','Battery jump on site','฿300','Mai · TW 117','4 / 5'],
  ['207','Canceled','2 Nov 2026','Flat tire','Mall parking · Rama 4','Tire shop · Silom','No fee','Canceled before a truck was assigned']
];
function tow() {
  const {pickup,rating,history='Completed',declined,offline} = state;
  const retry = declined.length>0;
  const partner = declined.length>2;
  const op = partner?3:declined.includes(state.op)?[0,1,2].find(n=>!declined.includes(n)):state.op;
  const gate = pickup==='east'?'East gate':'Main entrance';
  const [driver,truck,eta] = operators[op];
  const car = photo('honda-city','Silver Honda City sedan');
  const stops = (from,to)=>`<div class="route"><div><span>Pickup</span><b>${from}</b></div><div><span>Drop-off</span><b>${to}</b></div></div>`;
  const route = stops(`${gate} · Sukhumvit Rd.`,'Silom Garage · Bangkok');
  const job = `<div class="line job"><span>Request <b>#234</b></span><b><span>Tow fee</span>฿500</b></div>`;
  const facts = (...rows)=>`<div class="facts">${rows.join('')}</div>`;
  const stages = at=>`<ol class="stages" aria-label="Request status">${['Requested','Assigned','On the way','Arrived'].map((name,i)=>`<li${i<at?' class="done"':i===at?' aria-current="step"':''}>${name}</li>`).join('')}</ol>`;
  const back = (i,label)=>`<button class="tow-back" aria-label="${label}" data-go="${i}">${chevron}</button>`;
  const open = `<div class="open-jobs"><b>Open requests · 3</b>
    <div class="open-job current"><span><b>#234</b> Engine failure</span><em>${retry?'Reassign':'New'} · 2 min</em></div>
    <div class="open-job"><span><b>#233</b> Flat tire</span><i>Assigned · Lek</i></div>
    <div class="open-job"><span><b>#231</b> Dead battery</span><i>On the way · Chai</i></div></div>`;
  const details = `<div class="report">${art('location')}${car}<b>Honda City</b>${route}${facts(row('License plate','M-12345'),row('Issue','Engine failure'),job)}</div>`;
  const desk = `${open}<div class="report">${car}<b>Honda City</b>${route}${facts(row('License plate','M-12345'),job)}</div>`;
  const truckRow = `<div class="driver"><span><b>${driver}</b><i>${partner?'Partner garage · ':'Truck '}${truck}</i></span><em>${offline?`Last known · ${eta} min`:`${eta} min away`}</em></div>`;
  const pool = partner
    ? `<b>No TOWAY truck available</b><div class="escalate">3 operators declined. Dispatch calls a partner garage and tells the customer about the longer wait.</div>${truckRow}`
    : `<b>Available operators · ${3-declined.length}</b><div class="pool">${operators.slice(0,3).map(([name,plate,min],i)=>declined.includes(i)
        ? `<button class="choice" disabled><span><b>${name}</b><i>Truck ${plate}</i></span><em class="no">Declined</em></button>`
        : choice('op',i,`<span><b>${name}</b><i>Truck ${plate}</i></span><em>${min} min</em>`).replace('aria-pressed="false"',`aria-pressed="${i===op}"`).replace('aria-pressed="true"',`aria-pressed="${i===op}"`)).join('')}</div>`;
  const mine = ['234','Completed','Today','Engine failure',`${gate} · Sukhumvit Rd.`,'Silom Garage · Bangkok','฿500',`${driver} · ${truck}`,rating?`${rating} / 5`:'Not rated'];
  const list = [mine,...trips].filter(trip=>trip[1]===history);
  const count = status=>[mine,...trips].filter(trip=>trip[1]===status).length;
  const shown = list.some(trip=>trip[0]===state.trip)?state.trip:list[0][0];
  const record = ([id,status,date,issue,from,to,fee,who,stars])=>`<div class="trip${id===shown?' open':''}">
    <button data-trip="${id}" aria-expanded="${id===shown}"><span><b>#${id}</b> ${issue}</span><b>${fee}</b><i>${date}</i></button>
    ${id===shown?stops(from,to)+facts(row(status==='Completed'?'Operator':'Status',who),...(stars?[row('Rating',stars)]:[]))+(id==='234'?'<div class="trip-note"></div>':''):''}</div>`;
  return [
    ['Car info','Save vehicle','<strong>Honda City</strong>'+car+'<b>Specifications</b><div class="specs">Sedan <span>1.0 L turbo</span><span>Automatic</span></div><b>Car features</b>'+row('Color','Silver')+row('License plate','M-12345'),'A photo and plate help the customer check the car before a truck is dispatched.'],
    ['Request a tow','Request tow',back(0,'Back to car info')+route+`<div class="meet"><b>Meeting point</b><div class="gate">${choice('pickup','main','Main entrance')}${choice('pickup','east','East gate')}</div></div><div class="issue">Engine failure. Tow my car to Silom Garage.${job}</div>`,'Pickup and drop-off carry labels. A named entrance gives the operator a more precise meeting point than the street address alone.'],
    ['Finding a truck','View dispatch',route+`<div class="sheet">${stages(0)}<strong>${partner?'Calling a partner garage':retry?'Reassigning':'Searching…'}</strong>${job}${partner?'No TOWAY truck is free nearby. The wait will be longer. You can cancel at no charge.':'Request received. No need to send another.'}</div>`+
      (retry?`<b>${declined.length} operator${declined.length>1?'s':''} unavailable so far.</b>`:'')+(partner?'':`<button class="choice" data-retry>Simulate ${retry?'another':'an'} unavailable operator</button>`),'The customer gets a request number immediately. After each refusal the same request stays open. After 3 refusals the customer is told about the longer wait and can cancel for free.'],
    ['Dispatch queue',partner?'Offer to partner':'Offer job',back(8,'Back to service desk')+`<strong>${retry?'Reassign':'New request'} · #234</strong>`+route+facts(job,row('Issue','Engine failure'),...(retry?[row('Declined by',declined.map(n=>operators[n][0]).join(', '))]:[]))+pool,'Dispatch picks from every free operator, sorted by arrival time. Operators who declined are marked, so the job is never offered to them twice.'],
    ['Job report','Accept job',details+(partner?'<b>Partner garage offer</b>':`<button class="choice" data-decline>Decline job</button>`),'The operator checks the vehicle, problem and route before accepting the offer.'],
    ['Truck tracking','Simulate arrival',`<div class="sheet">${stages(2)}<strong>${driver} is on the way</strong>${offline?'<div class="offline" role="status"><b>No connection</b>Last update 2 min ago. Request #234 is still active. The operator has your entrance and plate.</div>':''}${truckRow}${offline?'':route}${job}<button class="choice" data-offline aria-pressed="${!!offline}">${offline?'Back online':'Simulate lost connection'}</button></div>`,'The customer sees the status, the assigned operator, the truck and the arrival estimate. Without a connection, the screen keeps the last known estimate and says so.'],
    ['Trip feedback',rating?'Submit rating':'Skip rating',`<div class="sheet"><b>Completed · ${driver}</b>${job}<strong>How was your service?</strong>
      <div class="trip-stars">${[1,2,3,4,5].map(i=>`<button aria-label="${i} star${i>1?'s':''}" data-rate="${i}" aria-pressed="${rating===i}">${i<=rating?'★':'☆'}</button>`).join('')}</div>
      <textarea aria-label="Trip feedback" maxlength="90" placeholder="Optional feedback"></textarea></div>`,'A rating belongs to a specific service. The customer can also skip it and open the record.'],
    ['History','New request',`<div class="history">${['Upcoming','Completed','Canceled'].map(status=>choice('history',status,`${status} <i>${count(status)}</i>`)).join('')}</div><div class="trips">${list.map(record).join('')}</div>`,'Each tab shows its count. A service opens to show its route, operator, fee and rating, so an older request is as easy to check as today’s.'],
    ['Service desk','Find available truck',desk,'Dispatch sees every open request with its status. The new request shows the vehicle and entrance, so nobody calls the customer for the same details.'],
    ['Assignment','View customer ETA',back(3,'Back to dispatch queue')+stages(1)+'<strong>Accepted</strong>'+truckRow+route+facts(job,row('Job',partner?'Partner garage':retry?`Reassigned · offer ${declined.length+1}`:'First offer'))+
      (partner?'<b>Original request retained.</b>':'<button class="choice" data-decline>Truck unavailable · Reassign</button>'),'The dispatcher can see which truck accepted. If it becomes unavailable, the replacement receives the same request number.'],
    ['At pickup','Confirm vehicle',`<div class="sheet">${stages(3)}<b>${driver} · Request #234</b><strong>${gate}</strong>${car}${row('Honda City','M-12345')}Check the plate before towing.</div>`,'The operator checks the entrance and plate together. A map pin alone cannot identify the right car.'],
    ['At destination','Complete service',art('location')+`<strong>Silom Garage</strong>`+facts(job,row('Operator',`${driver} · ${truck}`),row('Vehicle','M-12345')),'Confirming the destination closes this job and opens the customer’s feedback screen.'],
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
  const {product,delivery,bag} = state;
  const [name,image,price,description] = products[product];
  const lines = Object.entries(bag).map(([id,qty])=>[Number(id),qty]);
  const units = lines.reduce((sum,[,qty])=>sum+qty,0);
  const subtotal = lines.reduce((sum,[id,qty])=>sum+qty*products[id][2],0);
  const fee = delivery==='fast'?20000:10000;
  const total = subtotal+fee;
  const days = delivery==='fast'?'1 day':'3 days';
  // The receipt and the order list keep the last order placed, even after the bag changes.
  const placed = Object.entries(state.order.bag).map(([id,qty])=>[Number(id),qty]);
  const placedFee = state.order.delivery==='fast'?20000:10000;
  const placedTotal = placed.reduce((sum,[id,qty])=>sum+qty*products[id][2],0)+placedFee;
  const placedDays = state.order.delivery==='fast'?'1 day':'3 days';
  const placedRows = placed.map(([id,qty])=>row(`${products[id][0]} × ${qty}`,money(qty*products[id][2]))).join('');
  const tile = i=>{
    const [title,src,cost] = products[i];
    return `<div class="shop-tile" data-name="${title.toLowerCase()}">
      ${choice('product',i,`${photo(src,'')}<b>${title}</b><span>${money(cost)}</span>`)}
      <button class="save-item" data-save="${i}" aria-label="Save ${title}" aria-pressed="${state.saved.includes(i)}">${state.saved.includes(i)?'♥':'♡'}</button>
    </div>`;
  };
  const materials = [['shell','Coconut shell'],['shells','Raw coconuts'],...(product===0?[['bulb','Light bulb']]:[])];
  const items = lines.length?lines.map(([id,qty])=>{
    const [title,src,cost] = products[id];
    return `<div class="bag-item${lines.length>2?' compact':''}">${photo(src,'')}<div>${title}<span>${money(cost)} each</span>
      <div class="stepper"><button data-bag="${id}" data-change="-1" aria-label="${qty>1?`Decrease ${title}`:`Remove ${title}`}">${qty>1?'−':'×'}</button><b>${qty}</b><button data-bag="${id}" data-change="1" aria-label="Increase ${title}" ${qty===5?'disabled':''}>+</button></div></div><b>${money(cost*qty)}</b></div>`;
  }).join(''):'<div class="empty-bag">Your bag is empty.</div>';
  const rows = lines.map(([id,qty])=>row(`${products[id][0]} × ${qty}`,money(qty*products[id][2]))).join('');
  const summary = `<div class="shop-summary"><b>Summary</b>${row(`${units} item${units===1?'':'s'}`,money(subtotal))}${row('Delivery fee',money(fee))}${row('Total',money(total))}</div>`;
  const past = (id,status,date,what,sum)=>`<div class="order${status==='Preparing'?' live':''}"><span><b>${id}</b><em>${status}</em></span>${what}<span><i>${date}</i><b>${sum}</b></span></div>`;
  return [
    ['Collection','View product',`<input type="search" class="shop-search" aria-label="Search collection" placeholder="Search here…">
      <div class="shop-catalog"><div><em>Recycle<br>the products</em>${tile(0)}${tile(2)}</div><div>${tile(1)}${tile(3)}</div></div>
      <span hidden role="status" class="empty-shop">No products found. Try “lamp” or “bowl”.</span>`,'Search the collection, save a favorite or select a product to see the details.'],
    [name,bag[product]?'View bag':'Add to bag',`${photo(product===0?'kelapa-room':image,name)}
      <b class="shop-name">${name}</b><div class="shop-about">${description}</div>
      <em>Material</em><div class="materials">${materials.map(([src,label])=>`<div>${photo(src,'')}<span>${label}</span></div>`).join('')}</div>
      <span class="shop-price">${money(price)}</span>`,'The room photo shows the pattern of light. The name, description, labelled materials and price follow in that order.'],
    ['Shopping bag',lines.length?'Review delivery':'Browse the collection',items+(lines.length?summary:''),'Each product has its own row, quantity and line total. Lowering a quantity of 1 removes the row, and an empty bag points back to the collection.'],
    ['Checkout',lines.length?'Place order':'Browse the collection',!lines.length?'<div class="empty-bag">Add a product before checkout.</div>':`<div class="order-lines"><b>${units} item${units===1?'':'s'}</b>${rows}</div><div class="ship-card">${row('Deliver to',`Arrives in ${days}`)}
      <div>${photo('kelapa-map','Bangkok map')}<span>Your location<br>Bangkok, Thailand</span></div></div>
      <div class="delivery-options">${choice('delivery','standard',`<b>Standard</b><span>3 days · ${money(10000)}</span>`)}${choice('delivery','fast',`<b>Express</b><span>1 day · ${money(20000)}</span>`)}</div>
      <div class="pay-card">${row('VISA','•••• 0326')}Sample payment</div>${summary}`,'Every item is listed before payment, however many the bag holds. Each delivery option shows its time and fee, and the total includes the selected fee. No payment is taken.'],
    ['Order receipt','View orders',card(`<div class="thumbs">${placed.map(([id])=>photo(products[id][1],products[id][0])).join('')}</div><span class="order-state">✓ Order KS-1042 confirmed · Sample</span><span class="order-eta">Arrives in ${placedDays} · ${state.order.delivery==='fast'?'Express':'Standard'} delivery</span>${placedRows}${row('Delivery fee',money(placedFee))}${row('Total',money(placedTotal))}`)+
      card('<b>Our pledge</b>5% of profit would support sustainable development. No extra charge.'),'The receipt carries an order number and every line. The proposed contribution comes from profit and sits apart from what the shopper pays.'],
    ['Orders','Shop again',`<div class="orders">${past('KS-1042','Preparing',`Arrives in ${placedDays}`,placed.map(([id,qty])=>`${products[id][0]} × ${qty}`).join(', '),money(placedTotal))}
      ${past('KS-1017','Delivered','12 Nov 2026','Coconut bowl × 2',money(50000))}${past('KS-0986','Delivered','3 Oct 2026','Plant hanger × 1',money(70000))}</div>`,'A returning shopper finds the new order first, then earlier ones with their status, date and total.']
  ];
}

const [brand,build] = {snow:['❄ Snowflake',snow],quest:['✦ AU Quest',quest],tow:['↗ TOWAY',tow],kelapa:['KELAPA',kelapa]}[key];
const initial = ()=>key==='snow'?snowState():({chapter:0,term:1,history:'Completed',item:'glasses',equipped:'classic',owned:[],gems:200,pickup:'main',rating:0,op:0,declined:[],trip:'',offline:false,bag:{0:1,2:2},order:{bag:{0:1,2:2},delivery:'standard'},product:0,delivery:'standard',saved:[],query:''});
let state = initial();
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
  snow:paths.flatMap(([, , ,steps])=>steps.map(([,id])=>id)),
  tow:[0,1,2,8,3,4,9,5,10,11,6,7]
}[key] || paths[0][3].map(([,id])=>id);
const phones = build(state).map((_,i)=>{
  const {role,step,label,group}=positions[i];
  const article = document.createElement('article');
  article.id = `screen-${i+1}`;
  article.tabIndex = -1;
  article.innerHTML = `<div class="device"><div class="app ${key==='quest' && i===1?'grades-open':''}">
    <div class="app-bar"><b>${brand}</b><span></span></div>
    <div class="app-title"></div><div class="app-content"></div>
    <button class="app-next"></button></div></div>
    <div class="screen-caption"><small>${role} / ${String(step).padStart(2,'0')}</small><${paths.length>1?'h4':'h3'}>${label}</${paths.length>1?'h4':'h3'}><p></p></div>`;
  const next = positions[sequence[sequence.indexOf(i)+1]];
  if (key!=='snow' && next && next.role!==role) {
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
if(key==='snow')phones[13].after(phones[17]);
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
  build(state).forEach(([title,action,content,note],i)=>{
    const phone = phones[i];
    phone.setAttribute('aria-label',title);
    const {step,count,role}=positions[i];
    phone.querySelector('.app-bar span').textContent=`${role} · ${step}/${count}`;
    phone.querySelector('.app-title').textContent=title;
    phone.querySelector('.app-content').innerHTML=content;
    phone.querySelector('.app-next').textContent=action;
    phone.querySelector('p').textContent=note;
  });
  if (key==='kelapa') {
    filterCollection();
    const units=Object.values(state.bag).reduce((a,b)=>a+b,0);
    grid.querySelectorAll('.app-bar [data-go="2"]:last-child').forEach(button=>{
      button.dataset.count=units||'';
      button.setAttribute('aria-label',`Shopping bag, ${units} item${units===1?'':'s'}`);
    });
  }
  if (key==='snow') snowFields(grid,state,render);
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
  if (key==='snow') {
    active.querySelector('.app').scrollTop=0;
    active.focus({preventScroll:true});
  } else active.querySelector('.app-next').focus({preventScroll:true});
  active.querySelector('.device').scrollIntoView({block:'center'});
}
function advance(i) {
  if (key==='tow' && i===6) {
    state.history='Completed';
    state.submitted=state.feedback;
  }
  if (key==='quest' && i>=3) {
    const price=state.owned.includes(state.item)?0:accessories[state.item][1];
    if (i===3) return visit(price>state.gems||state.equipped===state.item?2:4);
    if (state.equipped===state.item) return visit(2);
    if (price>state.gems) return visit(3);
    state.gems-=price;
    if (price) state.owned.push(state.item);
    state.equipped=state.item;
    return visit(4);
  }
  if (i===sequence.at(-1)) {
    state=initial();
    return visit(0);
  }
  visit(sequence[sequence.indexOf(i)+1]);
}
grid.addEventListener('click',event=>{
  const button = event.target.closest('button');
  if (!button) return;
  const phone = button.closest('article');
  const i = phones.indexOf(phone);
  const data = button.dataset;
  if(key==='snow') return snowAction({button,i,state,grid,visit,render});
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
    if (key==='kelapa' && !i && state.product!==Number(data.product)) state.product=Number(data.product);
    if (key==='kelapa' && i===1 && !state.bag[state.product]) state.bag[state.product]=1;
    if (key==='kelapa' && (i===2 || i===3) && !Object.keys(state.bag).length) return visit(0);
    if (key==='kelapa' && i===3) {
      state.order={bag:{...state.bag},delivery:state.delivery};
      state.bag={};
    }
    return advance(i);
  }
  if ('go' in data) return visit(Number(data.go));
  const refuse = ()=>{
    const free=[0,1,2].filter(n=>!state.declined.includes(n));
    const now=free.includes(state.op)?state.op:free[0];
    if (now!==undefined) state.declined=[...state.declined,now];
  };
  if ('decline' in data) {
    refuse();
    return visit(3);
  }
  const index = [...phone.querySelectorAll('button')].indexOf(button);
  if ('zoomLook' in data) state.zoomLook=!state.zoomLook;
  if (data.page) state[data.page]=Number(data.value);
  if ('favorites' in data) state.favorites=!state.favorites;
  if ('save' in data) {
    const id = Number(data.save);
    state.saved=state.saved.includes(id)?state.saved.filter(n=>n!==id):[...state.saved,id];
  }
  if (data.field) {
    state[data.field]=typeof state[data.field]==='number'?Number(data.value):data.value;
  }
  if (data.bag) {
    const qty=state.bag[data.bag]+Number(data.change);
    if (qty) state.bag[data.bag]=qty; else delete state.bag[data.bag];
  }
  if (data.trip) state.trip=state.trip===data.trip?'':data.trip;
  if ('offline' in data) state.offline=!state.offline;
  if (data.rate) {
    state.rating=Number(data.rate);
    state.history='Completed';
  }
  if ('retry' in data) refuse();
  render();
  if (key==='quest' && (data.field==='item'||'zoomLook' in data) && !document.documentElement.classList.contains('still')) {
    phone.querySelector('.try-on .student').animate([{opacity:.65,translate:'0 5px'},{opacity:1,translate:'0 0'}],{duration:200});
  }
  const target = phone.querySelectorAll('button')[index];
  (target && !target.disabled?target:phone.querySelector('.app-next')).focus({preventScroll:true});
});
if (key==='quest') {
  board.insertAdjacentHTML('beforeend',`<h3 id="grades">All 4 terms</h3>
    <div class="term-records">${chapters.map((terms,chapter)=>terms.map((_,term)=>
      `<section><button data-year="${chapter}" data-period="${term}">Term ${term+1} · ${2022+chapter} ↗</button>${record(chapter,term)}</section>`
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
