/* Skill growth from activities (see docs/SPEC.txt → SKILLS).
   Approved default: about +0.15 to the main skill; a paired skill gets 1/3. */
const G=TUNING.growth, GAIN=G.activity;

/* Turner Hall: gymnastics builds Might (Reflexes gains 1/3);
   sparring builds Reflexes (Might gains 1/3). Both are exercise. */
function gymnastics(){gain('mig',GAIN);gain('ref',GAIN*G.pairShare);exercise()}
function sparring(){gain('ref',GAIN);gain('mig',GAIN*G.pairShare);exercise()}

/* Exercise builds Stamina: time spent at a park (a stroll, the walk where you
   meet someone, a date there), gymnastics, sparring. Physical jobs build it
   slowly (see payout). */
function exercise(){gain('sta',G.exerciseStamina)}
