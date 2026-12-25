/* ---------- notebook ---------- */
/* Four tabs: My life (who you are), Current events (what's going on now),
   Cards (one per woman you've met; tap to open hers) and City directory.
   What the top bar always shows (money, health, food, coal, age) isn't repeated. */
function notebook(tab='life',who){
  if(S.over)return;
  const sec=(h,items,none)=>{const l=items.filter(Boolean);return l.length||none?`<h3 class="nbh">${h}</h3><ul class="notes">${(l.length?l:[none]).map(x=>`<li>${x}</li>`).join('')}</ul>`:''};
  const DID={dock:'the docks',smithy:'the forge',telegraph:'the telegraph',clerk:'the store counter',trade:'the trading floor',bartend:'behind the bar'};
  const status=w=>w.gone?'Lost to another man.':w.dates?`Courting · ${w.dates} outing${w.dates>1?'s':''}`:'Acquaintance';
  const TABS={
   life:['My life',()=>Object.keys(SK).map(k=>`<div class="skl"><span>${SK[k]}</span><i><b style="width:${S.sk[k]*10}%"></b></i><span>${sk(k)}</span></div>`).join('')
    +sec('Me',[S.looks&&looksText(S.looks)+'.',`Wearing: ${CLOTHES[S.clothes||0][1].toLowerCase()}, ${S.clean>=50?'clean':S.clean>=25?'grubby':'filthy'}.`,S.inj&&`Hurt: ${S.injName}. Heals in ${S.inj} day${S.inj>1?'s':''}.`,S.hook.laud&&'I need the laudanum every night now.',S.hook.gam&&'The faro tables are hard to walk past.',`Lodging: ${S.board?'room and board, $3.25 a week':'room only, $2.00 a week'}.`])
    +sec('Carrying',Object.entries(S.inv).filter(([,n])=>n>0).map(([g,n])=>GIFTS[g].n+(n>1?' ×'+n:'')))
    +sec('Work so far',[...Object.entries(S.jobs).filter(([,n])=>n>0).map(([j,n])=>`Worked ${DID[j]||j} ${n} time${n>1?'s':''}.`),...(S.flags.fired||[])])],
   now:['Current events',()=>sec('Dates',[...S.dates].sort((a,b)=>a.day-b.day||a.blk-b.blk).map(d=>`<b>${WOMEN[d.who].first}</b>: ${d.label} (${WD[d.day%7]}${d.day===S.day?', today':''}). Show up at ${LOC[HOME[d.who]].n}.`),'None set.')
    +sec('Work',[...Object.keys(S.hired).map(k=>`<b>${TITLE[k]}</b> at ${JNAME[k]}. Expected: ${EXPECT[k]}.${VARIANT==='A'&&S.miss[k]?` Missed ${S.miss[k]} shift${S.miss[k]>1?'s':''} this season (one more and you're out).`:''}`),...Object.keys(S.owed).filter(k=>S.owed[k]>0).map(k=>`Wages owed as ${lc(TITLE[k])}: ${fmt(S.owed[k])} (paid Saturday).`)],'Unemployed.')
    +(VARIANT==='A'&&S.paper===S.day?sec("Help wanted (today's paper)",Object.keys(S.open).filter(k=>!S.hired[k]&&S.open[k]>=S.day).map(k=>`<b>${TITLE[k]}</b> wanted at ${JNAME[k]}.`),'Nothing today.'):'')
    +(S.loan?sec('Library book',[`${bookName(S.loan.i)}, ${S.loan.done}/${S.loan.need} read, due ${WD[S.loan.due%7]}${S.loan.due<S.day?' (overdue)':''}.`]):'')],
   cards:['Cards',()=>{const k=who,w=S.women[k];
    if(w)return `<button id="allc">← All cards</button><div class="wc1">${portrait(k)}<div><h3>${WOMEN[k].name}</h3><p class="muted">${status(w)}</p></div></div><ul class="notes">${w.notes.filter(n=>!n.hide).map(n=>`<li>${n.t}</li>`).join('')}</ul>`+(sk('acu')>=TUNING.notes.giftsFrom?sec("Gifts she'd like",Object.keys(GIFTS).filter(g=>!GIFTS[g].nogift&&giftScore(k,g)>0).map(g=>GIFTS[g].n),'None that I know of.'):'');
    const met=Object.keys(S.women).filter(x=>S.women[x].met);
    return met.length?`<div class="wcards">${met.map(x=>`<button data-w="${x}" class="${S.women[x].gone?'gone':''}">${portrait(x)}<b>${WOMEN[x].name}</b><small>${status(S.women[x])}</small></button>`).join('')}</div>`:'<p class="muted">You haven’t met anyone yet.</p>'}],
   city:['City directory',()=>`<p class="muted">Fills in as you visit. Morning 7–12 · Afternoon 12–6 · Evening 6–10.</p><ul class="notes">${Object.keys(LOC).filter(k=>S.visited[k]).map(k=>`<li><b>${LOC[k].n}</b> — ${HOURS[k]}</li>`).join('')||'<li>Nowhere yet.</li>'}</ul>`]
  };
  openOv(`<h2>Notebook</h2><div class="tabs nbt">${Object.keys(TABS).map(t=>`<button data-t="${t}" class="${tab===t?'sel':''}">${TABS[t][0]}</button>`).join('')}</div>${TABS[tab][1]()}<div class="row"><button class="pri" id="cl">Close</button></div>`);
  $('#ovc').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>notebook(b.dataset.t));
  $('#ovc').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>notebook('cards',b.dataset.w));
  if($('#allc'))$('#allc').onclick=()=>notebook('cards');
  $('#cl').onclick=closeOv;
}
