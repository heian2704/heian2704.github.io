import { mountConcept } from './concepts.js';

// Each action references a point (percent of screen width and height) on a Figma frame.
const journeys = {
  snow: [
    ['shop', 'Host', 'Open the shop', 'A host serving several teams needs to check balances without opening every account. Select Team 01 to switch to the player’s view.', 'Choose Team 01', 25, 49],
    ['trade', 'Player', 'Buy the paper', 'Check the price against the team balance, then buy a sheet. The team collects the real paper at the booth.', 'Buy paper', 55, 46],
    ['craft', 'Player', 'Make a snowflake', 'The clock stays visible while students cut and fold. They can put the phone down until the round changes.', 'Finish crafting', 50, 24],
    ['sell', 'Player', 'The shop reopens', 'The storefront replaces the snowman. The instruction below the timer makes the change clear even without color.', 'Open the shop', 93, 11],
    ['trade', 'Player', 'Submit the work', 'The finished snowflake sits above the submit button so the team can check the photo before sending it.', 'Send snowflake', 50, 85],
    ['team', 'Host', 'Check the trade', 'The host can cross-check the submitted work against the team’s transactions before closing the round.', 'See final standings', 50, 39],
    ['podium', 'Results', 'Find your team', 'The top three get a full row each. Compact cards let the rest of the class find their own score quickly.', 'Play again', 50, 94]
  ],
  quest: [
    ['home', 'Student', 'Open a result', 'A student returning after grades are posted can go straight to the completed chapter from notifications.', 'Open Chapter 1', 47, 76],
    ['normal', 'Chapter 1 · Normal', 'Review both terms in 2022', 'Each course has a progress bar and earned XP. English 1 earned 40 XP, while Cloud Computing earned 45 XP.', 'Open Chapter 2', 50, 9],
    ['hard', 'Chapter 2 · Hard', 'Review both terms in 2023', 'The first term shows earned XP. The second term shows progress without final grades. Open the profile to see the character and inventory.', 'View profile', 6, 9],
    ['profile', 'Student', 'Separate XP from items', 'The level bar records academic progress. The inventory below holds items students can change without losing experience.', 'Edit avatar', 92, 10],
    ['avatar', 'Wardrobe', 'Pick an accessory', 'The wardrobe shows prices in gems. This sample lets you preview an item without changing the student’s record.', 'Try glasses', 13, 79, ['Try hat', 35, 79]]
  ],
  tow: [
    ['vehicle', 'Customer', 'Confirm the vehicle', 'A photo and license plate help the customer catch a wrong vehicle before the operator sends a truck.', 'Save vehicle', 74, 96],
    ['request', 'Customer', 'Check the pickup', 'Both addresses and the issue stay visible with the map. The customer can review the entire request before sending it.', 'Request tow', 50, 95],
    ['report', 'Operator', 'Decide on the job', 'Switch to the operator’s side. The same route now appears with vehicle details, distance and fee so the operator can decide whether to accept.', 'Accept job', 70, 88],
    ['tracking', 'Customer', 'Track the truck', 'Back with the customer, the map now answers a different question: who is coming and when? The operator and contact options stay together.', 'Simulate arrival', 60, 47],
    ['feedback', 'Customer', 'Rate the service', 'The service ID and driver stay attached to the review. Choose a star rating for this demo.', 'Submit rating', 50, 91],
    ['history', 'Completed', 'Find the record', 'The completed job keeps its service ID, route and price together. A customer following up later can identify the right trip.', 'Start another trip', 9, 8]
  ],
  kelapa: [
    ['browse', 'Collection', 'Find a coconut lamp', 'I led with finished objects. A shopper looking for lighting can recognize a lamp before learning where the material came from.', 'View coconut lamp', 27, 52],
    ['lamp', 'Product', 'Look at the material', 'The room photo shows the light pattern. The material strip below it explains how the shell became a shade. The price stays next to Buy.', 'Buy lamp', 85, 94],
    ['cart', 'Cart', 'Keep one lamp', 'Two lamps are in the sample cart. Remove the extra one before reviewing delivery and payment.', 'Remove duplicate', 88, 37],
    ['delivery', 'Checkout', 'Check the total', 'The item costs IDR 50,000. Delivery adds IDR 10,000. Showing the breakdown before the last tap makes the total easy to verify.', 'Place demo order', 50, 94]
  ]
};

const player = document.querySelector('.player');
const steps = journeys[player.dataset.journey];
player.innerHTML = `
  <div class="device-stage">
    <div class="device">
      <img alt="">
      <div class="interaction"></div>
      <button class="spot" type="button"></button>
    </div>
  </div>
  <div class="guide">
    <small>Interactive prototype · Figma</small>
    <div class="timeline"></div>
    <div aria-live="polite" aria-atomic="true">
      <small class="position"></small>
      <h2></h2><p></p>
    </div>
    <div class="journey-actions">
      <button class="previous" aria-label="Previous screen">←</button>
      <button class="advance button"></button>
    </div>
    <div class="guide-footer">Tap a marker or use the arrows. Sample data.</div>
  </div>`;
