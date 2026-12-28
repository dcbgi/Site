/* What a new life starts with: every one is random (designer).
   money: [dollars, chance out of 100, how you came by it: one is picked]; the more it is, the rarer.
   trait: added to one skill picked at random; never Odds, which is luck. */
const NEW_LIFE={
 money:[
  [3,60,['It’s what was left after the train ticket.','The farm failed.','You sold your winter coat.']],
  [5,20,['You earned it digging a well.','Your mother gave it to you.']],
  [8,9,['You sold your horse.']],
  [15,6,['You earned it working the harvest.']],
  [25,4,['You saved it over two years as a shop clerk.']],
  [50,1,['You inherited it from an uncle.']]
 ],
 trait:2
};
/* What he starts with, and the story behind it. roll: 0 up to 1 */
const startMoney=(roll=Math.random())=>{let n=roll*100;return (NEW_LIFE.money.find(([,chance])=>(n-=chance)<0)||NEW_LIFE.money[0])[0]};
