/* ---------- scheduling ---------- */
function schedule(id,after){
  const w=S.women[id],P=WOMEN[id];
  if(w.gone||S.dates.some(x=>x.who===id)){(after||closeOv)();return}
  if(liking(id)<TUNING.unlock.refuse){openOv(`<h2>${P.first}</h2><p>She makes a polite excuse when you ask to see her again.</p><div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);$('#cont').onclick=()=>{after?after():closeOv()};return}
  if(P.card&&!w.called){
    if(w.refused>S.day){openOv(`<h2>${P.first}</h2><p>Your last card was returned. Better to wait a while before trying again.</p><div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);$('#cont').onclick=()=>{after?after():closeOv()};return}
    if(!can({item:'cards'})){openOv(`<h2>A calling card</h2><p>A family like the ${P.name.split(' ')[1]}s won't receive a caller who hasn't first left his card, and you have none.</p><div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);$('#cont').onclick=()=>{after?after():closeOv()};return}
    payFor({item:'cards'});
    if(!can(P.receive)){w.refused=S.day+7;addNote(w,'refused'+S.day,'My card was returned: "not at home." Her mother judged me not good enough to receive.');openOv(`<h2>Not at home</h2><p>You leave your card at the door. The next day it comes back with the corner turned down: <i>Not at home.</i> Her mother has declined to receive you.</p><div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);$('#cont').onclick=()=>{after?after():closeOv()};return}
    toast('Your card was received. You may call.');
  }
  const slots=possibleDates(id);
  openOv(`<h2>See ${P.first} again?</h2><p class="ui-muted">A date is set for the next time that day comes around.</p><div class="ui-actions">${slots.map((s,i)=>`<button class="ui-action" data-i="${i}">${s.label}<small>${s.day===S.day?'Today':'In '+(s.day-S.day)+' day'+(s.day-S.day>1?'s':'')} · ${dayOf(s.day).seasonName} · starts at ${startPlace({who:id})}</small></button>`).join('')}<button class="ui-action" data-i="-1">Not now</button></div>`);
  $('#ovc').querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>{const k=+el.dataset.i,done=()=>{after?after():closeOv()};if(k<0)return done();
    const s=slots[k],d={who:id,day:s.day,blk:s.blk,kind:s.kind,venue:s.venue||'',label:s.label};if(s.meal)d.meal=s.meal;S.dates.push(d);save();
    choose(`A date with ${P.first}`,`${s.label}.</p><p><b>It starts at ${startPlace(d)}.</b> Go there on ${dayOf(d.day).name} ${BL[d.blk].toLowerCase()} and tap “${dateButton(d)}”.${d.kind==='out'?' You’ll go on together from there.':''} It’s in your notebook, under Dates.`,[{t:'Continue',f:done}])});
}
/* She's gone for good: any date you'd set with her is off. */
const dropDates=id=>{S.dates=S.dates.filter(x=>x.who!==id)};
/* What the button there says. */
const dateButton=d=>{const n=WOMEN[d.who].first;return d.kind==='call'?`Call on ${n}`:d.kind==='dinner'?`${d.meal==='tea'?'Tea':'Dinner'} with ${n}`:`Call for ${n}`};
/* Where a date starts (the place you tap), and the place it goes on to. */
const startPlace=d=>LOC[HOME[d.who]].n;
const dateGoesTo=d=>d.kind==='out'&&VENUES[d.venue]?VENUES[d.venue].place:null;
const slotIdx=(d,b)=>d*3+b;
function checkMissed(asleep){
  S.dates=S.dates.filter(x=>{
    if(slotIdx(x.day,x.blk)<slotIdx(S.day,S.blk)){const w=S.women[x.who];const dined=x.kind==='dinner';outcome(x.who,dined?'dinner_missed':'date_missed');if(dined)w.invited=false;addNote(w,'stood'+x.day,dined&&!noFamily(x.who)?`I missed ${x.meal} with her family (${dayOf(x.day).name}). They'd laid a place for me.`:`I missed our date (${dayOf(x.day).name}). She waited.`);(asleep?quietly:toast)(`You missed your date with ${WOMEN[x.who].first}.`);return false}
    return true});
}
