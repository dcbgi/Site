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
/* WHERE YOU ARE. What it's like at each outing (VENUES), at every other place she can be (WHEREABOUTS,
   systems/calendar.js), and on the way there and back:
     indoors or outdoors · seated or standing: you can't be on your feet, or you are
     watching: something's on, so you keep your voice down · alone: there's nobody else about
     home: you're calling on her, or at her table */
const SETTING={park:['outdoors','standing'],ice:['indoors','seated'],dawn:['outdoors','standing','alone'],lecture:['indoors','seated','watching'],
 dance:['indoors','standing'],dig:['outdoors','standing','alone'],races:['outdoors','standing'],show:['indoors','seated','watching'],opera:['indoors','seated','watching'],
 beer:['outdoors','seated'],library:['indoors','seated'],
 call:['home','indoors','seated'],dinner:['home','indoors','seated'],door:['home','outdoors','standing'],street:['outdoors','standing']};
/* The same for where you usually find her. */
const USUAL={greta:['indoors','standing'],nora:['indoors','standing'],clara:['park','outdoors','standing'],eleanor:['park','outdoors','standing'],
 vivienne:['opera','indoors','seated'],hannah:['coal','outdoors','standing'],maggie:['dance','indoors','standing'],lillian:['ice','indoors','seated'],
 addie:['indoors','standing'],jo:['indoors','standing'],isabel:['park','outdoors','standing']};
const partOfDay=()=>['morning','afternoon','evening','evening'][S.blk];
/* Everything that's true of where you are with her. at: a row of SETTING, or nothing at her usual place.
     here: her usual place · away: anywhere else, which is home or out */
const placeIs=(id,at)=>[partOfDay(),...(at?['away',SETTING[at].includes('home')?'home':'out',at,...SETTING[at]]:['here',...USUAL[id]])];
/* THE ONE RULE FOR WHAT FITS WHERE. Anything that can come up in more than one place says where it doesn't
   fit: no, a list of the words above. txt can be a list of versions, each with its own no, and the first that
   fits is the one you get. Everything goes through these two: a subject, a short line, what she says to a gift,
   a choice (scene-engine.js). */
const fitsAt=(x,id,at)=>!(x.no||[]).some(w=>placeIs(id,at).includes(w))&&(!Array.isArray(x.txt)||x.txt.some(v=>fitsAt(v,id,at)));
const wordsAt=(txt,id,at)=>Array.isArray(txt)?(txt.find(v=>fitsAt(v,id,at))||txt[txt.length-1]).txt:txt;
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
/* Where you've taken her goes on her card with how she found it: every outing, with scenes of her own or not. */
const PLACE_NOTE={loved:'Loved',neutral:'Didn’t mind',hated:'Didn’t care for'};
const placeNote=(id,v)=>['v_'+v,`${PLACE_NOTE[howSheFinds(id,'outings',v)]} ${VENUES[v].l}.`];
/* An outing she has no scenes of her own for: how she takes it, and what you can say to that (VIEWS), something from
   her usual topics, and whatever's on her mind. */
function genericOut(id,venue){
  const V=VENUES[venue],how=howSheFinds(id,'outings',venue),opening=SCENES[id].opening&&SCENES[id].opening(V);
  let left=false;const gone=()=>left;   // you went home early
  const at=V.on?VIEWS[id][venue][V.on()]:VIEWS[id][venue];
  const first={...at,opts:[...at.opts,
     ...(how==='hated'?[{line:'gen_leave',t:'Suggest you leave early.',goes:'street',tags:['passing'],fx:()=>{left=true},r:'“Oh, thank heavens.” You talk on the way home instead.'}]:[])]};
  return [
   opening,   // her own way of starting an outing, if she has one
   ...outingTalk(id,venue,first,{gone}),
   giftStage(id),heartStage(id),partStage(id)];
}
