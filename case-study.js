// Each detail links to the relevant state in the project's single working flow.
const studies = {
  snow: {
    file:'snowflake',
    focus:'The shop and the teams share 1 record',
    scope:'The phone handles the timer, stock and transaction history. The physical craft and the quality judgment stay in the classroom. I first mapped the handoffs between the timekeeper, shop host and teams.',
    challenge:'2 hosts can share 1 room. While one serves a queue, the other must run the timer without interrupting a sale. A team should check a payment without asking a host to reopen a spreadsheet.',
    paths:[
      ['Host','Run the round and track every trade','Create a room or join as a second host. Set the rules, check teams, control both timers and review the work before paying.',[['Create room',0],['Pick role',1],['Set rules',2],['Check teams',3],['Run craft timer',4],['Run shop timer',5],['Check stock',6],['Review and pay',7]]],
      ['Player','Keep the team focused on the craft','Enter the room, join a team and follow the host’s timer. Buy supplies, submit photos for review and check awards in the gallery.',[['Join room',8],['Enter code',9],['Join team',10],['Craft',11],['Sell',12],['Buy supplies',13],['Upload photos',17],['Check leaderboard',14],['View gallery',15],['See results',16]]]
    ],
    title:'A correct balance can still hide a pickup',
    example:'A team starts with 10 tokens, pays 2 for paper and earns 5 for a snowflake. The balance of 13 is correct, but it can’t tell the host whether the team has picked up its paper.',
    details:[
      ['Pickup','Paid does not mean collected','A purchase adds a notification to the team shop. The host checks that order when handing over the supplies. The team gets proof of payment and the host sees how many items to hand over.','Open the team shop screen',13,'The team shop shows prices, the balance and supplies.'],
      ['Transfer','Inspect the snowflake before paying','I kept the selected photo visible through confirmation because a team can submit several snowflakes. Paid entries show a check. History pairs each award with its photo and the balance after payment.','Open the transfer screen',7,'The transfer screen shows a selected snowflake, a thumbnail strip and award options.'],
      ['Leaderboard','Keep the team’s rank in view','I pinned the team’s balance and showed how purchases and awards change it. Equal balances share a rank. Players can find another team without switching wallets.','Open the leaderboard screen',14,'The leaderboard shows team standings and the selected team’s rank and balance.']
    ]
  },
  quest: {
    file:'au-quest',
    focus:'Students can open any term directly',
    scope:'Students can always go straight to their academic record. I organized courses by year and term so they can review related subjects together. Experience points (XP) recognize achievement, and avatar rewards are optional.',
    challenge:'A student with a disappointing grade may want to understand it and leave. A forced reward animation or shop would put the game in the way of that goal.',
    paths:[['Student','Find a grade first. Rewards are optional.','Choose the year and term, then compare grades with progress. A student can stop there, return to the record from the profile or spend gems on a look.',[['Pick a year',0],['Compare terms',1],['Check XP',2],['Try on accessories',3],['Review and equip',4]]]],
    title:'Students can compare grades across terms',
    example:'The sample record shows an A− in English 1 and an A in English 2. Seeing both grades gives the student a reason to ask what changed in how they studied, and whether it could help in another course.',
    details:[
      ['Navigation','Show the year beside the chapter','Both terms use the same grade and XP columns, so students can scan down each column. Progress bars separate courses in progress from completed courses.','Open the grades screen',1,'Two terms of course grades share aligned grade and XP columns.'],
      ['Progress','Leave a way out of the game','I put the profile before the wardrobe. A student can check their level, see what they’re wearing and return to the same term without opening the wardrobe or spending gems.','Open the profile screen',2,'The profile shows XP, gems and inventory with a direct return to grades.'],
      ['Rewards','A preview is not a purchase','In this example, glasses cost 100 gems and the sun hat costs 150. The preview shows the balance that would remain. An owned item can be equipped again without a second charge.','Open the wardrobe screen',3,'The wardrobe shows glasses and sun hat choices with the projected gem balance.']
    ]
  },
  tow: {
    file:'toway',
    focus:'Dispatch reassigns a job without a second request',
    scope:'I mapped the service from 3 perspectives. The customer needs a pickup point and an arrival estimate. Dispatch needs to know which jobs are unassigned. The operator needs the vehicle, issue and fee before deciding.',
    challenge:'If a tow operator declines a job, a generic error could prompt the customer to call again. Dispatch might then send 2 trucks to the same pickup.',
    paths:[
      ['Customer','Get help without describing the breakdown twice','Choose the entrance, then follow the same request number through search, assignment and delivery. A confirmed request and a confirmed truck show different messages.',[['Save vehicle',0],['Set pickup',1],['Wait for truck',2],['Track truck',5],['Rate service',6],['View history',7]]],
      ['Dispatcher','Keep a single open job until a truck accepts','Review the request, offer it to an available truck and monitor the assignment. If an operator declines, offer the same job to the next one. After 3 refusals, call a partner garage.',[['Review request',8],['Offer job',3],['Monitor assignment',9]]],
      ['Tow operator','Decide whether to take the job','Check the vehicle, route and fee before committing. After accepting, verify the entrance and vehicle plate at pickup. Confirm the destination before completing the service.',[['Accept or decline',4],['Check pickup',10],['Confirm delivery',11]]]
    ],
    title:'The request number carries the pickup details',
    example:'I followed request #234 through the flow. The request survives a declined offer. When dispatch finds a replacement, only the operator and truck change.',
    details:[
      ['Location','An address can have 2 entrances','I paired a map pin with a named entrance. The pin shows the location and the name makes it easier to check. Customers can correct the pickup point before sending the request.','Open the pickup screen',1,'The pickup screen shows a map pin and a labelled choice of meeting point.'],
      ['Assignment','A declined job returns to dispatch','The operator sees the vehicle, issue, route and fee together. Declining returns the same job to dispatch with the customer’s details, so the customer does not submit again.','Open the job report screen',4,'The operator’s job report shows the vehicle, route and tow fee.'],
      ['Tracking','Truck details lead after acceptance','After a truck accepts, the request status, the operator and the arrival estimate move to the top. The route and fee stay below for reference. The customer no longer needs to decide which service to request.','Open the tracking screen',5,'The tracking screen shows the request status, the operator, the truck number, an 8-minute arrival estimate and the route.']
    ]
  },
  kelapa: {
    file:'kelapa',
    focus:'Product details come before the brand story',
    scope:'For the storefront, I show the finished object first, explain the material beside the price and keep the profit contribution for the receipt. This reverses the path I mapped from collection and production to sale and reinvestment.',
    challenge:'A lamp shopper needs to judge the light, understand the material and check the total. Leading with the recycling process could hide the product. A contribution percentage in the cost breakdown could look like a surcharge.',
    paths:[['Shopper','Browse the collection and check the total','A shopper can save a favorite while browsing, inspect the materials and change each quantity before choosing delivery. The receipt explains what the brand proposes to contribute, and the order stays in a list afterward.',[['Browse',0],['Inspect material',1],['Check bag',2],['Pick delivery',3],['Read receipt',4],['Track orders',5]]]],
    title:'What a shopper should know before checkout',
    example:'I used the lamp to work out the order of information. Before checkout, a shopper should know what creates the pattern of light, what is in the bag and the order total.',
    details:[
      ['Art direction','Show the light, then the shell','The room photo shows the pattern cast by the shade, which a product name can’t convey. I kept the cream surfaces and olive labels quiet so the material stays in focus.','Open the lamp screen',1,'The lamp screen shows patterned pendant lights and a description of the reclaimed coconut material.'],
      ['Shopping bag','Each product gets its own row','Identical items share 1 row with a quantity, because 2 rows can look like an accidental duplicate. Different products get separate rows. At quantity 1, the minus button removes the row.','Open the shopping bag screen',2,'The shopping bag shows a lamp row and a bowl row, each with a unit price and a quantity control.'],
      ['Checkout','Keep delivery out of the item price','The sample items cost IDR 90,000. Switching delivery changes the total from IDR 100,000 to IDR 110,000. The receipt keeps the proposed 5% contribution outside the list of charges.','Open the delivery screen',3,'The delivery screen shows 2 delivery choices, the sample payment card and separate item, delivery and total amounts.']
    ]
  },
};
const board = document.querySelector('#full-flow');
const study = studies[board.dataset.journey];
export const paths = study.paths;
const href = target=>typeof target==='number'?`#screen-${target+1}`:`#${target}`;
const process = document.createElement('section');
process.id='design-process';
process.className='design-process';
process.innerHTML=`
  <div class="brief">
    <div><small>Main decision</small><h2>${study.focus}</h2></div>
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
  <div class="decision-title"><small>Screen details</small><h2>${study.title}</h2><p>${study.example}</p></div>
  <div class="decision-grid">${study.details.map(([tag,title,copy,action,target,alt],i)=>`<article>
    <a class="detail-image" href="${href(target)}"><img loading="lazy" src="screens/${study.file}-detail-${i}.webp" alt="${alt}" width="155" height="148"></a>
    <div><small>0${i+1} / ${tag}</small><h3>${title}</h3><p>${copy}</p><a class="text-link" href="${href(target)}">${action} ↗</a></div>
  </article>`).join('')}</div>`;
document.querySelector('.design-evidence').after(process);
