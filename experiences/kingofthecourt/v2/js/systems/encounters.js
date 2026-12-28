/* Chance encounters (see docs/SPEC.txt → CHANCE ENCOUNTERS).
   Four trigger points, each with a 7.5% chance: street (tapping a place, before
   you arrive), place (once the place's menu is up), work (after the last of the work, before you're told how you did; between rounds, in a fight) and
   date (before the evening begins). One is picked at random from those that fit; each happens once a life.
   Settled by a hidden skill check. */
const ENC=TUNING.encounters, ENC_CHANCE=ENC.chance;

/* Never back to back: after one, none for the rest of that part of the day or
   the next two. */
const encSlot=()=>S.day*4+S.blk;
/* Only what fits the day, the time and the place. The place has to be open: nothing happens
   behind a locked door. Streets are empty at night unless an encounter says otherwise (on).
   about: the woman and the date, for the ones that happen on a date. */
const openNow=at=>at==='opera'?!closed('boxoffice')||!closed('operashow'):!WHEN[at]||!closed(at);
const DAYLIGHT={blks:[0,1,2]};
function encPool(trig,at,about=[at]){
  if(S.encAt!=null&&encSlot()-S.encAt<3)return [];
  if(trig==='place'&&!openNow(at))return [];
  const done=S.encDone||{};
  return ENCOUNTERS.filter(e=>e.trig===trig&&!(e.id in done)
    &&(trig==='street'||trig==='date'||[].concat(e.at).includes(at))
    &&!whyNot(e.on||(trig==='street'?DAYLIGHT:{}),S.day,S.blk)&&(!e.when||e.when(...about))&&can(e.needs));
}

/* Maybe run an encounter, then call next(gives): what it leaves you with, or {}. */
function maybeEncounter(trig,at,next,about){
  if(rnd()>=ENC_CHANCE)return next({});
  const pool=encPool(trig,at,about);if(!pool.length)return next({});
  showEncounter(pool[Math.floor(rnd()*pool.length)],next,at);
}

function encCheck(e){
  if(e.sk==='odd')return named('odd',luck(ENC.oddsDc[e.diff]));
  return skillCheck(e.sk,ENC.dc[e.diff],{nerve:true,dice:e.sk==='ref'?DICE.physical:e.sk==='hum'?DICE.joke:[]});
}

/* Words can be a function of the woman it involves: e.who picks her; on a date it's the one
   you're with (at). then: what follows a success, with choices of its own. */
function showEncounter(e,next,at){
  (S.encDone=S.encDone||{})[e.id]=S.day;S.encAt=encSlot();
  const who=e.who?e.who(at):e.trig==='date'?at:null,say=x=>typeof x==='function'?x(who):x,gives=k=>(e.gives||{})[k]||{};
  openOv(`<h2>${{street:'On the way',place:'Meanwhile',work:'On the job',date:'A moment'}[e.trig]}</h2><p class="ui-story">${say(e.txt)}</p><div class="ui-options"><button id="eg">${e.go}</button><button id="ea">${e.alt}</button></div>`);
  const result=(txt,k)=>{openOv(`<p class="ui-story">${txt}</p><div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);$('#cont').onclick=()=>next(gives(k))};
  const more=t=>{openOv(`<p class="ui-story">${t.txt}</p><div class="ui-options">${t.opts.map((o,j)=>`<button data-j="${j}">${o.t}</button>`).join('')}</div>`);
    $('#ovc').querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const o=t.opts[+b.dataset.j];if(o.fx)o.fx();result(o.r,'ok')})};
  $('#eg').onclick=()=>{
    const c=encCheck(e);
    follow(c,{pass:()=>{if(e.rep)repAdd(e.rep);if(e.okFx)e.okFx(who)},fail:e.fail});
    reveal($('#eg'),c.pass,null,()=>c.pass&&e.then?more(e.then(who)):result(c.pass?e.ok:e.bad,c.pass?'ok':'bad'));
  };
  $('#ea').onclick=()=>{if(e.altFx)e.altFx();next(gives('alt'))};
}

/* Carrying a lot of cash through the streets, by day. Rolled on the first trip of the day. */
function pickpocket(){
  const P=TUNING.pickpocket;if(S.outDay===S.day||whyNot(DAYLIGHT,S.day,S.blk))return;
  S.outDay=S.day;
  if(can({holds:P.holds})&&rnd()<P.chance)toast(`A pickpocket on the streetcar took ${fmt(lose(cents(S.money*P.share)))} from you.`);
}

/* Trigger points */
function tapPlace(id){
  pickpocket();
  maybeEncounter('street',id,()=>{
    openLoc(id);
    if(ovOpen&&rnd()<ENC_CHANCE){const pool=encPool('place',id);const page=$('#ovc').firstElementChild;if(pool.length)setTimeout(()=>ovOpen&&$('#ovc').firstElementChild===page&&showEncounter(pool[Math.floor(rnd()*pool.length)],()=>openLoc(id),id),500)}
  });
}
