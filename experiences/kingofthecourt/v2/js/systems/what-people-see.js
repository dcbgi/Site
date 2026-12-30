/* WHAT PEOPLE CAN SEE OF YOU: the work you do and where you live. Never your bank balance.
   Positions and homes say what they are with labels (is); each family has its own feeling about
   every label (data/family-views.js). */
/* Work without a boss, so it isn't on the ladder. week: what people suppose it brings in. */
const OTHER_WORK={
 trade:{is:['speculates'],week:30},
 brawl:{is:['fights_for_money'],week:20}
};
/* A shorter shift counts for its share of the pay. */
const shiftsAWeek=k=>{const J=shiftOf(k);return (J.expect||MON_SAT).reduce((n,d)=>n+(((J.on||{})[d]||{}).pay||1),0)};
/* Every line of work you can be seen in: the positions you hold, the trading floor if you've
   traded in the last two weeks, fighting if you've fought in the last two weeks. */
function workSeen(){
  const lately=d=>d!=null&&S.day-d<=14;
  return [...Object.keys(S.hired).filter(k=>S.word[k]!=='fired').map(k=>({is:step(k).is,week:step(k).pay[1]*shiftsAWeek(k)})),
    ...(S.jobs.trade&&lately(S.lastTrade)?[OTHER_WORK.trade]:[]),...(lately(S.lastBrawl)?[OTHER_WORK.brawl]:[])];
}
/* The labels that go with them, each once. */
function workLabels(){const w=workSeen();return w.length?[...new Set(w.flatMap(x=>x.is))]:['no_work']}
const homeLabels=()=>HOMES[myHome()].is;
/* The life you can offer, 0–10: from your best-paid work's weekly pay, and your home. */
function means(){
  const M=TUNING.means,best=Math.max(0,...workSeen().map(x=>x.week));
  return Math.min(10,(best?M.working+M.pay*Math.sqrt(best):0)+HOMES[myHome()].offers);
}
