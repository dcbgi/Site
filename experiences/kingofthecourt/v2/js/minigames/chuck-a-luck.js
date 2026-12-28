/* Chuck-a-luck at the saloon: pick a number, three dice tumble in the cage.
   Paid 1:1 for each die showing your number; no match loses the bet. */
function mgChuck(){
  let bet=.25,turns=0,net=0,pick=0,log='Pick a number. Three dice tumble in the wire cage; you\'re paid for each one that shows it.';
  const draw=()=>{openOv(`<h2>Chuck-a-luck</h2><p class="ui-muted">You have ${fmt(S.money)} · tonight ${net>=0?'+':'−'}${fmt(Math.abs(net))} · round ${turns+1} of 6</p><p>${log}</p>
    <div class="ui-row"><button id="b1" class="${bet===.25?'ui-primary':''}">Bet 25¢</button><button id="b2" class="${bet===1?'ui-primary':''}">Bet $1</button></div>
    <div class="cards-row" style="grid-template-columns:repeat(6,1fr)">${[1,2,3,4,5,6].map(n=>`<button data-n="${n}" class="${n===pick?'is-picked':''}">${n}</button>`).join('')}</div>
    <div class="ui-row"><button class="ui-primary" id="roll" ${!pick||!can({holds:bet})?'disabled':''}>Turn the cage</button><button id="quit">Leave the table</button></div>`);
    $('#b1').onclick=()=>{bet=.25;draw()};$('#b2').onclick=()=>{bet=1;draw()};
    $('#ovc').querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{pick=+b.dataset.n;draw()});
    $('#roll').onclick=()=>{const d=[0,0,0].map(()=>1+Math.floor(Math.random()*6)),m=d.filter(x=>x===pick).length;turns++;
      if(m){S.money+=bet*m;net+=bet*m;log=`${d.join(' · ')}. <b>${m} match${m>1?'es':''}: you win ${fmt(bet*m)}.</b>`}
      else{spend(bet);net-=bet;log=`${d.join(' · ')}. <b>You lose ${fmt(bet)}.</b>`}
      if(turns>=6||!can(ITEMS.saloon_tables))return quit();draw()};
    $('#quit').onclick=quit};
  const quit=()=>{gambled(net)};
  draw();
}
