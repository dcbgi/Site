/* Health (see docs/SPEC.txt → HEALTH).
   Lowered by hunger, being dirty, winter cold, injury, long stretches without
   a day off, and laudanum dependency. Stamina sets how fast it drops.
   Draft amounts, to be tuned in playtesting (docs/OPEN_DECISIONS.txt). */
const HEALTH=TUNING.health;

/* Stamina 1 → losses ×1.2, 5 → ×1.0, 10 → ×0.75 */
const staminaRate=()=>HEALTH.staminaBase-HEALTH.staminaPerPoint*sk('sta');

/* Work done today counts toward a stretch without a day off. */
function markWorked(){if(S.lastWorkDay!==S.day){S.streak=(S.lastWorkDay===S.day-1?(S.streak||0):0)+1;S.lastWorkDay=S.day}}

/* Health change for the night; returns notes for toasts. */
function nightlyHealth(wasHungry,cold){
  let loss=0,gainH=wasHungry?0:HEALTH.rest;
  if(wasHungry)loss+=S.unfed>HEALTH.starvingAfter?HEALTH.starving:HEALTH.hungry;   // tonight is already counted in unfed
  if(S.clean<25)loss+=HEALTH.dirty;
  if(cold)loss+=HEALTH.cold;
  if(S.shiftsDay===S.day&&S.shifts>=HEALTH.overworkShifts)loss+=HEALTH.overwork;
  if(S.heavyDay===S.day)loss+=HEALTH.heavy;
  if(S.lastWorkDay===S.day&&(S.streak||0)>=HEALTH.noDayOffAfter)loss+=HEALTH.noDayOff;
  if(S.hook.laud)loss+=HEALTH.laudanum;
  S.health=Math.max(0,Math.min(100,S.health+gainH+loss*staminaRate()));
}

const hurt=n=>{S.health=Math.max(0,S.health-n)};
