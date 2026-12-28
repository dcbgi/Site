/* Amateur night — juggling (Reflexes): tap each falling club before it hits
   the floor. done(q): share caught. */
function mgJuggling(done){
  mgShell('Juggling','Clubs fly up and fall. Tap each one before it hits the stage.',()=>{
    const N=18;let items=[],spawned=0,caught=0,missed=0,raf,last=performance.now(),next=0,ended=false;
    openOv(`<h2>Juggling</h2><p id="js" class="ui-muted">Caught 0</p><div id="jf" style="position:relative;height:340px;background:var(--bg);border-radius:10px;overflow:hidden;touch-action:manipulation"></div>`);
    const f=$('#jf');
    f.onpointerdown=e=>{const r=f.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;const it=items.find(o=>!o.done&&Math.hypot(o.x-x,o.y-y)<34);if(it){it.done=true;caught++;$('#js').textContent=`Caught ${caught}`}};
    const loop=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;next-=dt;
      if(next<=0&&spawned<N){spawned++;next=.55+Math.random()*.45;items.push({x:30+Math.random()*(f.clientWidth-60),y:340,vy:-(420+Math.random()*120),done:false})}
      for(const o of items)if(!o.done){o.vy+=520*dt;o.y+=o.vy*dt;if(o.y>350){o.done=true;missed++}}
      f.innerHTML=items.filter(o=>!o.done).map(o=>`<div style="position:absolute;left:${o.x-16}px;top:${o.y-16}px;width:32px;height:32px;border-radius:50%;background:#2f4a3a;border:3px solid #f4c46a;pointer-events:none"></div>`).join('');
      if(spawned>=N&&items.every(o=>o.done))return end();raf=requestAnimationFrame(loop)};
    const end=()=>{if(ended)return;ended=true;cancelAnimationFrame(raf);done(caught/N)};
    raf=requestAnimationFrame(loop);
  });
}
