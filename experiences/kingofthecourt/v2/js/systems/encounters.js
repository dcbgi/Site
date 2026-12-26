/* Chance encounters (see docs/SPEC.txt → CHANCE ENCOUNTERS).
   Four trigger points, each with a 7.5% chance: street (tapping a place, before
   you arrive), place (once the place's menu is up), work (during a shift) and
   date. One is picked at random from those that fit; each happens once a life.
   Settled by a hidden skill check. */
const ENC=TUNING.encounters, ENC_CHANCE=ENC.chance;

/* Never back to back: after one, none for the rest of that part of the day or
   the next two. */
const encSlot=()=>S.day*4+S.blk;
function encPool(trig,at){
  if(S.encAt!=null&&encSlot()-S.encAt<3)return [];
  const done=S.encDone||{};
  return ENCOUNTERS.filter(e=>e.trig===trig&&!done[e.id]
    &&(trig==='street'||trig==='date'||e.at==='any'||e.at===at)
    &&(e.season==null||e.season===season())&&(!e.when||e.when(at)));
}

/* Maybe run an encounter, then call next(). */
function maybeEncounter(trig,at,next){
  if(rnd()>=ENC_CHANCE)return next();
  const pool=encPool(trig,at);if(!pool.length)return next();
  showEncounter(pool[Math.floor(rnd()*pool.length)],next,at);
}

function encCheck(e){
  if(e.sk==='odd')return luck(ENC.oddsDc[e.diff]);
  return check(e.sk,ENC.dc[e.diff],{nerve:true,dice:e.sk==='ref'?DICE.physical:e.sk==='hum'?DICE.joke:[]});
}

/* Text can be a function of `who`: the woman it involves (e.who picks her; on a
   date it's the woman you're with). `then`: what follows a success, with choices. */
function showEncounter(e,next,at){
  const who=e.who?e.who(at):e.trig==='date'&&S.women[at]?at:null,say=x=>typeof x==='function'?x(who):x;
  (S.encDone=S.encDone||{})[e.id]=S.day;S.encAt=encSlot();
  openOv(`<h2>${{street:'On the way',place:'Meanwhile',work:'On the job',date:'A moment'}[e.trig]}</h2><p class="say">${say(e.txt)}</p><div class="opts"><button id="eg">${e.go}</button><button id="ea">${e.alt}</button></div>`);
  const result=(txt)=>{openOv(`<p class="say">${txt}</p><div class="row"><button class="pri" id="cont">Continue</button></div>`);$('#cont').onclick=next};
  const more=t=>{openOv(`<p class="say">${t.txt}</p><div class="opts">${t.opts.map((o,j)=>`<button data-j="${j}">${o.t}</button>`).join('')}</div>`);
    $('#ovc').querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const o=t.opts[+b.dataset.j];if(o.fx)o.fx();result(o.r)})};
  $('#eg').onclick=()=>{
    const ok=encCheck(e);
    if(ok){if(e.rep)repAdd(e.rep);if(e.okFx)e.okFx(who)}else if(e.fail)e.fail();
    reveal($('#eg'),ok,null,()=>ok&&e.then?more(e.then(who)):result(say(ok?e.ok:e.bad)));
  };
  $('#ea').onclick=()=>{if(e.altFx)e.altFx();next()};
}

/* Trigger points */
function tapPlace(id){
  maybeEncounter('street',id,()=>{
    openLoc(id);
    if(ovOpen&&rnd()<ENC_CHANCE){const pool=encPool('place',id);const page=$('#ovc').firstElementChild;if(pool.length)setTimeout(()=>ovOpen&&$('#ovc').firstElementChild===page&&showEncounter(pool[Math.floor(rnd()*pool.length)],()=>openLoc(id)),500)}
  });
}
const afterShift=(job,next)=>maybeEncounter('work',job,next);
