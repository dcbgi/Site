/* Jobs: hiring, shifts, pay */
const HIRE={dock:[.45,.3,.2,0],smithy:[.15,.15,.15,.2],telegraph:[.15,.15,.15,.15],clerk:[.12,.12,.2,.45],bartend:[.2,.25,.2,.2]};
const hireChance=k=>HIRE[k][season()]*(S.flags.badRec>S.day?.5:1);
const WEEKLY=['smithy','telegraph','clerk'];
const lc=s=>s[0].toLowerCase()+s.slice(1);
const TITLE={dock:'Dock laborer',smithy:'Blacksmith’s striker',telegraph:'Telegraph operator',clerk:'Shop clerk',bartend:'Bartender'};
const EXPECT={dock:'Monday to Saturday, morning and afternoon (not in winter)',smithy:'Monday to Saturday, morning and afternoon',telegraph:'one shift a day, Monday to Saturday: morning, afternoon or evening',clerk:'Monday to Saturday afternoons',bartend:'Friday and Saturday evenings'};
function hire(k){delete S.left[k];delete S.word[k];S.hired[k]=1;S.hiredOn[k]=S.day;S.miss[k]=0;delete S.open[k];toast(`Hired: ${TITLE[k]}. Expected: ${EXPECT[k]}.`)}
/* You only know a place is hiring if you read it in the paper's ads or asked there. Knowing holds
   for as long as that opening does (S.heardHiring: the job, and the opening's last day). */
const learnHiring=k=>{if(S.open[k]>=S.day)(S.heardHiring=S.heardHiring||{})[k]=S.open[k]};
const knowsHiring=k=>S.open[k]>=S.day&&(S.heardHiring||{})[k]===S.open[k];
/* What a job needs besides an opening and a shift. */
const JOB_NEEDS={smithy:{muscle:3}};
/* However it ends, wages earned so far go on Friday's check, and they won't want you back for a while. */
function leaveJob(k,how){
  delete S.hired[k];delete S.word[k];S.left[k]=how;S.ban[k]=S.day+TUNING.jobs[how+'Days'];
  (S.flags.fired=S.flags.fired||[]).push(`${how==='quit'?'Quit':'Let go'} as ${lc(TITLE[k])} (${SEAS[season()]} ${year()}).`);
}
function quitJob(k){leaveJob(k,'quit');toast(`You quit as ${lc(TITLE[k])}.`)}
const LEFT_SAY={quit:'“You walked out on us. No.”',fired:'“You had your chance here.”'};
const lastPay=k=>S.owed[k]>0||S.checks[k]?' “Your last check will be here Friday.”':'';
/* A missed shift is only a mark in the boss's book. You hear about it when you next turn up
   while he's there: a warning, or that you no longer have the job. */
function bossWord(id){
  const k=Object.keys(S.word).find(k=>S.hired[k]&&SHIFTS[k].at===id);if(!k||closed(id))return false;
  const word=S.word[k];delete S.word[k];
  if(word==='fired'){const pay=lastPay(k);leaveJob(k,'fired');repAdd(TUNING.reputation.fired);S.flags.badRec=S.day+14;
    choose(TITLE[k],`“Twice you were meant to be here, and twice you weren’t. You’re done.”${pay}`,[{t:'Continue',f:()=>openLoc(id)}])}
  else choose(TITLE[k],'“You missed your shift. That’s your warning. Miss another this season and you’re out.”',[{t:'Continue',f:()=>openLoc(id)}]);
  return true;
}
/* What a shift pays, worst to best, before the years are added on. */
const PAY={dock:[.8,1.6],smithy:[1.1,2.4],telegraph:[.35,.8],clerk:[.45,1],bartend:[.5,1.2]};
/* A shift's pay at today's wages, with extra for working a holiday. */
const shiftPay=n=>todays(n*(holiday()?TUNING.jobs.holidayPay:1));
/* What each job pays for a score q, from 0 to 1 (perfect), before shiftPay. */
const WAGE={dock:q=>.8+.8*q,smithy:q=>1.1+1.3*q,telegraph:q=>.35+.45*q,clerk:q=>.4+.5*q+.05*sk('cha'),bartend:q=>.5+.7*q+.05*sk('cha')};
const paysText=k=>`pays ${PAY[k].map(n=>fmt(shiftPay(n))).join('–')}${holiday()?', time and a half for the holiday':''}`;
const JNAME={dock:'the docks',smithy:'the forge',telegraph:'the telegraph office',bartend:'the saloon',clerk:'the State Street store'};
/* Skill gains for one shift, from TUNING.jobGain. */
const shiftGains=(job,q)=>Object.entries(TUNING.jobGain[job]).map(([k,[m,b]])=>[k,m*q+b]);
/* The work is done: something may happen on the job, then the boss gives his verdict. */
function payout(job,q){
  if(q>=1)(S.perfect=S.perfect||{})[job]=(S.perfect[job]||0)+1;
  maybeEncounter('work',job,g=>shiftOver(job,q,shiftPay(WAGE[job](q)),shiftGains(job,q),g.extraShift||0));
}
/* Enough perfect shifts at a job (full pay) and you can work it without playing it. A mindless
   shift counts as a score of mindlessScore, for pay and for skills. */
const canMindless=job=>((S.perfect||{})[job]||0)>=TUNING.jobs.mindlessAfter;
/* extra: the share of another man's shift you worked as well. It takes the next part of the day. */
function shiftOver(job,q,pay,gains,extra){
  const more=shiftPay(extra*(PAY[job][0]+PAY[job][1])/2);pay=cents(pay+more);
  S.worked[job]=S.day;
  S.shifts=(S.shiftsDay===S.day?S.shifts:0)+(extra?2:1);S.shiftsDay=S.day;if(job==='dock'||job==='smithy'){S.heavyDay=S.day;S.clean=Math.max(0,S.clean-30)}else S.clean=Math.max(0,S.clean-8);
  const weekly=WEEKLY.includes(job);
  if(weekly)S.owed[job]=cents((S.owed[job]||0)+pay);else earn(pay);S.jobs[job]=(S.jobs[job]||0)+1;for(const[k,v]of gains)gain(k,v);
  const grade=q>=.85?'Excellent work.':q>=.6?'Solid work.':q>=.3?'A rough shift.':'A poor showing.';
  markWorked();
  if(['dock','smithy'].includes(job))gain('sta',TUNING.growth.physicalShiftStamina);
  if(isDangerous(job))gain('ner',TUNING.growth.dangerousShiftNerve);
  const injured=isDangerous(job)?dangerousMoment(job):null;
  const friday=wd()<PAYDAY?'Friday':'next Friday';
  advance(SHIFTS[job].long+(extra?1:0));
  openOv(`<h2>${grade}</h2><p class="big2">${weekly?`Earned ${fmt(pay)}`:`Paid ${fmt(pay)}`}</p>${extra?`<p class="muted">${fmt(more)} of that is for the extra shift.</p>`:''}${weekly?`<p class="muted">It goes on your next check, ${fmt(S.owed[job])} so far. Collect it here from ${friday}.</p>`:''}<div class="row"><button class="pri" id="cont">Continue</button></div>`);
  $('#cont').onclick=()=>{injured?injuryScreen(injured):closeOv()};
}
