/* Jobs: hiring, shifts, pay */
const HIRE={dock:[.45,.3,.2,0],smithy:[.15,.15,.15,.2],telegraph:[.15,.15,.15,.15],clerk:[.12,.12,.2,.45],bartend:[.2,.25,.2,.2]};
const hireChance=k=>HIRE[k][season()]*(S.flags.badRec>S.day?.5:1);
const WEEKLY=['smithy','telegraph','clerk'];
const lc=s=>s[0].toLowerCase()+s.slice(1);
const TITLE={dock:'Dock laborer',smithy:'Blacksmith’s striker',telegraph:'Telegraph operator',clerk:'Shop clerk',bartend:'Bartender'};
const EXPECT={dock:'Monday to Saturday, morning and afternoon (not in winter)',smithy:'Monday to Saturday, morning and afternoon',telegraph:'One shift a day, Monday to Saturday: morning, afternoon or evening',clerk:'Monday to Saturday afternoons',bartend:'Friday and Saturday evenings'};
function hire(k){delete S.flags['quit_'+k];S.hired[k]=1;S.hiredOn[k]=S.day;S.miss[k]=0;delete S.open[k];toast(`Hired: ${TITLE[k]}. Expected: ${lc(EXPECT[k])}.`)}
/* What a job needs besides an opening and a shift. */
const JOB_NEEDS={smithy:{muscle:3}};
function quitJob(k){
  if(S.owed[k]){S.money+=S.owed[k];toast(`Collected ${fmt(S.owed[k])} in wages owed.`);delete S.owed[k]}
  delete S.hired[k];S.ban[k]=S.day+14;S.flags['quit_'+k]=1;
  (S.flags.fired=S.flags.fired||[]).push(`Quit as ${lc(TITLE[k])} (${SEAS[season()]} ${year()}).`);toast(`You quit as ${lc(TITLE[k])}.`);
}
function dateClash(blocks){for(let b=S.blk;b<S.blk+blocks;b++){const d=S.dates.find(x=>x.day===S.day&&x.blk===b&&b>S.blk);if(d)return d}return null}
function work(blocks,fn){
  const d=dateClash(blocks);
  if(d){choose('A date conflicts',`Working this shift means missing your date with ${WOMEN[d.who].first} (${BL[d.blk].toLowerCase()}).`,[{t:'Work anyway',f:fn},{t:'Never mind',f:closeOv}]);return}
  fn();
}
const JNAME={dock:'the docks',smithy:'the forge',telegraph:'the telegraph office',bartend:'the saloon',clerk:'the State Street store'};
/* Skill gains for one shift, from TUNING.jobGain. */
const shiftGains=(job,q)=>Object.entries(TUNING.jobGain[job]).map(([k,[m,b]])=>[k,m*q+b]);
function payout(job,q,pay,gains){
  S.worked[job]=S.day;
  S.shifts=S.shiftsDay===S.day?S.shifts+1:1;S.shiftsDay=S.day;if(job==='dock'||job==='smithy'){S.heavyDay=S.day;S.clean=Math.max(0,S.clean-30)}else if(job!=='trade')S.clean=Math.max(0,S.clean-8);
  const weekly=WEEKLY.includes(job);
  if(weekly)S.owed[job]=(S.owed[job]||0)+pay;else S.money+=pay;S.jobs[job]=(S.jobs[job]||0)+1;for(const[k,v]of gains)gain(k,v);
  const grade=q>=.85?'Excellent work.':q>=.6?'Solid work.':q>=.3?'A rough shift.':'A poor showing.';
  markWorked();
  if(['dock','smithy'].includes(job))gain('sta',TUNING.growth.physicalShiftStamina);
  if(isDangerous(job))gain('ner',TUNING.growth.dangerousShiftNerve);
  const injured=isDangerous(job)?dangerousMoment(job):null;
  openOv(`<h2>${grade}</h2><p class="big2">${weekly?`Earned ${fmt(pay)}`:`Paid ${fmt(pay)}`}</p>${weekly?`<p class="muted">Added to your wages, paid Saturday evening. Owed so far: ${fmt(S.owed[job])}.</p>`:''}<div class="row"><button class="pri" id="cont">Continue</button></div>`);
  $('#cont').onclick=()=>afterShift(job,()=>{injured?injuryScreen(injured):closeOv()});
}
