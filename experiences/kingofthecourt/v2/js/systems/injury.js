/* Injuries (see docs/SPEC.txt → ROLLS → Injury).
   Dangerous jobs only. A dangerous moment happens every shift at a dangerous
   job, and on fewer of them after a promotion (danger in data/ladder.js). risk = base × 2^((100 − Health)/23.3), capped at 95%. A hidden bare d20
   decides it: hurt if it shows round(risk × 20) or lower (the spec's table:
   5% → 1, 22% → 1–4, 40% → 1–8, 95% → 1–19). Working injured without medicine ("suffer through") adds 10
   percentage points. */
const INJ=TUNING.injury;

const SEVERITY=['','Minor','Painful','Serious','Severe','Gruesome'];
/* [name, severity, game days to heal, places] */
const INJURIES=[
  ['stubbed toe',1,1,['dock','smithy','brawl']],
  ['puncture wound',2,1,['dock','smithy']],
  ['gash',2,1,['dock','smithy','brawl']],
  ['burned hand',3,1,['smithy']],
  ['wrenched back',3,1,['dock','smithy']],
  ['concussion',4,1,['dock','brawl']],
  ['broken toe',3,3,['dock']],
  ['broken finger',3,3,['smithy','brawl']],
  ['cracked ribs',4,3,['dock','brawl']],
  ['broken arm',5,4,['dock','smithy','brawl']],
  ['crushed foot',5,5,['dock']]
];

/* 'a gash', but 'cracked ribs' */
const anInjury=n=>/s$/.test(n)?n:'a '+n;

function injuryRisk(job){
  let r=INJ.baseRisk[job]*Math.pow(2,(100-S.health)/INJ.doublingHealth);
  if(S.inj>0&&S.injMode==='suffer')r+=INJ.sufferExtra;
  return Math.min(INJ.cap,r);
}

/* Returns the injury that happened, or null. */
function dangerousMoment(job){
  if(LADDER[job]&&rnd()>=(step(job).danger??1))return null;
  if(d20()>Math.round(injuryRisk(job)*20))return null;
  const pool=INJURIES.filter(x=>x[3].includes(job));
  const [name,sev,days]=pool[Math.floor(rnd()*pool.length)];   // which injury: open decision; random for now
  hurt(sev*INJ.healthPerSeverity);
  S.inj=Math.max(S.inj,days);S.injMode=null;S.injName=name;
  return {name,sev,days};
}

/* Can a dangerous job be worked while hurt? Only after choosing medicine or to suffer through. */
const injuredBlock=()=>S.inj>0&&!S.injMode?`You're hurt (${S.injName}). Heals in ${S.inj} more day${S.inj>1?'s':''}.`:'';

function injuryScreen(I,then){
  const d=`${I.days} day${I.days>1?'s':''}`;
  openOv(`<h2>Hurt on the job</h2><p class="ui-story">You sustained a ${SEVERITY[I.sev].toLowerCase()} injury while on the job: ${anInjury(I.name)}. It will fully heal in ${d}.</p>
   <div class="ui-options"><button data-m="rest">Rest</button><button data-m="laud" ${can(ITEMS.laudanum)?'':'disabled'}>Take pain medication (${priceOf('laudanum')})</button><button data-m="suffer">Suffer through</button></div>`);
  $('#ovc').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{
    const m=b.dataset.m;
    if(m==='laud'){
      attempt(ITEMS.laudanum,{pass:()=>{S.injMode='laud';toast(`Laudanum from the apothecary. ${priceOf('laudanum')}. The pain dulls.`);takeDose(then||closeOv)}});
      return;
    }
    if(m==='suffer')S.injMode='suffer';
    if(m==='rest')S.injMode=null;
    then?then():closeOv();
  });
}
