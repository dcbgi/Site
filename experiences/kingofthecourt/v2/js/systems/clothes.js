/* Clothes and the store */
const CLOTHES=[[0,'Work clothes',0,''],[1,'A Sunday suit',8,'Respectable.'],[2,'A tailored suit',25,'Sharp and expensive.']];
const clo=k=>k==='cha'?(S.clothes||0)-dirtPen():0;
const presTxt=k=>{const c=clo(k);return c?` ${c>0?'+':'−'} dress ${Math.abs(c)}`:''};
function shop(){
  const keys=Object.keys(GIFTS).filter(k=>k!=='opera');
  openOv(`<h2>State Street Store</h2><p class="muted">You have ${fmt(S.money)}.</p><div class="acts">${keys.map(k=>`<button class="act" data-k="${k}" ${S.money>=GIFTS[k].p?'':'disabled'}>${GIFTS[k].n} — ${fmt(GIFTS[k].p)}<small>You own ${S.inv[k]||0}</small></button>`).join('')}<button class="act" id="cl">Done</button></div>`);
  $('#ovc').querySelectorAll('[data-k]').forEach(el=>el.onclick=()=>{const k=el.dataset.k;S.money-=GIFTS[k].p;S.inv[k]=(S.inv[k]||0)+(k==='cards'?12:1);shop()});
  $('#cl').onclick=closeOv;
}
