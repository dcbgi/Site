/* ---------- shared stages ---------- */
function giftStage(id){
  return ()=>{
    const have=giveable().filter(g=>can({item:g}));
    if(!have.length)return null;
    return {txt:`You have something for ${WOMEN[id].first}…`,opts:[...have.map(g=>giftOption(id,g)),{t:'Keep it for another time.',r:''}]};
  };
}
/* Does she kiss you? She's sure of you if she's kissed you before, or if courtship and liking are both there.
   sofar: how the date has gone (added up as for "How it went").
     badly:           never
     well, and sure:  always
     anything else:   your Nerve, and it helps if she's sure */
function kissAnswer(id,sofar){
  const K=TUNING.kiss,H=TUNING.howItWent,w=S.women[id],sure=!!w.kissed||(w.court>=K.courtship&&liking(id)>=K.liking);
  if(sofar<=H.polite)return {no:true};
  if(sure&&sofar>=H.warmly)return {yes:true};
  return {chk:['ner',K.dc,sure?K.sure:0]};
}
function kissOption(id,sofar){
  const t='Steal a kiss.',{yes,no,chk}=kissAnswer(id,sofar);
  const missed={line:'kiss_missed',r:'She turns her head at the last second. You kiss the air beside her ear, and neither of you mentions it.'};
  if(no)return {t,...missed};
  const kissed={t,line:'steal_kiss',r:'For a moment the whole city goes quiet.',tags:['lasting'],fx:w=>{w.kissed=(w.kissed||0)+1;
    if(rnd()<.35){addNote(w,'seen'+S.day,noFamily(id)?'Someone saw us kiss. People are talking.':'Someone saw us kiss. Her family knows.');outcome(id,'seen_kissing');toast(noFamily(id)?'Someone saw. People will talk.':`Someone saw. ${WOMEN[id].first}'s family will hear of it.`)}}};
  return yes?kissed:{...kissed,chk,fail:missed};
}
function partStage(id){
  const w=S.women[id],P=WOMEN[id];
  return sofar=>({txt:`The ${['morning','afternoon','evening','evening'][S.blk]} is ending. ${P.first} lingers.`,opts:[
    {t:'Say goodbye warmly.',line:'goodbye_warm',r:'She squeezes your hand.'},
    kissOption(id,sofar),
    {t:noFamily(id)?'“I mean to ask you to marry me.”':'“I mean to ask your family for your hand.”',req:()=>!w.invited,tags:['lasting'],fx:w=>{w.invited=leaning(id)==='glad'},r:()=>saysToAsking(id)}]});
}
function afterCasual(id){const w=S.women[id];if(w.canAsk){w.canAsk=false;schedule(id)}else closeOv()}
