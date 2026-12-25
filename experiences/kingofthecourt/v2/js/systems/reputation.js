/* Reputation: what people say about you. 0–10, starts at 5 (designer).
   Events move it (TUNING.reputation); it never leaves 0–10. */
const repAdd=n=>{S.rep=Math.max(0,Math.min(10,S.rep+n))};
