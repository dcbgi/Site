/* Turner Hall (see docs/SPEC.txt → TURNER HALL).
   Fixed: Monday gymnastics class, Wednesday dance, Friday freethinkers' lecture.
   Floating: Thursday, Saturday and Sunday draw from the pool each week, and one of
   them is always amateur night (designer).
   Weekday events are in the evening; Saturday and Sunday events can be any part of the day.
   Closed Tuesday, and every other Monday for cleaning; open on holidays with that day's
   usual event and the holiday's own (designer). The gym is open whenever the hall is, except during events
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
/* Each holiday's own events, in order through the day; at least one is in the evening (designer).
   The usual event is on that evening too. rep: a row in TUNING.reputation, for volunteering. */
const TURNER_HOLIDAY={
  'Decoration Day':[
    {n:'Memorial for the Turner regiments',c:TUNING.turner.priceFree,blk:0,txt:'Old soldiers in Union blue stand under their torn flag while the names are read. It takes a long time. Then they walk out together to the graves, with lilacs.'},
    {n:'Veterans’ campfire',c:TUNING.turner.priceFree,blk:2,txt:'There’s no fire, only beans, coffee and old soldiers telling stories. They sing “Tenting Tonight,” and nobody talks for a while afterward.'}],
  'Independence Day':[
    {n:'Reading of the Declaration',c:TUNING.turner.priceFree,blk:1,txt:'It’s read out twice, once in English and once in German. Both times, the whole hall cheers the part about the King.'},
    {n:'Fireworks from the roof',c:TUNING.turner.priceFree,blk:2,txt:'Everyone climbs to the roof with their beer. Rockets go up over the lake, and the whole city shows red, then green, then gold.'}],
  'Thanksgiving':[
    {n:'Food pantry',c:TUNING.turner.priceFree,blk:0,rep:'volunteered',txt:'You pack baskets with potatoes, bread and a chicken each, and carry them out to the families in line. By noon the shelves are empty and your arms ache.'},
    {n:'Thanksgiving concert',c:TUNING.turner.priceConcert,blk:1,txt:'The choir sings the harvest hymns, and the brass band plays everyone out. The whole building smells of somebody’s goose.'},
    {n:'Harvest supper',c:TUNING.turner.priceConcert,blk:2,txt:'Long tables, roast goose, red cabbage, and strangers passing you dishes until you can’t eat any more.'}],
  'Christmas':[
    {n:'Toy drive',c:TUNING.turner.priceFree,blk:0,rep:'volunteered',txt:'You hand out tin soldiers, rag dolls and wooden horses until the crates are empty. One boy asks if he’s allowed to keep it.'},
    {n:'Christmas tree',c:TUNING.turner.priceFree,blk:1,txt:'A fir tree up to the balcony, lit with a hundred candles, and two men beside it with wet sponges. Every child in the neighborhood gets an orange. Then they all sing “O Tannenbaum.”'},
    {n:'Christmas market',c:TUNING.turner.priceFree,blk:2,txt:'Stalls fill the hall with gingerbread, glass ornaments and carved toys. Somebody hands you a cup of hot spiced wine, and a fiddler plays by the door.'}]
};
const TURNER_FLOATING=[3,5,6];
const TURNER_FIXED={0:{n:'Men\'s gymnastics class',gym:1,blk:2},2:{n:'Dance',blk:2},4:{n:'Freethinkers\' lecture and debate',blk:2}};
/* Election seasons: autumn of even years (national), spring of odd years (city). */
const electionSeason=()=>(season()===2&&year()%2===0)||(season()===0&&year()%2===1);

