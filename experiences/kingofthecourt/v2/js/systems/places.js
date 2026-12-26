/* Places: hours, actions and the place panel */
const HOURS={home:'Always open',docks:'Mon–Sat · 7am–6pm · closed winter',smithy:'Mon–Sat · 7am–6pm',telegraph:'Mon–Sat · 7am–10pm · open holidays',
 store:'Mon–Sat · 7am–6pm',bakery:'Mon–Sat · 7am–noon',trade:'Mon–Fri · 7am–noon',bank:'Mon–Sat · 7am–6pm',saloon:'Daily · 6pm–10pm · open holidays · fights Sat',
 opera:'Box office Mon–Sat 7am–6pm · shows Wed & Sat 6pm',park:'Always open',beer:'Always open · closed winter',theater:'Sat · 6pm–10pm',tailor:'Mon–Sat · 7am–6pm',bridgeport:'Homes',nearnorth:'Homes',coal:'Mon–Sat · 7am–6pm',turner:'Mon–Sat · 7am–10pm · see the weekly bill',library:'Mon–Sat · 7am–10pm',lecture:'Lectures Thu · 6pm–10pm',ice:'Daily · noon–10pm',races:'Sat · noon–6pm · no racing in winter',prairie:'Private homes'};
function actions(id){
  const A=[],s=season(),b=S.blk;
  const add=(label,sub,ok,why,run)=>A.push({label,sub,ok,why,run});
  for(const d of S.dates)if(HOME[d.who]===id&&d.day===S.day&&d.blk===S.blk)add(d.kind==='call'?`Call on ${WOMEN[d.who].first}`:`Call for ${WOMEN[d.who].first}`,d.label,true,'',()=>startDate(d));
  if(LOC[id].hood){const now=S.dates.filter(d=>HOME[d.who]===id&&d.day===S.day&&d.blk===S.blk).map(d=>d.who);for(const who of LOC[id].hood)if(courting(who)&&!now.includes(who))add(`Call on ${WOMEN[who].first}`,'',false,'You’re not expected today.',null);if(id!=='prairie'&&!LOC[id].hood.some(courting))add('Walk the streets','',false,'Nothing for you here right now.',null)}
  const job=(k,why,label,sub,n,mg)=>{
    const qban=S.ban[k]&&S.ban[k]>S.day;
    if(!S.hired[k]&&qban&&S.flags['quit_'+k]){add(`${TITLE[k]} — won't rehire you`,'',false,`You quit here. They won't take you back for ${S.ban[k]-S.day} more day${S.ban[k]-S.day>1?'s':''} (until ${SEAS[Math.floor(S.ban[k]/7)%4]} ${(S.startYear||1885)+Math.floor(S.ban[k]/28)}).`,null);return}
    if(VARIANT==='A'&&!S.hired[k]){
      const o=S.open[k]&&S.open[k]>=S.day,need=k==='smithy'&&sk('mig')<3?'The smith wants a striker with more muscle on him.':'';
      add(o?`Take the job: ${TITLE[k]}`:`${TITLE[k]} — not hiring`,o?`Help wanted · expected ${lc(EXPECT[k])} · ${sub}`:'',o&&!need,o?need:'No help wanted right now.',()=>{hire(k);closeOv()});return}
    if(VARIANT==='A'||S.hired[k]){const w2=why||(VARIANT==='A'&&k==='smithy'&&sk('mig')<3?'"Come back when you\'ve got arms on you."':'');add(label,sub,!w2,w2,()=>work(n,mg));if(S.hired[k])add(`Quit: ${TITLE[k]}`,`They won't rehire you for 2 seasons.`,true,'',()=>choose(`Quit as ${lc(TITLE[k])}?`,`You won't be able to work at ${JNAME[k]} again for 2 seasons (14 days).`,[{t:'Quit',f:()=>{if(S.owed[k]){S.money+=S.owed[k];toast(`Collected ${fmt(S.owed[k])} in wages owed.`);delete S.owed[k]}delete S.hired[k];S.ban[k]=S.day+14;S.flags['quit_'+k]=1;(S.flags.fired=S.flags.fired||[]).push(`Quit as ${lc(TITLE[k])} (${SEAS[season()]} ${year()}).`);toast(`You quit as ${lc(TITLE[k])}.`);closeOv()}},{t:'Keep the job',f:closeOv}]));return}
    const ban=S.ban[k]&&S.ban[k]>S.day?`They told you to come back ${WD[S.ban[k]%7]} (in ${S.ban[k]-S.day} day${S.ban[k]-S.day>1?'s':''}).`:'';
    const cur=MAIN.includes(k)&&MAIN.find(m=>S.hired[m]);
    add('Ask for work',`Interview with ${JOBS[k].who} · takes this part of the day${cur?` · if hired, you leave ${JNAME[cur]}`:''} · the job: ${sub}`,!why&&!ban,why||ban,()=>{advance(1);interview(k)});
  };
  if(id==='home'){add(b===3?'Sleep':'Go to bed early',`Ends the day. ${S.board?'Meals are included.':'Eats one day of food.'} Rent (${fmt(rentAmt())}) is due Sunday.`,true,'',()=>{sleep();closeOv()});
    add('Wash up at the basin','Free · takes this part of the day',b<3,'Too late, the water\'s cold.',()=>{S.clean=Math.min(100,S.clean+30);advance(1);toast('You scrub up at the basin.');closeOv()});
    add('Bath and laundry','15¢ · no time taken',S.money>=.15&&S.clean<100,S.clean>=100?'You\'re already clean.':'You need 15¢.',()=>{S.money-=.15;S.clean=100;toast('Bathed, shaved, and your clothes are fresh.');closeOv()});
    add(S.board?'Switch to room only':'Switch to room and board',S.board?'$2.00 a week · buy your own food':'$3.25 a week · breakfast and supper included',true,'',()=>{S.board=!S.board;toast(S.board?'The landlady will feed you now. $3.25 a week.':'Room only from now on. $2.00 a week.');closeOv()});if(b<3)add('Rest a while','Pass this part of the day.',true,'',()=>{advance(1);closeOv()})}
  if(b===3&&id!=='home'){add('Closed for the night','',false,'It\'s late. Everything is shut. Go home and sleep.',null);return A}
  if(id==='docks'){const why=(S.hired.dock?injuredBlock():'')||closedDay()||(s===3?'The river is frozen. No ships until spring.':'')||(b!==0?'The foreman only hires at dawn.':'');job('dock',why,'Load freight','Morning & afternoon · timing game · pays $0.80–1.60',2,mgDock)}
  if(id==='smithy'){const why=(S.hired.smithy?injuredBlock():'')||closedDay()||(b!==0?'The forge is lit at dawn. Come in the morning.':'');job('smithy',why,'Work the forge','Morning & afternoon · precision game · pays $1.10–2.40',2,mgForge)}
  if(id==='telegraph'){const why=closedSun();job('telegraph',why,'Telegraph shift','This part of the day · Morse rhythm game · pays $0.35–0.80',1,mgMorse)}
  const paper=closed=>{if(VARIANT!=='A')return;const y=year(),c=y<1888?.02:y<1919?.01:y<1937?.02:y<1947?.03:.05,ct=Math.round(c*100)+'¢',have=S.paper===S.day;add('Buy a paper from the newsboy',ct+' · today’s news and help-wanted ads, kept in your notebook · no time taken',!closed&&!have&&S.money>=c,closed||(have?'You already have today’s paper.':'You need '+ct+'.'),()=>{S.money=Math.round((S.money-c)*100)/100;S.paper=S.day;gain('hum',TUNING.growth.paperHumor);toast('Bought today’s paper.');closeOv()})};
  if(id==='store'){
    const why=closedDay()||(b!==1?'Clerks are hired for the afternoon rush.':'');job('clerk',why,'Clerk shift','Afternoon · make change against the clock · pays $0.45–1.00',1,mgClerk);
    const sw=closedDay()||(b===2?'The store is closed for the night.':'');
    add('Buy a week of groceries','$1.50 · 7 days of food · no time taken',!sw&&S.money>=1.5,sw||'You need $1.50.',()=>{eat(7,1.5,'Bought a week of groceries');closeOv()});
    add('Buy a month of provisions','$5.00 · 28 days of food · no time taken',!sw&&S.money>=5,sw||'You need $5.00.',()=>{eat(28,5,'Bought a month of provisions');closeOv()});
    add('Shop for gifts','No time taken',!sw,sw,shop);
    paper(sw);
    if(womanAt('store').length){const w=S.women.nora;add(w.met?'Visit Nora at the glove counter':'Browse the glove counter','Takes this part of the day',!S.dates.some(x=>x.who==='nora'),'You already have a date set with Nora.',()=>{advance(1);w.met?noraRepeat():noraMeet()})}
  }
  if(id==='bakery'){
    const w=S.women.greta,why=closedDay()||(b!==0?'The bakery sells out by noon.':'');
    const talk=womanAt('bakery').includes('greta')&&!S.dates.some(x=>x.who==='greta');   // otherwise you just buy bread
    add(talk&&w.met?'Buy bread and see Greta':'Buy a loaf of bread','Takes the morning · 20¢ · 2 days of food',!why&&S.money>=.2,why||'You need 20¢.',()=>{eat(2,.2,'Bought a loaf');advance(1);if(!talk)return closeOv();w.met?gretaRepeat():gretaMeet()});
    paper(why);
  }
  if(id==='trade'){const why=(wd()>=5?'The exchange is closed on weekends.':'')||(holiday()?`Closed for ${holiday()}.`:'')||(b!==0?'Trading happens in the morning session.':'')||(S.money<10?'You need $10 to stake.':'');add('Trade on the floor','Morning · read the news, buy or sell · stake up to $10',!why,why,()=>work(1,()=>mgTrade()))}
  if(id==='bank'){const why=closedDay()||(b===2?'The bank has closed for the day.':'');add('Deposit or withdraw',`Cash ${fmt(S.money)} · in the bank ${fmt(S.bank)} · no time taken`,!why,why,bankUI)}
  if(id==='saloon'){const bw=b!==2?'Bar shifts are in the evening.':'';job('bartend',bw,'Tend bar','Evening · memory game · pays $0.50–1.20 plus tips',1,()=>{saloonVisit();mgBar()})}
  if(id==='saloon'){const why=b!==2?'The tables open in the evening.':S.money<.25?'You need at least 25¢.':'';add('Gamble','Evening · faro, chuck-a-luck or draw poker',!why,why,()=>{saloonVisit();gambleMenu()})}
  if(id==='opera'){const why=closedDay()||(b===2?'The box office is closed during the performance.':'');add('Buy two opera tickets','$3.00 · a gift',!why&&S.money>=3,why||'You need $3.00.',()=>{S.money-=3;S.inv.opera=(S.inv.opera||0)+1;toast('Bought two opera tickets.');closeOv()})}
  const ML={clara:'Wander down to the water',eleanor:'Walk along the bicycle path',isabel:'Walk the bridle path',hannah:'Linger a while',addie:'Linger a while'};
  const MF={clara:[claraMeet,claraRepeat],eleanor:[eleanorMeet,eleanorRepeat]};
  if(['park','coal','bank'].includes(id))for(const who of womanAt(id)){const w=S.women[who],P=WOMEN[who];add(w.met?`Talk with ${P.first}`:ML[who],'Takes this part of the day',!S.dates.some(x=>x.who===who),`You already have a date set with ${P.first}.`,()=>{if(id==='park')exercise();advance(1);w.met?(MF[who]?MF[who][1]():repeatNew(who)):(MF[who]?MF[who][0]():MEETFN[who]())})}
  if(id==='opera'&&b===2&&[2,5].includes(wd())){const v=S.women.vivienne;add('Attend the opera','Gallery seat · 75¢ · takes the evening',S.money>=.75,'You need 75¢.',()=>{S.money-=.75;advance(1);
    if(v.gone===true)choose('The opera','The Ashford box is dark tonight. You hear Miss Ashford is engaged.',[{t:'Enjoy the music',f:closeOv}]);
    else if(!available('vivienne')||S.dates.some(x=>x.who==='vivienne'))choose('The opera','From the gallery the stage looks very small, but the sound carries all the way up.',[{t:'Enjoy the music',f:closeOv}]);
    else if(v.met)vivRepeat();else if(vivGate())vivMeet();
    else choose('From the gallery','Far below and across, in a gilded box, a dark-haired young woman sits perfectly still through the whole first act. The Ashfords of Prairie Avenue, someone whispers.',[{t:'Enjoy the music',f:closeOv}])})}
  if(id==='park'||id==='beer'){const why=id==='beer'&&s===3?'Closed for the winter.':'';add(id==='park'&&s===3?'Skate on the pond':'Stroll','Pass this part of the day',!why,why,()=>{if(id==='park')exercise();advance(1);closeOv()})}
  if(id==='tailor'){const why=closedDay()||(b>=2?'The clothier has closed for the day.':'');
    for(const [lv,n,pr,sub] of CLOTHES.slice(1)){const have=S.clothes>=lv;add(`${n} — ${fmt(pr)}`,sub,!why&&!have&&S.money>=pr,why||(have?'You already dress at least this well.':`You need ${fmt(pr)}.`),()=>{S.money-=pr;S.clothes=lv;toast(`You're now wearing ${n.toLowerCase()}.`);closeOv()})}}
  if(id==='coal'){const cw=closedDay()||(b>=2?'The coal yard has closed for the day.':'');
    add('Buy a week of coal','70¢ · 7 nights of heat in winter',S.money>=.7&&!cw,cw||'You need 70¢.',()=>{S.money-=.7;S.coal+=7;toast(`Coal for ${S.coal} nights.`);closeOv()});
    add('Buy a month of coal','$2.50 · 28 nights of heat in winter',S.money>=2.5&&!cw,cw||'You need $2.50.',()=>{S.money-=2.5;S.coal+=28;toast(`Coal for ${S.coal} nights.`);closeOv()});
  }
  if(id==='lecture'){const why=wd()!==3||b!==2?'Lectures are on Thursday evenings.':S.money<.1?'You need 10¢.':'';add('Attend the lecture','10¢ · takes the evening',!why,why,()=>{S.money-=.1;advance(1);gain('acu',.15);toast('A lecture on electricity.');closeOv()})}
  if(id==='ice'){const why=b===0||b===3?'Opens at noon.':S.money<.1?'You need 10¢.':'';add('A dish of ice cream','10¢ · takes this part of the day',!why,why,()=>{const m=womanAt('ice')[0];S.money-=.1;advance(1);if(m&&!S.dates.some(x=>x.who===m)){S.women[m].met?repeatNew(m):MEETFN[m]()}else{toast('Strawberry ice. Worth every cent.');closeOv()}})}
  if(id==='races'){const why=s===3?'No racing in winter.':wd()!==5||b!==1?'Races run on Saturday afternoons.':S.money<.25?'You need at least 25¢.':'';add('Bet on the races','Saturday afternoon · gambling',!why,why,()=>mgRaces())}
  if(id==='theater'){const why=wd()!==5||b!==2?'Shows are on Saturday evenings.':S.money<.5?'You need 50¢.':'';add('See the show','50¢ · takes the evening',!why,why,()=>{const m=womanAt('theater')[0];S.money-=.5;advance(1);gain('hum',TUNING.growth.theaterHumor);if(m&&!S.dates.some(x=>x.who===m)){S.women[m].met?repeatNew(m):MEETFN[m]()}else{gain('hum',TUNING.growth.theaterComicHumor);toast('Jugglers, a tenor, a dog act, a comic in a checked suit. You laugh more than you expected.');closeOv()}})}
  if(id==='prairie')add('Look at the mansions',S.women.vivienne.met&&available('vivienne')?'The Ashford mansion is here. You may only call when invited.':'The richest families in Chicago live here.',false,S.women.vivienne.met&&available('vivienne')?'You may only call at the Ashfords\' when invited.':'Private homes.',null);
  for(const f of [...(PLACE_ACTIONS[id]||[]),...(PLACE_ACTIONS['*']||[])])f(add,id);
  return A;
}
/* Also called from inside other pop-ups (encounters, Back buttons), so it must
   not refuse when one is open. The map and Home button check that themselves. */
function openLoc(id){
  if(S.over)return;
  const L=LOC[id],A=actions(id),here=womanAt(id);
  S.visited[id]=1;autosave();
  const who={greta:'A young woman with flour to her elbows is working the counter.',nora:'A red-haired shopgirl is working the glove counter.'};
  openOv(`<h2>${L.n}</h2><p class="muted">${WD[wd()]} ${BL[S.blk].toLowerCase()} · ${SEAS[season()]} ${year()}${holiday()?' · '+holiday():''}</p><p class="muted"><b>Hours:</b> ${HOURS[id]}</p>${here.filter(w=>S.women[w].met).map(w=>`<p>${WOMEN[w].first} is here.</p>`).join('')}
  <div class="acts">${A.map((a,i)=>`<button class="act" data-i="${i}" ${a.ok?'':'disabled'}>${a.label}<small>${a.ok?a.sub:a.why}</small></button>`).join('')}<button class="act" id="cl">Back to the map</button></div>`);
  $('#ovc').querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>{const a=A[+el.dataset.i];a.ok&&a.run&&a.run()});
  $('#cl').onclick=closeOv;
}
