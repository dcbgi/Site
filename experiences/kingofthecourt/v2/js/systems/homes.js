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
   bought once: S.furniture is how many you own. The store sells the next one. */
const setsOwned=()=>S.furniture||0;
const nextSet=()=>HOMES[Object.keys(HOMES)[setsOwned()+1]];
function buyFurniture(add){
  const H=nextSet();if(!H)return;
  const cost=todays(H.furniture.price);
  add(`Buy furniture for the ${H.n}`,`${H.furniture.n[0].toUpperCase()+H.furniture.n.slice(1)} · ${fmt(cost)}`,{open:'store',savings:cost},()=>{S.furniture=setsOwned()+1;toast('Bought. The store will keep it until you need it.');closeOv()},false);
}

/* COAL. S.coal is counted in nights for a boarding house room. A bigger home burns more. */
const coalUse=()=>HOMES[myHome()].coal;
const coalNights=()=>Math.floor(S.coal/coalUse()+.001);
const buyCoal=nights=>{S.coal=cents(S.coal+nights*coalUse())};
const burnCoal=()=>{S.coal=cents(S.coal-coalUse())};

/* The homes on offer at a place. known is false: the map doesn't light up for them. */
function homeOffers(id,add){
  const next=nextHome(),wait='once Sunday’s rent is paid';
  const offer=(label,sub,needs,run)=>add(label,sub,needs,()=>{run();closeOv()},false);
  const stay=h=>offer('Change your mind about moving',`Stay where you are, in the ${HOMES[myHome()].n}`,{not_buying:true},()=>{plan(myHome(),S.board);toast('You’ll stay where you are.')});
  const rent=(h,board,label,free)=>offer(label,`${h==='boarding'?`${fmt(rentFor(h,board))} a week · you`:'You'} move ${wait}`,free,()=>{plan(h,board);toast(`It’s yours ${wait}.`)});
  for(const h in HOMES){
    const H=HOMES[h];if(H.at!==id||h===myHome())continue;
    const free={not_buying:true,furnished:homeRank(h)};
    if(next.home===h&&!(S.moving||{}).loan){stay(h);continue}
    if(owns(h)){offer(`Move back to your ${H.n}`,`It’s yours · you move ${wait}`,free,()=>{plan(h);toast(`You’ll move back ${wait}.`)});continue}
    if(h==='boarding'){rent(h,false,'Take a room at the boarding house',free);rent(h,true,'Take a room with meals',free);continue}
    if(H.week)rent(h,false,`Rent the ${H.n}, ${fmt(rentFor(h))} a week`,free);
    for(const b of H.buy||[])offer(`Buy a ${H.n} ${b.how}, ${fmt(todays(b.price))}`,`${fmt(todays(b.down))} down, then ${fmt(todays(b.week))} a week${b.rate?'':', interest only'} · you move ${wait}`,{...free,savings:todays(b.down)},()=>{
      plan(h,false,newLoan(b));toast(`Signed. The keys are yours ${wait}.`)});
  }
}
