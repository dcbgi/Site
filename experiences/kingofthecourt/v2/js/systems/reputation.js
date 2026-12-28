/* Reputation: what people say about you. 0–10, starts at 5 (designer).
   Events move it (TUNING.reputation); it never leaves 0–10. */
const repAdd=n=>{S.rep=Math.max(0,Math.min(10,S.rep+n))};
/* Something people heard about you: a row in TUNING.reputation. once: a name for things that only
   impress anyone the first time in a life (S.repOnce). */
function heardOf(name,once){
  if(once){if((S.repOnce=S.repOnce||{})[once])return;S.repOnce[once]=1}
  repAdd(TUNING.reputation[name]);logEvent('Reputation',name);
}
/* A week is over: you turned up for every shift you were expected for, and there was at least one.
   S.kept counts the shifts kept or made up; S.miss the ones missed. */
function weekOfWork(){
  if(S.kept>0&&!Object.values(S.miss).some(n=>n>0))heardOf('fullWeek');
  S.kept=0;
}
