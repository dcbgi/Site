/* ---------- outings anywhere ---------- */
const VENUES={park:{place:'park',open:'park',l:'a walk in Lincoln Park',days:[6],blks:[1],c:0},
 ice:{place:'ice',open:'ice',l:'the ice cream parlor',days:[6],blks:[1],c:.2},
 dawn:{place:'park',open:'park',l:'the lakefront at dawn',days:[6],blks:[0],c:0},
 lecture:{place:'lecture',open:'lecture',l:'a public lecture',days:[3],blks:[2],c:.1,on:lectureOn},
 dance:{place:'turner',open:'turner',l:'the dance at Turner Hall',days:[2],blks:[2],c:.25},
 dig:{place:'park',open:'park',l:'fossil hunting on the lakeshore',days:[5],blks:[1],c:0},
 races:{place:'races',open:'races',l:'the races at Washington Park',days:[5],blks:[1],c:.5},
 show:{place:'theater',open:'theater',l:'vaudeville on State Street',days:[5],blks:[2],c:.5},
 opera:{place:'opera',open:'operashow',l:'the opera',days:[5],blks:[2],c:1.5}};
/* Outings start at her door: you call for her, then travel and arrive together. */
const CALL_FOR={greta:'above the bakery',nora:'at the Quinns’ in Bridgeport',clara:'at Mrs. Abernathy’s',eleanor:'at the Price house',
 vivienne:'at the Ashford mansion',hannah:'at her uncle’s house in Bridgeport',maggie:'at the Keane house in Bridgeport',lillian:'at the Shaw house',
 addie:'at the Monroe house',jo:'at the theater',isabel:'at the Crane house'};
const GOING_TO={park:'Lincoln Park',ice:'the ice cream parlor',dawn:'the lakefront',lecture:'the lecture hall',dance:'Turner Hall',dig:'the lakeshore',
 races:'Washington Park',show:'the theater on State Street',opera:'the opera house'};
/* Where she takes you in some other way than calling for her at home. */
const ARRIVE={jo:{show:'You walk Jo to the stage door. She has kept you a seat in the front row.'}};
const travelText=(id,v)=>(ARRIVE[id]||{})[v]
 ||`You call for ${WOMEN[id].first} ${CALL_FOR[id]}. ${FARE(v)?'You ride the cable car together to':'You set out together for'} ${GOING_TO[v]}.`;
const HOME={greta:'bakery',nora:'bridgeport',clara:'nearnorth',eleanor:'nearnorth',vivienne:'prairie'};
const courting=who=>!S.women[who].gone&&((!S.women[who].apart&&(S.women[who].called||S.women[who].dates>0))||S.dates.some(x=>x.who===who));
const NATIVE={nora:Object.keys(VENUES),greta:['park','dance'],clara:['lecture','dig'],eleanor:['races'],vivienne:['dawn']};
/* Has she her own scenes for this outing? */
const native=(id,v)=>NATIVE[id].includes(v);
const TOPICS={greta:()=>G_TOPICS,nora:()=>N_TOPICS,clara:()=>C_TOPICS,eleanor:()=>E_TOPICS,vivienne:()=>V_TOPICS};
const FARE=v=>['park','dig','dawn'].includes(v)?0:.1;const vcost=v=>todays(VENUES[v].c+FARE(v));
const outSlots=()=>Object.entries(VENUES).map(([v,x])=>({days:x.days,blks:x.blks,open:x.open,kind:'out',venue:v,label:`${WD[x.days[0]]} ${BL[x.blks[0]].toLowerCase()} — ${x.l} · ${vcost(v)?fmt(vcost(v))+(FARE(v)?' incl. cable car':''):'free'}`}));
/* An outing she has no scenes of her own for: how she takes it (VIEWS), something from
   her usual topics, and whatever's on her mind. */
function genericOut(id,venue){
  const V=VENUES[venue],how=howSheFinds(id,'outings',venue),opening=SCENES[id].opening&&SCENES[id].opening(V);
  const note={loved:'Loved',hated:'Didn’t care for',neutral:'Didn’t mind'}[how];
  let left=false;const gone=()=>left;   // you went home early
  const first={learn:['v_'+venue,`${note} ${V.l}.`],txt:V.on?VIEWS[id][venue][V.on()]:VIEWS[id][venue],opts:[
     {line:'gen_sure',t:'Make sure she’s having a good time.',r:how==='loved'?'She is.':'She appreciates the effort, at least.'},
     {line:'gen_about_her',t:'Make the whole outing about her.',chk:['cha',12],r:'For a while she forgets where she is.'},
     {line:'gen_about_me',t:'Talk about yourself.',r:'She listens. Mostly.'},
     how==='hated'?{line:'gen_leave',t:'Suggest you leave early.',tags:['passing'],fx:()=>{left=true},r:'“Oh, thank heavens.” You talk on the way home instead.'}
                  :{line:'gen_stay',t:'Stay till the very end.',r:'Neither of you wants it to end.'}]};
  return [
   opening,   // her own way of starting an outing, if she has one
   ...(THERE[id]?outingTalk(id,venue,first,{gone}):[first,()=>pickTopic(id,TOPICS[id](),venue)]),
   giftStage(id),heartStage(id,venue),partStage(id)];
}
