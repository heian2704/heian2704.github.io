// Each detail links to the relevant state in the project's single working flow.
const studies = {
  snow: {
    file:'snowflake',
    focus:'A shared record for the shop and the teams',
    scope:'I mapped the handoffs between the timekeeper, shop host and teams. I kept the physical craft and the quality judgment in the room. The phone handles the clock, stock and transaction history.',
    challenge:'Two hosts can share one room. While one handles a queue, the other needs to run the clock without interrupting a sale. A team should be able to check a payment without asking either host to reopen a spreadsheet.',
    paths:[
      ['Host','Run the round without losing track of a trade.','The timekeeper and shopkeeper share the host controls. Match the team and order at pickup, then inspect the finished piece before releasing tokens.',[['Set rules',0],['Find team',1],['Check receipt',4],['Run timer',5],['Pay team',7],['Close round',8]]],
      ['Player','Keep the team focused on the craft.','Join a team and spend from its wallet. The receipt connects the digital purchase to the paper handed over at the booth. The final ledger explains the score.',[['Join room',10],['Buy paper',2],['Show receipt',3],['Fold',11],['Sell',6],['Check rank',9]]]
    ],
    title:'The cost of one sheet of paper',
    example:'A team starts with 10 tokens, spends 2 on paper and earns 5 for its snowflake. The number that matters is 13, but the interface needs to explain how the team got there.',
    details:[
      ['Pickup','Paid doesn’t mean collected.','The team needs proof of payment while the host needs a quantity. I separated the wallet deduction from the physical pickup and put the same team number on both sides.','Try the receipt',3,'Pickup ticket with one sheet, the two-token debit and remaining balance'],
      ['Transfer','Inspect before paying.','A photo invites a closer look. Using it to trigger payment risks an accidental transfer. The host chooses 1, 3 or 5 tokens, checks the resulting balance and approves separately.','Change the award',7,'Award options with the balance before and after transfer'],
      ['Results','Make the score auditable.','A large podium gave the winners space but pushed other teams out of view. Compact rows leave room for the purchase and sale that explain the selected team’s score.','Check the ledger',9,'Team standings and the arithmetic behind a thirteen-token score']
    ]
  },
  quest: {
    file:'au-quest',
    focus:'Direct access to every term',
    scope:'I organized courses by year and term so students could review related subjects together. I used experience points to recognize achievement and kept avatar rewards optional. Students could always go straight to their academic record.',
    challenge:'A student who just received a disappointing grade might want to understand it and leave. Forcing them through a reward animation or a shop would put the game in the way of their academic goal.',
    paths:[['Student','Find a result first. Explore rewards by choice.','Choose the year and term, then compare grades with progress. A student can stop there, revisit the record from their profile or spend gems on a look.',[['Pick a year',0],['Read grades',1],['Check XP',2],['Preview items',3],['See the result',4]]]],
    title:'Comparing results across terms',
    example:'In the sample record, a student earned an A− in English 1 and an A in English 2. Seeing both grades gives the student a reason to reflect: what changed in the way I studied, and could it help in another course?',
    details:[
      ['Navigation','A year is easier to recall than a chapter.','I paired each chapter with its year and put both terms one tap away. Each course has its own row. A result worth 45 XP is shown as A; the six unfinished courses show progress instead.','Switch terms',1,'Year and term selectors above course names, grades and XP'],
      ['Progress','Leave a way out of the game.','I put the profile before the wardrobe. A student can check their level, see what they own and return to the same term without opening the store or spending anything.','Inspect the profile',2,'XP, gems and inventory with a direct return to grades'],
      ['Rewards','Preview is different from purchase.','Glasses cost 100 gems and the hat costs 150 in this example. The preview shows the balance that would remain. Once owned, an item can be equipped again without a second charge.','Try the wardrobe',3,'Glasses and hat choices with the projected gem balance']
    ]
  },
  tow: {
    file:'toway',
    focus:'Reassigning a job without a second request',
    scope:'I mapped the service from three perspectives. The customer needs a pickup point and an arrival estimate. Dispatch needs to know which jobs are unassigned. The operator needs the vehicle, issue and fee before deciding.',
    challenge:'If a tow operator declines a job, a generic error could prompt the customer to call again. Dispatch might then send two trucks to the same pickup.',
    paths:[
      ['Customer','Get help without repeating the breakdown.','Choose the entrance and follow the same service number through search, assignment and delivery. A confirmed request and a confirmed truck have different messages.',[['Vehicle',0],['Pickup',1],['Wait',2],['Track',5],['Rate',6],['History',7]]],
      ['Dispatcher','Keep one open job until a truck accepts.','Review the request, offer it to an available truck and monitor the assignment. If the first operator declines, keep the route and fee attached to the same ticket.',[['Review request',8],['Offer job',3],['Monitor assignment',9]]],
      ['Tow operator','Decide whether to take the job.','Check the car, route and fee before committing. After accepting, verify the entrance and vehicle plate at pickup, then confirm the destination before completing service.',[['Accept or decline',4],['Check pickup',10],['Confirm delivery',11]]]
    ],
    title:'How the pickup details travel',
    example:'I used service #234 as the thread through the flow. The request survives a declined offer. Only the driver and truck change when dispatch finds a replacement.',
    details:[
      ['Location','An address can have two entrances.','A pin makes the location visible. Naming the gate makes it easier to check. I paired the two so customers can correct the meeting point before sending the job.','Move the pin',1,'Map and named pickup choices on Sukhumvit Road'],
      ['Assignment','Make a refusal recoverable.','The operator sees the vehicle, issue, route and fee together. Declining returns the same job to dispatch. Keeping the customer’s details avoids a second submission.','Decline the first offer',4,'Operator report showing the car, route and tow fee'],
      ['Tracking','Change the emphasis after acceptance.','The customer no longer needs to decide which service to request. The arrival estimate, driver and truck plate move to the top, with the gate and fee below for reference.','Find the truck',5,'Truck plate, eight-minute arrival estimate and selected entrance']
    ]
  },
  kelapa: {
    file:'kelapa',
    focus:'Product information before the brand story',
    scope:'I mapped the path from collection and production to sale and reinvestment. For the storefront, I reversed the order: show the finished object first, explain the material beside the price and reserve the profit contribution for the receipt.',
    challenge:'A lamp shopper needs to judge the light, understand the material and check the full price. Leading with the recycling process could hide the product. Putting a donation percentage in the cost breakdown could look like a surcharge.',
    paths:[['Shopper','Explore the collection and check the full cost.','A shopper can save a favorite while browsing, inspect the materials and change quantity before choosing delivery. The receipt explains what the brand proposes to contribute.',[['Browse',0],['Inspect material',1],['Check bag',2],['Pick delivery',3],['Read receipt',4]]]],
    title:'From material details to delivery costs',
    example:'I used the lamp to test the information order. Before checkout, a shopper should know what creates the pattern of light, how many lamps are in the bag and what the final order will cost.',
    details:[
      ['Art direction','Show the light, then the shell.','The room photo shows a quality a product name can’t convey: the pattern cast by the shade. I kept the cream surfaces and olive labels quiet so the material stays in focus.','Inspect the lamp',1,'Patterned pendant lights and reclaimed coconut material description'],
      ['Shopping bag','Two rows or two lamps?','Two identical line items can look like an accidental duplicate. I combined them into one adjustable row so a shopper can check the quantity and subtotal in the same place.','Change quantity',2,'Single lamp quantity control and itemized subtotal'],
      ['Checkout','Keep delivery out of the item price.','One lamp costs IDR 50,000. Switching delivery changes the total from IDR 60,000 to IDR 70,000. The receipt explains the 5% profit pledge separately so it can’t be mistaken for another charge.','Compare totals',3,'Delivery choices and the separate item, shipping and total amounts']
    ]
  },
  sales: {
    file:'book',
    focus:'Measuring the effect of a shorter form',
    scope:'I worked across interface design, implementation and analytics. I linked the pricing version a visitor saw to booking events, excluded internal testing and used a separate Storybook prototype to explore the next task: setting up a first campaign.',
    challenge:'Fewer fields might help people book, yet asking for a phone number might improve attendance. Staff testing the same variants could also distort the numbers. The design and the measurement plan had to answer different questions.',
    paths:[
      ['Prospect','Decide whether to book a call.','A visitor needs a clear offer, a suitable time and proof that the meeting is booked.',[['Find answers','discovery'],['Compare plans','pricing'],['Choose a time','booking'],['Confirmation','confirmation']]],
      ['New customer','Launch a first campaign.','Setup starts after the buying decision. I prototyped the choices a specialist would normally walk through on a call.',[['Business','site'],['Identity','connect'],['Audience','audience'],['Launch','launch'],['Support','support']]],
      ['Internal team','Test the experience and review the evidence.','The team needs to see the same variants as visitors, exclude its own activity and check the reporting before interpreting a result.',[['Try variants','full-flow'],['Exclude staff','tracking'],['Review reports','multica']]]
    ],
    title:'Three decisions in the booking flow',
    example:'The form and calendar experiments asked different questions. I kept form starts, confirmed appointments and attendance separate so a shorter form wouldn’t automatically look like a better one.',
    details:[
      ['Intake','Is the phone field worth the effort?','I compared email alone, email with a required phone number and the full form. For the second round, attendance was the primary measure. Booking rate was the guardrail.','Try the forms','booking','Reconstructed full form with email, name and phone'],
      ['Scheduling','Let visitors compare across days.','Changing dates can make a visitor forget a previous opening. I put days side by side, pinned the labels and kept availability in the visitor’s timezone. The cost is less room per column on small screens.','Compare calendars','full-flow','Multi-day picker with Monday morning selected'],
      ['Confirmation','A selected slot isn’t an appointment.','I split the wait into reserving and confirming. The success state depends on a confirmed appointment. That same boundary determines which event I use to evaluate the experiment.','Inspect confirmation','confirmation','Sample confirmed appointment with local time']
    ]
  }
};
const board = document.querySelector('#full-flow');
const study = studies[board.dataset.journey || 'sales'];
export const paths = study.paths;
const href = target=>typeof target==='number'?`#screen-${target+1}`:`#${target}`;
const process = document.createElement('section');
process.id='design-process';
process.className='design-process';
process.innerHTML=`
  <div class="brief">
    <div><small>Design constraint</small><h2>${study.focus}</h2></div>
    <dl class="brief-notes">
      <div><dt>Risk</dt><dd>${study.challenge}</dd></div>
      <div><dt>My approach</dt><dd>${study.scope}</dd></div>
    </dl>
  </div>
  <section id="user-flows" class="role-map">
    <div class="flow-index"><h2>User flows</h2><small>Select a step to open its screen</small></div>
    ${paths.map(([role,goal,description,steps],i)=>`<article>
      <div><small>${role}</small><h3>${goal}</h3></div>
      <ol aria-label="${role} flow">${steps.map(([action,target],j)=>`<li><a href="${href(target)}"><span>${String(j+1).padStart(2,'0')}</span>${action}</a></li>`).join('')}</ol>
    </article>`).join('')}
  </section>
  <div class="decision-title"><small>Interface details</small><h2>${study.title}</h2><p>${study.example}</p></div>
  <div class="decision-grid">${study.details.map(([tag,title,copy,action,target,alt],i)=>`<article>
    <a class="detail-image" href="${href(target)}"><img loading="lazy" src="screens/${study.file}-detail-${i}.webp" alt="${alt}" width="155" height="148"></a>
    <div><small>0${i+1} / ${tag}</small><h3>${title}</h3><p>${copy}</p><a class="text-link" href="${href(target)}">${action} ↗</a></div>
  </article>`).join('')}</div>`;
(document.querySelector('.design-evidence') || board).before(process);
const links = document.querySelector('.story-links,.study-links');
const processLink = links.querySelector('[href="#process"]') || document.createElement('a');
processLink.href='#design-process';
processLink.textContent='Design process ↓';
links.firstElementChild.after(processLink);
processLink.insertAdjacentHTML('afterend','<a href="#user-flows">User flows ↓</a>');
const confirmation = document.querySelector('[data-preview="confirmed"]');
if (confirmation) confirmation.id='confirmation';
