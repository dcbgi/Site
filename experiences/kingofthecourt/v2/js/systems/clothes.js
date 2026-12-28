/* Clothes and the store */
const CLOTHES=[[0,'Work clothes',0,''],[1,'A Sunday suit',8,'Respectable.'],[2,'A tailored suit',25,'Sharp and expensive.']];
const clo=k=>k==='cha'?(S.clothes||0)-dirtPen():0;
const presTxt=k=>{const c=clo(k);return c?` ${c>0?'+':'−'} dress ${Math.abs(c)}`:''};
/* One tab per kind of gift. */
function shop(tab){
  const x=swipeAt(),sold=Object.keys(GIFTS).filter(k=>!GIFTS[k].at),tabs=[...new Set(sold.map(k=>GIFTS[k].kind))];
  if(!tabs.includes(tab))tab=tabs[0];
  openOv(`<h2>State Street Store</h2><p class="ui-muted">You have ${fmt(S.money)}.</p><div class="ui-tabs ui-swipe">${tabs.map(t=>`<button data-t="${t}" class="${t===tab?'is-selected':''}">${t}</button>`).join('')}</div><div class="ui-actions">${sold.filter(k=>GIFTS[k].kind===tab).map(k=>`<button class="ui-action" data-k="${k}" ${can({money:giftPrice(k)})?'':'disabled'}>${GIFTS[k].n} — ${fmt(giftPrice(k))}<small>You own ${S.inv[k]||0}</small></button>`).join('')}<button class="ui-action" id="cl">Done</button></div>`);
  keepSwipe(x);
  $('#ovc').querySelectorAll('[data-t]').forEach(el=>el.onclick=()=>shop(el.dataset.t));
  $('#ovc').querySelectorAll('[data-k]').forEach(el=>el.onclick=()=>{const k=el.dataset.k;attempt({money:giftPrice(k)},{pass:()=>{S.inv[k]=(S.inv[k]||0)+(k==='cards'?12:1);shop(tab)}})});
  $('#cl').onclick=closeOv;
}
