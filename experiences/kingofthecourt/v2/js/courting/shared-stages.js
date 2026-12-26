/* ---------- shared stages ---------- */
function giftStage(id){
  return ()=>{
    const have=Object.keys(S.inv).filter(k=>S.inv[k]>0&&!GIFTS[k].nogift);
    if(!have.length)return null;
    return {txt:`You have something for ${WOMEN[id].first}…`,opts:[...have.map(g=>{const v=giftScore(id,g);return {t:`Give her ${GIFTS[g].n.toLowerCase()}.`,e:v,tags:['charming','lasting'],fx:()=>{S.inv[g]--;{const CT=TUNING.courtship;court(id,Math.max(-CT.giftMax,Math.min(CT.giftMax,v*CT.giftScale)))}},r:giftReact(id,g,v)}}),{t:'Keep it for another time.',e:0,r:''}]};
  };
}
function partStage(id){
  const w=S.women[id],P=WOMEN[id];
  return ()=>({txt:`The ${['morning','afternoon','evening','evening'][S.blk]} is ending. ${P.first} lingers.`,opts:[
    {t:'Say goodbye warmly.',tags:['charming'],e:1,r:'She squeezes your hand.'},
    {t:'Steal a kiss.',chk:['ner',12],e:1.5,tags:['charming','lasting'],fx:w=>{if(rnd()<.35){w.fam=Math.max(0,w.fam-3);addNote(w,'seen'+S.day,noFamily(id)?'Someone saw us kiss. People are talking.':'Someone saw us kiss. Her family knows.');repAdd(TUNING.reputation.seenKissing);toast(noFamily(id)?'Someone saw. People will talk.':`Someone saw. ${P.first}'s family will hear of it.`)}},fail:{tags:['charming'],e:-1,r:'She turns her head at the last second. You kiss the air beside her ear, and neither of you mentions it.'},r:'For a moment the whole city goes quiet.'},
    {t:noFamily(id)?'“I mean to ask you to marry me.”':'“I mean to ask your family for your hand.”',e:0,tags:['lasting'],fx:()=>{S.flags.propose=id},r:'She goes very still. Then: “Then ask.”'}]});
}
function afterCasual(id){const w=S.women[id];if(w.canAsk){w.canAsk=false;schedule(id)}else closeOv()}
