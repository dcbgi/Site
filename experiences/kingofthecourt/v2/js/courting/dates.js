/* ---------- dates ---------- */
function startDate(d){
  S.dates=S.dates.filter(x=>x!==d);
  const id=d.who,w=S.women[id];
  for(const o in S.women){const ow=S.women[o];if(o!==id&&ow.dates>=1&&!ow.gone&&rnd()<.3){outcome(o,'seen_with_another');addNote(ow,'jeal'+S.day,`Heard I was seen courting ${WOMEN[id].first}.`);toast(`Word travels: ${WOMEN[o].first} heard you were out with ${WOMEN[id].first}.`)}}
  if(Object.keys(S.women).some(o=>o!==id&&S.women[o].dates>=1&&!S.women[o].gone)&&rnd()<.15){outcome(id,'rumor_of_another');addNote(w,'jealB'+S.day,'She\'s heard rumors I\'m courting someone else.')}
  const go=start=>goOnDate(d,start);
  follow(circumstanceCheck(dateNeeds(d),'date_'),{
    pass:()=>{payFor(dateNeeds(d));go(0)},
    fail:c=>{const o=outcome(id,c.outcome);AFTER_FAIL[o.next](d,feelingSum(o),go)}});
}
function goOnDate(d,start){
  const id=d.who,w=S.women[id];
  const ways=WAYS[id]||{};
  if(ways.suit&&ways.suit[S.clothes])addNote(w,...ways.suit[S.clothes]);
  if(ways.seenOut){repAdd(TUNING.reputation[ways.seenOut.rep]);addNote(w,...ways.seenOut.note)}
  const stages=d.kind==='out'&&!native(id,d.venue)?genericOut(id,d.venue):SCENES[id].date(d);
  start+=feelingSum(outcome(id,'date_showed_up'));
  if(d.kind==='out'){
    start+=feelingSum(outcome(id,'date_outing_'+howSheFinds(id,'outings',d.venue)));
    if(d.venue==='park')exercise();
  }
  if(d.kind==='call'&&!w.called){firstImpression(w);favor(id,sk('cha')/TUNING.firstImpression.charismaDivisor)}
  if(d.kind==='call')w.called=true;
  const scene=()=>runScene(id,stages,()=>{
    /* cleared before time passes: that saves the game, and a leftover would propose for you next time */
    const asked=S.flags.propose===id;S.flags.propose=null;
    w.dates++;w.last=S.day;gain('cha',.15);advance(1);
    if(asked)return proposal(id);
    schedule(id);
  },{start});
  const begin=()=>maybeEncounter('date',id,scene,[id,d]);
  if(d.kind==='out'&&VENUES[d.venue])choose(`Out with ${WOMEN[id].first}`,travelText(id,d.venue),[{t:'Continue',f:begin}]);else begin();
}
function proposal(id){
  const w=S.women[id];
  const st=PROP[id](w);
  st.push(()=>{
    const out=decide(id);S.flags.accepted=out==='yes'||out==='elope';S.flags.outcome=out;settleAnswer(id,out);
    const txt=out==='yes'?RES[id][0]:out==='veto'?RES[id][1]:out==='no'?`${WOMEN[id].first} looks at you a long moment, then shakes her head. “No. I'm sorry.”`:`Her family says no. ${WOMEN[id].first} takes your hand anyway. “Then we'll go without their blessing.”`;
    return {txt,opts:[{t:S.flags.accepted?'Take her hand.':'Leave with your hat in your hands.'}]};
  });
  runScene(id,st,(d,left)=>{
    if(left)return closeOv();   // left before asking: no answer given
    if(S.flags.accepted)return vows(id);
    closeOv();aloneNow();
  },{quiet:true});
}
function vows(id){
  const w=S.women[id],her=S.flags.eloped===id&&VOW[id].herEloped||VOW[id].her,mine=VOW[id].mine(w);
  openOv(`<div class="slide"><div class="yr">${year()}</div><h2>The wedding</h2>${portrait(id)}<p class="say">${her}</p><p class="muted">Your vow:</p><div class="opts">${mine.map((m,i)=>`<button data-i="${i}">${m}</button>`).join('')}</div></div>`);
  $('#ovc').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{setUnlock('clerk');ending('married',id)});
}
