/* ---------- time ---------- */
function sleep(){endDay();checkMissed();save()}
function advance(n){
  for(let k=0;k<n&&!S.over;k++){if(S.blk<3)S.blk++}
  checkMissed();save();
}
function endDay(){
  let wasHungry=false;
  if(S.board){}else if(S.food>0){S.food--;if(S.food===0)toast('Your food has run out. Buy bread or groceries.')}
  else{wasHungry=true;toast('You went to bed hungry.')}
  S.clean=Math.max(0,S.clean-8);
  let cold=false;if(season()===3){if(S.coal>0){S.coal--;if(!S.coal)toast('Your coal has run out. Buy more at the coal yard.')}else{cold=true;toast('A freezing night with no coal in the stove.')}}
  nightlyHealth(wasHungry,cold);
  if(wd()===PAYDAY)for(const k in S.owed){if(S.owed[k]>0&&S.hired[k]){S.money+=S.owed[k];toast(`Payday: ${fmt(S.owed[k])} in wages as ${lc(TITLE[k])}.`)}delete S.owed[k]}
  if(S.hook.laud){if(S.money>=.4){S.money-=.4;toast('You bought your laudanum. 40¢.')}else{if(!S.inj){S.inj=1;S.injMode=null;S.injName='the shakes'}toast('No laudanum tonight. Your hands shake.')}}
  if(VARIANT==='A')for(const k in S.hired){if(expected(k)&&S.worked[k]!==S.day&&S.hiredOn[k]!==S.day){S.miss[k]=(S.miss[k]||0)+1;
    if(S.miss[k]>=2){delete S.hired[k];if(S.owed[k]){toast(`You forfeit ${fmt(S.owed[k])} in unpaid wages.`);delete S.owed[k]}repAdd(TUNING.reputation.fired);S.flags.badRec=S.day+14;S.flags.fired=(S.flags.fired||[]).concat(`Fired as ${TITLE[k].toLowerCase()} for missing shifts (${SEAS[season()]} ${year()}).`);toast(`You've been let go as ${TITLE[k].toLowerCase()}. Too many missed shifts.`)}
    else toast(`You missed your shift as ${TITLE[k].toLowerCase()}. That's your warning. Miss another this season and you're out.`)}}
  const oldY=year();
  S.day++;S.blk=0;S.rc=0;
  if(S.health<=0){const fee=Math.min(1,worth());if(S.money>=fee)S.money-=fee;else{S.bank-=fee-S.money;S.money=0}S.health=35;S.blk=3;toast(`You collapsed. The doctor charged ${fmt(fee)}, and you spent the whole day in bed.`)}
  if(VARIANT==='A'){for(const k in S.open)if(S.open[k]<S.day)delete S.open[k];for(const k of Object.keys(TITLE))if(!S.hired[k]&&!S.open[k]&&!(S.ban[k]>S.day)&&rnd()<hireChance(k))S.open[k]=S.day+1+Math.floor(rnd()*4)}
  if(S.inj>0){S.inj--;if(!S.inj)S.injMode=null}
  if(wd()===RENT_DAY){
    const rent=rentAmt();
    if(S.money>=rent){S.money-=rent;S.missedRent=0;toast(`Sunday: rent paid. ${fmt(rent)}.`)}
    else if(worth()>=rent){const c=S.money;S.money=0;S.bank-=rent-c;S.missedRent=0;toast('Sunday: rent paid, partly from the bank.')}
    else{S.missedRent++;toast(S.missedRent>=2?'You could not pay the rent again.':'You could not pay the rent. The landlady gives you one week.');if(S.missedRent>=2){S.over=true;setTimeout(()=>ending('evicted'),300);return}}
  }
  if(wd()===0){S.miss={};const i=Math.round(S.bank*100)/10000;if(i>0){S.bank+=i;toast(`The bank paid ${fmt(i)} interest.`)}toast(`${SEAS[season()]} ${year()} begins.`);if(season()===2)toast('Autumn. Winter is a week away.');}
  if(holiday())toast(`Today is ${holiday()}. Most businesses are closed.`);
  if(S.money>10&&rnd()<.05){const l=Math.round(S.money*30)/100;S.money-=l;toast(`A pickpocket on the streetcar took ${fmt(l)} from you.`)}
  if(year()!==oldY){for(const k in S.sk)gain(k,TUNING.skills.yearlyGain);newYear();toast(`A year has passed. You are ${age()}.`)}
  for(const id in S.women){const w=S.women[id];if(w.met&&w.dates>=1&&!w.gone&&S.day-w.last>21){w.gone=true;dropDates(id);addNote(w,'gone',`She accepted another man's proposal. I waited too long.`);hear(`${WOMEN[id].name} is engaged to another man.`);toast(`${WOMEN[id].first} is engaged to another man.`)}}
  if(S.roster.every(k=>S.women[k].gone)){S.over=true;setTimeout(()=>ending('alone'),300)}
}
