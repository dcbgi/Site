/* ---------- dates ---------- */
function startDate(d){
  S.dates=S.dates.filter(x=>x!==d);
  const id=d.who,w=S.women[id];let short='',shamed=false;
  for(const o in S.women){const ow=S.women[o];if(o!==id&&ow.dates>=1&&!ow.gone&&rnd()<.3){court(o,TUNING.courtship.seenWithAnother);repAdd(TUNING.reputation.seenCourtingAnother);addNote(ow,'jeal'+S.day,`Heard I was seen courting ${WOMEN[id].first}.`);toast(`Word travels: ${WOMEN[o].first} heard you were out with ${WOMEN[id].first}.`)}}
  if(Object.keys(S.women).some(o=>o!==id&&S.women[o].dates>=1&&!S.women[o].gone)&&rnd()<.15){court(id,TUNING.courtship.rumor);addNote(w,'jealB'+S.day,'She\'s heard rumors I\'m courting someone else.')}
  /* Grubby or filthy: she cancels, and it counts as a missed date (designer). */
  if(S.clean<50){court(id,TUNING.courtship.missedDate);addNote(w,'dirty'+S.day,`Turned up ${S.clean<25?'filthy':'grubby'}. She sent me away. Counts as a missed date.`);openOv(`<h2>${WOMEN[id].first}</h2><p class="say">She takes one look at you and shakes her head. “Not like that. Not today.”</p><div class="row"><button class="pri" id="cont">Continue</button></div>`);$('#cont').onclick=closeOv;return}
  const ways=WAYS[id]||{};
  if(ways.suit&&ways.suit[S.clothes])addNote(w,...ways.suit[S.clothes]);
  if(ways.seenOut){repAdd(TUNING.reputation[ways.seenOut.rep]);addNote(w,...ways.seenOut.note)}
  if(d.kind==='out'&&VENUES[d.venue]&&vcost(d.venue)){const c=vcost(d.venue);if(S.money>=c)S.money-=c;
    else if(putsUpWith(id)){addNote(w,'broke'+S.day,`I couldn't pay for ${VENUES[d.venue].l}. She paid, and let it go.`);short=` You need ${fmt(c)} and you don't have it. ${WOMEN[id].first} pays for both of you, and lets it go.`}
    else{shamed=true;court(id,TUNING.courtship.couldntPay);addNote(w,'broke'+S.day,`I couldn't pay for ${VENUES[d.venue].l}. She had to pay. Mortifying.`);short=` You need ${fmt(c)} and you don't have it. ${WOMEN[id].first} has to pay for both of you. She thinks a great deal less of you for it.`}}
  const stages=d.kind==='out'&&!NATIVE[id].includes(d.venue)?genericOut(id,d.venue):SCENES[id].date(d);
  const CT=TUNING.courtship;if(!shamed)court(id,CT.keptDate);   // no credit for a date she had to pay for
  if(d.kind==='out'){const p=(PREF[id]||{})[d.venue]||0;if(!shamed)court(id,Math.max(-CT.outingMax,Math.min(CT.outingMax,p*CT.outingScale)));if(d.venue==='park')exercise()}
  if(d.kind==='call'&&!w.called){firstImpression(w);w.fam=Math.min(10,w.fam+sk('cha')/TUNING.firstImpression.charismaDivisor)}
  if(d.kind==='call')w.called=true;
  const begin=()=>runScene(id,stages,()=>{
    /* cleared before time passes: that saves the game, and a leftover would propose for you next time */
    const asked=S.flags.propose===id;S.flags.propose=null;
    w.dates++;w.last=S.day;gain('cha',.15);advance(1);
    if(asked)return proposal(id);
    maybeEncounter('date',id,()=>schedule(id));
  });
  if(d.kind==='out'&&VENUES[d.venue])choose(`Out with ${WOMEN[id].first}`,travelText(id,d.venue)+short,[{t:'Continue',f:begin}]);else begin();
}
function proposal(id){
  const w=S.women[id];S.flags.pCheck=false;
  const st=PROP[id](w);
  st.push(()=>{
    const out=decide(id);S.flags.accepted=out==='yes'||out==='elope';S.flags.outcome=out;settleAnswer(id,out);
    const txt=out==='yes'?RES[id][0]:out==='veto'?RES[id][1]:out==='no'?`${WOMEN[id].first} looks at you a long moment, then shakes her head. “No. I'm sorry.”`:`Her family says no. ${WOMEN[id].first} takes your hand anyway. “Then we'll go without their blessing.”`;
    return {txt,opts:[{t:S.flags.accepted?'Take her hand.':'Leave with your hat in your hands.',e:0}]};
  });
  runScene(id,st,(d,left)=>{
    if(left)return closeOv();   // left before asking: no answer given
    if(S.flags.accepted)return vows(id);
    closeOv();aloneNow();
  },{quiet:true});
}
function vows(id){
  const w=S.women[id],her=VOW[id].her,mine=VOW[id].mine(w);
  openOv(`<div class="slide"><div class="yr">${year()}</div><h2>The wedding</h2>${portrait(id)}<p class="say">${her}</p><p class="muted">Your vow:</p><div class="opts">${mine.map((m,i)=>`<button data-i="${i}">${m}</button>`).join('')}</div></div>`);
  $('#ovc').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{setUnlock('clerk');ending('married',id)});
}
