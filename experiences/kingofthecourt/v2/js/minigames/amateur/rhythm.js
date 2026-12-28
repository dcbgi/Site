/* Amateur night — instrument (Charisma): tap each lane as its note reaches the line.
   done(q) gets the share of notes hit, 0–1. */
function mgRhythm(done){
  mgShell('Playing the fiddle','Notes slide down three strings. Tap a string\'s button the moment its note reaches the line.',()=>{
    const N=24,notes=[...Array(N)].map((_,i)=>({lane:Math.floor(Math.random()*3),t:1.2+i*.62,hit:false}));
    const FALL=1.6,WIN=.16;let hits=0,raf,t0=performance.now(),ended=false;
    openOv(`<h2>Playing the fiddle</h2><p id="rs" class="ui-muted">0 of ${N}</p><div class="game-box" id="rl" style="position:relative;height:300px;background:var(--bg);border-radius:10px;overflow:hidden">
      ${[0,1,2].map(l=>`<div style="position:absolute;left:${l*33.3+16}%;top:0;bottom:0;width:2px;background:var(--line)"></div>`).join('')}
      <div style="position:absolute;left:0;right:0;top:260px;height:3px;background:var(--acc)"></div><div id="nt"></div></div>
      <div class="ui-row">${[0,1,2].map(l=>`<button class="ui-primary" data-l="${l}" style="flex:1;min-height:60px">●</button>`).join('')}</div>`);
    const draw=now=>{const el=$('#nt');if(!el)return;el.innerHTML=notes.filter(n=>!n.hit&&now>n.t-FALL&&now<n.t+.3).map(n=>`<div style="position:absolute;left:calc(${n.lane*33.3+16}% - 12px);top:${260-(n.t-now)/FALL*260-12}px;width:24px;height:24px;border-radius:50%;background:#7a2e3a"></div>`).join('')};
    const loop=t=>{const now=(t-t0)/1000;draw(now);if(now>notes[N-1].t+.5)return end();raf=requestAnimationFrame(loop)};
    const end=()=>{if(ended)return;ended=true;cancelAnimationFrame(raf);done(hits/N)};
    $('#ovc').querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const now=(performance.now()-t0)/1000,l=+b.dataset.l;
      const n=notes.find(n=>!n.hit&&n.lane===l&&Math.abs(n.t-now)<=WIN);if(n){n.hit=true;hits++;$('#rs').textContent=`${hits} of ${N}`}});
    raf=requestAnimationFrame(loop);
  });
}
