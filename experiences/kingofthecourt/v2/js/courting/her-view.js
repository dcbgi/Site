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

/* Courtship moves: gifts she likes or dislikes, outings she enjoys, keeping or
   missing dates, remembering what you learned, being seen with another. */
function court(id,n){const w=S.women[id];firstImpression(w);w.court=clamp10(w.court+n)}

/* Conversation answers are charming, funny, or getting-to-know-her (moves
   neither). Perfect +1.5, good +1, bad −1, neutral 0, landed by Nerve. */
function answerKind(o,react){
  if(o.k)return o.k;
  if(o.chk&&o.chk[0]==='hum')return 'funny';
  if(o.chk&&o.chk[0]==='cha')return 'charming';
  if(/\?[”"]?$/.test((o.t||'').replace(/<[^>]+>/g,'').trim()))return 'know';
  if((o.e||0)>0&&/laugh|grin|snort|giggle|honk|chuckle/i.test(react||''))return 'funny';
  return 'charming';
}
/* Every answer's value is one of the designer's four: perfect 1.5, good 1, neutral 0, bad −1. */
const answerGrade=e=>e||0;
function scoreAnswer(id,o,react){
  const w=S.women[id];firstImpression(w);
  const k=answerKind(o,react),g=answerGrade(o.e||0);
  if(!g||k==='know')return;
  const v=land(g);
  if(k==='funny')w.funny=clamp10(w.funny+v);else w.charm=clamp10(w.charm+v);
}
/* An option that only shows when you've learned something about her. */
const usesMemory=o=>!!(o.req&&/hasNote/.test(o.req.toString()));
