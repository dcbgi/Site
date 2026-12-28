/* ---------- title ---------- */
/* The title shows the saved life's year, or the year a new life will start in. */
let nextStart=null;
function title(){
  const sv=load(),u=unlocks();
  nextStart=1885+Math.floor(Math.random()*6);
  const yr=sv&&!sv.over?dayOf(sv.day,sv.startYear).year:nextStart;
  if(!S){const d=sv&&!sv.over?sv.day:0;$('#hDate').textContent=`${dayOf(d).name} · ${dayOf(d).seasonName} ${yr}`}
  openOv(`<div class="title-page"><h1>King of the Court</h1><p class="title-subtitle">Chicago, ${yr}</p>
   <div class="ui-actions">${sv&&!sv.over?`<button class="ui-action ui-primary" id="cont">Continue<small style="color:var(--ink)">${dayOf(sv.day).seasonName} ${yr}, ${fmt(sv.money)}</small></button>`:''}
   ${Object.values(CHARACTERS).map((c,i)=>`<button class="ui-action" id="n${i+1}" ${!c.unlock||u[c.unlock]?'':'disabled'}>New life: ${c.name}<small>${!c.unlock||u[c.unlock]?c.sub:c.locked}</small></button>`).join('')}</div>
   <p class="ui-muted">Tap places on the map to work, shop and court. Greyed-out places have nothing open right now. Rent is due every Sunday: pay it at home. Food you buy lasts for days; run out and you go hungry. Seasons are one week long. Your notebook remembers what you learn — but you can't open it during a conversation.</p><p><a href="../../../index.html" style="color:var(--mut)">← Back to Home</a></p></div>`);
  if($('#cont'))$('#cont').onclick=()=>{S=fix(sv);logEvent('Loaded','the saved game');closeOv();resumeAnswer()};
  Object.keys(CHARACTERS).forEach((k,i)=>{$('#n'+(i+1)).onclick=()=>begin(k)});
}
function begin(bg){S=newState(bg);S.startYear=nextStart;save();closeOv();toast(bg==='clerk'?`Spring ${S.startYear}. You have $25 saved and a room in a West Side boarding house.`:`Spring ${S.startYear}. You arrive in Chicago with $3 and 3 days of food. Rent is ${fmt(rentAmt())}, due every Sunday.`)}

function weekly(){
  if(!S||S.over||ovOpen)return;
  const start=S.day-wd(),SH={dock:'Docks',smithy:'Forge',clerk:'Store',bartend:'Bar',telegraph:'Telegraph'};
  const cell=(d,b)=>{const out=[];
    for(const k in S.hired)if(onShift(k,d,b))out.push(`<span class="week-tag week-work">${SH[k]}</span>`);
    for(const x of S.dates)if(x.day===d&&x.blk===b)out.push(`<span class="week-tag week-date">${WOMEN[x.who].first}</span>`);
    return out.join('')};
  const rows=[...Array(7)].map((_,i)=>{const d=start+i,now=d===S.day;return `<tr class="${now?'is-today':''}${d<S.day?' is-past':''}"><th>${dayOf(d).name.slice(0,3)}${dayOf(d).holiday?`<small>${dayOf(d).holiday}</small>`:''}</th>${[0,1,2].map(b=>`<td class="${now&&b===S.blk?'is-current':''}">${cell(d,b)}</td>`).join('')}</tr>`}).join('');
  const tel=S.hired.telegraph?`<p class="ui-muted">Telegraph operator: one shift a day, any time, Monday to Saturday, except holidays.</p>`:'';
  const miss=Object.keys(S.hired).filter(k=>S.miss[k]).map(k=>`${jobTitle(k)}: ${S.miss[k]} missed this season${lastChance(k)?` (one more and you're out)`:''}`).join(' · ');
  openOv(`<h2>This week</h2><p class="ui-muted">${today().seasonName} ${year()} · ${Object.keys(S.hired).length?Object.keys(S.hired).map(k=>jobTitle(k)).join(', '):'Unemployed'}</p>
  <table class="week-table"><thead><tr><th></th><th>Morning</th><th>Afternoon</th><th>Evening</th></tr></thead><tbody>${rows}</tbody></table>${tel}${miss?`<p class="ui-muted">${miss}</p>`:''}
  <p class="ui-muted"><span class="week-tag week-work">Work</span> <span class="week-tag week-date">Date</span></p><div class="ui-row"><button class="ui-primary" id="cl">Close</button></div>`);
  $('#cl').onclick=closeOv;
}
$('#hJob').onclick=weekly;
