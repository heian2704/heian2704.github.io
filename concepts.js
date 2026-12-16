// Portfolio explorations. Values are fictional and stay in the browser.
const flows = {
  snow: {
    brand: 'Snowflake', symbol: '❄',
    steps: [
      ['Round setup', 'Set the rules once', 'Start as the host. Choose a starting budget for all three teams. The price of paper and the value of a finished snowflake stay visible before you open the shop.', 'Start round'],
      ['Supply shop', 'Know what you can afford', 'Now play as Team 01. Change the quantity to see the cost and remaining balance before buying. The shop stops at your available budget.', 'Buy paper'],
      ['Pickup receipt', 'Make the handoff visible', 'Show the receipt at the booth. A large team number and item count give the host a quick check. The team can see exactly what left its wallet.', 'Show host'],
      ['Booth check', 'Match the order at the counter', 'As the shop host, compare this ticket to the player’s receipt. The order stays pending until you hand over the paper.', 'Confirm pickup'],
      ['Craft round', 'Keep the timer in view', 'Back with Team 01, the clock is the largest element. Put the phone down while folding, then submit one finished snowflake for the stated price.', 'Submit for sale'],
      ['Review sale', 'Confirm before scoring', 'The host checks the physical snowflake against the pending sale. Approving the trade credits the team. Ending a round is a separate decision.', 'Approve sale'],
      ['Close round?', 'Protect everyone’s clock', 'Only the timekeeper can end the round. This confirmation gives them a chance to keep the round open and check the remaining trades.', 'End round'],
      ['Round result', 'Explain the score', 'A ranking alone hides how a team got there. The receipt below the standings ties the final balance to the decisions you just made.', 'Play again']
    ]
  },
  quest: {
    brand: 'AU Quest', symbol: '✦',
    steps: [
      ['My progress', 'Choose a chapter', 'Each chapter groups two terms. Choose a year to see the courses, grades and XP together. The avatar and rewards never block access to the academic record.', 'View all grades'],
      ['My grades', 'Read the whole term', 'Switch chapters and terms to review all 24 course entries. Grades are inferred from the XP shown in the original Figma screens. A progress bar alone does not establish a grade.', 'Open wardrobe'],
      ['Wardrobe', 'Preview before spending', 'Select an accessory. Only the gem balance changes when you confirm. XP stays separate from the cost of an item.', 'Equip item'],
      ['My profile', 'Protect earned progress', 'The selected item, remaining gems and unchanged XP are visible together. Students can check that their purchase did not cost academic progress.', 'Restart quest']
    ]
  },
  tow: {
    brand: 'TOWAY', symbol: '↗',
    steps: [
      ['Request a tow', 'Confirm the right pickup', 'A nearby landmark is often easier to identify than a street number. Choose a pickup point and check the destination and price before sending.', 'Request tow'],
      ['Finding a truck', 'One request, even on retry', 'The request stays visible while dispatch looks for a truck. Try the unavailable-driver option to see how the same job can be reassigned without another submission.', 'View dispatch'],
      ['Dispatch queue', 'Keep the job together', 'Dispatch can see the location, issue and assignment on one ticket. A declined job keeps the same ID and customer details.', 'Offer job'],
      ['Incoming job', 'Let the driver decide', 'The tow operator reviews the fee and route before committing. Accept the job to see what the customer receives.', 'Accept job'],
      ['Truck assigned', 'Make the driver recognizable', 'Once matched, the driver, truck plate and arrival estimate replace the search status. The pickup stays visible so the customer can check the meeting point.', 'Simulate arrival'],
      ['Trip receipt', 'Close the loop', 'The receipt retains the request ID, destination and agreed price. A customer can review the trip and rate it without searching through account settings.', 'New request']
    ]
  },
  kelapa: {
    brand: 'Kelapa Studio', symbol: '◒',
    steps: [
      ['Coconut lamp', 'See the object in context', 'Start with the lamp in a room. The material and price sit beside the purchase action so shoppers can make a decision without leaving the product.', 'Add to bag'],
      ['Shopping bag', 'Edit one line item', 'The original cart showed the same lamp twice. Adjust a single quantity here and see the item subtotal, delivery fee and total update together.', 'Review delivery'],
      ['Delivery', 'Compare the full cost', 'Switch delivery speeds. The final amount updates before you commit, including the difference in shipping cost.', 'Place demo order'],
      ['Order receipt', 'Separate the pledge from the price', 'The proposed contribution is a share of profit, not a fee added to the purchase. The receipt keeps the two separate.', 'Shop again']
    ]
  }
};

