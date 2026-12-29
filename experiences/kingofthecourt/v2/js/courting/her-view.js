/* Her view of you (see docs/SPEC.txt → HER VIEW OF YOU, HER ANSWER).
   Kept per woman, each 0–10: charm, funny, court (courtship).
   attraction = her weighted mix of handsome, charming, funny.
   liking = 0.6 × attraction + 0.4 × courtship (0–10, with decimals; TUNING.liking). */
const clamp10=v=>Math.max(0,Math.min(10,v));

/* First interaction: her charming score starts at +Charisma/10. */
function firstImpression(w){if(w.charm==null){w.charm=sk('cha')/TUNING.firstImpression.charismaDivisor;w.funny=0;w.court=0}}

function handsome(id){
  const T=TRAITS[id],L=S.looks;let h=10;
  if(T.hair&&!T.hair.includes(L.hair))h-=1;
  if(T.face)h-=Math.abs(FACE.indexOf(T.face)-FACE.indexOf(L.face));
  const d=L.height-T.ht;
  if(T.tall==='tall')h-=d<=2?2:d<=7?1:0;
  if(T.tall==='normal'&&d<=2)h-=1;
  const lost=10-h;h+=Math.min(lost,S.clothes===2?2:S.clothes===1?1:0);
  h+=(T.dress&&T.dress[S.clothes])||0;     // her own taste in clothes
  return clamp10(h);
}
function attraction(id){
  const w=S.women[id],W=TRAITS[id].w;firstImpression(w);
  return W.h*handsome(id)+W.c*w.charm+W.f*w.funny;
}
const liking=id=>{const w=S.women[id];firstImpression(w);const L=TUNING.liking;return L.attraction*attraction(id)+L.courtship*w.court};
const idOf=w=>Object.keys(S.women).find(k=>S.women[k]===w);
/* Does she like you enough (TUNING.unlock level)? */
const likes=(w,level)=>liking(idOf(w))>=TUNING.unlock[level];

/* The one way her view of you changes: add up to three amounts, kept 0–10. */
function feel(id,f){const w=S.women[id];firstImpression(w);
  w.court=clamp10(w.court+(f.court||0));w.charm=clamp10(w.charm+(f.charm||0));w.funny=clamp10(w.funny+(f.funny||0));return f}
/* Something happened: look it up and apply it. Returns its row. */
function outcome(id,name){const o=OUTCOMES[name];logEvent('Outcome',`${WOMEN[id].name}: ${name}`);feel(id,o);if(o.family)favor(id,o.family);if(o.rep)repAdd(o.rep);return o}
/* Her family's favor, 0–10: the one way it changes. */
const favor=(id,n)=>{const w=S.women[id];w.fam=clamp10(w.fam+n)};
/* What her family makes of a line said in front of them (fam: its id in FAMILIES). */
const familyFeels=(id,o)=>o.fam?FAMILIES[id][o.fam][0]:0;
/* What you said, and how she takes it: her own row for that line. share: how much the moment
   counts, when it's part of a longer talk. Returns the total. */
const answered=(id,o,share=1)=>{const f=feelingAbout(id,o);return feelingSum(feel(id,{court:f.court*share,charm:f.charm*share,funny:f.funny*share}))};
