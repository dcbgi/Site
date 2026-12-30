/* ---------- dates ---------- */
function startDate(d){
  S.dates=S.dates.filter(x=>x!==d);
  const id=d.who;
  wordTravels(id);
  const go=start=>goOnDate(d,start);
  follow(circumstanceCheck(dateNeeds(d),d.kind==='dinner'?'dinner_':'date_'),{
    pass:()=>{payFor(dateNeeds(d));go(0)},
    fail:c=>{const o=outcome(id,c.outcome);AFTER_FAIL[o.next](d,feelingSum(o),go)}});
}
function goOnDate(d,start){
  const id=d.who,w=S.women[id];
  const ways=WAYS[id]||{};
  if(ways.suit&&ways.suit[S.clothes])addNote(w,...ways.suit[S.clothes]);
  if(ways.seenOut){repAdd(TUNING.reputation[ways.seenOut.rep]);addNote(w,...ways.seenOut.note)}
  if(d.kind==='dinner')return dinner(d,start+feelingSum(outcome(id,'date_showed_up')));
  const stages=d.kind==='out'&&!native(id,d.venue)?genericOut(id,d.venue):SCENES[id].date(d);
  start+=feelingSum(outcome(id,'date_showed_up'));
  if(d.kind==='out'){
    start+=feelingSum(outcome(id,'date_outing_'+howSheFinds(id,'outings',d.venue)));
    if(d.venue==='park')exercise();
  }
  if(d.kind==='call'&&!w.called){firstImpression(w);favor(id,sk('cha')/TUNING.firstImpression.charismaDivisor)}
  if(d.kind==='call')w.called=true;
  const scene=()=>runScene(id,stages,()=>{
    afterDate(id);
  },{start,at:d.kind==='out'?d.venue:d.kind,learn:d.kind==='out'&&placeNote(id,d.venue)});
  const begin=()=>maybeEncounter('date',id,scene,[id,d]);
  if(d.kind==='out'&&VENUES[d.venue])choose(`Out with ${WOMEN[id].first}`,travelText(id,d.venue),[{t:'Continue',f:begin}]);else begin();
}
/* A date is over: time passes, and you may see her again. */
function afterDate(id){
  countOuting(id);gain('cha',.15);advance(1);schedule(id);
}
function vows(id){
  const w=S.women[id],her=S.flags.eloped===id&&VOW[id].herEloped||VOW[id].her,mine=VOW[id].mine(w);
  openOv(`<div class="ending-page"><div class="ending-year">${year()}</div><h2>The wedding</h2>${portrait(id)}<p class="ui-story">${her}</p><p class="ui-muted">Your vow:</p><div class="ui-options">${mine.map((m,i)=>`<button data-i="${i}">${m}</button>`).join('')}</div></div>`);
  $('#ovc').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{ending('married',id)});
}