const stepper = (n, max) => `<div class="stepper">
  <button data-change="-1" aria-label="Decrease quantity" ${n === 1 ? 'disabled' : ''}>−</button>
  <b>${n}</b>
  <button data-change="1" aria-label="Increase quantity" ${n === max ? 'disabled' : ''}>+</button></div>`;
const row = (label, value) => `<div class="line"><span>${label}</span><b>${value}</b></div>`;
const choice = (id, label, selected) => `<button class="choice" aria-pressed="${id === selected}" data-choice="${id}">${label}</button>`;
const money = value => `IDR ${value.toLocaleString('en-US')}`;
// Figma chapter samples. An unfinished course has progress, not a final grade.
const gradeXP = {'A':45,'A−':40,'B+':35,'B':30,'B−':25,'C+':20,'C':15,'D':10,'F':0,'W':0};
const chapters = [
  [
    ['English 1','Programming','Computer Network','Business System','Maths','Ethics'],
    ['English 2','Programming 2','Cloud Computing','Database System','Stats','ASEAN Way']
  ],
  [
    ['English 3','Programming 3','Cisco Networking','Business Planning','Software Engineering','Design Thinking'],
    ['English 4','Operating System','Computer Architecture','Data Structure','Software Engineering','iOS Development']
  ]
];
function record({chapter,term}) {
  const pending = chapter === 1 && term === 1;
  const tabs = (type, values, active) => `<div class="term-tabs">${values.map((value,i)=>`<button data-${type}="${i}" aria-pressed="${active===i}">${value}</button>`).join('')}</div>`;
  const courses = chapters[chapter][term].map((name,i)=>{
    const grade = !chapter && !term && !i ? 'A−' : 'A';
    return `<div class="course"><b>${name}</b><span>${pending ? 'Pending' : grade}</span><span>${pending ? '60%' : '+'+gradeXP[grade]}</span></div>`;
  }).join('');
  return `${tabs('chapter',['Ch. 1 · 2022','Ch. 2 · 2023'],chapter)}
    ${tabs('term',['Term 1','Term 2'],term)}
    <div class="grade-list"><div class="course"><b>Course</b><span>Grade</span><span>${pending ? 'Progress' : 'XP'}</span></div>${courses}</div>
    <button class="skip" data-skip>Go to profile without spending</button>`;
}
const scene = `<div class="mountains" aria-hidden="true">
  <svg viewBox="0 0 320 150" preserveAspectRatio="none">
    <path fill="#9bd5f7" d="M0 110 76 39 168 124 252 30 320 98V150H0Z"/>
    <path fill="white" d="M49 64 76 39 108 69 85 59 79 68 70 57ZM217 67 252 30 293 71 254 56 244 65 239 57Z"/>
    <path fill="#538ecc" d="M0 80 100 132 171 104 230 132 320 76V150H0Z"/>
    <path fill="#174269" d="M0 96 13 115 6 115 22 136H0ZM270 142 284 120 278 120 288 104 284 104 295 84 306 104 302 104 313 120 307 120 320 142Z"/>
    <path fill="#eff9ff" d="M0 124Q68 111 160 136T320 124V150H0Z"/>
  </svg></div>`;

