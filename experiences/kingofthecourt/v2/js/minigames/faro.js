/* Faro at the saloon */
function mgFaro(){
  const R=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
  let bet=.25,turns=0,net=0,pick=-1,log='Pick a card to bet on. The dealer turns two cards: the first loses, the second wins.';
  const draw=()=>{openOv(`<h2>The faro table</h2><p class="ui-muted">You have ${fmt(S.money)} · tonight ${net>=0?'+':'−'}${fmt(Math.abs(net))} · turn ${turns+1} of 6</p><p>${log}</p><div class="ui-row"><button id="b1" class="${bet===.25?'ui-primary':''}">Bet 25¢</button><button id="b2" class="${bet===1?'ui-primary':''}">Bet $1</button></div><div class="cards-row">${R.map((r,i)=>`<button data-i="${i}" class="${i===pick?'is-picked':''}">${r}</button>`).join('')}</div><div class="ui-row"><button class="ui-primary" id="deal" ${pick<0||!can({holds:bet})?'disabled':''}>Deal</button><button id="quit">Leave the table</button></div>`);
    $('#b1').onclick=()=>{bet=.25;draw()};$('#b2').onclick=()=>{bet=1;draw()};
    $('#ovc').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{pick=+b.dataset.i;draw()});
    $('#deal').onclick=()=>{const l=Math.floor(Math.random()*13),w=Math.floor(Math.random()*13);turns++;
      if(w===pick&&l!==pick){S.money+=bet;net+=bet;log=`Loser ${R[l]}, winner ${R[w]}. <b>You win ${fmt(bet)}!</b>`}
      else if(l===pick&&w!==pick&&luck(TUNING.luck.faroVoid))log=`Loser ${R[l]}, but the dealer fumbles the turn and calls it void. Your bet stands.`;
      else if(l===pick&&w!==pick){spend(bet);net-=bet;log=`Loser ${R[l]}. <b>You lose ${fmt(bet)}.</b> Winner ${R[w]}.`}
      else log=`Loser ${R[l]}, winner ${R[w]}. Your bet stands.`;
      if(turns>=6||!can(ITEMS.saloon_tables))return quit();draw()};
    $('#quit').onclick=quit};
  const quit=()=>gambled(net);
  draw();
}
