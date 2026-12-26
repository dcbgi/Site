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
   on top of the check's own skill (not twice when the check is Nerve).
   bonus: earned beforehand, like the rounds of a fight. */
function skillCheck(k,dc,{dice=[],adv=false,nerve=false,bonus=0}={}){
  const r1=d20(),r=adv?Math.max(r1,d20()):r1;
  const tot=r+bonus+sk(k)+clo(k)+(nerve&&k!=='ner'?sk('ner'):0)+dice.reduce((t,d)=>t+die(sk(d)),0);
  return named(k,r===20||(r!==1&&tot>=dc));
}
/* The result by name, the same shape as a circumstance check: 'nerve_check_pass', 'nerve_check_fail'. */
const named=(k,pass)=>({pass,outcome:`${SK[k].toLowerCase()}_check_${pass?'pass':'fail'}`});

/* Risky activities (trading, gambling): Nerve and an Odds die on a hidden d20.
   Used to soften a bad turn; the thresholds are drafts (docs/OPEN_DECISIONS.txt). */
const luck=dc=>d20()+sk('ner')+die(sk('odd'))>=dc;
