/* ---------- women ---------- */
const ALLW=['greta','nora','clara','eleanor','vivienne','hannah','maggie','lillian','addie','jo','isabel'];
const WOMEN={
 greta:{name:'Greta Hoffmann',first:'Greta',hair:'#d8b25e',dress:'#46613c',bg:'#efe2bf',
   slots:w=>w.called?outSlots()
                    :[{days:[6],blks:[1],kind:'call',label:'Sunday afternoon — call at the Hoffmann home'}]},
 nora:{name:'Nora Quinn',first:'Nora',hair:'#b4472a',dress:'#6b2b4b',bg:'#f0d8cd',
   slots:()=>outSlots()},
 clara:{name:'Clara Whitfield',first:'Clara',hair:'#6b4a32',dress:'#4a4f5c',bg:'#e5e1d6',specs:1,
   slots:w=>w.called?outSlots()
                    :[{days:[6],blks:[1],kind:'call',label:'Sunday afternoon — call at Mrs. Abernathy’s boarding house'}]},
 eleanor:{name:'Eleanor Price',first:'Eleanor',hair:'#7a4425',dress:'#2f5d6b',bg:'#e2ebe6',hat:1,card:1,receive:{dressed:1,clean:50,reputation:2},
   slots:w=>w.called?outSlots()
                    :[{days:[6],blks:[1],kind:'call',label:'Sunday afternoon — call at the Price home'}]},
 vivienne:{name:'Vivienne Ashford',first:'Vivienne',hair:'#2b1d18',dress:'#4b1f3a',bg:'#e8dde4',card:1,receive:{dressed:2,has_saved:50,reputation:3},
   slots:w=>w.called?outSlots()
                    :[{days:[6],blks:[1],kind:'call',label:'Sunday afternoon — call at the Ashford mansion on Prairie Avenue'}]}
};
/* What sets one woman apart in shared code. Shared code reads these rows and never
   checks for a woman by name: to give someone a quirk, add it here (see AGENTS.md).
   approach  her usual place: the corner where you walk up to her (CORNERS), and what the button says once you've met
   suit      what she makes of your clothes, by suit level: a note
   seenOut   what being seen with her does to your reputation, and the note
   noFamily  nobody to ask for her hand
   opera, house  what you see at the opera, or outside her house, before you know her
   curls     portrait */
/* WHERE YOU CAN WALK UP TO SOMEBODY YOU DON'T KNOW: the name of each, by its code. A name never means two
   things, and a corner has one button: with two women there, you go, and then you choose (systems/places.js). */
const CORNERS={
 gloves:'Browse the glove counter',teller:'Linger a while',scale:'Wait at the coal scale',readingroom:'Sit in the reading room',
 shore:'Wander down to the water',bicycles:'Walk along the bicycle path',bridle:'Walk the bridle path',quietpath:'Take the quiet path',
 bandstand:'Stop by the bandstand',lilacs:'Walk down the lilac path',
 fireworks:'Find a spot for the fireworks',shade:'Look for some shade',shouting:'See what the shouting is',longtable:'Sit at the long table',band:'Sit near the band',
 water:'Walk by the water',crowd:'Walk with the crowd',
 skaters:'Watch the skaters',skating:'Skate on the pond with the crowd',pond:'Walk by the pond',sledding:'Watch the sledding',chestnuts:'Stop at the chestnut cart'
};
const WAYS={
 greta:{suit:{2:['suit2','Teased me about my fancy tailored suit. “Who are you trying to impress?”']}},
 nora:{curls:1,approach:['gloves','Visit Nora at the glove counter'],
  suit:{1:['suit1','Noticed my Sunday suit. Approved.'],2:['suit2','Couldn’t stop admiring my tailored suit.']}},
 clara:{noFamily:1,approach:['shore','Talk with Clara']},
 eleanor:{approach:['bicycles','Talk with Eleanor']},
 vivienne:{opera:{engaged:'The Ashford box is dark tonight. You hear Miss Ashford is engaged.',distant:'Far below and across, in a gilded box, a dark-haired young woman sits perfectly still through the whole first act. The Ashfords of Prairie Avenue, someone whispers.'},
  house:['The Ashford mansion is here. You may only call when invited.','You may only call at the Ashfords\' when invited.']},
 isabel:{approach:['bridle','Talk with Isabel']},
 hannah:{approach:['scale','Talk with Hannah']},
 addie:{approach:['teller','Talk with Addie']},
 jo:{noFamily:1,seenOut:{rep:'seenWithActress',note:['repjo','People talk when I’m seen with an actress. My reputation takes the hit.']}}
};
const noFamily=id=>!!(WAYS[id]||{}).noFamily;
/* The women in the first version of the game, for saves from before lives had a roster. */
const FIRST_WOMEN=['greta','nora','clara','eleanor','vivienne'];
function portrait(id){
  const p=WOMEN[id]||{hair:'#5a4636',dress:'#3a3a3a',bg:'#e2d6c0'},sk=p.skin||'#f0d3b4',nk=p.skin||'#e9c9a8';
  const curls=(WAYS[id]||{}).curls?[[33,40],[67,40],[36,30],[64,30],[50,24]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${p.hair}"/>`).join(''):`<circle cx="50" cy="24" r="10" fill="${p.hair}"/>`;
  return `<svg class="scene-portrait" viewBox="0 0 100 124" aria-hidden="true"><ellipse cx="50" cy="62" rx="46" ry="58" fill="${p.bg}" stroke="#a67c2e" stroke-width="4"/>
  <path d="M18 112 Q22 84 50 82 Q78 84 82 112 Q66 118 50 118 Q34 118 18 112Z" fill="${p.dress}"/>
  <rect x="44" y="64" width="12" height="18" fill="${nk}"/>${curls}
  <ellipse cx="50" cy="50" rx="17" ry="20" fill="${sk}"/>
  <path d="M33 47 Q34 28 50 28 Q66 28 67 47 Q60 36 50 37 Q40 36 33 47Z" fill="${p.hair}"/>
  <circle cx="43" cy="51" r="1.8" fill="#3a2418"/><circle cx="57" cy="51" r="1.8" fill="#3a2418"/>${p.specs?'<g fill="none" stroke="#5a4636" stroke-width="1.4"><circle cx="43" cy="51" r="5"/><circle cx="57" cy="51" r="5"/><path d="M48 51h4"/></g>':''}${p.hat?`<path d="M30 32 Q50 18 72 30 L74 34 Q50 26 28 36Z" fill="${p.dress}"/><circle cx="66" cy="26" r="3" fill="#e0697a"/>`:''}
  <path d="M45 60 Q50 63 55 60" stroke="#a0524a" stroke-width="1.6" fill="none"/></svg>`;
}
