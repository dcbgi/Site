/* ---------- notebook ---------- */
/* News you pick up while playing; shown at the top of Current events. */
/* News goes stale: nothing stays in Current events longer than this. */
const stillNews=day=>S.day-day<TUNING.news.daysKept;
function hear(t){S.heard=[{day:S.day,t},...(S.heard||[]).filter(h=>h.t!==t)].slice(0,8)}
/* City directory sections. Every place in LOC belongs to exactly one. */
const DIRECTORY=[['Shops',['store','bakery','tailor','coal']],['Work and business',['docks','smithy','telegraph','bank','trade']],['Entertainment',['opera','theater','turner','saloon','ice']],['Parks and outdoors',['park','beer','races']],['Learning',['library','lecture']],['Homes',['home','bridgeport','nearnorth','prairie']]];
/* Four tabs: My life (you, your dates and work), Current events (what you've learned in
   the game first, then the real-life news in the last paper you bought),
   Cards (one per woman you've met; tap to open hers) and City directory.
   What the top bar always shows (money, health, food, coal, age) isn't repeated. */
function notebook(tab='life',who){
  if(S.over)return;
  const sec=(h,items,none)=>{const l=items.filter(Boolean);return l.length||none?`<h3 class="notebook-heading">${h}</h3><ul class="ui-list">${(l.length?l:[none]).map(x=>`<li>${x}</li>`).join('')}</ul>`:''};
  /* A section that opens and closes; pass 1 to start it open. */
  const fold=(h,open)=>h&&h.replace(/^<h3 class="notebook-heading">(.*?)<\/h3>/,`<details${open?' open':''}><summary>$1</summary>`)+'</details>';
  const DID={dock:'the docks',smithy:'the forge',telegraph:'the telegraph',clerk:'the store counter',trade:'the trading floor',bartend:'behind the bar'};
  const status=(id,w=S.women[id])=>w.gone?'Lost to another man.':w.apart?'Not seeing each other':seeing(id)?`${STAGES[stageWith(id)].status} · ${w.dates} outing${w.dates>1?'s':''}`:'Acquaintance';
  const TABS={
   life:['My life',()=>'<div class="notebook-skills">'+Object.keys(SK).map(k=>statBar(SK[k],S.sk[k],sk(k))).join('')+'</div>'
    +fold(sec('Dates',[...S.dates].sort((a,b)=>a.day-b.day||a.blk-b.blk).map(d=>`<b>${WOMEN[d.who].first}</b>: ${d.label} (${dayOf(d.day).name} ${BL[d.blk].toLowerCase()}${d.day===S.day?', today':''}). Starts at <b>${startPlace(d)}</b>: call for her there.`),'None set.'),1)
    +fold(sec('Work',[...Object.keys(S.hired).map(k=>`<b>${jobTitle(k)}</b> at ${JNAME[k]}. Expected: ${shiftOf(k).text}.${S.miss[k]?` Missed ${S.miss[k]} shift${S.miss[k]>1?'s':''} this season${lastChance(k)?` (one more and you're out)`:''}.`:''}`),...Object.keys(S.checks).map(k=>`To collect at ${JNAME[k]}: ${checkList(k)}.`),...Object.keys(S.owed).filter(k=>S.owed[k]>0).map(k=>`On your next check as ${lc(jobTitle(k))}: ${fmt(S.owed[k])} so far.`)],'Unemployed.'))
    +(S.loan?fold(sec('Library book',[`${bookName(S.loan.i)}, ${readSoFar()} read, due ${dayOf(S.loan.due).name}${S.loan.due<S.day?' (overdue)':''}.`])):'')
    +fold(sec('Me',[S.looks&&looksText(S.looks)+'.',`Wearing: ${CLOTHES[S.clothes||0][1].toLowerCase()}, ${S.clean>=50?'clean':S.clean>=25?'grubby':'filthy'}.`,S.inj&&`Hurt: ${S.injName}. Heals in ${S.inj} day${S.inj>1?'s':''}.`,S.hook.laud&&'I need the laudanum every night now.',S.hook.gam&&'I’ve made a habit of gambling. The faro tables are hard to walk past.',`Lodging: ${myHome()==='boarding'?S.board?'room and board':'room only':`${owns(myHome())?'my own':'the'} ${HOMES[myHome()].n}`}${rentAmt()>0?`, ${fmt(rentAmt())} a week`:', paid off'}.${Object.entries(S.loans||{}).map(([h,l])=>` Left to pay on the ${HOMES[h].n}: ${fmt(l.owed)}.`).join('')}${S.moving&&S.moving.home!==myHome()?` Moving to the ${HOMES[S.moving.home].n} once Sunday’s rent is paid.`:''}${S.board?'':` Food left: ${S.food} day${S.food===1?'':'s'}.`}${S.rentDue>0?` Owed: <b>${fmt(S.rentDue)}</b>.`:''}`]))
    +fold(sec('Carrying',Object.entries(S.inv).filter(([,n])=>n>0).map(([g,n])=>GIFTS[g].n+(n>1?' ×'+n:''))))
    +fold(sec('Work so far',[...Object.entries(S.jobs).filter(([,n])=>n>0).map(([j,n])=>`Worked ${DID[j]||j} ${n} time${n>1?'s':''}.`),...(S.flags.fired||[])]))],
   now:['Current events',()=>{
    const has=Number.isInteger(S.paper)&&stillNews(S.paper),today=has&&S.paper===S.day,P=has&&paperOn(S.paper);
    return (today?sec('Help wanted',Object.keys(S.open).filter(k=>!S.hired[k]&&S.open[k]>=S.day).map(k=>`<b>${jobTitle(k)}</b> wanted at ${JNAME[k]}.`),'Nothing today.'):sec('Help wanted',[],'Buy today’s paper for the ads, at the bakery or the State Street store.'))
     +(S.turnerRead===Math.floor(S.day/7)?sec('This week at Turner Hall',turnerRows()):'')
     +sec('Heard around town',(S.heard||[]).filter(h=>stillNews(h.day)).map(h=>`${h.t} <small class="ui-muted">${h.day===S.day?'Today':`${dayOf(h.day).name}, ${dayOf(h.day).seasonName} ${dayOf(h.day).year}`}</small>`),'Nothing new.')
     +(has?`<p class="notebook-newspaper">${today?'In today’s paper':'In your last paper'}<small>${dayOf(S.paper).name} · ${SEAS[P.s]} ${P.y}</small></p>`+sec('News',P.head)+sec('Talk of the town',P.talk):'')}],
   cards:['Cards',()=>{const k=who,w=S.women[k];
    if(w)return `<button id="allc">← All cards</button><div class="notebook-woman">${portrait(k)}<div><h3>${WOMEN[k].name}</h3><p class="ui-muted">${status(k)}</p></div></div><ul class="ui-list">${w.notes.filter(n=>!n.hide).map(n=>`<li>${n.t}</li>`).join('')}</ul>`+(sk('acu')>=TUNING.notes.giftsFrom?sec("Gifts she'd like",giveable().filter(g=>wouldLike(k,g)).map(g=>GIFTS[g].n),'None that I know of.'):'')+((STAGES[stageWith(k)]||{}).end?`<div class="ui-row"><button id="callOff">${STAGES[stageWith(k)].end.t}</button></div>`:'');
    const met=Object.keys(S.women).filter(x=>S.women[x].met&&S.women[x].gone!=='refused');   // a refusal takes her out of the game
    return met.length?`<div class="notebook-women">${met.map(x=>`<button data-w="${x}" class="${S.women[x].gone?'is-gone':''}">${portrait(x)}<b>${WOMEN[x].name}</b><small>${status(x)}</small></button>`).join('')}</div>`:'<p class="ui-muted">You haven’t met anyone yet.</p>'}],
   city:['City directory',()=>{const seen=DIRECTORY.map(([h,ids])=>sec(h,ids.filter(k=>S.visited[k]).map(k=>`<b>${LOC[k].n}</b> — ${placeHours(k)}`))).join('');
    return `<p class="ui-muted">Fills in as you visit. Morning 7–12 · Afternoon 12–6 · Evening 6–10.</p>${seen||'<ul class="ui-list"><li>Nowhere yet.</li></ul>'}`}]
  };
  openOv(`<h2>Notebook</h2><div class="ui-tabs notebook-tabs">${Object.keys(TABS).map(t=>`<button data-t="${t}" class="${tab===t?'is-selected':''}">${TABS[t][0]}</button>`).join('')}</div>${TABS[tab][1]()}<div class="ui-row"><button class="ui-primary" id="cl">Close</button></div>`);
  $('#ovc').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>notebook(b.dataset.t));
  $('#ovc').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>notebook('cards',b.dataset.w));
  if($('#allc'))$('#allc').onclick=()=>notebook('cards');
  if($('#callOff'))$('#callOff').onclick=()=>callItOff(who);
  $('#cl').onclick=closeOv;
}
