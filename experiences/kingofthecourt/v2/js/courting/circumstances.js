/* CIRCUMSTANCE CHECKS, run when a date starts: can you go through with it as you are?
   Each returns the name of the failure (a row in OUTCOMES) or nothing. The row's `next`
   says which step below follows. The first failure is the one that counts. */
const CIRCUMSTANCES=[
 d=>S.clean<50&&'date_circumstance_check_fail_ungroomed',
 d=>d.kind==='out'&&S.money<datePrice(d)&&'date_circumstance_check_fail_insufficientfunds'
];
const datePrice=d=>d.kind==='out'&&VENUES[d.venue]?vcost(d.venue):0;
const failedCircumstance=d=>CIRCUMSTANCES.map(c=>c(d)).find(Boolean);

/* What follows a failure. go(start) carries on with the date; not calling it ends the date. */
const AFTER_FAIL={
 /* You put in what you have and ask her for the rest. She's polite about it. */
 ask_her_to_pay(d,start,go){
  const id=d.who,w=S.women[id],c=datePrice(d),have=S.money;S.money=0;
  addNote(w,'broke'+S.day,`I couldn't pay for ${VENUES[d.venue].l}. I had to ask her to cover it. Mortifying.`);
  runScene(id,[{txt:`You call for ${WOMEN[id].first} ${CALL_FOR[id]}. The two of you need ${fmt(c)}, and you have ${have>0?fmt(have):'nothing'}. You'll have to ask her to cover ${have>0?'the difference':'it'}.`,opts:[
    {t:'“I don’t have enough. Sorry.”',line:'short_sorry',e:0,r:'“No worries,” she says.'},
    {t:'“Would you mind paying?”',line:'short_ask',e:0,r:'“No worries,” she says.'}]}],t=>go(start+t),{quiet:true});
 },
 /* She won't go out with you like that: her own scene if she has one. */
 date_off(d,start){
  const id=d.who,w=S.women[id],how=S.clean<25?'filthy':'grubby';
  addNote(w,'dirty'+S.day,`Turned up ${how}. She called off our date.`);
  const own=SCENES[id].sentAway;
  if(own)return runScene(id,own(how),closeOv,{quiet:true});
  choose(WOMEN[id].first,'She takes one look at you and shakes her head. “Not like that. Not today.”',[{t:'Continue',f:closeOv}]);
 }
};
