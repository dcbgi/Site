/* Her answer to a proposal (see docs/SPEC.txt → HER ANSWER).
   She weighs how much she likes you (attraction + courtship), her personality
   (her own bar), and her love for money against your means. Her parents hold a
   veto (familyCheck): what they make of your work and home, your reputation, and
   their favor from your interactions. If they veto, she elopes only if infatuated.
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
/* THE FAMILY'S CHECK: would they have you? Your work and your home carry labels, and they have a
   feeling about each (FAMILY_VIEWS). Together those have to come to what they ask. Then your
   reputation, and how the visits went. If it falls short, they hold your work against you, or your
   home if that's what they like least.
   Care little about money, like you, and hear well of you, and they'll overlook it (designer).
   Gives back {pass, outcome, why}, why: 'work' | 'home' | 'name' | 'cold'.
   A woman with no family to speak of has nobody to check. */
const viewOf=(id,labels)=>labels.reduce((n,l)=>n+FAMILY_VIEWS[id][l][0],0);
function familyCheck(id){
  const no=why=>({pass:false,outcome:`family_check_fail_${why}`,why}),yes={pass:true,outcome:'family_check_pass',why:''};
  if(noFamily(id))return yes;
  const w=S.women[id],R=TUNING.reputation,F=TUNING.favor,work=viewOf(id,workLabels()),home=viewOf(id,homeLabels());
  if(work+home<FAMILY_VIEWS[id].asks){
    const overlook=TRAITS[id].P.love<=TUNING.parents.lowMoneyLove&&w.fam>=F.warm&&S.rep>=R.good;
    return overlook?yes:no(home<0&&home<work?'home':'work')}
  return S.rep<R.poor?no('name'):w.fam<F.cold?no('cold'):yes;
}
/* 'yes' | 'no' | 'veto' | 'elope' */
function decide(id){
  if(!herYes(id))return 'no';
  if(familyCheck(id).pass)return 'yes';
  return liking(id)>=elopeBar(id)?'elope':'veto';
}
/* Her answer takes effect and is saved the moment she gives it, so a refresh
   can't undo it. A yes is remembered until the vows are said. */
function settleAnswer(id,out){
  const w=S.women[id];
  if(out==='veto'||out==='elope')logEvent('Outcome',`${WOMEN[id].name}: ${familyCheck(id).outcome}`);
  if(out==='elope'){repAdd(TUNING.elope.repLoss);S.flags.eloped=id;addNote(w,'eloped','We eloped. Her family has cut her off.')}
  if(out==='yes'||out==='elope')S.flags.vows=id;
  else{w.gone='refused';dropDates(id);addNote(w,'refused',out==='no'?'She turned down my proposal.':'Her family refused me.')}
  logEvent('Answer',`${WOMEN[id].name}: ${{yes:'yes',elope:'yes, without her family',no:'she said no',veto:'her family said no'}[out]}`);
  save();
}
function aloneNow(){if(S.roster.every(k=>S.women[k].gone)){S.over=true;setTimeout(()=>ending('alone'),300)}}
/* After loading: pick up an answer that was given but not played out. */
function resumeAnswer(){if(S.flags.vows)vows(S.flags.vows);else aloneNow()}
