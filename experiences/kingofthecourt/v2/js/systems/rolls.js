/* Hidden rolls (see docs/SPEC.txt → ROLLS). No roll or number is ever shown.
   A check is d20 + skill (+ dress, for Charisma) + any skill dice the
   situation calls for. A natural 20 always succeeds, a natural 1 always fails. */

/* A die sized by a skill level: d1–d10. A skill of 0 adds nothing. */
const die=n=>n>=1?1+Math.floor(rnd()*n):0;

/* Which skill dice a kind of situation adds:
   risky     Odds      (trading, gambling, dangerous jobs)
   steady    Acumen    (checks in non-dangerous careers)
   physical  Reflexes  (fighting, physical jobs, avoiding injury, quick moments)
   joke      Humor     (joke answers) */
const DICE={risky:['odd'],steady:['acu'],physical:['ref'],joke:['hum']};

/* Nerve is a big factor in interaction checks and risky activities
   (docs/SPEC.txt → N nerve): pass nerve:true and Nerve is added to the roll
   on top of the check's own skill (not twice when the check is Nerve). */
function check(k,dc,{dice=[],adv=false,nerve=false}={}){
  const r1=d20(),r=adv?Math.max(r1,d20()):r1;
  const tot=r+sk(k)+clo(k)+(nerve&&k!=='ner'?sk('ner'):0)+dice.reduce((t,d)=>t+die(sk(d)),0);
  return r===20||(r!==1&&tot>=dc);
}

/* How an answer lands, with a die sized by Nerve (dN):
   good answer: gain × (1 + dN/10)   bad answer: loss × (1 − dN/10)
   (a −1 answer becomes −1 + dN/10). */
function land(v){
  if(!v)return 0;
  const n=die(sk('ner'));
  const sc=TUNING.rolls.nerveLandingScale;
  return v>0?v*(1+n/sc):v*(1-n/sc);
}

/* Risky activities (trading, gambling): Nerve and an Odds die on a hidden d20.
   Used to soften a bad turn; the thresholds are drafts (docs/OPEN_DECISIONS.txt). */
const luck=dc=>d20()+sk('ner')+die(sk('odd'))>=dc;
