/* Where you live, moving, and what you owe for it every Sunday. Prices are in data/homes.js. */
const myHome=()=>S.home||'boarding';
const homeAt=()=>HOMES[myHome()].at;
const owns=h=>!!(S.owned||{})[h];
const homeRank=h=>Object.keys(HOMES).indexOf(h);

/* A week's rent. The boarding house goes up by a set amount each year, everything else with
   other prices. A place of your own has none. */
const rentFor=(h,board)=>owns(h)||HOMES[h].buy?0
  :h==='boarding'?HOMES.boarding[board?'board':'week']+TUNING.economy.rentRise*today().years
  :todays(HOMES[h].week);
/* MORTGAGES. S.loans[home]: {owed, week, rate}: what's left of the price, the weekly payment, and
   a week's interest as a share of what's owed. A payment covers the interest first; the rest
   comes off what you owe. Paying extra at the bank all comes off what you owe. */
const WEEKS_A_YEAR=52;
const newLoan=b=>{const owed=todays(b.price)-todays(b.down),week=todays(b.week);return {owed:cents(owed),week,rate:b.rate?b.rate/WEEKS_A_YEAR:week/owed}};
const loans=()=>Object.values(S.loans||{});
const interestOn=l=>l.owed*l.rate;
const paymentOn=l=>cents(Math.min(l.week,l.owed+interestOn(l)));
const rentAmt=()=>cents(rentFor(myHome(),S.board)+loans().reduce((a,l)=>a+paymentOn(l),0));
function payDown(h,n){
  const l=S.loans[h];l.owed=Math.max(0,cents(l.owed-n));
  if(l.owed<HALF_CENT){delete S.loans[h];toast(`Nothing left to pay. The ${HOMES[h].n} is yours, free and clear.`)}
}

/* Every change of home or meals waits until Sunday's rent is paid, so you can't switch mid-week.
   S.moving: {home, board, loan} */
const settled=()=>({home:myHome(),board:S.board});
const nextHome=()=>S.moving||settled();
function plan(home,board=false,loan=null){
  const now=settled();
  if(home===now.home&&board===now.board&&!loan)delete S.moving;else S.moving={home,board,loan};
}
function moveIn(){
  const m=S.moving;if(!m)return;
  const was=settled();delete S.moving;S.home=m.home;S.board=m.board;
  if(m.loan){(S.owned=S.owned||{})[m.home]=true;(S.loans=S.loans||{})[m.home]=m.loan}
  toast(m.home!==was.home?`You’ve moved to ${owns(m.home)?'your own':'the'} ${HOMES[m.home].n}.`:S.board?'The landlady will feed you from now on.':'You buy your own food from now on.');
}

/* Due every Sunday for the week gone by, and paid by you at home. What's unpaid adds up; two
   Sunday nights in a row still owing and you're out. */
function chargeRent(){
  S.rentDue=cents(S.rentDue+rentAmt());S.dueOn=S.dueOn||{};   // dueOn: how much of what's due comes off each mortgage, once it's paid
  for(const h in S.loans||{}){const l=S.loans[h];S.dueOn[h]=(S.dueOn[h]||0)+paymentOn(l)-interestOn(l)}
  if(S.rentDue>0)toast(`${owns(myHome())?'Your payment':'Rent'} is due today: ${fmt(S.rentDue)}.`);
  else{S.missedRent=0;moveIn()}
}
function payRent(){
  toast(`Paid. ${fmt(S.rentDue)}.`);S.rentDue=0;S.missedRent=0;
  for(const h in S.dueOn||{})if((S.loans||{})[h])payDown(h,S.dueOn[h]);
  S.dueOn={};
  moveIn();
}

/* FURNITURE. A boarding house room comes furnished. Every step up from there needs one more set,
   bought once: S.furniture is how many you own. The store sells them in order. You can move in empty,
   but the home you're in has to be furnished before you can take a better one (designer). */
const setsOwned=()=>S.furniture||0;
/* The sets in the store, in order: {H, needs, buy}. needs is empty for one you own. */
const furnitureSets=()=>Object.values(HOMES).filter(H=>H.furniture).map((H,i)=>({H,
  needs:i<setsOwned()?null:{open:'store',earlier_sets:i,savings:todays(H.furniture.price)},
  buy:()=>{S.furniture=i+1;toast(`Bought: furniture for the ${H.n}.`)}}));
