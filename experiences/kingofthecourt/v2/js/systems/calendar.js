/* THE CALENDAR: the only thing in the game that decides when something can
   happen (designer). It starts with the day, then filters:
     year → season → day → weekday or weekend → working day or holiday → part of the day.
   A holiday can fall on any day but is never a working day.
   Nothing else may work out dates or opening times for itself. To change when
   something happens, change its row in WHEN, SHIFTS, WHEREABOUTS or VENUES.
   Days: 0 = Monday … 6 = Sunday. Parts: 0 morning, 1 afternoon, 2 evening, 3 night.
   Seasons: 0 spring, 1 summer, 2 autumn, 3 winter; each is a week long. */
const HOL=[[4,'Decoration Day'],[2,'Independence Day'],[3,'Thanksgiving'],[2,'Christmas']];
const dayOf=(d,start=(typeof S!=='undefined'&&S&&S.startYear)||1885)=>{
  const day=d%7,season=Math.floor(d/7)%4,holiday=HOL[season][0]===day?HOL[season][1]:'';
  const years=Math.floor(d/28);
  return {year:start+years,years,season,week:Math.floor(d/7),day,weekType:day>=5?'weekend':'weekday',working:!holiday,holiday,name:WD[day],seasonName:SEAS[season]};
};
const today=()=>dayOf(S.day);
const wd=()=>today().day, season=()=>today().season, year=()=>today().year, holiday=()=>today().holiday;
const PAYDAY=4, RENT_DAY=6;   // checks are written Friday morning; rent is due Sunday

/* When each place or event is open. days / weekType / seasons / blks not listed: all.
   holidays:false = shut on holidays. everyOther: a day it's shut in every second week. say: what you're told when it's shut. */
const MON_SAT=[0,1,2,3,4,5], NOT_WINTER=[0,1,2];
const WHEN={
 docks:{days:MON_SAT,holidays:false,seasons:NOT_WINTER,blks:[0,1],say:{season:'The river is frozen. No ships until spring.'}},
 smithy:{days:MON_SAT,holidays:false,blks:[0,1]},
 telegraph:{days:MON_SAT,holidays:false,blks:[0,1,2]},
 store:{days:MON_SAT,holidays:false,blks:[0,1],say:{blk:'The store is closed for the night.'}},
 bakery:{days:MON_SAT,holidays:false,blks:[0],say:{blk:'The bakery sells out by noon.'}},
 trade:{weekType:'weekday',holidays:false,blks:[0],say:{day:'The exchange is closed on weekends.',blk:'Trading happens in the morning session.'}},
 bank:{days:MON_SAT,holidays:false,blks:[0,1],say:{blk:'The bank has closed for the day.'}},
 tailor:{days:MON_SAT,holidays:false,blks:[0,1],say:{blk:'The clothier has closed for the day.'}},
 coal:{days:MON_SAT,holidays:false,blks:[0,1],say:{blk:'The coal yard has closed for the day.'}},
 turner:{days:[0,2,3,4,5,6],everyOther:0,blks:[0,1,2],say:{day:'Closed on Tuesday.',everyOther:'Closed for cleaning.'}},
 library:{days:MON_SAT,holidays:false,blks:[0,1,2]},
 boxoffice:{days:MON_SAT,holidays:false,blks:[0,1],say:{blk:'The box office is closed during the performance.'}},
 operashow:{days:[2,5],blks:[2]},
 lecture:{days:[3],blks:[2],say:{day:'Lectures are on Thursday evenings.',blk:'Lectures are on Thursday evenings.'}},
 theater:{days:[5],blks:[2],say:{day:'Shows are on Saturday evenings.',blk:'Shows are on Saturday evenings.'}},
 races:{days:[5],blks:[1],seasons:NOT_WINTER,say:{season:'No racing in winter.',day:'Races run on Saturday afternoons.',blk:'Races run on Saturday afternoons.'}},
 saloon:{blks:[2],say:{blk:'The saloon opens in the evening.'}},
 fights:{days:[5],blks:[2],say:{day:'Fights are Saturday nights, in the back room.',blk:'Fights are Saturday nights, in the back room.'}},
 ice:{blks:[1,2],say:{blk:'Opens at noon.'}},
 park:{blks:[0,1,2]},
 beer:{seasons:NOT_WINTER,blks:[0,1,2],say:{season:'Closed for the winter.'}},
 beerconcert:{days:[5],blks:[2],seasons:NOT_WINTER,say:{season:'Closed for the winter.',day:'Saturday evenings.',blk:'Saturday evenings.'}},
 beerdance:{days:[6],blks:[1],seasons:NOT_WINTER,say:{season:'Closed for the winter.',day:'Sunday afternoons.',blk:'Sunday afternoons.'}}
};
/* Why it can't happen then, or '' if it can. Leave out blk to ask about the day as a whole. */
function whyNot(rule,d=S.day,blk){
  const t=dayOf(d),say=rule.say||{};
  if(rule.seasons&&!rule.seasons.includes(t.season))return say.season||'Closed for the season.';
  if(rule.days&&!rule.days.includes(t.day))return say.day||(t.day===6?'Closed on Sunday.':'Not today.');
  if(rule.everyOther===t.day&&t.week%2)return say.everyOther||'Not this week.';
  if(rule.weekType&&rule.weekType!==t.weekType)return say.day||`Only on ${rule.weekType}s.`;
  if(rule.holidays===false&&!t.working)return say.holiday||`Closed for ${t.holiday}.`;
  if(blk!=null&&rule.blks&&!rule.blks.includes(blk))return say.blk||'Closed for the day.';
  return '';
}
const closed=what=>whyNot(WHEN[what],S.day,S.blk);
/* The next day it's open in the coming week, not counting today; null if there's none. */
const nextOpen=what=>{for(let d=S.day+1;d<=S.day+7;d++)if(!whyNot(WHEN[what],d))return d;return null};

