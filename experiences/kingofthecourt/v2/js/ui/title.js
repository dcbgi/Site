/* ---------- title ---------- */
/* The title shows the saved life's year, or the year a new life will start in. */
let nextStart=null;
function title(){
  const sv=load(),u=unlocks();
  nextStart=1885+Math.floor(Math.random()*6);
  const yr=sv&&!sv.over?(sv.startYear||1885)+Math.floor(sv.day/28):nextStart;
  if(!S){const d=sv&&!sv.over?sv.day:0;$('#hDate').textContent=`${WD[d%7]} · ${SEAS[Math.floor(d/7)%4]} ${yr}`}
  openOv(`<div class="title"><h1>King of the Court</h1><p class="sub">Chicago, ${yr}</p>
   <div class="acts">${sv&&!sv.over?`<button class="act pri" id="cont">Continue<small style="color:#fff">${SEAS[Math.floor(sv.day/7)%4]} ${(sv.startYear||1885)+Math.floor(sv.day/28)}, ${fmt(sv.money)}</small></button>`:''}
   <button class="act" id="n1">New life: the broke laborer<small>$3 and a strong back.</small></button>
   <button class="act" id="n2" ${u.clerk?'':'disabled'}>New life: the clerk with savings<small>${u.clerk?'$25 saved, quick with numbers.':'Unlocked by marrying once.'}</small></button></div>
   <p class="muted">Tap places on the map to work, shop and court. Greyed-out places have nothing open right now. Rent is due every Sunday. Food you buy lasts for days; run out and you go hungry. Seasons are one week long. Your notebook remembers what you learn — but you can't open it during a conversation.</p><p><a href="../../../index.html" style="color:var(--mut)">← Back to Home</a></p><p><button id="bug" class="quiet">Report a bug</button></p></div>`);
  if($('#cont'))$('#cont').onclick=()=>{S=fix(sv);closeOv()};
  $('#bug').onclick=bugReport;
  $('#n1').onclick=()=>begin('broke');$('#n2').onclick=()=>begin('clerk');
}
function begin(bg){S=newState(bg);S.startYear=nextStart;newYear();save();closeOv();toast(bg==='clerk'?`Spring ${S.startYear}. You have $25 saved and a room in a West Side boarding house.`:`Spring ${S.startYear}. You arrive in Chicago with $3 and 3 days of food. Rent is $2, due every Sunday.`)}

function weekly(){
  if(!S||S.over||ovOpen)return;
  const start=S.day-wd(),seasonIdx=season(),hol=HOL[seasonIdx],SH={dock:'Docks',smithy:'Forge',clerk:'Store',bartend:'Bar',telegraph:'Telegraph'};
  const cell=(d,b)=>{const w=d%7,isHol=hol[0]===w,out=[];
    for(const k in S.hired){if(k==='telegraph')continue;
      const exp=k==='bartend'?(w===4||w===5)&&b===2:w!==6&&!isHol&&(k==='clerk'?b===1:b<2)&&!(k==='dock'&&seasonIdx===3);
      if(exp)out.push(`<span class="wk job">${SH[k]}</span>`)}
    for(const x of S.dates)if(x.day===d&&x.blk===b)out.push(`<span class="wk date">${WOMEN[x.who].first}</span>`);
    return out.join('')};
  const rows=[...Array(7)].map((_,i)=>{const d=start+i,w=i,now=d===S.day;return `<tr class="${now?'now':''}${d<S.day?' past':''}"><th>${WD[w].slice(0,3)}${hol[0]===w?`<small>${hol[1]}</small>`:''}</th>${[0,1,2].map(b=>`<td class="${now&&b===S.blk?'cur':''}">${cell(d,b)}</td>`).join('')}</tr>`}).join('');
  const tel=S.hired.telegraph?`<p class="muted">Telegraph operator: one shift a day, any time, Monday to Saturday (holidays too).</p>`:'';
  const miss=Object.keys(S.hired).filter(k=>S.miss[k]).map(k=>`${TITLE[k]}: ${S.miss[k]} missed this season (one more and you're out)`).join(' · ');
  openOv(`<h2>This week</h2><p class="muted">${SEAS[seasonIdx]} ${year()} · ${Object.keys(S.hired).length?Object.keys(S.hired).map(k=>TITLE[k]).join(', '):'Unemployed'}</p>
  <table class="wkt"><thead><tr><th></th><th>Morning</th><th>Afternoon</th><th>Evening</th></tr></thead><tbody>${rows}</tbody></table>${tel}${miss?`<p class="muted">${miss}</p>`:''}
  <p class="muted"><span class="wk job">Work</span> <span class="wk date">Date</span></p><div class="row"><button class="pri" id="cl">Close</button></div>`);
  $('#cl').onclick=closeOv;
}
$('#hJob').onclick=weekly;
