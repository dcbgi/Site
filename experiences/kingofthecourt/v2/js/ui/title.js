/* ---------- title ---------- */
/* The title shows the saved life's year, or the year a new life will start in. */
let nextStart=null;
const releaseDate=()=>new Date(RELEASE.date+'T12:00').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
function title(){
  const sv=load(),other=otherSave();
  const when=s=>`${other?`${dayOf(s.day).name} ${BL[s.blk].toLowerCase()}, `:''}${dayOf(s.day).seasonName} ${dayOf(s.day,s.startYear).year}, ${fmt(s.money)}`;
  nextStart=1885+Math.floor(Math.random()*6);
  const yr=sv&&!sv.over?dayOf(sv.day,sv.startYear).year:nextStart;
  if(!S){const d=sv&&!sv.over?sv.day:0;$('#hDate').textContent=`${dayOf(d).name} · ${dayOf(d).seasonName} ${yr}`}
  openOv(`<div class="title-page"><h1>King of the Court</h1><p class="title-subtitle">Chicago, ${yr}</p>
   <div class="ui-actions">${sv&&!sv.over?`<button class="ui-action ui-primary" id="cont">Continue<small style="color:var(--ink)">${when(sv)}</small></button>`:''}${other?`<button class="ui-action" id="other">Other save<small>${when(other)}</small></button>`:''}
   <button class="ui-action" id="new">New life</button>
   <button class="ui-action" id="achievements">Achievements</button></div>
   <p class="ui-muted">1880s dating simulation. Tap places on the map to work, shop and court. Rent is due every Sunday. Food runs out.</p><p class="ui-muted">Latest release: ${RELEASE.name}<br>${releaseDate()}</p><p><a href="../../../index.html" style="color:var(--mut)">← Back to Home</a></p></div>`);
  const go=s=>{S=fix(s);logEvent('Loaded','the saved game');closeOv();resumeAnswer()};
  if(sv&&!sv.over)$('#cont').onclick=()=>go(sv);
  if(other)$('#other').onclick=()=>{swapSaves();go(load())};
  $('#new').onclick=begin;$('#achievements').onclick=achievementsPage;
}
function begin(){forgetUndo();S=newState();S.startYear=nextStart;save();closeOv();
  const how=NEW_LIFE.money.find(([n])=>n===S.money)[2];
  choose(`Chicago, ${S.startYear}`,`You arrive with ${fmt(S.money)}. ${how[Math.floor(Math.random()*how.length)]}<br><br>You have 3 days of food and a room in a West Side boarding house. Rent is ${fmt(rentAmt())}, due every Sunday.`,[{t:'Continue',f:closeOv}])}

function weekly(){
  if(!S||S.over||ovOpen)return;
  const start=S.day-wd(),SH={dock:'Docks',smithy:'Forge',clerk:'Store',bartend:'Bar',telegraph:'Telegraph'};
  /* One tag for one shift, as long as the shift is. */
  const tag=(kind,t,from,parts=1,any)=>`<span class="week-tag ${kind}${parts>1?' is-long':''}${any?' is-any':''}" style="grid-column:${from+1}/span ${parts}">${t}</span>`;
  const tags=d=>Object.keys(S.hired).map(k=>[k,shiftSpan(k,d)]).filter(([,s])=>s).map(([k,s])=>tag('week-work',SH[k],s.from,s.parts,s.any)).join('')
    +S.dates.filter(x=>x.day===d).map(x=>tag('week-date',WOMEN[x.who].first,x.blk)).join('');
  const rows=[...Array(7)].map((_,i)=>{const d=start+i,now=d===S.day;return `<tr class="${now?'is-today':''}${d<S.day?' is-past':''}"><th>${dayOf(d).name.slice(0,3)}${dayOf(d).holiday?`<small>${dayOf(d).holiday}</small>`:''}</th><td colspan="3"><div class="week-day">${now&&S.blk<3?`<i class="week-now" style="left:${S.blk*100/3}%"></i>`:''}${tags(d)}</div></td></tr>`}).join('');
  const tel=Object.keys(S.hired).filter(k=>shiftOf(k).once).map(k=>`<p class="ui-muted">${jobTitle(k)}: one shift a day, any time, Monday to Saturday, except holidays.</p>`).join('');
  const miss=Object.keys(S.hired).filter(k=>S.miss[k]).map(k=>`${jobTitle(k)}: ${S.miss[k]} missed this season${lastChance(k)?` (one more and you're out)`:''}`).join(' · ');
  openOv(`<h2>This week</h2><p class="ui-muted">${today().seasonName} ${year()} · ${Object.keys(S.hired).length?Object.keys(S.hired).map(k=>jobTitle(k)).join(', '):'Unemployed'}</p>
  <table class="week-table"><thead><tr><th></th><th>Morning</th><th>Afternoon</th><th>Evening</th></tr></thead><tbody>${rows}</tbody></table>${tel}${miss?`<p class="ui-muted">${miss}</p>`:''}
  <p class="ui-muted"><span class="week-tag week-work">Work</span> <span class="week-tag week-date">Date</span></p><div class="ui-row"><button class="ui-primary" id="cl">Close</button></div>`);
  $('#cl').onclick=closeOv;
}
$('#hJob').onclick=weekly;
