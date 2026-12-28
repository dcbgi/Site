/* What a new life starts with: every one is random (designer).
   money: [dollars, chance out of 100, how you came by it: one is picked]; the more it is, the rarer.
   trait: added to one skill picked at random; never Odds, which is luck. */
const NEW_LIFE={
 money:[
  [3,60,['You sold your winter coat to buy the train ticket. This is what was left.',
    'The farm failed, and the bank took everything but the clothes you had on. A neighbor lent you a little to get started.',
    'You had more when you got on the train. Then you sat down to a friendly game of cards.']],
  [5,20,['You dug a neighbor’s well before you left. He paid you in coins and wished you luck.',
    'Your mother pressed it into your hand at the station and told you not to argue.']],
  [8,9,['You sold your horse. You got less than he was worth, but he went to a good home.']],
  [15,6,['You worked a whole harvest and didn’t spend a cent of it.']],
  [25,4,['Two years behind a shop counter back home, and you saved a little every week.']],
  [50,1,['An uncle you met only once died and left you everything he had.']]
 ],
 trait:2
};
/* What he starts with, and the story behind it. roll: 0 up to 1 */
const startMoney=(roll=Math.random())=>{let n=roll*100;return (NEW_LIFE.money.find(([,chance])=>(n-=chance)<0)||NEW_LIFE.money[0])[0]};
