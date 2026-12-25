/* Money and the bank */
const worth=()=>S.money+S.bank;
function bankUI(amt){
  amt=amt==null?1:Math.max(0,Math.round(amt*100)/100);
  const step=[-5,-1,-.1,.1,1,5];
  openOv(`<h2>Bank</h2><p class="big2">In the bank: ${fmt(S.bank)}</p><p class="muted">Cash in your pocket: ${fmt(S.money)}. Cash can be lost to pickpockets or the faro tables; money in the bank earns 1% each season. Rent comes from your cash, then from the bank if cash runs short.</p>
  <p class="muted" style="margin-top:14px">Amount</p><p class="big2" style="text-align:center;font-size:34px">${fmt(amt)}</p>
  <div class="coins">${step.map((s,k)=>`<button data-s="${k}">${s<0?'−':'+'}${Math.abs(s)>=1?'$'+Math.abs(s):'10¢'}</button>`).join('')}</div>
  <div class="row"><button id="dep" class="pri" ${amt<=0||amt>S.money+1e-9?'disabled':''}>Deposit ${fmt(amt)}</button><button id="wd" class="pri" ${amt<=0||amt>S.bank+1e-9?'disabled':''}>Withdraw ${fmt(amt)}</button></div>
  <div class="row"><button id="all1">Set to all my cash</button><button id="all2">Set to all in bank</button></div><div class="row"><button id="cl">Done</button></div>`);
  $('#ovc').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>bankUI(amt+step[+b.dataset.s]));
  $('#dep').onclick=()=>{S.money=Math.round((S.money-amt)*100)/100;S.bank=Math.round((S.bank+amt)*100)/100;toast(`Deposited ${fmt(amt)}.`);bankUI(amt)};
  $('#wd').onclick=()=>{S.bank=Math.round((S.bank-amt)*100)/100;S.money=Math.round((S.money+amt)*100)/100;toast(`Withdrew ${fmt(amt)}.`);bankUI(amt)};
  render();
  $('#all1').onclick=()=>bankUI(S.money);$('#all2').onclick=()=>bankUI(S.bank);$('#cl').onclick=closeOv;
}