function turnerWeek(){
  const wk=Math.floor(S.day/7);
  if(S.turner&&S.turner.wk===wk&&TURNER_FLOATING.every(d=>S.turner.ev[d]))return S.turner.ev;
  const pool=Object.keys(TURNER_POOL).filter(k=>k!=='amateur'&&(!TURNER_POOL[k].elec||electionSeason())).sort(()=>rnd()-.5);
  pool.splice(Math.floor(rnd()*3),0,'amateur');   // lands in one of the first three places
  const ev={};TURNER_FLOATING.forEach((d,i)=>{ev[d]={k:pool[i],blk:d>=5?Math.floor(rnd()*3):2}});
  S.turner={wk,ev};return ev;
}
/* Everything on at the hall that day, in order. */
function turnerEvents(day=S.day){
  if(whyNot(WHEN.turner,day))return [];
  const {day:d,holiday:h}=dayOf(day),e=!TURNER_FIXED[d]&&turnerWeek()[d];
  return [...(h?TURNER_HOLIDAY[h].map(x=>({...x,k:'holiday'})):[]),e?{...TURNER_POOL[e.k],k:e.k,blk:e.blk}:{...TURNER_FIXED[d],k:'fixed'+d}].sort((a,b)=>a.blk-b.blk);
}

onPlace('turner',add=>{
  const shut=closed('turner');if(shut)return add.notice('The hall is closed',shut);
  const now=turnerEvents().filter(e=>e.blk===S.blk);
  add('Weekly bill','What\'s on at the hall this week · no time taken',{},()=>turnerBill());
  for(const ev of now)turnerEventAction(add,ev);
  const gym={gym_free:now.find(e=>e.gym)||null};
  add('Gymnastics in the gym','Takes this part of the day',gym,()=>{gymnastics();advance(1);toast('Rings, bars and the vaulting horse.');closeOv()});
  add('Spar in the gym','Gloved sparring · takes this part of the day',gym,()=>{sparring();advance(1);toast('A few rounds in padded gloves.');closeOv()});
});

function turnerEventAction(add,ev){
  const d=wd();
  if(ev.k==='fixed0')return add('Join the gymnastics class','Takes the evening',{},()=>{gymnastics();advance(1);toast('The Turnwart drills you until your arms shake.');closeOv()});
  if(ev.k==='fixed2')return add('Go to the dance',`${priceOf('turner_dance')} · takes the evening`,ITEMS.turner_dance,()=>{const m=hereToTalk('turner');advance(1);gain('cha',.1);if(m)talkTo(m);else{toast('You dance until your feet ache.');closeOv()}});
  if(ev.k==='fixed4')return add('Attend the freethinkers\' lecture',`${priceOf('turner_lecture')} · takes the evening`,ITEMS.turner_lecture,()=>{gain('acu',GAIN);advance(1);toast('Darwin, Paine and Ingersoll, argued until the janitor turns off the gas.');closeOv()});
  if(ev.k==='amateur'){
    add('Perform at amateur night','Free for performers · takes this part of the day',{},()=>amateurNight());
    return add('Watch amateur night',`${price(todays(ev.c))} · takes this part of the day`,{money:todays(ev.c)},()=>{advance(1);toast('A tenor, a man with performing dogs, and a boy who recites the whole of "Casabianca."');closeOv()});
  }
  add(ev.n,`${ev.rep?'Volunteer':ev.c?price(todays(ev.c)):'Free'} · takes this part of the day`,{money:todays(ev.c)},()=>{if(ev.rep)heardOf(ev.rep);advance(1);choose(ev.n,ev.txt,[{t:'Continue',f:closeOv}])});
}

/* The week's bill, one line per day. */
function turnerRows(){
  const start=S.day-wd();return WD.map((_,d)=>{
    const shut=whyNot(WHEN.turner,start+d);if(shut)return `<b>${WD[d]}</b>: ${lc(shut).replace(/( on \w+)?\.$/,'')}`;
    return turnerEvents(start+d).map(e=>`<b>${WD[d]}</b> ${BL[e.blk].toLowerCase()}: ${e.n}`).join('<br>')});
}
function turnerBill(){
  const rows=turnerRows().map(r=>`<li>${r}</li>`).join('');S.turnerRead=Math.floor(S.day/7);
  openOv(`<h2>Turner Hall — this week</h2><ul class="ui-list">${rows}</ul><p class="ui-muted">The gymnasium is open whenever the hall is, except during the class and the exhibitions.</p><div class="ui-row"><button class="ui-primary" id="cl">Back</button></div>`);
  $('#cl').onclick=()=>openLoc('turner');
}
