/* Washington Park races */
function mgRaces(){
  /* A tip you overheard is about one race: the first one that Saturday. */
  const tip=()=>S.tip&&S.tip.day===S.day&&!S.tip.run?S.tip:null;
  const H=[['Lady Luck',2],['Thunder Road',3],['Old Abe',5],['Prairie Fire',8]];let bet=.25,pick=-1;
  const draw=(log='')=>{openOv(`<h2>Washington Park</h2><p class="ui-muted">You have ${fmt(S.money)}. Pick a horse and a stake. Longer odds pay more and win less often.</p>${log?`<p>${log}</p>`:''}
    <div class="ui-actions">${H.map(([n,o],i)=>`<button class="ui-action ${i===pick?'ui-primary':''}" data-i="${i}">${n}<small style="${i===pick?'color:var(--ink)':''}">${o} to 1</small></button>`).join('')}</div>
    <div class="ui-row"><button id="b1" class="${bet===.25?'ui-primary':''}">Bet 25¢</button><button id="b2" class="${bet===1?'ui-primary':''}">Bet $1</button></div>
    <div class="ui-row"><button class="ui-primary" id="run" ${pick<0||!can({holds:bet})?'disabled':''}>Watch the race</button><button id="quit">Leave the track</button></div>`);
    $('#ovc').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{pick=+b.dataset.i;draw(log)});$('#b1').onclick=()=>{bet=.25;draw(log)};$('#b2').onclick=()=>{bet=1;draw(log)};
    $('#run').onclick=()=>{const T=tip(),on=T?H.findIndex(([n])=>n===T.horse):-1;if(T)T.run=1;
      const wts=H.map(([,o],i)=>i===on?(T.real?1:0):T&&T.real?0:1/(o+1)*.9+.02),tot=wts.reduce((a,b)=>a+b),r=Math.random()*tot;let acc=0,win=0;for(let i=0;i<H.length;i++){acc+=wts[i];if(r<acc){win=i;break}}
      madeBet();if(win!==pick&&!(T&&(T.real||pick===on))&&luck(TUNING.luck.racesWin))win=pick;if(win===pick){const g=bet*H[pick][1];S.money+=g;draw(`<b>${H[win][0]} wins! You collect ${fmt(g)}.</b>`)}else{spend(bet);draw(`${H[win][0]} wins. You lose ${fmt(bet)}.`)}};
    $('#quit').onclick=()=>{advance(1);nightOver(closeOv)}};
  draw();
}
