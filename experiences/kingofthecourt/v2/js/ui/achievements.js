/* The achievements page, and remembering what's done. It's kept apart from the save, because a save ends
   with its life. Nothing is ever taken off it. */
function achieved(){try{return JSON.parse(localStorage.getItem(DONEKEY))}catch(e){return null}}
function achieve(ids){
  const had=achieved()||[],now=[...new Set([...had,...ids])];
  if(!achieved()||now.length>had.length)try{localStorage.setItem(DONEKEY,JSON.stringify(now))}catch(e){}
}
/* Whatever this life has done so far. Called whenever it's saved, and when it ends. */
const noteAchievements=s=>achieve(ACHIEVEMENTS.filter(a=>a.done(s)).map(a=>a.id));
/* The first time only: weddings from before there were achievements, as far back as the bug log goes. */
function achievementsFromLog(){
  if(achieved())return;
  const pages=LOG.filter(x=>x.k==='Screen').map(x=>x.x),wed=ALLW.filter(k=>pages.some(t=>new RegExp(`^\\d{4} \\| You married ${WOMEN[k].first} \\|`).test(t)));
  achieve([...wed.map(k=>`married_${k}`),...(pages.some(t=>/^\d{4} \| You married \w+ \| You were married at City Hall/.test(t))?['eloped']:[])]);
}
function achievementsPage(){
  const have=achieved()||[],groups=[...new Set(ACHIEVEMENTS.map(a=>a.group))];
  const frame=(a,done)=>`<div class="achievements-frame" role="img" aria-label="${done?a.name:'Not yet'}">${done?portrait(a.who):'<svg class="scene-portrait" viewBox="0 0 100 124"><ellipse cx="50" cy="62" rx="46" ry="58" fill="none" stroke="var(--line)" stroke-width="4"/></svg>'}<span>${done?a.name:''}</span></div>`;
  const row=(a,done)=>`<div class="achievements-row${done?' is-done':''}"><span>${a.name}</span><b>${done?'✓':''}</b></div>`;
  openOv(`<h2>Achievements</h2>${groups.map(g=>{const all=ACHIEVEMENTS.filter(a=>a.group===g),pics=all.every(a=>a.who);
    return `${g?`<h3 class="achievements-heading">${g}</h3>`:''}<div class="${pics?'achievements-wall':'achievements-list'}">${all.map(a=>(pics?frame:row)(a,have.includes(a.id))).join('')}</div>`}).join('')}
    <div class="ui-row"><button class="ui-primary" id="back">Back</button></div>`);
  $('#back').onclick=title;
}
