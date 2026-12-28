/* Store counter: make change */
function mgClerk(){
  const G=step('clerk').game,N=G.customers;
  mgShell('Behind the counter',`Customers pay with banknotes. Count out their change with the coins, then hand it over. ${Count(N)} customers before the rush ends.`,()=>{
    /* big money on top, small coins below, each row smallest to largest */
    const COINS=[[50,'50¢'],[100,'$1'],[1,'1¢'],[5,'5¢'],[10,'10¢'],[25,'25¢']];const T=G.seconds+sk('cha')*2,t0=performance.now();let n=0,good=0,given=0,price,paid,raf;
    openOv(`<h2>Behind the counter</h2><div class="game-timer"><b id="tm" style="width:100%"></b></div><p class="ui-large" id="cu"></p><p>Change in your hand: <b id="gv">$0.00</b></p><div class="till-drawer">${COINS.map(([v,l])=>`<button data-v="${v}" class="till-coin-${v}">${l}</button>`).join('')}</div><div class="ui-row"><button id="clr">Clear</button><button class="ui-primary" id="hand">Hand it over</button></div><p class="ui-muted" id="fb"></p>`);
    const nextC=()=>{price=5+Math.floor(Math.random()*480);paid=price<100?100:price<200?200:500;given=0;$('#cu').textContent=`Customer ${n+1} of ${N}: a purchase of ${fmt(price/100)}, paid with a ${fmt(paid/100)} note.`;$('#gv').textContent=fmt(0)};
    const end=()=>{cancelAnimationFrame(raf);const q=good/N;payout('clerk',q)};
    $('#ovc').querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{given+=+b.dataset.v;$('#gv').textContent=fmt(given/100)});
    $('#clr').onclick=()=>{given=0;$('#gv').textContent=fmt(0)};
    $('#hand').onclick=()=>{const ok=given===paid-price;if(ok)good++;$('#fb').textContent=ok?'"Thank you kindly."':`Wrong — they were owed ${fmt((paid-price)/100)}.`;n++;if(n>=N)return end();nextC()};
    nextC();
    const loop=t=>{const f=1-(t-t0)/1000/T;const e=$('#tm');if(!e)return;e.style.width=Math.max(0,f)*100+'%';if(f<=0)return end();raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
  });
}
