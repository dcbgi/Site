/* Jobs: hiring, shifts, pay */
const HIRE={dock:[.45,.3,.2,0],smithy:[.15,.15,.15,.2],telegraph:[.15,.15,.15,.15],clerk:[.12,.12,.2,.45],bartend:[.2,.25,.2,.2]};
const hireChance=k=>HIRE[k][season()]*(S.flags.badRec>S.day?.5:1);
const WEEKLY=['smithy','telegraph','clerk'];
const lc=s=>s[0].toLowerCase()+s.slice(1);
/* Where you stand at a job (data/ladder.js): 0 when hired, then one for each promotion. */
const rung=k=>Math.min((S.rung||{})[k]||0,LADDER[k].length-1);
const step=k=>LADDER[k][rung(k)];
const jobTitle=k=>step(k).title;
const missesAllowed=k=>step(k).misses||1;
/* One more missed shift this season and you're out. */
const lastChance=k=>S.miss[k]>=missesAllowed(k)&&S.word[k]!=='fired';
/* EXTRA SHIFTS make up for missed ones, one for one, in the same week, before or after (designer).
   Extra: you weren't expected that day, or you'd already worked a shift there, or you covered for another man.
   S.extra counts the ones you have in hand. It's wiped on Monday, along with S.miss. */
const isExtra=k=>!expected(k)||S.worked[k]===S.day;
function creditExtra(k,n){
  for(;n>0;n--){
    if(S.miss[k]>0&&S.word[k]!=='fired'){S.miss[k]--;delete S.word[k];S.kept=(S.kept||0)+1}
    else(S.extra=S.extra||{})[k]=(S.extra[k]||0)+1;
  }
}
/* You didn't turn up. Is there an extra shift in hand to cover it? */
function coveredByExtra(k){
  if(!((S.extra||{})[k]>0))return false;
  S.extra[k]--;S.kept=(S.kept||0)+1;return true;
}
/* A new step is new work: good shifts and perfect ones are counted afresh. */
function setRung(k,n){(S.rung=S.rung||{})[k]=n;delete (S.good||{})[k];delete (S.perfect||{})[k]}
function hire(k){delete S.left[k];delete S.word[k];S.hired[k]=1;S.hiredOn[k]=S.day;S.miss[k]=0;delete (S.extra||{})[k];delete S.open[k];toast(`Hired: ${jobTitle(k)}. Expected: ${shiftOf(k).text}.`)}
/* You only know a place is hiring if you read it in the paper's ads or asked there. Knowing holds
   for as long as that opening does (S.heardHiring: the job, and the opening's last day). */
const learnHiring=k=>{if(S.open[k]>=S.day)(S.heardHiring=S.heardHiring||{})[k]=S.open[k]};
const knowsHiring=k=>S.open[k]>=S.day&&(S.heardHiring||{})[k]===S.open[k];
/* What a job needs besides an opening and a shift. */
const JOB_NEEDS={smithy:{muscle:3}};
/* However it ends, wages earned so far go on Friday's check, and they won't want you back for a while. */
function leaveJob(k,how){
  delete S.hired[k];delete S.word[k];S.left[k]=how;S.ban[k]=S.day+TUNING.jobs[how+'Days'];
  (S.flags.fired=S.flags.fired||[]).push(`${how==='quit'?'Quit':'Let go'} as ${lc(jobTitle(k))} (${SEAS[season()]} ${year()}).`);
  if(rung(k))setRung(k,0);delete (S.good||{})[k];
}
function quitJob(k){const was=lc(jobTitle(k));leaveJob(k,'quit');toast(`You quit as ${was}.`)}
const LEFT_SAY={quit:'“You walked out on us. No.”',fired:'“You had your chance here.”'};
const lastPay=k=>S.owed[k]>0||S.checks[k]?' “Your last check will be here Friday.”':'';
/* A missed shift is only a mark in the boss's book. You hear about it when you next turn up
   while he's there: a warning, or that you no longer have the job. */
/* Is he there? While the place is open, or when your own shift can start. */
const bossIn=k=>!closed(SHIFTS[k].at)||!noShift(k,S.day,S.blk);
function bossWord(id){
  const k=Object.keys(S.word).find(k=>S.hired[k]&&SHIFTS[k].at===id);if(!k||!bossIn(k))return false;
  const word=S.word[k],was=jobTitle(k);delete S.word[k];
  if(word==='fired'){const pay=lastPay(k),done=missesAllowed(k)>1?'“Time and again you were meant to be here, and you weren’t. You’re done.”':'“Twice you were meant to be here, and twice you weren’t. You’re done.”';leaveJob(k,'fired');repAdd(TUNING.reputation.fired);S.flags.badRec=S.day+14;
    choose(was,`${done}${pay}`,[{t:'Continue',f:()=>openLoc(id)}])}
  else choose(was,lastChance(k)?'“You missed your shift. That’s your warning. Miss another this season and you’re out.”':'“You missed your shift. I can cover for a man in your position now and then. Don’t make a habit of it.”',[{t:'Continue',f:()=>openLoc(id)}]);
  return true;
}
/* PROMOTIONS. When you turn up and the boss is there: enough good shifts since the last step, the skill
   for the next one, and no shift missed this season. Say no and he asks again after as much work. */
