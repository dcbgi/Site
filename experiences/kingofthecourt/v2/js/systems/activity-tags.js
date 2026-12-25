/* Activity tags (see docs/SPEC.txt → ACTIVITY TAGS). A rule, not a setting.
   Risky = can go very wrong or very right. Dangerous = you can get hurt.
   Tags apply to the base career only, never its illegal side. */
const TAGS={
  dock:['dangerous'], smithy:['dangerous'],
  trade:['risky'], faro:['risky'], races:['risky'],
  lawyer:['risky'], doctor:['risky'], architect:['risky'], owner:['risky'],
  brawl:['risky','dangerous'],
  telegraph:[], clerk:[], bartend:[], professor:[], druggist:[]
};
const isRisky=k=>(TAGS[k]||[]).includes('risky');
const isDangerous=k=>(TAGS[k]||[]).includes('dangerous');
