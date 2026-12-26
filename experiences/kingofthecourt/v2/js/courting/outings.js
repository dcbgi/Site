/* ---------- outings anywhere ---------- */
const VENUES={park:{place:'park',open:'park',l:'a walk in Lincoln Park',days:[6],blks:[1],c:0,d:'Lincoln Park on a Sunday afternoon: families, nursemaids, a brass band somewhere.'},
 ice:{place:'ice',open:'ice',l:'the ice cream parlor',days:[6],blks:[1],c:.2,d:'The ice cream parlor: marble tables, strawberry ice, a lot of courting couples pretending not to look at each other.'},
 dawn:{place:'park',open:'park',l:'the lakefront at dawn',days:[6],blks:[0],c:0,d:'The lakefront at dawn, empty and gray and enormous.'},
 lecture:{place:'lecture',open:'lecture',l:'a public lecture',days:[3],blks:[2],c:.1,d:'A packed public lecture on electricity, gaslight hissing overhead.'},
 dance:{place:'turner',open:'turner',l:'the dance at Turner Hall',days:[2],blks:[2],c:.25,d:'Turner Hall on a Wednesday night: a loud band, a louder crowd, polkas until ten.'},
 dig:{place:'park',open:'park',l:'fossil hunting on the lakeshore',days:[5],blks:[1],c:0,d:'The gravel shore below Lincoln Park, wind off the lake, cold hands.'},
 races:{place:'races',open:'races',l:'the races at Washington Park',days:[5],blks:[1],c:.5,d:'Washington Park on race day: silks, dust, ten thousand people shouting.'},
 show:{place:'theater',open:'theater',l:'vaudeville on State Street',days:[5],blks:[2],c:.5,d:'Vaudeville on State Street: jugglers, a tenor, a trained dog, cheap seats and cigar smoke.'},
 opera:{place:'opera',open:'operashow',l:'the opera',days:[5],blks:[2],c:1.5,d:'The opera house: two gallery seats, gilt and velvet far below you.'}};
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
const courting=who=>!S.women[who].gone&&(S.women[who].called||S.women[who].dates>0||S.dates.some(x=>x.who===who));
const NATIVE={greta:['park','dance'],nora:['show','ice'],clara:['lecture','dig'],eleanor:['races'],vivienne:['dawn']};
const PREF={greta:{park:2,dance:3,show:1,ice:0,races:0,lecture:-2,opera:-2,dawn:0,dig:-1},
 nora:{show:3,ice:2,dance:2,park:0,races:1,lecture:-2,opera:3,dawn:-1,dig:-3},
 clara:{lecture:3,dig:3,park:1,opera:1,show:-1,dance:-1,ice:0,races:-2,dawn:1},
 eleanor:{races:3,park:2,dance:2,show:1,dig:1,lecture:0,opera:-1,ice:0,dawn:2},
 vivienne:{dawn:3,opera:1,lecture:1,park:0,show:-2,dance:-3,races:-1,ice:-1,dig:-1}};
const TOPICS={greta:()=>G_TOPICS,nora:()=>N_TOPICS,clara:()=>C_TOPICS,eleanor:()=>E_TOPICS,vivienne:()=>V_TOPICS};
const FARE=v=>['park','dig','dawn'].includes(v)?0:.1;const vcost=v=>VENUES[v].c+FARE(v);
const outSlots=()=>Object.entries(VENUES).map(([v,x])=>({days:x.days,blks:x.blks,open:x.open,kind:'out',venue:v,label:`${WD[x.days[0]]} ${BL[x.blks[0]].toLowerCase()} — ${x.l} · ${vcost(v)?fmt(vcost(v))+(FARE(v)?' incl. cable car':''):'free'}`}));
function genericOut(id,venue){
  const V=VENUES[venue],w=S.women[id],P=WOMEN[id];
  let pv=PREF[id][venue]||0;
  if(id==='greta'&&venue==='opera'&&hasNote(w,'opera')&&liking('greta')>=TUNING.unlock.level8)pv=4;
  const mood=pv>=3?`${P.first} is glowing.`:pv>=1?`${P.first} seems to be enjoying herself.`:pv===0?`${P.first} is polite about it.`:pv>=-1?`${P.first} looks a little bored.`:`${P.first} plainly hates it.`;
  const nt=pv>=2?[`v_${venue}`,`Loved ${V.l}.`]:pv<=-1?[`v_${venue}`,`Didn’t care for ${V.l}.`]:[`v_${venue}`,`Didn’t mind ${V.l}.`];
  const st=[];
  if(id==='greta'&&V.blks.includes(2))st.push({learn:["sleepy","Sleepy by evening. She’s up at four in the morning."],txt:"Greta stifles a yawn behind her hand. She's been up since four.",opts:sleepyOpts("“They're all long.”")});
  st.push({learn:nt,txt:`${V.d} ${mood}`,opts:[
    {t:'Make sure she’s having a good time.',e:pv+1,r:pv>=1?'She is.':'She appreciates the effort, at least.'},
    {t:'Make the whole outing about her.',chk:['cha',12],e:pv+2,r:'For a while she forgets where she is.'},
    {t:'Talk about yourself.',e:pv-1,r:'She listens. Mostly.'},
    {t:pv<0?'Suggest you leave early.':'Stay till the very end.',e:pv<0?1:pv,r:pv<0?'“Oh, thank heavens.” You talk on the way home instead.':'Neither of you wants it to end.'}]});
  st.push(()=>pickTopic(id,TOPICS[id](),venue));
  st.push(giftStage(id),partStage(id));
  return st;
}