const get = selector => player.querySelector(selector);
const spot = get('.spot');
const interaction = get('.interaction');
let current = 0;
let stars = 5;
const tabs = steps.map(([file, ,title], index) => {
  const tab = document.createElement('button');
  tab.setAttribute('aria-label', `Step ${index + 1}: ${title}`);
  tab.onclick = () => show(index);
  get('.timeline').append(tab);
  return tab;
});

function mark(button, label, x, y) {
  button.style.left = `${x}%`;
  button.style.top = `${y}%`;
  button.setAttribute('aria-label', label);
}

function show(index) {
  current = index;
  const [file, role, title, description, action, x, y, alternative] = steps[index];
  get('img').src = `screens/${file}.webp`;
  get('img').alt = `${role}: ${title}`;
  get('.position').textContent = `${index + 1} / ${steps.length} · ${role}`;
  get('h2').textContent = title;
  get('p').textContent = description;
  get('.previous').disabled = index === 0;
  get('.advance').textContent = `${action} →`;
  tabs.forEach((tab, i) => tab.setAttribute('aria-current', i === index ? 'step' : 'false'));
  interaction.replaceChildren();
  spot.hidden = false;
  mark(spot, action, x, y);
  if (alternative) {
    const other = document.createElement('button');
    other.className = 'spot';
    mark(other, ...alternative);
    other.onclick = () => finish('Hat');
    interaction.append(other);
  }
  if (file === 'feedback') {
    const rating = document.createElement('div');
    rating.className = 'rating';
    for (let i = 1; i <= 5; i++) {
      const star = document.createElement('button');
      star.textContent = '★';
      star.setAttribute('aria-label', `${i} out of 5`);
      star.onclick = () => {
        stars = i;
        [...rating.children].forEach((button, j) => {
          button.classList.toggle('gold', j < stars);
          button.setAttribute('aria-pressed', j + 1 === stars);
        });
      };
      rating.append(star);
    }
    interaction.append(rating);
    rating.children[stars - 1].click();
  }
  if (file === 'history') get('p').textContent += ` Sample rating: ${stars}/5.`;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    get('img').animate([{opacity:.4, transform:'translateX(6%)'}, {opacity:1, transform:'none'}], {duration:230});
}

function finish(item) {
  interaction.innerHTML = `<div class="receipt"><small>Demo complete</small><strong></strong><span></span><button class="button">Restart ↻</button></div>`;
  get('.receipt strong').textContent = item ? `${item} selected` : 'Order placed';
  get('.receipt span').textContent = item ? 'Your course progress stays the same.' : '1 coconut lamp · IDR 60,000 including delivery. No payment was taken.';
  get('.receipt button').onclick = () => show(0);
  spot.hidden = true;
  get('.advance').textContent = 'Restart ↻';
  get('.receipt button').focus({preventScroll:true});
}
function next() {
  const file = steps[current][0];
  if (spot.hidden) return show(0);
  if (file === 'avatar') return finish('Glasses');
  if (file === 'delivery') return finish();
  show((current + 1) % steps.length);
}
spot.onclick = get('.advance').onclick = next;
get('.previous').onclick = () => show(Math.max(0, current - 1));
player.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') next();
  if (event.key === 'ArrowLeft') get('.previous').click();
});
show(0);
const gallery = document.createElement('section');
gallery.id = 'originals';
gallery.className = 'original-board';
gallery.innerHTML = `<small>Original Figma · ${steps.length} steps</small>
  <h2>Original screens</h2><p>Select any screen to open that step in the guided walkthrough.</p>
  <div class="original-grid">${steps.map(([file,role,title],i)=>`
    <a href="#demo" data-original="${i}"><img loading="lazy" src="screens/${file}.webp" alt="${role}: ${title}">
      <small>0${i+1} / ${role}</small>${title} ↗</a>`).join('')}</div>`;
document.querySelector('.review').after(gallery);
document.querySelectorAll('.chapter figure img').forEach((img,i)=>{
  const link = document.createElement('a');
  link.href = '#demo';
  link.dataset.screen = i;
  img.before(link);
  link.append(img);
});
mountConcept(player);
// The browser may resolve the bookmark before this module inserts the galleries.
if (['#full-flow','#originals','#walkthrough','#process','#demo'].includes(location.hash)) {
  const bookmark = location.hash;
  document.fonts.ready.then(()=>{
    if (location.hash === bookmark) document.querySelector(bookmark).scrollIntoView({behavior:'instant'});
  });
}
document.querySelectorAll('[data-original]').forEach(link => {
  link.onclick = event => {
    event.preventDefault();
    const switcher = document.getElementById('walkthrough');
    switcher.lastElementChild.click();
    const index = Number(link.dataset.original);
    show(index);
    tabs[index].focus({preventScroll:true});
    switcher.scrollIntoView({block:'start'});
  };
});
