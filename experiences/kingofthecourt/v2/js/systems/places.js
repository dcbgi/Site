/* Places: hours, actions and the place panel */
/* known: whether you'd know about it from outside. The map only lights a place for what you know.
   needs: a row in ITEMS, or its own list. notice: something greyed out that only tells you something. */
function actionList(){
  const A=[],add=(label,sub,needs,run,known=true)=>A.push({label,sub,check:circumstanceCheck(needs),needs,run,known});
  const notice=add.notice=(label,why)=>A.push({label,sub:'',check:{pass:false,why}});
  return {A,add,notice};
}
/* HOME. Its own menu, apart from the place it stands in, which only has a "Go home" button. The
   boarding house is a spot of its own on the map, so there you're home already. */
const homeIsAPlace=()=>homeAt()==='home';
function homeActions(){
  const {A,add}=actionList(),b=S.blk;
  const home=(label,sub,needs,run)=>add(label,sub,needs,()=>{run();stayHome()});
  if(S.rentDue>0)home(owns(myHome())?'Make your payment':'Pay the rent',`${fmt(S.rentDue)} · no time taken`,{savings:S.rentDue},()=>{payRent();closeOv()});
  add(b===3?'Sleep':'Go to bed early',`Ends the day. ${S.board?'Meals are included.':'Eats one day of food.'}`,{},()=>{sleep();closeOv()});
  const wash=waysToWash();
  if(wash.length===1)home(...wash[0]);else add('Wash','The basin, or a bath and laundry',{},washMenu);
  if(S.hook.laud)add('Sweat it out','A couple of days in bed without laudanum · no work, no visits',ITEMS.sweat_it_out,sweatItOut);
  if(b<3)home('Rest a while','Pass this part of the day.',{},()=>{advance(1);closeOv()});
  readAction(home);
  add('My home',`The ${HOMES[myHome()].n}`,{},()=>homeAd(myHome(),openHome));
  return A;
}
function actions(id){
  if(id==='home'&&homeIsAPlace())return homeActions();
  const {A,add,notice}=actionList(),s=season(),b=S.blk;
  /* Every date starts where you call for her. Anywhere else it would take you, you're told where that is. */
  for(const d of S.dates)if(d.day===S.day&&d.blk>=S.blk&&HOME[d.who]!==id&&dateGoesTo(d)===id)notice(`Your date with ${WOMEN[d.who].first}`,`${BL[d.blk]} · starts at ${startPlace(d)}. Go there to call for her.`);
  for(const d of S.dates)if(HOME[d.who]===id&&d.day===S.day&&d.blk>S.blk)notice(dateButton(d),`You're expected here today, in the ${BL[d.blk].toLowerCase()}.`);
  for(const d of S.dates)if(HOME[d.who]===id&&d.day===S.day&&d.blk===S.blk)add(dateButton(d),d.label,{},()=>startDate(d));
  if(LOC[id].hood){const live=ALLW.filter(k=>HOME[k]===id),now=S.dates.filter(d=>HOME[d.who]===id&&d.day===S.day&&d.blk>=S.blk).map(d=>d.who);for(const who of live)if(courting(who)&&!now.includes(who))notice(`Call on ${WOMEN[who].first}`,'You’re not expected today.');if(id!=='prairie'&&id!==homeAt()&&!live.some(courting))notice('Walk the streets','Nothing for you here right now.')}
  /* arrive: what turning up does, whether you play the shift or not. */
  const partsOfDay=k=>{const J=shiftOf(k);return J.once?'This part of the day':Array.from({length:J.long},(_,i)=>i?BL[J.starts[0]+i].toLowerCase():BL[J.starts[0]]).join(', ').replace(/, (?=[^,]*$)/,' and ')};
  const job=(k,label,sub,mg,arrive=()=>{})=>{
    if(S.checks[k])add('Collect your pay',checkList(k),{open:id},()=>{collectPay(k);closeOv()});
    if(!S.hired[k]){
      if(S.ban[k]>S.day)return notice(`${jobTitle(k)} — not hiring you`,LEFT_SAY[S.left[k]]||LEFT_SAY.quit);
      if(!can({hiring:k}))return add(`${jobTitle(k)} — not hiring`,'',{hiring:k});
      return add(jobTitle(k),`Take the job · expected ${shiftOf(k).text} · ${sub}`,{open:id,...JOB_NEEDS[k]},()=>{hire(k);closeOv()},knowsHiring(k))}
    const needs={...(isDangerous(k)?{unhurt:true}:{}),shift:k,...JOB_NEEDS[k]};
    add(label,`${partsOfDay(k)} · ${sub} · ${paysText(k)}`,needs,()=>{arrive();mg()});
    if(canMindless(k)){const q=TUNING.jobs.mindlessScore;add('Mindless shift',`You could do this in your sleep · pays ${fmt(shiftPay(wage(k,q)))}`,needs,()=>{arrive();payout(k,q)})}
    add(`Quit: ${jobTitle(k)}`,'Think it over. A boss remembers.',{open:id},()=>choose(`Quit as ${lc(jobTitle(k))}?`,`“Walk out and don’t expect to walk back in.”${lastPay(k)}`,[{t:'Quit',f:()=>{quitJob(k);closeOv()}},{t:'Keep the job',f:closeOv}]));
  };
  if(id===homeAt())add('Go home',`The ${HOMES[myHome()].n}`,{},openHome);
  if(b===3){if(id!==homeAt())notice('Closed for the night','It\'s late. Everything is shut. Go home and sleep.');return A}
  homeOffers(id,add);
  if(id==='docks'){const w=dockWork();job('dock',w.label,w.sub,w.go)}
  if(id==='smithy'){const w=FORGE_WORK[rung('smithy')];job('smithy',w.label,w.sub,w.go)}
  if(id==='telegraph'){job('telegraph','Telegraph shift','Morse rhythm game',mgMorse)}
  const paper=()=>add('Newspaper',`${priceOf('newspaper')} · today’s news and help-wanted ads, kept in your notebook · no time taken`,{open:id,...ITEMS.newspaper},()=>{S.paper=S.day;Object.keys(S.open).forEach(learnHiring);gain('hum',TUNING.growth.paperHumor);toast('Bought today’s paper.');closeOv()});
  if(id==='store'){
    job('clerk','Clerk shift','make change against the clock',mgClerk);
    addWeeks(add,'Buy groceries','7 days of food',ITEMS.groceries_week,n=>eat(7*n,`Bought ${weeks(n)} of groceries`));
    add('Gifts','Something for her · no time taken',{open:'store'},()=>shop());
    buyFurniture(add);
    paper();
  }
  if(id==='bakery'){
    const who=hereToTalk('bakery');   // if nobody's free to talk, you just buy bread
    add(who&&S.women[who].met?`Buy bread and see ${WOMEN[who].first}`:'Buy a loaf of bread',`Takes the morning · ${priceOf('bread')} · 2 days of food`,ITEMS.bread,()=>{eat(2,'Bought a loaf');advance(1);who?talkTo(who):closeOv()});
    paper();
  }
  if(id==='trade'){add('Trade on the floor','Morning · read the news, buy or sell · you choose the stake',ITEMS.trading_floor,mgTrade)}
  if(id==='bank'){add('My account',`Deposit or withdraw · cash ${fmt(S.money)} · in the bank ${fmt(S.bank)} · no time taken`,{open:'bank'},()=>bankUI());
    for(const h in S.loans||{})add('My mortgage',`Pay extra · ${fmt(S.loans[h].owed)} left to pay on the ${HOMES[h].n} · no time taken`,{open:'bank'},()=>mortgageUI(h),false)}
  if(id==='saloon'){job('bartend','Tend bar','memory game · tips on top',mgBar,saloonVisit)}
  if(id==='saloon'){add('Gamble','Evening · faro, chuck-a-luck or draw poker',ITEMS.saloon_tables,()=>{saloonVisit();gambleMenu()})}
  if(id==='opera'){add('Buy two opera tickets',`${priceOf('opera_tickets')} · a gift`,ITEMS.opera_tickets,()=>{S.inv.opera=(S.inv.opera||0)+1;toast('Bought two opera tickets.');closeOv()})}
  /* Women you can simply walk up to here. The ones you don't know are at a corner (CORNERS): one button for each,
     and if there are two of them there, you choose who to talk to. */
  const strangers={};
  for(const who of womanAt(id)){
    const away=awayKey(who),spot=away?AWAY[who].spots[away]:{},[corner,known]=away?[spot.corner,`Talk with ${WOMEN[who].first}`]:(WAYS[who]||{}).approach||[];
    const meet=()=>{if(id==='park')exercise();advance(1);talkTo(who,away)};
    if(corner&&S.women[who].met)add(known,'Takes this part of the day',{no_date_with:who},meet);
    else if(corner)(strangers[corner]=strangers[corner]||[]).push({t:spot.look,f:meet});
  }
  for(const c in strangers){const them=strangers[c];
    add(CORNERS[c],'Takes this part of the day',{open:id},()=>{if(them.length<2)return them[0].f();const here=actionList();for(const x of them)here.add(x.t,'Takes this part of the day',{open:id},x.f);actionMenu(CORNERS[c],'<p>Who do you talk to?</p>',here.A)})}
  if(id==='opera'&&!closed('operashow')){const who=Object.keys(WHEREABOUTS).find(k=>WHEREABOUTS[k][0].at==='opera'),v=S.women[who],T=WAYS[who].opera;
    add('Attend the opera',`Gallery seat · ${priceOf('opera_seat')} · takes the evening`,ITEMS.opera_seat,()=>{advance(1);
    const music=(h,t)=>choose(h,t,[{t:'Enjoy the music',f:closeOv}]);
    if(v.gone===true)music('The opera',T.engaged);
    else if(!available(who)||hasDate(who))music('The opera','From the gallery the stage looks very small, but the sound carries all the way up.');
    else if(v.met||SCENES[who].ready())talkTo(who);
    else music('From the gallery',T.distant)})}
  if(id==='park'||id==='beer'){add(id==='park'&&s===3?'Skate on the pond':'Stroll','Pass this part of the day',{open:id},()=>{if(id==='park')exercise();advance(1);closeOv()})}
  if(id==='tailor'){
    for(const [lv,n,pr,sub] of CLOTHES.slice(1)){add(`${n} — ${fmt(todays(pr))}`,sub,{open:'tailor',plainer_than:lv,money:todays(pr)},()=>{S.clothes=lv;toast(`You're now wearing ${n.toLowerCase()}.`);closeOv()})}}
  if(id==='coal'){
    addWeeks(add,'Buy coal','7 nights of heat in winter',ITEMS.coal_week,n=>{buyCoal(7*n);toast(`Coal for ${coalNights()} nights.`)});
  }
  if(id==='lecture'){add('Attend the lecture',`${priceOf('lecture')} · takes the evening`,ITEMS.lecture,()=>{advance(1);gain('acu',.15);toast(`A lecture on ${LECTURES[lectureOn()]}.`);closeOv()})}
  if(id==='ice'){add('A dish of ice cream',`${priceOf('ice_cream')} · takes this part of the day`,ITEMS.ice_cream,()=>{const m=hereToTalk('ice');advance(1);if(m)talkTo(m);else{toast('Strawberry ice. Worth every cent.');closeOv()}})}
  if(id==='races'){add('Bet on the races','Saturday afternoon · gambling',ITEMS.races,()=>mgRaces())}
  if(id==='theater'){add('See the show',`${priceOf('theater_show')} · takes the evening`,ITEMS.theater_show,()=>{const m=hereToTalk('theater');advance(1);gain('hum',TUNING.growth.theaterHumor);if(m)talkTo(m);else{gain('hum',TUNING.growth.theaterComicHumor);toast('Jugglers, a tenor, a dog act, a comic in a checked suit. You laugh more than you expected.');closeOv()}})}
  if(id==='prairie'){const who=Object.keys(WAYS).find(k=>WAYS[k].house&&S.women[k].met&&available(k)),T=who?WAYS[who].house:['The richest families in Chicago live here.','Private homes.'];
    notice('Look at the mansions',T[1])}
  for(const f of [...(PLACE_ACTIONS[id]||[]),...(PLACE_ACTIONS['*']||[])])f(add,id);
  return A;
}
/* Things sold by the week: one button, then you say how many weeks. */
const weeks=n=>n===1?'a week':`${n} weeks`;
function addWeeks(add,label,gives,item,buy){
  const each=needValue(item.money),{money,...rest}=item;
  add(label,`${price(each)} a week · ${gives} · no time taken`,{...rest,holds:each},()=>weeksUI(label,gives,item,buy));
}
function weeksUI(label,gives,item,buy,n=1){
  const each=needValue(item.money),needs=k=>({...item,money:cents(each*k)});
  openOv(`<h2>${label}</h2><p class="ui-muted">${price(each)} a week, for ${gives}. You have ${fmt(S.money)}.</p><p class="ui-large" style="text-align:center;font-size:34px">${n} week${n>1?'s':''}</p>
  <div class="ui-row"><button id="less" ${n>1?'':'disabled'}>− 1 week</button><button id="more" ${can(needs(n+1))?'':'disabled'}>+ 1 week</button></div>
  <div class="ui-row"><button class="ui-primary" id="buy">Buy for ${price(cents(each*n))}</button></div><div class="ui-row"><button id="cl">Never mind</button></div>`);
  $('#less').onclick=()=>weeksUI(label,gives,item,buy,n-1);
  $('#more').onclick=()=>weeksUI(label,gives,item,buy,n+1);
  $('#buy').onclick=()=>attempt(needs(n),{pass:()=>{buy(n);closeOv()}});
  $('#cl').onclick=closeOv;
}
/* What you do at home leaves you on the home menu, unless something else has come up. */
const stayHome=()=>{if(!ovOpen)openHome()};
function openHome(){
  if(S.over)return;
  S.visited[homeAt()]=1;autosave();
  actionMenu(HOMES[myHome()].name,'',homeActions());
}
/* A menu of actions, for a place or for home. */
function actionMenu(title,lines,A){
  openOv(`<h2>${title}</h2><p class="ui-muted">${today().name} ${BL[S.blk].toLowerCase()} · ${today().seasonName} ${year()}${holiday()?' · '+holiday():''}</p>${lines}
  <div class="ui-actions">${A.map((a,i)=>`<button class="ui-action" data-i="${i}" ${a.check.pass?'':'disabled'}>${a.label}<small>${a.check.pass?a.sub:a.check.why}</small></button>`).join('')}<button class="ui-action" id="cl">Back to the map</button></div>`);
  $('#ovc').querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>{const a=A[+el.dataset.i];beforeTap();attempt(a.needs,{pass:a.run})});
  $('#cl').onclick=closeOv;
}
/* Also called from inside other pop-ups (encounters, Back buttons), so it must
   not refuse when one is open. The map and Home button check that themselves. */
function openLoc(id){
  if(S.over)return;
  if(id==='home'&&homeIsAPlace())return openHome();
  if(bossWord(id)||bossOffer(id))return;
  const L=LOC[id],A=actions(id),here=womanAt(id);
  S.visited[id]=1;for(const k in SHIFTS)if(SHIFTS[k].at===id&&!closed(id))learnHiring(k);autosave();
  const who={greta:'A young woman with flour to her elbows is working the counter.',nora:'A red-haired shopgirl is working the glove counter.'};
  actionMenu(L.n,`<p class="ui-muted"><b>Hours:</b> ${placeHours(id)}</p>${id===homeAt()&&HOMES[myHome()].here?`<p>${HOMES[myHome()].here}</p>`:''}${here.filter(w=>S.women[w].met).map(w=>`<p>${WOMEN[w].first} is here.</p>`).join('')}`,A);
}
