// Each detail links to the relevant state in the project's single working flow.
const studies = {
  snow: {
    file:'snowflake',
    focus:'A shared record for the shop and the teams',
    scope:'I mapped the handoffs between the timekeeper, shop host and teams. I kept the physical craft and the quality judgment in the room. The phone handles the clock, stock and transaction history.',
    challenge:'Two hosts can share one room. While one handles a queue, the other needs to run the clock without interrupting a sale. A team should be able to check a payment without asking either host to reopen a spreadsheet.',
    paths:[
      ['Host','Run the round without losing track of a trade.','Create a room or join as a second host. Set the rules, check teams, control both timers and review the work before paying.',[['Create room',0],['Pick role',1],['Settings',2],['Team list',3],['Craft timer',4],['Shop timer',5],['Shop',6],['Transfer',7]]],
      ['Player','Keep the team focused on the craft.','Enter the room, join a team and follow the host’s clock. Buy supplies, submit photos for review and check awards in the gallery.',[['Join room',8],['Enter code',9],['Join team',10],['Craft',11],['Sell',12],['Team shop',13],['Upload photos',17],['Rankings',14],['Gallery',15],['Results',16]]]
    ],
    title:'The cost of one sheet of paper',
    example:'A team starts with 10 tokens, spends 2 on paper and earns 5 for its snowflake. The number that matters is 13, but the interface needs to explain how the team got there.',
    details:[
      ['Pickup','Paid doesn’t mean collected.','The team needs proof of payment while the host needs a quantity. A purchase adds a notification to the player’s shop. The host checks that order when handing over the supplies.','Try the shop',13,'Player shop with prices, balance and supplies'],
      ['Transfer','Inspect before paying.','A team can submit several snowflakes. I kept the selected photo visible through confirmation and marked paid entries with a check. History pairs each award with its photo and the balance after payment.','Open team transfer',7,'A selected snowflake, thumbnail strip and award options'],
      ['Results','Keep the team’s rank in view.','I pinned the team’s balance and showed how purchases and awards change it. Equal balances share a rank. Players can find another team without switching wallets.','Check the rankings',14,'Team standings and the selected team’s rank and balance']
    ]
  },
  quest: {
    file:'au-quest',
    focus:'Direct access to every term',
    scope:'I organized courses by year and term so students could review related subjects together. I used experience points to recognize achievement and kept avatar rewards optional. Students could always go straight to their academic record.',
    challenge:'A student who just received a disappointing grade might want to understand it and leave. Forcing them through a reward animation or a shop would put the game in the way of their academic goal.',
    paths:[['Student','Find a result first. Explore rewards by choice.','Choose the year and term, then compare grades with progress. A student can stop there, revisit the record from their profile or spend gems on a look.',[['Pick a year',0],['Compare terms',1],['Check XP',2],['Try on accessories',3],['Review and equip',4]]]],
    title:'Comparing results across terms',
    example:'In the sample record, a student earned an A− in English 1 and an A in English 2. Seeing both grades gives the student a reason to reflect: what changed in the way I studied, and could it help in another course?',
    details:[
      ['Navigation','A year is easier to recall than a chapter.','I paired each chapter with a year. Both terms use the same grade and XP columns, so students can scan the results vertically. Progress bars mark courses still in progress.','Switch years',1,'Two terms of course grades with aligned grade and XP columns'],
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