/* Job shifts. A shift needs its workplace open that day. A holiday is never
   a working day, so nobody expects you; if the place is open anyway, you can pick up the shift
   for holiday pay (TUNING.jobs.holidayPay).
   starts: parts of the day a shift can start · long: parts it takes
   expect: days you're expected, if not every day it's open · once: any one shift a day
   seasons: if not the same as the place's · on: what's different on some days of the week (0 is Monday)
   pay: what a shorter shift earns, as a share of the usual pay
   text: how the boss puts it · promoted: what changes at each step up (data/ladder.js) */
const FULL_DAY={starts:[0],long:2,once:0,say:'You’re expected first thing in the morning.',text:'Monday to Saturday, morning and afternoon'};
const ALL_YEAR={seasons:[0,1,2,3],text:'Monday to Saturday, morning and afternoon, all year'};
const SHIFTS={
 dock:{at:'docks',starts:[0],long:2,say:'The foreman only hires at dawn.',text:'Monday to Saturday, morning and afternoon (not in winter)',promoted:[ALL_YEAR,ALL_YEAR]},
 smithy:{at:'smithy',starts:[0],long:2,say:'The forge is lit at dawn. Come in the morning.',text:'Monday to Saturday, morning and afternoon'},
 telegraph:{at:'telegraph',starts:[0,1,2],long:1,once:1,text:'one shift a day, Monday to Saturday: morning, afternoon or evening',promoted:[FULL_DAY,
  {starts:[1],long:2,once:0,say:'You run the late shift. It starts in the afternoon.',text:'Monday to Saturday, afternoon and evening'}]},
 clerk:{at:'store',starts:[1],long:1,say:'Clerks are hired for the afternoon rush.',text:'Monday to Saturday afternoons',promoted:[FULL_DAY,
  {...FULL_DAY,on:{5:{long:3}},text:'Monday to Saturday, morning and afternoon, and Saturday evenings'}]},
 bartend:{at:'saloon',starts:[2],long:1,expect:[4,5],say:'Bar shifts are in the evening.',text:'Friday and Saturday evenings',promoted:[
  {expect:[2,3,4,5],text:'Wednesday to Saturday evenings'},
  {starts:[1],long:2,expect:[0,1,2,3,4,5,6],say:'You open up in the afternoon.',on:{3:{long:1,pay:.5},6:{starts:[2],long:1,pay:.5,say:'You only work the evening on Sundays.'}},   // (designer, 2026-12-30) the days; (draft) the pay
   text:'every day, afternoon and evening; on Thursdays just the afternoon, on Sundays just the evening'}]}
};
/* The hours you keep at a job: a promotion can change them. */
const shiftOf=(k,d=S.day)=>{const J={...SHIFTS[k],...((SHIFTS[k].promoted||[])[((S.rung||{})[k]||0)-1]||{})};return {...J,...(J.on||{})[dayOf(d).day]}};
const noShift=(k,d=S.day,blk)=>{const J=shiftOf(k,d);return whyNot({...WHEN[J.at],...(J.seasons?{seasons:J.seasons}:{}),blks:J.starts,say:{...WHEN[J.at].say,blk:J.say}},d,blk)};
const expected=(k,d=S.day)=>{const J=shiftOf(k,d);return dayOf(d).working&&!noShift(k,d)&&(!J.expect||J.expect.includes(dayOf(d).day))};
/* Is this part of that day inside a shift you're expected for? */
const onShift=(k,d,blk)=>{const s=shiftSpan(k,d);return !!s&&!s.any&&blk>=s.from&&blk<s.from+s.parts};
/* Where the shift you're expected for falls in a day: its first part, and how many it runs to.
   any: it only takes one of them, whichever you like. */