const readyFor=k=>{const n=LADDER[k][rung(k)+1];return !!n&&((S.good||{})[k]||0)>=n.after&&sk(n.skill[0])>=n.skill[1]&&!S.miss[k]&&!S.word[k]};
function bossOffer(id){
  const k=Object.keys(S.hired).find(k=>SHIFTS[k].at===id&&readyFor(k));if(!k||!bossIn(k))return false;
  const up=rung(k)+1,n=LADDER[k][up],now=shiftOf(k).text,then=((SHIFTS[k].promoted||[])[up-1]||SHIFTS[k]).text;
  choose(n.title,`“You do good work. I need a ${lc(n.title)}, and I’d like it to be you. It’s quicker work, and harder. It pays ${payRange(n)} a shift.${then===now?'':` I’d want you here ${then}.`}”`,[
    {t:'Take it',f:()=>{setRung(k,up);S.hiredOn[k]=S.day;heardOf('promoted',n.title);toast(`Promoted: ${n.title}.`);openLoc(id)}},
    {t:'Stay where you are',f:()=>{S.good[k]=0;openLoc(id)}}]);
  return true;
}
/* A shift's pay at today's wages, with extra for working a holiday. */
const shiftPay=n=>todays(n*(holiday()?TUNING.jobs.holidayPay:1));
/* What a step on the ladder pays for a score q, from 0 to 1 (perfect), before shiftPay. */
const wageAt=(st,q)=>st.pay[0]+(st.pay[1]-st.pay[0])*q+(st.tips||0)*sk('cha');
/* The same, for the shift you'd work today: a shorter one earns its share (SHIFTS pay). */
const wage=(k,q)=>wageAt(step(k),q)*(shiftOf(k).pay||1);
const range=at=>[0,1].map(q=>fmt(shiftPay(at(q)))).join('–');
const payRange=st=>range(q=>wageAt(st,q));
const paysText=k=>`pays ${range(q=>wage(k,q))}${holiday()?', time and a half for the holiday':''}`;
const JNAME={dock:'the docks',smithy:'the forge',telegraph:'the telegraph office',bartend:'the saloon',clerk:'the State Street store'};
/* Skill gains for one shift, from TUNING.jobGain. */
const shiftGains=(job,q)=>Object.entries(TUNING.jobGain[job]).map(([k,[m,b]])=>[k,m*q+b]);
/* The work is done: something may happen on the job, then the boss gives his verdict. */
function payout(job,q){
  if(q>=1)(S.perfect=S.perfect||{})[job]=(S.perfect[job]||0)+1;
  if(q>=TUNING.jobs.goodShift)(S.good=S.good||{})[job]=(S.good[job]||0)+1;
  maybeEncounter('work',job,g=>shiftOver(job,q,shiftPay(wage(job,q)),shiftGains(job,q),g.extraShift||0));
}
/* Enough perfect shifts at a job (full pay) and you can work it without playing it. A mindless
   shift counts as a score of mindlessScore, for pay and for skills. */
const canMindless=job=>((S.perfect||{})[job]||0)>=TUNING.jobs.mindlessAfter;
/* extra: the share of another man's shift you worked as well. It takes the next part of the day. */
function shiftOver(job,q,pay,gains,extra){
  const long=shiftOf(job).long;
  const more=shiftPay(extra*wage(job,.5));pay=cents(pay+more);
  creditExtra(job,(isExtra(job)?1:0)+(extra?1:0));S.worked[job]=S.day;
  S.shifts=(S.shiftsDay===S.day?S.shifts:0)+(extra?2:1);S.shiftsDay=S.day;if(job==='dock'||job==='smithy'){S.heavyDay=S.day;S.clean=Math.max(0,S.clean-30)}else S.clean=Math.max(0,S.clean-8);
  const weekly=WEEKLY.includes(job);
  if(weekly)S.owed[job]=cents((S.owed[job]||0)+pay);else earn(pay);S.jobs[job]=(S.jobs[job]||0)+1;for(const[k,v]of gains)gain(k,v);
  const grade=q>=.85?'Excellent work.':q>=TUNING.jobs.goodShift?'Solid work.':q>=.3?'A rough shift.':'A poor showing.';
  markWorked();
  if(['dock','smithy'].includes(job))gain('sta',TUNING.growth.physicalShiftStamina);
  if(isDangerous(job))gain('ner',TUNING.growth.dangerousShiftNerve);
  const injured=isDangerous(job)?dangerousMoment(job):null;
  const friday=wd()<PAYDAY?'Friday':'next Friday';
  advance(long+(extra?1:0));
  openOv(`<h2>${grade}</h2><p class="ui-large">${weekly?`Earned ${fmt(pay)}`:`Paid ${fmt(pay)}`}</p>${extra?`<p class="ui-muted">${fmt(more)} of that is for the extra shift.</p>`:''}${weekly?`<p class="ui-muted">It goes on your next check, ${fmt(S.owed[job])} so far. Collect it here from ${friday}.</p>`:''}<div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);
  $('#cont').onclick=()=>{injured?injuryScreen(injured):closeOv()};
}
