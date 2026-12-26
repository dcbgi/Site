/* Prestige and means (see docs/SPEC.txt → CAREERS, HER ANSWER).
   Favor is looked up at the start of a life and at the dawn of each game year,
   then fixed for that year. Prestige numbers are drafts (docs/OPEN_DECISIONS.txt):
     Prestige = (Respect + middle of earnings) / 2, −1 when out of favor. */
function newYear(){S.outFavor=OUT_OF_FAVOR[year()]||[]}

const respect=k=>CAREERS[k].r+RESPECT_CHANGES.filter(c=>c.career===k&&year()>=c.from).reduce((a,c)=>a+c.add,0);
const prestige=k=>{const C=CAREERS[k];const P=TUNING.prestige;return Math.max(0,P.respectWeight*respect(k)+P.earningsWeight*(C.lo+C.hi)/2+((S.outFavor||[]).includes(k)?P.outOfFavor:0))};

/* The careers people can see you in: jobs you hold, the trading floor if you've
   traded in the last two weeks, fighting if you've fought in the last two weeks. */
function careersSeen(){
  const c=Object.keys(S.hired).filter(k=>CAREERS[k]&&S.word[k]!=='fired');
  if(S.jobs.trade&&S.day-(S.lastTrade??-99)<=14)c.push('trade');
  if(S.lastBrawl!=null&&S.day-S.lastBrawl<=14)c.push('brawl');
  return c;
}
/* Your job as people see it: the most prestigious one, or null. */
const mainCareer=()=>careersSeen().sort((a,b)=>prestige(b)-prestige(a))[0]||null;
const myPrestige=()=>{const k=mainCareer();return k?prestige(k):0};

/* Means (0–10): what people can see or hear: where you work, what business you
   own, where you live. Never your bank balance. No businesses or other homes
   exist yet, so for now it is the earning middle of your best-paid visible job. */
const means=()=>Math.max(0,...careersSeen().map(k=>(CAREERS[k].lo+CAREERS[k].hi)/2));
