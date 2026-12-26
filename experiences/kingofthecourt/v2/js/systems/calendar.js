/* Holidays and closures */
const HOL=[[4,'Decoration Day'],[2,'Independence Day'],[3,'Thanksgiving'],[2,'Christmas']];
const holidayOn=d=>{const h=HOL[Math.floor(d/7)%4];return h[0]===d%7?h[1]:''};
const holiday=()=>holidayOn(S.day);

/* THE DAY COMES FIRST (designer). Whether anything can happen starts with what
   kind of day it is: holiday, sunday, saturday or weekday. Then the part of the
   day, then the season. Who is where, and which outings are offered, use this. */
const dayKind=d=>holidayOn(d)?'holiday':d%7===6?'sunday':d%7===5?'saturday':'weekday';
const BUSINESS=['weekday','saturday'];
/* Kinds of day each place opens. Not listed: every day. */
const OPEN_ON={docks:BUSINESS,smithy:BUSINESS,store:BUSINESS,bakery:BUSINESS,bank:BUSINESS,tailor:BUSINESS,coal:BUSINESS,
 turner:BUSINESS,library:BUSINESS,trade:['weekday']};
const openOn=(place,d)=>!OPEN_ON[place]||OPEN_ON[place].includes(dayKind(d));

/* Where each woman usually is: days (0 = Monday) and part of the day.
   works: she's on the job then, so she can't go out with you. */
const WHEREABOUTS={
 greta:{at:'bakery',days:[0,1,2,3,4,5],blk:0,works:1},
 nora:{at:'store',days:[0,1,2,3,4,5],blk:1,works:1},
 clara:{at:'park',days:[5],blk:1},
 eleanor:{at:'park',days:[0,2,4],blk:0},
 vivienne:{at:'opera',days:[2,5],blk:2},
 hannah:{at:'coal',days:[1,3],blk:0},
 maggie:{at:'turner',days:[2],blk:2},
 lillian:{at:'ice',days:[1,3,5],blk:1},
 addie:{at:'bank',days:[0,2],blk:0},
 isabel:{at:'park',days:[6],blk:0},
 jo:{at:'theater',days:[5],blk:2,works:1}
};
/* In this life, and still free to be courted. */
const available=id=>S.roster.includes(id)&&!S.women[id].gone;
const usuallyAt=(id,d,blk)=>{const w=WHEREABOUTS[id];return w.blk===blk&&w.days.includes(d%7)&&openOn(w.at,d)};
const atWork=(id,d,blk)=>!!WHEREABOUTS[id].works&&usuallyAt(id,d,blk);
/* Who is at a place right now. */
const womanAt=loc=>Object.keys(WHEREABOUTS).filter(id=>WHEREABOUTS[id].at===loc&&available(id)&&usuallyAt(id,S.day,S.blk));
/* Can this outing happen with her on that day? */
function canGo(id,s){
  if(s.kind!=='out')return true;
  const V=VENUES[s.venue];
  if(V.seasons&&!V.seasons.includes(Math.floor(s.day/7)%4))return false;
  if(V.at&&!openOn(V.at,s.day))return false;
  return !atWork(id,s.day,s.blk)||WHEREABOUTS[id].at===V.at;   // Jo's own show is the exception
}
const closedSun=()=>wd()===6?'Closed on Sunday.':'';
const closedDay=()=>closedSun()||(holiday()?`Closed for ${holiday()}.`:'');
