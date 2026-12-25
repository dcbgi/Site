/* Jobs: hiring, shifts, pay */
const HIRE={dock:[.45,.3,.2,0],smithy:[.15,.15,.15,.2],telegraph:[.15,.15,.15,.15],clerk:[.12,.12,.2,.45],bartend:[.2,.25,.2,.2]};
const hireChance=k=>HIRE[k][season()]*(S.flags.badRec>S.day?.5:1);
const WEEKLY=['smithy','telegraph','clerk'];
const lc=s=>s[0].toLowerCase()+s.slice(1);
const TITLE={dock:'Dock laborer',smithy:'Blacksmith’s striker',telegraph:'Telegraph operator',clerk:'Shop clerk',bartend:'Bartender'};
const EXPECT={dock:'Monday to Saturday, morning and afternoon (not in winter)',smithy:'Monday to Saturday, morning and afternoon',telegraph:'One shift a day, Monday to Saturday: morning, afternoon or evening',clerk:'Monday to Saturday afternoons',bartend:'Friday and Saturday evenings'};
const expected=k=>{const w=wd(),hol=!!holiday();if(k==='bartend')return w===4||w===5;if(w===6)return false;if(k==='telegraph')return true;if(hol)return false;if(k==='dock')return season()!==3;return true};
function hire(k){delete S.flags['quit_'+k];S.hired[k]=1;S.hiredOn[k]=S.day;S.miss[k]=0;delete S.open[k];toast(`Hired: ${TITLE[k]}. Expected: ${lc(EXPECT[k])}.`)}
function dateClash(blocks){for(let b=S.blk;b<S.blk+blocks;b++){const d=S.dates.find(x=>x.day===S.day&&x.blk===b&&b>S.blk);if(d)return d}return null}
function work(blocks,fn){
  const d=dateClash(blocks);
  if(d){choose('A date conflicts',`Working this shift means missing your date with ${WOMEN[d.who].first} (${BL[d.blk].toLowerCase()}).`,[{t:'Work anyway',f:fn},{t:'Never mind',f:closeOv}]);return}
  fn();
}
const JOBS={
 dock:{who:'the dock foreman',sk:'mig',txt:"The foreman doesn't look up from his tally sheet. “You. Ever hauled cargo?”",o:[['Lift a full crate onto the cart to show him.','mig',8],['“I’ll outwork any man on this dock.”','ner',10],['“No, sir. But I learn fast.”',0,.4]]},
 smithy:{who:'the smith',sk:'mig',txt:"The smith wipes his hands and eyes you. “I need a striker who won't quit by noon.”",o:[['Pick up the sledge and swing it for him.','mig',13],['Talk about tempering steel.','acu',13],['“I’ll sweep and haul until I’ve earned the hammer.”',0,.25]]},
 telegraph:{who:'the office manager',sk:'acu',txt:"The manager peers over his spectacles. “Operators must be quick and exact. Are you?”",o:[['Tap out your name in Morse on his desk.','acu',12],['Recite the code from memory, fast.','acu',13],['“I can learn the code in a week.”',0,.3]]},
 bartend:{who:'the saloon keeper',sk:'cha',txt:"The saloon keeper polishes a glass and doesn’t stop. “Can you remember six orders at once and throw out a drunk without breaking a chair?”",o:[['Banter with the regulars at the bar until they’re laughing.','cha',10],['Walk a staggering drunk to the door, politely but firmly.','mig',11],['“I can learn.”',0,.4]]},
 clerk:{who:'the floorwalker',sk:'cha',txt:"The floorwalker looks at your collar, then your cuffs. “State Street expects polish, young man.”",o:[['Win him over with easy charm.','cha',11],['Add up a column of prices in your head on the spot.','acu',12],['“I’m honest, and I’m never late.”',0,.35]]}
};
function interview(k){
  const J=JOBS[k];
  openOv(`<h2>Interview</h2><p class="say">${J.txt}</p><div class="opts">${J.o.map((o,i)=>`<button data-j="${i}">${chkTag(o[1])}${o[0]}</button>`).join('')}</div>`);
  $('#ovc').querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{
    const o=J.o[+b.dataset.j];let ok,line='';
    if(o[1]){ok=check(o[1],o[2],{nerve:true,dice:isDangerous(k)?[]:DICE.steady});if(ok)gain(o[1],.2)}
    else ok=rnd()<o[2];
    reveal(b,ok,null,()=>{
    let left='';if(ok){if(MAIN.includes(k))for(const m of MAIN)if(m!==k&&S.hired[m]){delete S.hired[m];left=m}S.hired[k]=1;S.hiredOn[k]=S.day}else S.ban[k]=S.day+7;
    openOv(`<h2>${ok?'Hired':'Not today'}</h2>${line}<p class="react">${ok?`“Start when you like. Don't make me regret it.”`:`“Come back in a week.”`}</p>${left?`<p class="muted">You gave notice at ${JNAME[left]}. One main job at a time; shift work like the store counter can be held alongside it.</p>`:''}<div class="row"><button class="pri" id="cont">Continue</button></div>`);
    $('#cont').onclick=closeOv;
  })});
}
const MAIN=['dock','smithy','telegraph'];const JNAME={dock:'the docks',smithy:'the forge',telegraph:'the telegraph office',bartend:'the saloon',clerk:'the State Street store'};
const JSK={dock:'mig',smithy:'mig',telegraph:'acu',clerk:'cha',bartend:'cha'};
/* Skill gains for one shift, from TUNING.jobGain. */
const shiftGains=(job,q)=>Object.entries(TUNING.jobGain[job]).map(([k,[m,b]])=>[k,m*q+b]);
function payout(job,q,pay,gains){
  if(VARIANT==='B'&&JSK[job])pay*=1+.04*sk(JSK[job]);
  S.worked[job]=S.day;
  S.shifts=S.shiftsDay===S.day?S.shifts+1:1;S.shiftsDay=S.day;if(job==='dock'||job==='smithy'){S.heavyDay=S.day;S.clean=Math.max(0,S.clean-30)}else if(job!=='trade')S.clean=Math.max(0,S.clean-8);
  const weekly=VARIANT==='A'&&WEEKLY.includes(job);
  if(weekly)S.owed[job]=(S.owed[job]||0)+pay;else S.money+=pay;S.jobs[job]=(S.jobs[job]||0)+1;for(const[k,v]of gains)gain(k,v);
  const grade=q>=.85?'Excellent work.':q>=.6?'Solid work.':q>=.3?'A rough shift.':'A poor showing.';
  markWorked();
  if(['dock','smithy'].includes(job))gain('sta',TUNING.growth.physicalShiftStamina);
  if(isDangerous(job))gain('ner',TUNING.growth.dangerousShiftNerve);
  const injured=isDangerous(job)?dangerousMoment(job):null;
  openOv(`<h2>${grade}</h2><p class="big2">${weekly?`Earned ${fmt(pay)}`:`Paid ${fmt(pay)}`}</p>${weekly?`<p class="muted">Added to your wages, paid Saturday evening. Owed so far: ${fmt(S.owed[job])}.</p>`:''}<div class="row"><button class="pri" id="cont">Continue</button></div>`);
  $('#cont').onclick=()=>afterShift(job,()=>{injured?injuryScreen(injured):closeOv()});
}
