/* ---------- endings ---------- */
function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
/* THE LAST PAGE (designer, 2026-12-28): every stat of the life you led. Her family judged three things, and
   each is shown next to what they needed (see familyCheck). id: who you married, if anyone. died: the year. */
const WORKED_AT={dock:'The docks',smithy:'The forge',telegraph:'Telegraph office',clerk:'State Street store',bartend:'Saloon',trade:'Board of Trade',brawl:'Back-room fights'};
function lifeStats(kind,id,died){
  const one=n=>String(+n.toFixed(1)),signed=n=>(n>0?'+':n<0?'−':'')+Math.abs(+n.toFixed(2)),bar=(l,v=0)=>statBar(l,v,one(v));
  const fact=(l,v)=>`<div class="ending-fact"><span>${l}</span><b>${v}</b></div>`,part=(h,...rows)=>`<h3>${h}</h3>${rows.join('')}`;
  const w=id&&S.women[id],P=id&&WOMEN[id],eloped=id&&S.flags.eloped===id;
  const kin=id&&!noFamily(id),work=kin&&viewOf(id,workLabels()),home=kin&&viewOf(id,homeLabels());
  const had=Object.keys(S.hired),shifts=Object.keys(WORKED_AT).filter(k=>S.jobs[k]>0);
  return `<div class="ending-year">${S.startYear||1885}–${died}</div><h2>Your life</h2>${id?portrait(id):''}
    <p class="ui-story">${id?`${eloped?'Eloped with':'Married'} ${P.name}, ${SEAS[season()]} ${year()}`:kind==='evicted'?'Turned out, and never married':'Never married'}</p><div class="ending-stats">`
    +(id?part(`What ${P.first} felt`,bar('Courtship',w.court),bar('Charm',w.charm),bar('Funny',w.funny),fact('Outings',w.dates),fact('Dates missed',w.notes.filter(n=>/^(stood|dirty)/.test(n.k)).length),fact('Gifts',Object.keys(w.given||{}).length)):'')
    +(kin?part(`What the ${P.name.split(' ').pop()} family felt`,bar('The visits',w.fam),fact('They needed',TUNING.favor.cold),fact('Your work',signed(work)),fact('Your home',signed(home)),fact('Together',signed(work+home)),fact('They asked for',signed(FAMILY_VIEWS[id].asks))):'')
    +part('What Chicago felt',bar('Reputation',S.rep))
    +part('You',...Object.keys(SK).map(k=>bar(SK[k],S.sk[k])))
    +part('Your work',...had.map(k=>fact('Position',jobTitle(k))),...shifts.map(k=>fact(WORKED_AT[k],`${S.jobs[k]} ${{trade:'day',brawl:'night'}[k]||'shift'}${S.jobs[k]>1?'s':''}`)),had.length||shifts.length?'':fact('Position','None'))
    +part('Everything else',fact('Home',HOMES[myHome()].name),fact('Money',fmt(S.money+S.bank)),fact('Books read',Object.keys(S.read||{}).length),fact('Women you met',`${S.roster.filter(k=>S.women[k].met).length} of ${S.roster.length}`))+'</div>';
}
function ending(kind,id){
  if(kind==='married')S.married=id;
  noteAchievements(S);S.over=true;forgetUndo();try{localStorage.removeItem(SAVEKEY)}catch(e){}
  const a0=age(),y0=year(),deathAge=Math.max(a0+3,Math.min(88,Math.round(64+gauss()*9))),dy=y0+(deathAge-a0);
  const sl=[];
  if(kind==='evicted'){sl.push({y:y0,h:'Turned out',x:`${HOMES[myHome()].out} Chicago does not wait for anyone.`})}
  if(kind==='married'){
    const P=WOMEN[id],kids=1+Math.floor(Math.random()*5);
    /* the year she dies, if it's before you: everything after has to know */
    const early=y0+8+Math.floor(Math.random()*15),widowed=Math.random()<.12&&early<dy?early:0,with_=y=>!widowed||y<widowed;
    sl.push({y:y0,h:`You married ${P.first}`,x:S.flags.eloped===id?'You were married at City Hall, with two strangers for witnesses. Her family did not come.':VOW[id].wed});
    sl.push({y:y0+2,h:kids===1?'A child':`${kids} children`,x:`Over the years you raised ${kids===1?'one child':kids+' children'}. The house was never quiet.`});
    if(y0<=1886)sl.push({y:1886,h:'Hard times in the city',x:'After the Haymarket bombing, the city was tense for a long while. You kept your head down and kept working.'});
    if(y0<=1893&&dy>=1893&&with_(1893))sl.push({y:1893,h:'The World\'s Fair',x:`You took ${P.first} to the White City. She talked about the electric lights for a year.`});
    if(y0<=1893&&dy>=1893)sl.push({y:1893,h:'The Panic',x:(S.jobs.trade||0)>2?'The crash of \'93 hit the trading floor hard. You lost a great deal, and slowly earned it back.':'The crash of \'93 hit the whole city. You tightened your belt and got through it'+(with_(1893)?' together.':'.')});
    {const sp=SPECIAL[id](S.women[id]);if(sp)sl.push({y:y0+6,h:sp[0],x:sp[1]})}
    if(widowed)sl.push({y:widowed,h:`${P.first} passed away`,x:'The house went very quiet. (In the full game, you would court again here — a new set of widows and spinsters.)'});
    sl.sort((a,b)=>a.y-b.y);
    const n=dy-widowed;
    sl.push({y:dy,h:'The end of your life',x:`You died in ${dy}, aged ${deathAge}. `+(widowed?`You had outlived ${P.first} by ${n} year${n>1?'s':''}.`:`${P.first} was beside you, holding your hand.`)});
  }else{
    if(kind==='alone')sl.push({y:y0,h:'Alone',x:S.roster.some(k=>S.women[k].gone==='refused')?'There was no one left to court. The years went by quickly after that.':'Every prospect married someone else. The years went by quickly after that.'});
    sl.push({y:dy,h:'The end of your life',x:`You died in ${dy}, aged ${deathAge}, unmarried.`});
  }
  let i=0;
  const stats=lifeStats(kind,id,dy);
  const show=()=>{
    if(i===sl.length){openOv(`<div class="ending-page">${stats}<div class="ui-row"><button class="ui-primary" id="nx">The end</button></div></div>`);$('#ovc').scrollTop=0;$('#nx').onclick=()=>{i++;show()};return}
    if(i>sl.length){openOv(`<div class="ending-page ending-fade"><h2>Fade to black</h2></div>`);setTimeout(title,3200);return}
    const s=sl[i];openOv(`<div class="ending-page"><div class="ending-year">${s.y}</div><h2>${s.h}</h2><p class="ui-story">${s.x}</p><div class="ui-row"><button class="ui-primary" id="nx">${i===sl.length-1?'…':'Next'}</button></div></div>`);$('#nx').onclick=()=>{i++;show()};
  };
  show();
}
