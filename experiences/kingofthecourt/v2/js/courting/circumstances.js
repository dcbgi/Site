/* What a date needs, checked when it starts (see systems/circumstances.js). A failure is a
   named row in OUTCOMES, like date_circumstance_check_fail_ungroomed; the row's next says
   which step below follows. The first failure is the one that counts. */
const datePrice=d=>d.kind==='out'&&VENUES[d.venue]?vcost(d.venue):0;
const dateNeeds=d=>({clean:50,money:datePrice(d)});

/* What follows a failure. go(start) carries on with the date; not calling it ends the date. */
const AFTER_FAIL={
 /* You put in what you have and ask her for the rest. She's polite about it. */
 ask_her_to_pay(d,start,go){
  const id=d.who,w=S.women[id],c=datePrice(d),have=lose(c);
  addNote(w,'broke'+S.day,`I couldn't pay for ${VENUES[d.venue].l}. I had to ask her to cover it. Mortifying.`);
  runScene(id,[{txt:`You call for ${WOMEN[id].first} ${CALL_FOR[id]}. The two of you need ${fmt(c)}, and you have ${have>0?fmt(have):'nothing'}. You'll have to ask her to cover ${have>0?'the difference':'it'}.`,opts:[
    {t:'“I don’t have enough. Sorry.”',line:'short_sorry',r:'“No worries,” she says.'},
    {t:'“Would you mind paying?”',line:'short_ask',r:'“No worries,” she says.'}]}],t=>go(start+t),{quiet:true});
 },
 /* She won't go out with you like that. */
 date_off(d){
  const id=d.who,how=S.clean<25?'filthy':'grubby';
  if(d.kind==='dinner')S.women[id].invited=false;
  addNote(S.women[id],'dirty'+S.day,`Turned up ${how}. She called off our ${d.meal||'date'}.`);
  runScene(id,sentAwayScene(id,how),closeOv,{quiet:true});
 }
};
