/* Skills: MONARCHS (see docs/SPEC.txt → SKILLS)
   Every skill starts at a random whole number 1–3, except Odds (1–10, fixed
   for the whole life). One, picked at random, gets the trait on top (data/new-life.js). Skills run 0–10. */
const SK={mig:'Might',odd:'Odds',ner:'Nerve',acu:'Acumen',ref:'Reflexes',cha:'Charisma',hum:'Humor',sta:'Stamina'};

function newSkills(){
  const s={};
  const K=TUNING.skills,rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  for(const k in SK)s[k]=rand(K.startMin,K.startMax);
  s.odd=rand(K.oddsMin,K.oddsMax);
  const able=Object.keys(SK).filter(k=>k!=='odd');s[able[rand(0,able.length-1)]]+=NEW_LIFE.trait;
  return s;
}

/* Skill level used in checks: hunger and poor health pull it down.
   Odds is luck, so nothing pulls it down. */
const sk=k=>k==='odd'?S.sk.odd:Math.max(0,Math.floor(S.sk[k])-(hungry()?2:0)-hpPen());

/* Raise a skill. Odds never changes. */
const gain=(k,n)=>{if(k==='odd')return;S.sk[k]=Math.min(TUNING.skills.max,S.sk[k]+n)};
