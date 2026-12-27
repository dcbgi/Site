/* Prices and wages over the years: everything written in the tables is an 1880s starting
   price, and todays(n) is what it comes to now. Whoever shows or charges a price uses it.
   Not raised: stakes and bets, the newspaper (its own history, PAPER_PRICES) and the
   boarding house (rentFor, systems/homes.js). */
const todays=n=>cents(n*Math.pow(1+TUNING.economy.inflation,today().years));
const giftPrice=g=>todays(GIFTS[g].p);

/* PAY. The docks and the bar pay cash after each shift. The forge, the telegraph office and the
   store write a check every Friday morning for the work done since the last one. Checks wait at
   the job until you collect them, even if you no longer work there. */
function writeChecks(){
  for(const k in S.owed){if(!(S.owed[k]>0))continue;
    S.checkNo[k]=(S.checkNo[k]||0)+1;(S.checks[k]=S.checks[k]||[]).push({n:S.checkNo[k],pay:cents(S.owed[k])});delete S.owed[k]}
}
const checkList=k=>S.checks[k].map(c=>`Check ${c.n}: ${fmt(c.pay)}`).join(' · ');
function collectPay(k){
  const t=cents(S.checks[k].reduce((a,c)=>a+c.pay,0));earn(t);delete S.checks[k];toast(`Collected ${fmt(t)}.`);
}