function screen(key, step, state) {
  const {qty, option} = state;
  if (key === 'snow') {
    const cost = 2 * qty;
    const balance = state.budget - cost;
    const score = balance + 5;
    const teams = [['Team 01',score],['Team 02',12],['Team 03',8]].sort((a,b) => b[1]-a[1]);
    const ledger = row('Starting balance', `${state.budget} tokens`) + row(`Paper × ${qty}`, `−${cost} tokens`);
    return [
      `<div class="landscape">${scene}<small>Host · Room 0123</small><strong>3 teams</strong></div>
       <b>Tokens per team</b><div class="budgets">${[6,8,10].map(n=>choice(n,n,state.budget)).join('')}</div>
       <div class="slab">${row('Round length','3 minutes')}${row('Paper','2 tokens')}${row('Snowflake','5 tokens')}</div>`,
      `<div class="landscape">${scene}<small>Team 01 · Round 1</small><strong>${state.budget} tokens</strong></div>
       <div class="slab"><div class="line"><div><b>Craft paper</b><div>2 tokens / sheet</div></div><i class="paper-stack"></i></div>
       <div class="line">Sheets ${stepper(qty,state.budget / 2)}</div></div>
       <div class="slab">${row('Purchase', `${cost} tokens`)}${row('Balance after', `${balance} tokens`)}</div>`,
      `<div class="landscape">${scene}<small>Show at the booth</small><strong>Team 01</strong></div>
       <div class="slab ticket"><small>Ready for pickup</small><strong>${qty} ${qty === 1 ? 'sheet' : 'sheets'} of paper</strong>
       ${ledger}${row('Balance',`${balance} tokens`)}</div>`,
      `<div class="landscape">${scene}<small>Shop host · Order 01</small><strong>Team 01</strong></div>
       <div class="slab ticket"><small>Pending pickup</small><strong>${qty} ${qty===1?'sheet':'sheets'} of paper</strong>${row('Paid',`${cost} tokens`)}${row('Team balance',`${balance} tokens`)}Match the team number before handing over the paper.</div>`,
      `<div class="landscape">${scene}<small>Time left · Preview</small><strong role="timer">03:00</strong></div>
       <div class="slab"><b>Fold a snowflake</b><div>Use one sheet. Show your finished work at the booth.</div>
       <div class="flake" aria-hidden="true">❄</div>${row('Selling price','5 tokens')}</div>`,
      `<div class="landscape">${scene}<small>Shop host · Team 01</small><strong>+5 tokens</strong></div>
       <div class="slab ticket"><small>Pending sale</small><b>Check one finished snowflake at the booth.</b>${row('Current balance',`${balance} tokens`)}${row('After approval',`${score} tokens`)}</div>`,
      `<div class="landscape">${scene}<small>Timekeeper · Round 1</small><strong>3 teams</strong></div>
       <div class="slab">${row('Open trades','0')}${row('Team 01',`${score} tokens`)}Ending the round closes the shop and locks all three scores.</div>
       <button class="choice" data-continue>Keep round open</button>`,
      `<div class="landscape">${scene}<small>Team 01 · Final balance</small><strong>${score} tokens</strong></div>
       <div class="slab">${teams.map(([team,value],i)=>`<div class="rank ${team === 'Team 01' ? 'mine' : ''}">${row(`${i+1}　${team}`,`${value} tokens`)}</div>`).join('')}</div>
       <div class="slab">${ledger}${row('Snowflake sale','+5 tokens')}</div>`
    ][step];
  }
  if (key === 'quest') {
    const hat = option === 'hat';
    const xp = 270;
    const gems = step === 3 && option ? (hat ? 50 : 100) : 200;
    const avatar = `<div class="quest-sky"><span class="pixel-face ${step >= 2 ? option : ''}"><i></i></span><b>LV. 02</b></div>`;
    const stats = `<div class="slab stats">${row(`✦ ${xp} XP`, `◆ ${gems} gems`)}<progress max="300" value="${xp}" aria-label="Level progress"></progress>${300-xp} XP to level 3</div>`;
    return [
      `${avatar}${stats}<div class="items">${choice('year1','Chapter 1 · 2022',`year${state.chapter+1}`)}${choice('year2','Chapter 2 · 2023',`year${state.chapter+1}`)}</div>`,
      record(state),
      `${avatar}${stats}<div class="items">${choice('glasses','Glasses · 100 gems',option)}${choice('hat','Sun hat · 150 gems',option)}</div>`,
      `${avatar}${stats}<div class="slab"><small>${option ? 'Equipped' : 'No gems spent'}</small><strong>${!option ? 'Classic look' : hat ? 'Sun hat' : 'Glasses'}</strong><button class="skip" data-grades>Return to my grades</button></div>`
    ][step];
  }
  if (key === 'tow') {
    const pickup = option === 'east' ? 'East gate' : 'Main entrance';
    const route = `<div class="slab">${row('Pickup',pickup)}${row('Drop-off','Silom Garage')}${row('Tow fee','฿500')}</div>`;
    const map = `<div class="street ${option === 'east' ? 'east' : ''}"><i></i></div>`;
    return [
      `${map}<b>Pickup on Sukhumvit Rd.</b>${choice('main','Main entrance',option)}${choice('east','East gate',option)}
       <div class="slab">${row('To','Silom Garage')}${row('Engine failure','฿500')}</div>`,
      `<div class="dispatch"><small>Request #234</small><strong>${state.retry ? 'Reassigning' : 'Searching…'}</strong>We have your location. No need to send another request.</div>${route}
       ${state.retry ? '<div role="status">First driver unavailable. Trying another truck.</div>' : '<button class="choice" data-retry>Simulate unavailable driver</button>'}`,
      `<div class="dispatch"><small>Dispatch · #234</small><strong>${state.retry?'Reassign':'New request'}</strong>Engine failure · Sukhumvit Rd.</div>${route}<div class="slab">${row('Available truck','TW 234')}${row('Driver','Mai')}</div>`,
      `${map}<div class="slab"><small>Operator · #234</small><strong>Engine failure</strong>Customer at ${pickup.toLowerCase()} on Sukhumvit Rd.</div>${route}`,
      `${map}<div class="slab"><small>Truck · TW 234</small><strong>Arriving in 8 min</strong>Driver: Mai · Blue tow truck</div>${route}`,
      `<div class="dispatch"><small>Request #234</small><strong>Trip complete</strong>Vehicle delivered to Silom Garage.</div>${route}<b>Rate the trip</b><div class="trip-stars">${[1,2,3,4,5].map(i=>`<button aria-label="${i} stars" data-rate="${i}" aria-pressed="${state.rating === i}">${i <= state.rating ? '★' : '☆'}</button>`).join('')}</div>`
    ][step];
  }
  const fee = option === 'fast' ? 20000 : 10000;
  const total = money(qty * 50000 + fee);
  const summary = `<div class="slab">${row(`Lamp × ${qty}`,money(qty * 50000))}${row('Delivery',money(fee))}${row('Total',total)}</div>`;
  const lamp = '<div class="lamp-photo" role="img" aria-label="Coconut shell pendant lamps lighting a room"></div>';
  return [
    `${lamp}<div class="slab"><small>Lighting / 01</small><strong>Coconut lamp</strong>Light filters through a pattern cut into a reclaimed coconut shell.${row('Price',money(50000))}</div>`,
    `<div class="slab">${lamp}<div class="line"><b>Lamp</b>${stepper(qty,5)}</div></div>${summary}`,
    `<b>Delivery speed</b>${choice('standard','Standard · 3 days',option)}${choice('fast','Express · 1 day',option)}${summary}<div>Sample checkout. No payment will be taken.</div>`,
    `${lamp}<div class="slab"><small>Demo order confirmed</small>${row(`Lamp × ${qty}`,total)}<b>Our proposal</b><div>5% of profit would support sustainable development. No extra charge.</div></div>`
  ][step];
}

