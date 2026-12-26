/* ---------- time ---------- */
function sleep(){endDay();checkMissed(true);save()}
function advance(n){
  for(let k=0;k<n&&!S.over;k++){if(S.blk<3)S.blk++}
  checkMissed();save();
}
function endDay(){
  let wasHungry=false;
  if(S.board){}else if(S.food>0){S.food--;if(S.food===0)quietly('Your food has run out. Buy bread or groceries.')}
  else{wasHungry=true;quietly('You went to bed hungry.')}
  S.clean=Math.max(0,S.clean-8);
  let cold=false;if(season()===3){if(S.coal>0){S.coal--;if(!S.coal)quietly('Your coal has run out. Buy more at the coal yard.')}else{cold=true;quietly('A freezing night with no coal in the stove.')}}
  nightlyHealth(wasHungry,cold);
  if(S.hook.laud)attempt(ITEMS.laudanum_habit,{
    pass:()=>quietly(`You bought your laudanum. ${priceOf('laudanum_habit')}.`),
    fail:()=>{if(!S.inj){S.inj=1;S.injMode=null;S.injName='the shakes'}quietly('No laudanum tonight. Your hands shake.')}});
  /* Missed shifts are only noted here; you hear about it at work (bossWord in jobs.js). */
  for(const k in S.hired)if(expected(k)&&S.worked[k]!==S.day&&S.hiredOn[k]!==S.day&&S.word[k]!=='fired'){
    S.miss[k]=(S.miss[k]||0)+1;S.word[k]=S.miss[k]>=2?'fired':'warned';quietly(`Missed a shift as ${lc(TITLE[k])}.`)}
  if(wd()===RENT_DAY&&S.rentDue>0){S.missedRent++;if(S.missedRent>=2){S.over=true;setTimeout(()=>ending('evicted'),300);return}}
  const oldY=year();
  S.day++;S.blk=0;S.rc=0;
  if(S.health<=0){const fee=Math.min(todays(1),worth());spendSavings(fee);S.health=35;S.blk=3;toast(`You collapsed. The doctor charged ${fmt(fee)}, and you spent the whole day in bed.`)}
  for(const k in S.open)if(S.open[k]<S.day)delete S.open[k];for(const k of Object.keys(TITLE))if(!S.hired[k]&&!S.open[k]&&!(S.ban[k]>S.day)&&rnd()<hireChance(k))S.open[k]=S.day+1+Math.floor(rnd()*4);
  if(S.inj>0){S.inj--;if(!S.inj)S.injMode=null}
  if(wd()===PAYDAY)writeChecks();
  if(wd()===RENT_DAY){S.rentDue=cents(S.rentDue+rentAmt());toast(`Rent is due today: ${fmt(S.rentDue)}.`)}
  else if(wd()===0&&S.rentDue>0)toast('The landlady is still waiting for her rent. She won’t wait past Sunday.');
  if(wd()===0){S.miss={};for(const k in S.word)if(S.word[k]==='warned')delete S.word[k];const i=Math.round(S.bank*100)/10000;if(i>0)S.bank+=i}
  if(can({holds:10})&&rnd()<.05){const l=lose(cents(S.money*.3));toast(`A pickpocket on the streetcar took ${fmt(l)} from you.`)}
  if(year()!==oldY){for(const k in S.sk)gain(k,TUNING.skills.yearlyGain);newYear();hear(`Prices and wages are both up a little this year. The boarding house wants ${price(TUNING.economy.rentRise)} more a week.`)}
  for(const id in S.women){const w=S.women[id];if(w.met&&w.dates>=1&&!w.gone&&S.day-w.last>21){w.gone=true;dropDates(id);addNote(w,'gone',`She accepted another man's proposal. I waited too long.`);hear(`${WOMEN[id].name} is engaged to another man.`);}}
  if(S.roster.every(k=>S.women[k].gone)){S.over=true;setTimeout(()=>ending('alone'),300)}
}
