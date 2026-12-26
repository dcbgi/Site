/* Turner Hall (see docs/SPEC.txt → TURNER HALL).
   Fixed: Monday gymnastics class, Wednesday dance, Friday freethinkers' lecture.
   Floating: Tuesday, Thursday and Saturday draw from the pool each week.
   Weekday events are in the evening; Saturday events can be any part of the day.
   Closed Sunday. The gym is open whenever the hall is, except during events
   that use it. Admission prices are drafts. */
const TURNER_POOL={
  choir:   {n:'Männerchor concert',c:TUNING.turner.priceConcert,txt:'Forty men in black coats sing Schubert until the windows hum.'},
  brass:   {n:'Brass band concert',c:TUNING.turner.priceConcert,txt:'Marches, waltzes, and a tuba solo that brings the house down.'},
  theater: {n:'Amateur German theater',c:TUNING.turner.priceConcert,txt:'Schiller, in German, with great feeling. You follow about a third of it.'},
  gymshow: {n:'Gymnastics exhibition',c:TUNING.turner.priceShow,gym:1,txt:'Men on the parallel bars and the pommel horse, a human pyramid to finish.'},
  sparshow:{n:'Sparring exhibition',c:TUNING.turner.priceShow,gym:1,txt:'Two men in padded gloves go three careful rounds. Prizefighting is illegal; this, apparently, is not.'},
  fencing: {n:'Fencing exhibition',c:TUNING.turner.priceShow,gym:1,txt:'Sabres flash under the gaslight. One of the fencers has a real dueling scar.'},
  kegeln:  {n:'Kegeln (bowling) tournament',c:TUNING.turner.priceShow,txt:'Nine pins, a long wooden alley, and a great deal of beer.'},
  skat:    {n:'Skat tournament',c:TUNING.turner.priceShow,txt:'Tables of men slapping cards down and arguing in German.'},
  lantern: {n:'Magic-lantern show',c:TUNING.turner.priceShow,txt:'Pictures of the Alps and the Rhine thrown on a sheet, the room dark and hushed.'},
  masque:  {n:'Masquerade ball',c:TUNING.turner.priceConcert,txt:'Masks, a waltz orchestra, and nobody quite sure who anybody is.'},
  bazaar:  {n:'Charity bazaar',c:TUNING.turner.priceFree,txt:'Stalls of needlework, cakes and raffle tickets for the widows\' fund.'},
  amateur: {n:'Amateur night',c:TUNING.turner.priceShow,txt:'Anyone can take the stage.'},
  labor:   {n:'Eight-hour meeting',c:TUNING.turner.priceFree,txt:'Eight hours for work, eight for rest, eight for what we will. The hall is packed and angry.'},
  union:   {n:'Knights of Labor meeting',c:TUNING.turner.priceFree,txt:'Talk of a strike at the McCormick works. Men sign the roll at a long table.'},
  rally:   {n:'Political rally',c:TUNING.turner.priceFree,elec:1,txt:'Bunting, a brass band, and a candidate who promises everyone everything.'}
};
const TURNER_FIXED={0:{n:'Men\'s gymnastics class',gym:1,blk:2},2:{n:'Dance',blk:2},4:{n:'Freethinkers\' lecture and debate',blk:2}};
/* Election seasons: autumn of even years (national), spring of odd years (city). */
const electionSeason=()=>(season()===2&&year()%2===0)||(season()===0&&year()%2===1);

function turnerWeek(){
  const wk=Math.floor(S.day/7);
  if(S.turner&&S.turner.wk===wk)return S.turner.ev;
  const pool=Object.keys(TURNER_POOL).filter(k=>!TURNER_POOL[k].elec||electionSeason()).sort(()=>rnd()-.5);
  const ev={};[1,3,5].forEach((d,i)=>{ev[d]={k:pool[i],blk:d===5?Math.floor(rnd()*3):2}});
  S.turner={wk,ev};return ev;
}
/* Today's event and its part of the day, or null. */
function turnerToday(){
  const d=wd();if(whyNot(WHEN.turner))return null;
  if(TURNER_FIXED[d])return {...TURNER_FIXED[d],k:'fixed'+d};
  const e=turnerWeek()[d];return {...TURNER_POOL[e.k],k:e.k,blk:e.blk};
}