function furnitureShop(){
  const sets=furnitureSets().map(x=>({...x,check:x.needs&&circumstanceCheck(x.needs)}));
  openOv(`<h2>Furniture</h2><p class="muted">You have ${fmt(worth())}, with the bank.</p>
  <div class="acts">${sets.map(({H,needs,check},i)=>`<button class="act" data-i="${i}" ${check&&check.pass?'':'disabled'}>For the ${H.n} · ${needs?fmt(todays(H.furniture.price)):'yours'}<small>${firstUp(H.furniture.n)}${needs&&!check.pass?`<br>${check.why}`:''}</small></button>`).join('')}<button class="act" id="cl">Back</button></div>`);
  $('#ovc').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const x=sets[+b.dataset.i];attempt(x.needs,{pass:()=>{x.buy();furnitureShop()}})});
  $('#cl').onclick=()=>openLoc('store');
}

/* COAL. S.coal is counted in nights for a boarding house room. A bigger home burns more. */
const coalUse=()=>HOMES[myHome()].coal;
const coalNights=()=>Math.floor(S.coal/coalUse()+.001);
const buyCoal=nights=>{S.coal=cents(S.coal+nights*coalUse())};
const burnCoal=()=>{S.coal=cents(S.coal-coalUse())};

/* THE ADS. Each home's listing: what it has, what else you'd need, and the ways to take it. A place
   shows one button per home; it never lights the map up. */
const firstUp=t=>t[0].toUpperCase()+t.slice(1);
const askingPrice=h=>{const H=HOMES[h];return owns(h)?'Yours':H.buy?`For sale · ${H.buy.map(b=>fmt(todays(b.price))).join(' or ')}`:`To let · ${fmt(rentFor(h))} a week`};
function homeOffers(id,add){
  for(const h in HOMES)if(HOMES[h].at===id)
    add(h===myHome()?'What your home has':`${firstUp(HOMES[h].n)}: read the ad`,h===myHome()?`The ${HOMES[h].n}`:askingPrice(h),{},()=>homeAd(h,id),false);
}
/* The ways to take a home: [label, small print, what you need, what happens] */
function waysToTake(h){
  const H=HOMES[h],wait='once Sunday’s rent is paid',here=homeRank(myHome()),needs={not_buying:true,...(homeRank(h)>here?{furnished:here}:{})};
  if(h===myHome())return [];
  if(nextHome().home===h&&!(S.moving||{}).loan)return [['Change your mind about moving',`Stay where you are, in the ${HOMES[myHome()].n}`,{not_buying:true},()=>{plan(myHome(),S.board);toast('You’ll stay where you are.')}]];
  if(owns(h))return [['Move back in',`You move ${wait}`,needs,()=>{plan(h);toast(`You’ll move back ${wait}.`)}]];
  const rent=(label,board)=>[`${label}, ${fmt(rentFor(h,board))} a week`,`You move ${wait}`,needs,()=>{plan(h,board);toast(`It’s yours ${wait}.`)}];
  if(H.board)return [rent('Take the room',false),rent('Take the room with meals',true)];
  if(H.week)return [rent('Rent it',false)];
  return H.buy.map(b=>[`Buy it ${b.how}, ${fmt(todays(b.price))}`,`${fmt(todays(b.down))} down, then ${fmt(todays(b.week))} a week${b.rate?'':', interest only'} · you move ${wait}`,{...needs,savings:todays(b.down)},()=>{
    plan(h,false,newLoan(b));toast(`Signed. The keys are yours ${wait}.`)}]);
}
function homeAd(h,back){
  const H=HOMES[h],has=[...H.ad,H.furniture?'Unfurnished':null,`Winter coal ${price(todays(COAL_WEEK*H.coal))} a week`].filter(Boolean),ways=waysToTake(h).map(w=>({w,check:circumstanceCheck(w[2])}));
  openOv(`<h2>${firstUp(H.n)}</h2><p class="muted">${h===myHome()?'You live here.':`${askingPrice(h)}.`}</p><ul class="notes">${has.map(x=>`<li>${x}</li>`).join('')}</ul>
  <div class="acts">${ways.map(({w,check},i)=>`<button class="act" data-i="${i}" ${check.pass?'':'disabled'}>${w[0]}<small>${check.pass?w[1]:check.why}</small></button>`).join('')}<button class="act" id="cl">Back</button></div>`);
  $('#ovc').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const {w}=ways[+b.dataset.i];attempt(w[2],{pass:()=>{w[3]();closeOv()}})});
  $('#cl').onclick=()=>openLoc(back);
}
