/* ---------- shared stages ---------- */
function giftStage(id){
  return ()=>{
    const have=giveable().filter(g=>can({item:g}));
    if(!have.length)return null;
    return {txt:`You have something for ${WOMEN[id].first}…`,opts:[...have.map(g=>giftOption(id,g)),{t:'Keep it for another time.',r:''}]};
  };
}
function partStage(id){
  const w=S.women[id],P=WOMEN[id];
  return ()=>({txt:`The ${['morning','afternoon','evening','evening'][S.blk]} is ending. ${P.first} lingers.`,opts:[
    {t:'Say goodbye warmly.',line:'goodbye_warm',r:'She squeezes your hand.'},
    {t:'Steal a kiss.',line:'steal_kiss',chk:['ner',12],tags:['lasting'],fx:w=>{if(rnd()<.35){addNote(w,'seen'+S.day,noFamily(id)?'Someone saw us kiss. People are talking.':'Someone saw us kiss. Her family knows.');outcome(id,'seen_kissing');toast(noFamily(id)?'Someone saw. People will talk.':`Someone saw. ${P.first}'s family will hear of it.`)}},fail:{line:'kiss_missed',r:'She turns her head at the last second. You kiss the air beside her ear, and neither of you mentions it.'},r:'For a moment the whole city goes quiet.'},
    {t:noFamily(id)?'“I mean to ask you to marry me.”':'“I mean to ask your family for your hand.”',req:()=>!w.invited,tags:['lasting'],fx:w=>{w.invited=leaning(id)==='glad'},r:()=>saysToAsking(id)}]});
}
function afterCasual(id){const w=S.women[id];if(w.canAsk){w.canAsk=false;schedule(id)}else closeOv()}
