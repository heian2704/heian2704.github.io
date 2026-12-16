// Each detail links to the relevant state in the project's single working flow.
const studies = {
  snow: {
    file:'snowflake',
    question:'What belongs on the phone?',
    context:'A student host was calling time, selling paper and recording payments in Excel. Teams of five or six were trying to fold snowflakes while keeping track of paper money. A missing bill could turn a craft exercise into a dispute about the score.',
    scope:'I mapped the handoffs between the timekeeper, shop host and teams. I kept the physical craft and the quality judgment in the room. The phone handles the clock, stock and transaction history.',
    map:[['Host','Set rules',0],['Team','Buy supplies',2],['Shop host','Check pickup',4],['Player','Craft & sell',5],['Host','Settle the score',7]],
    title:'Follow one sheet of paper.',
    example:'A team starts with 10 tokens, spends 2 on paper and earns 5 for its snowflake. The number that matters is 13, but the interface needs to explain how the team got there.',
    details:[
      ['Pickup','Paid doesn’t mean collected.','The team needs proof of payment while the host needs a quantity. I separated the wallet deduction from the physical pickup and put the same team number on both sides.','Try the receipt',3,'Pickup ticket with one sheet, the two-token debit and remaining balance'],
      ['Transfer','Inspect before paying.','A photo invites a closer look. Using it to trigger payment risks an accidental transfer. The host chooses 1, 3 or 5 tokens, checks the resulting balance and approves separately.','Change the award',7,'Award options with the balance before and after transfer'],
      ['Results','Make the score auditable.','A large podium gave the winners space but pushed other teams out of view. Compact rows leave room for the purchase and sale that explain the selected team’s score.','Check the ledger',9,'Team standings and the arithmetic behind a thirteen-token score']
    ]
  },
  quest: {
    file:'au-quest',
    question:'How can a grade report help students plan their next term?',
    context:'A final grade tells a student how one course ended. It can be harder to see where they’ve improved or where they might need help. During a two-day university hackathon, we explored whether making progress more visible could motivate students to keep working toward better results.',
    scope:'I organized courses by year and term so students could review related subjects together. I used experience points to recognize achievement and kept avatar rewards optional. Students could always go straight to their academic record.',
    map:[['Home','Pick a year',0],['Chapter','Read grades',1],['Profile','Check XP',2],['Wardrobe','Preview items',3],['Profile','See the result',4]],
    title:'Keep the transcript readable.',
    example:'In the sample record, a student earned an A− in English 1 and an A in English 2. Seeing both grades gives the student a reason to reflect: what changed in the way I studied, and could it help in another course?',
    details:[
      ['Navigation','A year is easier to recall than a chapter.','I paired each chapter with its year and put both terms one tap away. Each course has its own row. A result worth 45 XP is shown as A; the six unfinished courses show progress instead.','Switch terms',1,'Year and term selectors above course names, grades and XP'],
      ['Progress','Leave a way out of the game.','I put the profile before the wardrobe. A student can check their level, see what they own and return to the same term without opening the store or spending anything.','Inspect the profile',2,'XP, gems and inventory with a direct return to grades'],
      ['Rewards','Preview is different from purchase.','Glasses cost 100 gems and the hat costs 150 in this example. The preview shows the balance that would remain. Once owned, an item can be equipped again without a second charge.','Try the wardrobe',3,'Glasses and hat choices with the projected gem balance']
    ]
  },
  tow: {
    file:'toway',
    question:'Who owns the next step?',
    context:'A driver stranded on a Thai road may have to repeat the same breakdown details to several hotlines. A request can be received long before a truck accepts it. The gap between those events is where uncertainty builds.',
    scope:'I mapped the service from three perspectives. The customer needs a pickup point and an arrival estimate. Dispatch needs to know which jobs are unassigned. The operator needs the vehicle, issue and fee before deciding.',
    map:[['Customer','Confirm vehicle',0],['Customer','Send pickup',1],['Dispatch','Offer job',3],['Operator','Decide',4],['Customer','Track & rate',5]],
    title:'One request, three perspectives.',
    example:'I used service #234 as the thread through the flow. The request survives a declined offer. Only the driver and truck change when dispatch finds a replacement.',
    details:[
      ['Location','An address can have two entrances.','A pin makes the location visible. Naming the gate makes it easier to check. I paired the two so customers can correct the meeting point before sending the job.','Move the pin',1,'Map and named pickup choices on Sukhumvit Road'],
      ['Assignment','Make a refusal recoverable.','The operator sees the vehicle, issue, route and fee together. Declining returns the same job to dispatch. Keeping the customer’s details avoids a second submission.','Decline the first offer',4,'Operator report showing the car, route and tow fee'],
      ['Tracking','Change the emphasis after acceptance.','The customer no longer needs to decide which service to request. The arrival estimate, driver and truck plate move to the top, with the gate and fee below for reference.','Find the truck',5,'Truck plate, eight-minute arrival estimate and selected entrance']
    ]
  },
  kelapa: {
    file:'kelapa',
    question:'Would you buy it for your home?',
    context:'The starting point was a discarded coconut shell. The shopping challenge was to make the finished object desirable while giving the environmental promise enough detail to be credible.',
    scope:'I mapped the path from collection and production to sale and reinvestment. For the storefront, I reversed the order: show the finished object first, explain the material beside the price and reserve the profit contribution for the receipt.',
    map:[['Browse','Choose an object',0],['Product','Inspect material',1],['Bag','Check quantity',2],['Checkout','Pick delivery',3],['Receipt','Read the pledge',4]],
    title:'Make the purchase easy to explain.',
    example:'I used the lamp to test the information order. Before checkout, a shopper should know what creates the pattern of light, how many lamps are in the bag and what the final order will cost.',
    details:[
      ['Art direction','Show the light, then the shell.','The room photo shows a quality a product name can’t convey: the pattern cast by the shade. I kept the cream surfaces and olive labels quiet so the material stays in focus.','Inspect the lamp',1,'Patterned pendant lights and reclaimed coconut material description'],
      ['Shopping bag','Two rows or two lamps?','Two identical line items can look like an accidental duplicate. I combined them into one adjustable row so a shopper can check the quantity and subtotal in the same place.','Change quantity',2,'Single lamp quantity control and itemized subtotal'],
      ['Checkout','Keep delivery out of the item price.','One lamp costs IDR 50,000. Switching delivery changes the total from IDR 60,000 to IDR 70,000. The receipt explains the 5% profit pledge separately so it can’t be mistaken for another charge.','Compare totals',3,'Delivery choices and the separate item, shipping and total amounts']
    ]
  },
  sales: {
    file:'book',
    question:'Where does interest become a meeting?',
    context:'A click on a strategy call button can mean curiosity. It doesn’t tell us whether someone found a suitable time, confirmed a booking or attended. I separated those decisions before comparing designs.',
    scope:'I worked across interface design, implementation and analytics. I linked the pricing version a visitor saw to booking events, excluded internal testing and used a separate Storybook prototype to explore the next task: setting up a first campaign.',
    map:[['Discovery','Find an answer','discovery'],['Evaluation','Compare plans','pricing'],['Booking','Choose a time','booking'],['Measurement','Exclude QA','tracking'],['Activation','Set up a campaign','onboarding']],
    title:'What should count as success?',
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
const href = target=>typeof target==='number'?`#screen-${target+1}`:`#${target}`;
const process = document.createElement('section');
process.id='design-process';
process.className='design-process';
process.innerHTML=`
  <div class="brief">
    <div><small>01 / Design brief</small><h2>${study.question}</h2></div>
    <div><p>${study.context}</p><p>${study.scope}</p></div>
  </div>
  <small>02 / Journey map · Select a stage</small>
  <ol class="stage-map">${study.map.map(([role,action,target],i)=>`<li><a href="${href(target)}"><small>0${i+1} / ${role}</small><strong>${action} ↗</strong></a></li>`).join('')}</ol>
  <div class="decision-title"><small>03 / Interface decisions</small><h2>${study.title}</h2><p>${study.example}</p></div>
  <div class="decision-grid">${study.details.map(([tag,title,copy,action,target,alt],i)=>`<article>
    <a class="detail-image" href="${href(target)}"><img loading="lazy" src="screens/${study.file}-detail-${i}.webp" alt="${alt}" width="155" height="148"></a>
    <div><small>0${i+1} / ${tag}</small><h3>${title}</h3><p>${copy}</p><a class="text-link" href="${href(target)}">${action} ↗</a></div>
  </article>`).join('')}</div>`;
board.before(process);
const links = document.querySelector('.story-links,.study-links');
const processLink = links.querySelector('[href="#process"]') || document.createElement('a');
processLink.href='#design-process';
processLink.textContent='Design process ↓';
links.firstElementChild.after(processLink);
const confirmation = document.querySelector('[data-preview="confirmed"]');
if (confirmation) confirmation.id='confirmation';