export function mountConcept(original) {
  const key = original.dataset.journey;
  const {brand, symbol, steps} = flows[key];
  const switcher = document.createElement('div');
  switcher.id = 'walkthrough';
  switcher.className = 'version-switch';
  switcher.innerHTML = '<button>New concept</button><button>Original Figma flow</button>';
  const panel = document.createElement('section');
  panel.className = `player concept ${key}`;
  panel.setAttribute('aria-label', `${brand} redesign prototype`);
  panel.innerHTML = `<div class="device-stage"><div class="device">
    <div class="app"><div class="app-bar"><b>${symbol} ${brand}</b><span></span></div>
    <div class="app-title"></div><div class="app-content"></div>
    <button class="app-next"></button></div></div></div>
    <div class="guide"><small>Redesign concept · Sample data</small><div class="timeline"></div>
    <div aria-live="polite" aria-atomic="true"><small class="position"></small><h2></h2><p></p></div>
    <div class="journey-actions"><button class="previous" aria-label="Previous step">←</button><button class="advance button"></button></div>
    <div class="guide-footer">Try the controls inside the phone. This is a design exploration, not a live service.</div></div>`;
  original.before(switcher, panel);
  const get = selector => panel.querySelector(selector);
  const versions = [...switcher.children];
  function select(index) {
    versions.forEach((btn,i)=>btn.setAttribute('aria-pressed', i === index));
    original.hidden = index === 0;
    panel.hidden = index === 1;
  }
  versions.forEach((btn,i)=>btn.onclick=()=>select(i));
  select(0);
  let step = 0;
  let state;
  let timer;
  function reset() {
    state = {qty:1, budget:10, chapter:0, term:1, option:{quest:'glasses',tow:'main',kelapa:'standard'}[key], retry:false, rating:0};
  }
  const tabs = steps.map(([label],i)=>{
    const tab = document.createElement('button');
    tab.setAttribute('aria-label', `Step ${i+1}: ${label}`);
    tab.onclick = () => render(i);
    get('.timeline').append(tab);
    return tab;
  });
  const board = document.createElement('section');
  board.id = 'full-flow';
  board.className = `flow-board concept ${key}`;
  board.innerHTML = `<small>Concept · ${steps.length} screens · Sample data</small>
    <h2>Full UI flow</h2>
    <p>Use the controls on any screen. Your choices carry through the whole flow.</p>
    <div class="flow-grid">${steps.map(([title,,,action],i)=>`
      <article aria-label="${title}">
        <div class="device"><div class="app ${key==='quest' && i===1?'grades-open':''}">
          <div class="app-bar"><b>${symbol} ${brand}</b><span>${i+1} / ${steps.length}</span></div>
          <div class="app-title">${title}</div><div class="app-content"></div>
          <button class="app-next">${action} →</button>
        </div></div>
        <a href="#demo" data-screen="${i}">0${i+1} / ${title} ↗</a>
      </article>`).join('')}</div>`;
  document.querySelector('.showcase').after(board);
  document.querySelector('.story-links').insertAdjacentHTML('afterbegin','<a href="#full-flow">Full UI flow ↓</a><a href="#originals">Figma screens ↓</a>');
  const phones = [...board.querySelectorAll('.app')];
  if (key==='quest') {
    board.insertAdjacentHTML('beforeend',`<h3>All four terms</h3>
      <div class="term-records">${chapters.map((terms,chapter)=>terms.map((_,term)=>{
        const list = document.createElement('div');
        list.innerHTML = record({chapter,term});
        return `<section><button data-year="${chapter}" data-period="${term}">${2022+chapter} · Term ${term+1} ↗</button>${list.querySelector('.grade-list').outerHTML}</section>`;
      }).join('')).join('')}</div>`);
    board.querySelectorAll('[data-year]').forEach(btn=>btn.onclick=()=>{
      state.chapter = Number(btn.dataset.year);
      state.term = Number(btn.dataset.period);
      goToPhone(1);
    });
  }
  function syncBoard() {
    phones.forEach((phone,i)=>{
      phone.querySelector('.app-content').innerHTML = screen(key,i,state);
    });
    if (key==='snow' && state.open) {
      phones[6].querySelector('.app-content').innerHTML = openRound;
      phones[6].querySelector('.app-title').textContent = 'Round active';
      phones[6].querySelector('.app-next').textContent = 'Review closing →';
    } else if (key==='snow') {
      phones[6].querySelector('.app-title').textContent = steps[6][0];
      phones[6].querySelector('.app-next').textContent = steps[6][3]+' →';
    }
  }
  const openRound = `<div class="landscape">${scene}<small>Timekeeper · Round 1</small><strong>Shop open</strong></div><div class="slab">${row('Open trades','0')}All scores are saved. Teams can continue trading.</div>`;
  function goToPhone(i) {
    render(i);
    phones.forEach((phone,index)=>phone.parentElement.classList.toggle('current-phone',index===i));
    phones[i].querySelector('.app-next').focus({preventScroll:true});
    phones[i].scrollIntoView({block:'center'});
  }
  phones.forEach((phone,i)=>{
    phone.addEventListener('click',event=>{
      const button = event.target.closest('button');
      if (!button) return;
      if (button.matches('.app-next')) {
        if (i===6 && state.open) {
          state.open = false;
          return goToPhone(i);
        }
        if (i===steps.length-1) reset();
        return goToPhone((i+1)%steps.length);
      }
      const index = [...phone.querySelectorAll('button')].indexOf(button);
      update(button);
      if (button.hasAttribute('data-grades')) return goToPhone(1);
      if (button.hasAttribute('data-skip')) return goToPhone(3);
      render(i);
      const target = phone.querySelectorAll('button')[index];
      (target && !target.disabled ? target : phone.querySelector('.app-next')).focus({preventScroll:true});
    });
  });
  function render(index) {
    clearInterval(timer);
    step = index;
    if (key === 'quest' && step === 2 && !state.option) state.option = 'glasses';
    syncBoard();
    const [title, heading, note, action] = steps[step];
    get('.app-bar span').textContent = `${step+1} / ${steps.length}`;
    get('.app-title').textContent = title;
    get('.app-content').innerHTML = screen(key,step,state);
    get('.app').classList.toggle('grades-open',key === 'quest' && step === 1);
    const clock = get('[role=timer]');
    if (clock) {
      const end = Date.now() + 180000;
      timer = setInterval(() => {
        const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
        clock.textContent = [Math.floor(left / 60), left % 60].map(n=>String(n).padStart(2,'0')).join(':');
        board.querySelector('[role=timer]').textContent = clock.textContent;
        if (!left) {
          clearInterval(timer);
          clock.previousElementSibling.textContent = 'Time to sell';
          board.querySelector('[role=timer]').previousElementSibling.textContent = 'Time to sell';
        }
      }, 1000);
    }
    get('.app-next').textContent = action + ' →';
    get('.advance').textContent = action + ' →';
    if (step===6 && state.open) {
      get('.app-content').innerHTML = openRound;
      get('.app-title').textContent = 'Round active';
      get('.app-next').textContent = get('.advance').textContent = 'Review closing →';
    }
    get('.previous').disabled = !step;
    get('.position').textContent = `0${step+1} / ${title}`;
    get('h2').textContent = heading;
    get('p').textContent = key === 'quest' && step === 3 && !state.option
      ? 'The student skipped the wardrobe. Their earned XP and all 200 gems remain available. They can return to the same term from the profile.'
      : note;
    tabs.forEach((tab,i)=>tab.setAttribute('aria-current', i === step ? 'step' : 'false'));
  }
  panel.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') get('.previous').click();
    if (event.key === 'ArrowRight') get('.advance').click();
  });
  function update(button) {
    const {change, choice, rate} = button.dataset;
    if ('chapter' in button.dataset) state.chapter = Number(button.dataset.chapter);
    if ('term' in button.dataset) state.term = Number(button.dataset.term);
    if (button.hasAttribute('data-skip')) state.option = '';
    if (change) state.qty += Number(change);
    if (choice === 'year1' || choice === 'year2') {
      state.chapter = choice === 'year1' ? 0 : 1;
      state.term = 1;
    } else if (choice && key==='snow') {
      state.budget = Number(choice);
      state.qty = Math.min(state.qty, state.budget / 2);
    } else if (choice) state.option = choice;
    if (button.hasAttribute('data-continue')) state.open = true;
    if (rate) state.rating = Number(rate);
    if (button.hasAttribute('data-retry')) state.retry = true;
  }
  get('.app-content').onclick = e => {
    const button = e.target.closest('button');
    if (!button) return;
    update(button);
    if (button.hasAttribute('data-grades')) {
      render(1);
      get('[data-chapter][aria-pressed=true]').focus({preventScroll:true});
      return;
    }
    if (button.hasAttribute('data-skip')) {
      render(3);
      get('.app-next').focus({preventScroll:true});
      return;
    }
    const index = [...get('.app-content').querySelectorAll('button')].indexOf(button);
    render(step);
    const buttons = [...get('.app-content').querySelectorAll('button')];
    const target = buttons[index];
    (target && !target.disabled ? target : buttons.find(b=>!b.disabled) || get('.app-next')).focus({preventScroll:true});
  };
  get('.previous').onclick = () => render(step-1);
  get('.advance').onclick = get('.app-next').onclick = () => {
    if (step===6 && state.open) {
      state.open = false;
      return render(step);
    }
    if (step === steps.length-1) reset();
    render((step+1) % steps.length);
  };
  reset();
  render(0);
  document.querySelectorAll('[data-screen]').forEach(link => {
    const index = Number(link.dataset.screen);
    link.onclick = event => {
      event.preventDefault();
      select(0);
      render(index);
      tabs[index].focus({preventScroll:true});
      switcher.scrollIntoView({block:'start'});
    };
  });
}