const shiftSpan=(k,d)=>{const J=shiftOf(k,d);return expected(k,d)?{from:J.starts[0],parts:J.once?J.starts.length:J.long,any:!!J.once}:null};

/* Where each woman is, one row for each place. works: she's on the job, so she can't go out
   then. holiday: only that day, and then she's there instead of anywhere else. A place other
   than her first one needs her words for it, in AWAY (her file in js/women/). */
const DEC='Decoration Day',JUL='Independence Day',THX='Thanksgiving',XMAS='Christmas';
const WHEREABOUTS={
 greta:[{at:'bakery',days:MON_SAT,blks:[0],works:1},{holiday:JUL,at:'beer',blks:[1]},{holiday:XMAS,at:'park',blks:[1]}],
 nora:[{at:'store',days:MON_SAT,blks:[1],works:1},{holiday:JUL,at:'park',blks:[2]},{holiday:THX,at:'park',blks:[1]}],
 clara:[{at:'park',days:[5],blks:[1]},{at:'library',days:[1],blks:[2]},{holiday:DEC,at:'park',blks:[1]},{holiday:JUL,at:'park',blks:[2]}],
 eleanor:[{at:'park',days:[0,2,4],blks:[0]},{holiday:JUL,at:'park',blks:[1]},{holiday:XMAS,at:'park',blks:[1]}],
 vivienne:[{at:'opera',open:'operashow',days:[2,5],blks:[2]}],
 hannah:[{at:'coal',days:[1,3],blks:[0]},{holiday:THX,at:'park',blks:[0]},{holiday:XMAS,at:'park',blks:[1]}],
 maggie:[{at:'turner',days:[2],blks:[2]},{holiday:DEC,at:'park',blks:[0]},{holiday:XMAS,at:'park',blks:[0]}],
 lillian:[{at:'ice',days:[1,3,5],blks:[1]},{holiday:JUL,at:'park',blks:[1]},{holiday:XMAS,at:'park',blks:[0]}],
 addie:[{at:'bank',days:[0,2],blks:[0]},{holiday:DEC,at:'park',blks:[1]},{holiday:XMAS,at:'park',blks:[1]}],
 isabel:[{at:'park',days:[6],blks:[0]},{holiday:DEC,at:'park',blks:[0]},{holiday:THX,at:'park',blks:[1]}],
 jo:[{at:'theater',days:[5],blks:[2],works:1},{holiday:JUL,at:'beer',blks:[2]},{holiday:THX,at:'park',blks:[0]}]
};
/* In this life, and still free to be courted. */
const available=id=>S.roster.includes(id)&&!S.women[id].gone;
/* Her row for a moment, or undefined if she's nowhere you'd find her. */
function spotAt(id,d=S.day,blk=S.blk){
  const h=dayOf(d).holiday,rows=WHEREABOUTS[id],today=rows.filter(r=>h&&r.holiday===h);
  return (today.length?today:rows.filter(r=>!r.holiday)).find(r=>!whyNot(r,d,blk)&&!whyNot(WHEN[r.open||r.at],d,blk));
}
/* Who is at a place right now. */
const womanAt=loc=>Object.keys(WHEREABOUTS).filter(id=>available(id)&&(spotAt(id)||{}).at===loc);
/* The name of her words for a place that isn't her usual one ('' if it is). */
const awayKey=(id,r=spotAt(id))=>!r||r===WHEREABOUTS[id][0]?'':r.holiday||r.at;

