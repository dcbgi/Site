/* Her answer to a proposal (see docs/SPEC.txt → HER ANSWER).
   She weighs how much she likes you (attraction + courtship), her personality
   (her own bar), and her love for money against your means. Her parents hold a
   veto: their approval comes from your means vs. what they expect (scaled by
   their love for money), your reputation, your job's Prestige, and their favor
   from your interactions. If they veto, she elopes only if infatuated.
   A refused proposal removes her for good. Weights are drafts. */
/* What she'd give up (designer, 2026-12-25): her life = (family wealth +
   2 × standing) ÷ 3, or her dream for women who aim higher; minus your means,
   never below 0. Liking needed = her bar + what she'd give up × her love for
   money ÷ 10, capped at 10. */
function herLife(id){const T=TRAITS[id];const w=TUNING.herAnswer.standingWeight;return T.dream??(T.P.wealth+w*T.standing)/(1+w)}
function givesUp(id){const T=TRAITS[id];return T.wantsOut?0:Math.max(0,herLife(id)-means())}
function herBar(id){const T=TRAITS[id],m=T.mind&&T.mind(S.women[id]);return m??T.yes}
const likingNeeded=id=>Math.min(10,herBar(id)+givesUp(id)*TRAITS[id].money/10);
const herYes=id=>liking(id)>=likingNeeded(id);
/* Eloping against her family: liking needed + standing × 0.15, capped at 10. */
const elopeBar=id=>Math.min(10,likingNeeded(id)+TRAITS[id].standing*TUNING.herAnswer.elopePerStanding);
/* Likes you enough to put up with a lot, the same bar as eloping: e.g. paying when you can't (designer). */
const putsUpWith=id=>liking(id)>=elopeBar(id);
/* Her parents (designer, option C): does your job, by their own ranking, and
   your home meet what they expect? Then reputation and their favor decide.
     meets:  yes, unless your reputation is poor or the visits went badly
     short:  yes only if they care little about money, like you, and your
             reputation is good
   A woman with no family to speak of has no veto. */
const HOMES=['boarding','cottage','apartment','house','mansion'];
const myHome=()=>S.home||'boarding';
function parentsSay(id){
  const P=TRAITS[id].P,w=S.women[id],R=TUNING.reputation,F=TUNING.favor;
  if(!P.job)return true;
  const best=Math.max(-1,...careersSeen().map(k=>P.rank.indexOf(k)));
  const meets=best>=P.rank.indexOf(P.job)&&HOMES.indexOf(myHome())>=HOMES.indexOf(P.home);
  if(meets)return S.rep>=R.poor&&w.fam>=F.cold;
  return P.love<=TUNING.parents.lowMoneyLove&&w.fam>=F.warm&&S.rep>=R.good;
}
/* 'yes' | 'no' | 'veto' | 'elope' */
function decide(id){
  if(!herYes(id))return 'no';
  if(parentsSay(id))return 'yes';
  return liking(id)>=elopeBar(id)?'elope':'veto';
}
/* Her answer takes effect and is saved the moment she gives it, so a refresh
   can't undo it. A yes is remembered until the vows are said. */
function settleAnswer(id,out){
  const w=S.women[id];
  if(out==='elope'){repAdd(TUNING.elope.repLoss);S.flags.eloped=id;addNote(w,'eloped','We eloped. Her family has cut her off.')}
  if(out==='yes'||out==='elope')S.flags.vows=id;
  else{w.gone='refused';dropDates(id);addNote(w,'refused',out==='no'?'She turned down my proposal.':'Her family refused me.')}
  logEvent('Answer',`${WOMEN[id].name}: ${{yes:'yes',elope:'yes, without her family',no:'she said no',veto:'her family said no'}[out]}`);
  save();
}
function aloneNow(){if(S.roster.every(k=>S.women[k].gone)){S.over=true;setTimeout(()=>ending('alone'),300)}}
/* After loading: pick up an answer that was given but not played out. */
function resumeAnswer(){if(S.flags.vows)vows(S.flags.vows);else aloneNow()}

/* Propose at any time: wherever she is and you've met her. */
onPlace('*',(add,id)=>{
  for(const who of womanAt(id)){const w=S.women[who];if(!w.met||w.gone)continue;
    add(`Propose to ${WOMEN[who].first}`,'Asks for her hand, here and now',true,'',()=>proposal(who))}
});
