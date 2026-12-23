// The original photo and illustrated samples stand in for classroom submissions.
const original='screens/paper-flake.webp';
function sample(i) {
  if(!i)return original;
  const colors=['#407d9c','#907396','#497e78','#5672a3','#8a695f','#476979','#7965a2'];
  const arms=5+i%4;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="${colors[i-1]}"/>
    <g transform="translate(200 150)" fill="white" stroke="white" stroke-width="${7+i}" stroke-linejoin="round">
      ${Array.from({length:arms},(_,j)=>`<g transform="rotate(${360*j/arms})">
        <path d="M0 0V-120M-26 -106L0 -80L26 -106M-32 -79L0 -47L32 -79" fill="none"/>
        <path d="M0 -40L-13 -22L0 0L13 -22Z"/>
        ${i%2?'<circle cy="-120" r="7"/>':'<path d="M0 -129L-8 -116L0 -105L8 -116Z"/>'}
      </g>`).join('')}
    </g></svg>`;
  return 'data:image/svg+xml,'+encodeURIComponent(svg);
}
const samples=Array.from({length:8},(_,i)=>sample(i));
export function initAlbum(order,count=0) {
  order.photos=Array.from({length:count},(_,i)=>({src:samples[i],award:i?0:order.paid}));
  order.events=[];
  if(order.spent)record(order,'Supplies',-order.spent);
  if(order.spent&&order.collected)record(order,'Pickup confirmed',0);
  if(order.paid)record(order,'Snowflake 01',order.paid,0);
  return order;
}
export function record(order,label,delta,index) {
  order.events.push({label,delta,index});
}
export const pendingPhotos=order=>order?.photos.filter(photo=>!photo.award).length||0;
export function selectedPhoto(order,index) {
  if(order.photos[index])return index;
  return Math.max(0,order.photos.findIndex(p=>!p.award));
}
export const picture=(photo,index)=>`<img src="${photo.src}" alt="Snowflake ${index+1}">`;
export function strip(order,index) {
  if(order.photos.length<2)return '';
  return `<div class="snow-strip" aria-label="Snowflake submissions">${order.photos.map((photo,i)=>
    `<button data-snow="slide:${i}" aria-pressed="${index===i}" aria-label="Snowflake ${i+1} of ${order.photos.length}, ${photo.award?'awarded':'awaiting review'}">${picture(photo,i)}${photo.award?'<span>✓</span>':''}</button>`).join('')}</div>`;
}
export function ledger(s,id,order) {
  const rounds=[...s.archive,{round:s.round,budget:s.budget,orders:s.orders}];
  return `<div class="ledger-head">Team ${String(id).padStart(2,'0')}<b>${s.budget+order.paid-order.spent} tokens</b></div>
    <div class="snow-ledger" tabindex="0" aria-label="Transactions, newest first">${rounds.reverse().map(({round,budget,orders})=>{
      const o=orders[id];
      if(!o)return '';
      let total=budget;
      const entries=[{label:'Starting balance',delta:0},...o.events];
      return `<b>Round ${round}</b>`+entries.map(({label,delta,index})=>{
        total+=delta;
        const photo=o.photos[index];
        return `<div>${photo?picture(photo,index):''}<span>${label}<small>Balance: ${total}</small></span><b class="${delta>0?'credit':''}">${delta>0?'+'+delta:delta<0?'−'+Math.abs(delta):'✓'}</b></div>`;
      }).reverse().join('');
    }).join('')}</div>`;
}
