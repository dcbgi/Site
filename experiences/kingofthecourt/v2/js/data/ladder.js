/* THE LADDER: each job, from the day you're hired up through its promotions: two, or one at the forge (designer). Titles and weekly pay
   are the designer's table; the rest is a draft.
     title  what you're called
     is     labels for what the work really is; what people make of each one is in data/family-views.js
     pay    one shift at 1880s wages: [worst, best]. tips: that much more for each point of Charisma
     danger at a dangerous job, the share of shifts that put you in harm's way; every one if not listed
     misses shifts you can miss in a season and keep the job (designer: one more with each promotion); 1 if not listed
     after  good shifts at the step below before the boss offers this one (never shown)
     skill  what you need by then: [skill, how much]
     (the hours and days each step works: SHIFTS in systems/calendar.js)
     game   how the minigame plays: a game of its own, or the same one shorter and harder */
const LADDER={
 dock:[
  {title:'Dock laborer',is:['works_with_hands','laid_off_in_winter'],pay:[.8,1.6],game:{boards:16,swing:[180,360],close:4,bumps:16}},
  {title:'Gang boss',is:['works_with_hands','runs_a_crew'],misses:2,danger:.5,pay:[1.33,2.67],after:12,skill:['mig',4],game:{crew:[3,5],wait:[2.6,1.4]}},
  {title:'Dock superintendent',is:['runs_the_place'],danger:.2,misses:3,pay:[2.33,4.67],after:24,skill:['cha',5],game:{ships:[5,4,3],gap:[1.8,1],cross:2.8,unload:[3,3.5,4],fumble:.8,lost:4,react:.7}}],
 smithy:[
  {title:'Blacksmith',is:['works_with_hands','skilled_trade'],pay:[1.28,2.8],game:{irons:12,gap:[1.32,.75],heat:[1.6,3],white:[.97,.7],pairs:3,close:.25,lost:4}},   // $16.80 a week: real pay for the time
  {title:'Master smith',is:['works_with_hands','skilled_trade','runs_the_place'],danger:.5,misses:2,pay:[2.6,5.67],after:24,skill:['mig',7],game:{pieces:[3,4,4,5],big:3,strong:9,look:.6,move:[.5,.38],hit:.24,lost:5}}],
 telegraph:[
  {title:'Telegraph operator',is:['clean_work','book_sense'],pay:[.35,.8],game:{send:'words',count:3,time:1}},
  {title:'First-class operator',is:['clean_work','book_sense','in_business'],misses:2,pay:[1.1,2.5],after:12,skill:['acu',4],game:{send:'prices',count:2,time:.5}},
  {title:'Chief operator',is:['clean_work','book_sense','runs_the_place'],misses:3,pay:[2,4.5],after:24,skill:['acu',6],game:{send:'message',count:1,time:.27}}],
 clerk:[
  {title:'Shop clerk',is:['clean_work','waits_on_people'],pay:[.4,.9],tips:.05,game:{customers:5,seconds:40}},
  {title:'Floorwalker',is:['clean_work','runs_a_crew'],misses:2,pay:[.95,2.1],tips:.05,after:12,skill:['cha',4],game:{customers:4,seconds:25}},
  {title:'Store manager',is:['clean_work','in_business','runs_the_place'],misses:3,pay:[2.1,4.7],tips:.05,after:24,skill:['acu',5],game:{customers:3,seconds:15}}],
 bartend:[
  {title:'Bartender',is:['serves_drink'],pay:[.5,1.2],tips:.05,game:{waves:[3,4,5],look:1}},
  {title:'Head bartender',is:['serves_drink','runs_a_crew'],misses:2,pay:[1.2,2.75],tips:.05,after:4,skill:['cha',4],game:{waves:[5,6],look:.75}},
  {title:'Saloon manager',is:['serves_drink','runs_the_place'],misses:3,pay:[1.45,3.22],tips:.05,after:16,skill:['cha',6],game:{waves:[8],look:.6}}]
};
