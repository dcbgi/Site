/* Saloon: tend bar (memory game) */
function mgBar(){
  const G=step('bartend').game,waves=G.waves;
  const DR=['Beer','Whiskey','Gin','Rye','Lager','Cider','Brandy','Sherry'],NM=['Otto','Patrick','Old Tom','Hans','Mick','Abe','Jimmy','Swede'];
  mgShell('Behind the bar',`The saloon fills up ${waves.length>1?`in ${COUNT[waves.length]} waves`:'all at once'}. ${waves.length>1?'Each wave, the':'The'} men call out their orders — remember who wants what. Then the orders vanish and you have to serve them right.`,()=>{
    let wv=0,good=0,tot=0;
    const wave=()=>{
      if(wv>=waves.length){const q=good/tot;payout('bartend',q);return}
      const n=waves[wv],nm=[...NM].sort(()=>Math.random()-.5).slice(0,n),ord=nm.map(()=>DR[Math.floor(Math.random()*DR.length)]);
      const T=G.look*(1.2+n*.9+sk('hum')*.3);let t0=performance.now(),raf;
      openOv(`<h2>Wave ${wv+1} of ${waves.length}</h2><div class="game-timer"><b id="tm" style="width:100%"></b></div><ul class="ui-list ui-large">${nm.map((x,i)=>`<li>${x}: <b>${ord[i]}</b></li>`).join('')}</ul>`);
      const loop=t=>{const f=1-(t-t0)/1000/T,e=$('#tm');if(!e)return;e.style.width=Math.max(0,f)*100+'%';if(f<=0)return ask(nm,ord,0);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
    };
    const ask=(nm,ord,i)=>{
      if(i>=nm.length){wv++;return wave()}
      const opts=[...new Set([ord[i],...[...DR].sort(()=>Math.random()-.5)])].slice(0,6).sort(()=>Math.random()-.5);
      openOv(`<h2>${nm[i]} is waiting</h2><p class="ui-muted">Wave ${wv+1} · order ${i+1} of ${nm.length}</p><p class="ui-story">“Where's my drink?”</p><div class="ui-grid">${opts.map(o=>`<button data-o="${o}">${o}</button>`).join('')}</div>`);
      $('#ovc').querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{tot++;if(b.dataset.o===ord[i])good++;ask(nm,ord,i+1)});
    };
    wave();
  });
}