onPlace('turner',add=>{
  const shut=closed('turner');if(shut){add('The hall is closed','',false,shut,null);return}
  const ev=turnerToday(),now=ev&&ev.blk===S.blk;
  add('Read the weekly bill','What\'s on at the hall this week · no time taken',true,'',turnerBill);
  if(now)turnerEventAction(add,ev);
  const gymBusy=now&&ev.gym;
  add('Gymnastics in the gym','Takes this part of the day',!gymBusy,`The gym is in use tonight (${gymBusy?ev.n.toLowerCase():''}).`,()=>{gymnastics();advance(1);toast('Rings, bars and the vaulting horse.');closeOv()});
  add('Spar in the gym','Gloved sparring · takes this part of the day',!gymBusy,`The gym is in use tonight (${gymBusy?ev.n.toLowerCase():''}).`,()=>{sparring();advance(1);toast('A few rounds in padded gloves.');closeOv()});
});

function turnerEventAction(add,ev){
  const d=wd();
  if(ev.k==='fixed0')return add('Join the gymnastics class','Takes the evening',true,'',()=>{gymnastics();advance(1);toast('The Turnwart drills you until your arms shake.');closeOv()});
  if(ev.k==='fixed2'){const p=TUNING.turner.priceDance,why=S.money<p?`You need ${fmt(p)}.`:'';return add('Go to the dance',`${fmt(p)} · takes the evening`,!why,why,()=>{const m=womanAt('turner')[0];S.money-=p;advance(1);gain('cha',.1);if(m&&!S.dates.some(x=>x.who===m)){S.women[m].met?repeatNew(m):MEETFN[m]()}else{toast('You dance until your feet ache.');closeOv()}})}
  if(ev.k==='fixed4'){const p=TUNING.turner.priceLecture,why=S.money<p?`You need ${fmt(p)}.`:'';return add('Attend the freethinkers\' lecture',`${fmt(p)} · takes the evening`,!why,why,()=>{S.money-=p;gain('acu',GAIN);advance(1);toast('Darwin, Paine and Ingersoll, argued until the janitor turns off the gas.');closeOv()})}
  if(ev.k==='amateur'){
    const why=S.money<ev.c?`You need ${fmt(ev.c)}.`:'';
    add('Perform at amateur night','Free for performers · takes this part of the day',true,'',amateurNight);
    return add('Watch amateur night',`${fmt(ev.c)} · takes this part of the day`,!why,why,()=>{S.money-=ev.c;advance(1);toast('A tenor, a man with performing dogs, and a boy who recites the whole of "Casabianca."');closeOv()});
  }
  const why=S.money<ev.c?`You need ${fmt(ev.c)}.`:'';
  add(`Attend: ${ev.n}`,`${ev.c?fmt(ev.c):'Free'} · takes this part of the day`,!why,why,()=>{S.money-=ev.c;advance(1);choose(ev.n,ev.txt,[{t:'Continue',f:closeOv}])});
}

/* The week's bill, one line per day. */
function turnerRows(){
  const ev=turnerWeek(),start=S.day-wd();return WHEN.turner.days.map(d=>{
    const shut=whyNot(WHEN.turner,start+d);if(shut)return `<b>${WD[d]}</b>: ${lc(shut).replace(/\.$/,'')}`;
    const e=TURNER_FIXED[d]?TURNER_FIXED[d]:{...TURNER_POOL[ev[d].k],blk:ev[d].blk};
    return `<b>${WD[d]}</b> ${BL[e.blk].toLowerCase()}: ${e.n}`});
}
function turnerBill(){
  const rows=turnerRows().map(r=>`<li>${r}</li>`).join('');S.turnerRead=Math.floor(S.day/7);
  openOv(`<h2>Turner Hall — this week</h2><ul class="notes">${rows}<li><b>Sunday</b>: closed</li></ul><p class="muted">The gymnasium is open whenever the hall is, except during the class and the exhibitions.</p><div class="row"><button class="pri" id="cl">Back</button></div>`);
  $('#cl').onclick=()=>openLoc('turner');
}
