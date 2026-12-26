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
    {t:'“I don’t have enough. Sorry.”',line:'short_sorry',r:'“No worries,” she says.'},
    {t:'“Would you mind paying?”',line:'short_ask',r:'“No worries,” she says.'}]}],t=>go(start+t),{quiet:true});
 },
 /* She won't go out with you like that. */
 date_off(d){
  const id=d.who,how=S.clean<25?'filthy':'grubby';
  addNote(S.women[id],'dirty'+S.day,`Turned up ${how}. She called off our date.`);
  runScene(id,sentAwayScene(id,how),closeOv,{quiet:true});
 }
};