/* POSSIBLE DATES: take each day of the coming week, then keep what fits it:
   the outing's own days and seasons, the place being open, her not being at
   work (unless the outing is to see her work), and you having no other date. */
function possibleDates(id){
  const out=[],seen=new Set();
  for(let day=S.day;day<S.day+8;day++)for(let blk=0;blk<3;blk++){
    if(day===S.day&&blk<=S.blk)continue;
    if(S.dates.some(x=>x.day===day&&x.blk===blk))continue;
    for(const o of [...dinnerSlots(id),...WOMEN[id].slots(S.women[id])]){
      if(o.later&&day===S.day)continue;
      const key=o.kind+(o.venue||o.meal||'');
      if(seen.has(key)||whyNot(o,day,blk)||(o.open&&whyNot(WHEN[o.open],day,blk)))continue;
      const at=spotAt(id,day,blk);
      if(o.kind!=='call'&&at&&at.works&&o.open!==at.at)continue;
      seen.add(key);out.push({...o,day,blk});
    }
  }
  return out;
}

/* Opening hours as shown in the game, written from WHEN so they always match. */
const CLOCK=['7am','noon','6pm','10pm'];
function hoursText(what){
  const r=WHEN[what],ds=r.days||(r.weekType&&[0,1,2,3,4,5,6].filter(d=>dayOf(d).weekType===r.weekType)),n=ds&&ds.map(d=>WD[d].slice(0,3)),
    from=ds&&ds.findIndex(d=>!ds.includes((d+6)%7));   // where the run of days starts, so Wed to Mon reads as one run
  return [!ds?'Daily':ds.length>2?`${n[from]}–${n[(from+n.length-1)%n.length]}`:n.join(' & '),
    `${CLOCK[r.blks[0]]}–${CLOCK[r.blks[r.blks.length-1]+1]}`,
    r.seasons&&!r.seasons.includes(3)?'closed winter':''].filter(Boolean).join(' · ');
}
const HOURS_NOTE={saloon:' · fights Sat',turner:' · see the weekly bill',beer:' · music Sat & Sun'};
const placeHours=id=>id==='home'?'Always open':!WHEN[id]&&id!=='opera'?'Homes'
  :id==='opera'?`Box office ${hoursText('boxoffice')} · shows ${hoursText('operashow')}`
  :(id==='lecture'?'Lectures ':'')+hoursText(id)+(HOURS_NOTE[id]||'');
