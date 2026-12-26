/* ---------- endings ---------- */
function gauss(){let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function ending(kind,id){
  S.over=true;try{localStorage.removeItem(SAVEKEY)}catch(e){}
  const a0=age(),y0=year(),deathAge=Math.max(a0+3,Math.min(88,Math.round(64+gauss()*9))),dy=y0+(deathAge-a0);
  const sl=[];
  if(kind==='evicted'){sl.push({y:y0,h:'Turned out',x:'Two Sundays without rent, and the landlady put your trunk on the street. Chicago does not wait for anyone.'})}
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
  const show=()=>{
    if(i>=sl.length){openOv(`<div class="slide fade"><h2>Fade to black</h2></div>`);setTimeout(title,3200);return}
    const s=sl[i];openOv(`<div class="slide"><div class="yr">${s.y}</div><h2>${s.h}</h2><p class="say">${s.x}</p><div class="row"><button class="pri" id="nx">${i===sl.length-1?'…':'Next'}</button></div></div>`);$('#nx').onclick=()=>{i++;show()};
  };
  show();
}
