const get = id => document.getElementById(id);
const rounds = [
  [
    ['Full form', 'How many visitors complete the form when every field is required?', [0,1,2]],
    ['Email only', 'Does showing a single field help people reach the calendar?', [0]],
    ['Optional details', 'Does a longer form still feel like work when only email is required?', [0,1,2], true]
  ],
  [
    ['Email only', 'The shortest form is the comparison point for attendance and bookings.', [0]],
    ['Email + phone', 'Does asking for a phone number improve attendance enough to justify the extra step?', [0,2]],
    ['Full form', 'Compare the original requirements against both shorter forms.', [0,1,2]]
  ]
];
const sample = [['Work email','alex@example.com'],['Name','Alex Chen'],['Phone','+1 202 555 0142']];
const layouts = {
  multi:'Compare days side by side without switching views.',
  panel:'Pick one day. A shortcut offers the next available day when choices are limited.',
  soon:'Show the first available time above a chronological list.',
  control:'Choose a date, then pick a time from the original grid.'
};
const days = ['Mon 8','Tue 9','Wed 10'];
const slots = [['09:30','14:00'],['10:00','11:30','15:00'],['09:00','13:30','16:00']];
let variant = 1;
let day = 0;
let selected = '';

function clearBooking() {
  selected = '';
  get('intake').hidden = false;
  get('confirmed').hidden = true;
  get('confirm').textContent = 'Confirm sample booking';
  get('confirm').disabled = true;
  get('selection').textContent = 'Select a time to continue.';
}
function showForm() {
  const options = rounds[get('round').value];
  const [,question,fields,optional] = options[variant];
  get('forms').innerHTML = options.map(([name],i)=>`<button data-variant="${i}" aria-pressed="${i===variant}">${'ABC'[i]} · ${name}</button>`).join('');
  get('fields').innerHTML = fields.map(i=>{
    const required = !optional || i===0;
    return `<div><label>${sample[i][0]}${required?' *':' (optional)'}<input type="${['email','text','tel'][i]}" autocomplete="off" ${required?'required':''} ${i===2?'pattern="[+]?[0-9 ]{7,20}"':''} value="${required?sample[i][1]:''}" placeholder="${sample[i][1]}"></label></div>`;
  }).join('');
  get('hypothesis').textContent = question;
  clearBooking();
  showDates();
}
function validateBooking() {
  const invalid = [...get('fields').querySelectorAll('input')].find(input=>!input.validity.valid || (input.required && !input.value.trim()));
  get('selection').textContent = invalid ? `Check ${invalid.closest('label').textContent.replace(' *','').toLowerCase()}.` : selected ? `Selected: ${selected}` : 'Select a time to continue.';
  get('confirm').disabled = !!invalid || !selected;
}
get('fields').oninput = validateBooking;
function times(i) {
  return slots[i].map(time=>`<button data-slot="${days[i]} · ${time}" aria-label="${days[i]} at ${time}">${time}</button>`).join('');
}
function showDates() {
  const type = get('layout').value;
  get('rationale').textContent = layouts[type];
  const calendar = get('dates');
  calendar.className = type;
  if (type === 'multi' || type === 'soon') {
    const first = type === 'soon' ? `<button class="soonest" data-slot="Mon 8 · 09:30">First opening · Mon 8, 09:30</button>` : '';
    calendar.innerHTML = first + days.map((name,i)=>`<div><b>${name}</b>${times(i)}</div>`).join('');
  } else {
    const shortcut = type === 'panel' && day === 0 ? '<button class="more" data-day="1">Only 2 times · See Tuesday →</button>' : '';
    calendar.innerHTML = `<div>${days.map((name,i)=>`<button data-day="${i}" aria-pressed="${day===i}">${name}</button>`).join('')}</div><div>${times(day)}</div>${shortcut}`;
  }
  calendar.querySelectorAll('[data-slot]').forEach(btn=>btn.setAttribute('aria-pressed','false'));
}
get('round').onchange = () => { variant = 0; showForm(); };
get('forms').onclick = event => {
  const i = event.target.dataset.variant;
  if (i === undefined) return;
  variant = Number(i);
  showForm();
  get('forms').children[variant].focus({preventScroll:true});
};
get('layout').onchange = () => { day = 0; clearBooking(); showDates(); };
get('dates').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.day !== undefined) {
    day = Number(button.dataset.day);
    clearBooking();
    showDates();
    get('dates').querySelector(`[data-day="${day}"]`).focus({preventScroll:true});
    return;
  }
  selected = button.dataset.slot;
  get('dates').querySelectorAll('[data-slot]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.slot === selected));
  validateBooking();
};
get('confirm').onclick = () => {
  if (!get('confirmed').hidden) {
    clearBooking();
    showDates();
    get('dates').querySelector('button').focus();
    return;
  }
  if (!selected) return;
  get('confirmed').querySelector('p').textContent = `${selected} · Bangkok time. Sample only.`;
  get('intake').hidden = true;
  get('confirmed').hidden = false;
  get('confirm').textContent = 'Choose another time';
};
showForm();
document.querySelectorAll('[data-preview]').forEach(button=>button.onclick=()=>{
  const preview = button.dataset.preview;
  day = 0;
  get('round').value = '0';
  variant = preview==='form' ? 0 : 1;
  get('layout').value = preview in layouts ? preview : 'multi';
  showForm();
  if (preview!=='form') get('dates').querySelector('[data-slot]').click();
  if (preview==='confirmed') get('confirm').click();
  const target = preview==='form' ? get('fields').querySelector('input') : get('confirm');
  target.focus({preventScroll:true});
  document.querySelector('.booking-window').scrollIntoView({block:'center'});
});

// This example never inspects the browser or sends analytics.
const detections = get('detections');
const initial = detections.innerHTML;
let staff = 0;
let visitors = 0;
function counts(message) {
  get('opens').textContent = staff + visitors;
  get('excluded').textContent = staff;
  get('recorded').textContent = visitors;
  get('test-status').textContent = message;
}
get('visit-staff').onclick = () => {
  staff++;
  detections.insertAdjacentHTML('afterbegin','<li>sales-mind.ai <span>Firefox · Just now</span></li>');
  if (detections.children.length > 3) detections.lastElementChild.remove();
  counts('Staff: the form opened. No analytics event was recorded.');
};
get('visit-public').onclick = () => {
  visitors++;
  counts('Visitor: one form open was recorded in this simulation.');
};
get('clear-list').onclick = () => {
  detections.replaceChildren();
  counts('Detection history cleared. The staff signal is still active.');
};
get('reset-test').onclick = () => {
  staff = visitors = 0;
  detections.innerHTML = initial;
  counts('Try a staff visit first.');
};
