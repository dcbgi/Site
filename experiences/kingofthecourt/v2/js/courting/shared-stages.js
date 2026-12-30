/* ---------- shared stages ---------- */
function giftStage(id){
  return ()=>{
    const have=giveable().filter(g=>can({item:g}));
    if(!have.length)return null;
    return {txt:`You have something for ${WOMEN[id].first}…`,opts:[...have.map(g=>giftOption(id,g)),{t:'Keep it for another time.',r:''}]};
  };
}
/* Does she kiss you? If she likes you enough, always. If not, it's your Nerve, and on a date that's
   gone well her liking is added to the roll. sofar: added up as for "How it went". */
function kissAnswer(id,sofar){
  const K=TUNING.kiss,l=liking(id);
  if(l>=K.liking)return {yes:true};
  return {chk:['ner',K.dc,sofar>=TUNING.howItWent.warmly?Math.round(l):0]};
}
function kissOption(id,sofar){
  const t='Steal a kiss.',{yes,chk}=kissAnswer(id,sofar);
  const missed={line:'kiss_missed',r:'She turns her head at the last second. You kiss the air beside her ear, and neither of you mentions it.'};
  const kissed={t,line:'steal_kiss',r:'For a moment the whole city goes quiet.',tags:['lasting'],fx:w=>{if(rnd()<.35){addNote(w,'seen'+S.day,noFamily(id)?'Someone saw us kiss. People are talking.':'Someone saw us kiss. Her family knows.');outcome(id,'seen_kissing');toast(noFamily(id)?'Someone saw. People will talk.':`Someone saw. ${WOMEN[id].first}'s family will hear of it.`)}}};
  return yes?kissed:{...kissed,chk,fail:missed};
}
function partStage(id){
  const w=S.women[id],P=WOMEN[id];
  /* You're on her front step after calling on her, and on the way home from anywhere else. */
  return (sofar,before)=>({at:before.at&&SETTING[before.at].includes('home')?'door':'street',txt:`The ${partOfDay()} is ending. ${P.first} lingers.`,opts:[
    {t:'Say goodbye warmly.',line:'goodbye_warm',r:'She squeezes your hand.'},
    kissOption(id,sofar),
    {t:noFamily(id)?'“I mean to ask you to marry me.”':'“I mean to ask your family for your hand.”',req:()=>!w.invited,tags:['lasting'],fx:w=>{w.invited=leaning(id)==='glad'},r:()=>saysToAsking(id)}]});
}
function afterCasual(id){const w=S.women[id];if(w.canAsk){w.canAsk=false;schedule(id)}else closeOv()}
