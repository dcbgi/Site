/* Dock laborer: wheel a loaded barrow along the dock, around whatever is in the way. Three lanes; the dock
   comes at you faster as you go. Each thing you hit spills some of the load. */
function mgBarrow(){
  const N=step('dock').game.bumps;
  mgShell('Wheeling freight','Push the barrow down the dock. Tap ◀ and ▶ to steer around whatever is in the way. Every bump spills some of the load.',()=>{
    let lane=1,made=0,passed=0,hits=0,rows=[],last=performance.now(),since=1;
    const THINGS=['<rect x="6" y="6" width="28" height="28" rx="2"/><path d="M6 6l28 28M34 6L6 34"/>','<circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="7"/>','<rect x="10" y="4" width="20" height="32" rx="6"/><path d="M10 13h20M10 27h20"/>'];
    openOv(`<h2>Wheeling freight</h2><p id="ct">Nothing spilled</p><div class="mg dockrun" id="dr"><div class="barrow" id="bw"><svg viewBox="0 0 40 50" aria-hidden="true"><circle class="wh" cx="20" cy="5" r="4"/><path d="M8 10h24l-3 17H11z"/><path class="arm" d="M12 27l-3 11M28 27l3 11"/><path class="guy" d="M9 37h22v7H9z"/><circle class="guy" cx="20" cy="41" r="6"/></svg></div></div><div class="keys"><button id="lt" aria-label="Left">◀</button><button id="rt" aria-label="Right">▶</button></div>`);
    const page=$('#dr'),bw=$('#bw'),place=()=>{bw.style.left=lane*100/3+'%'};place();
    const steer=d=>{lane=Math.max(0,Math.min(2,lane+d));place()};
    quickKeys({'#lt':()=>steer(-1),'#rt':()=>steer(1)});
    const add=()=>{const open=Math.floor(Math.random()*3),two=Math.random()<.35+.4*made/N,other=(open+1+Math.floor(Math.random()*2))%3;made++;
      const shut=[0,1,2].filter(l=>l!==open&&(two||l===other));
      rows.push({y:-.15,shut,els:shut.map(l=>{const e=document.createElement('div');e.className='thing';e.style.left=l*100/3+'%';e.innerHTML=`<svg viewBox="0 0 40 40" aria-hidden="true">${THINGS[Math.floor(Math.random()*THINGS.length)]}</svg>`;page.append(e);return e})})};
    const loop=t=>{
      if($('#dr')!==page)return;
      const dt=Math.min(.05,(t-last)/1000);last=t;
      const v=(.55+.45*made/N)*(1-sk('mig')*.02)*(S.inj?1.15:1);
      since+=v*dt;if(made<N&&since>=.5){since=0;add()}
      for(const r of rows){r.y+=v*dt;for(const e of r.els)e.style.top=r.y*100+'%';
        if(!r.met&&r.y>=.6){r.met=true;passed++;if(r.shut.includes(lane)){hits++;$('#ct').textContent=`Bumps: ${hits}`;r.els[r.shut.indexOf(lane)].classList.add('hit');bw.classList.add('hit');setTimeout(()=>bw.classList.remove('hit'),180)}}
        if(r.y>1)r.els.forEach(e=>e.remove())}
      rows=rows.filter(r=>r.y<=1);
      if(passed>=N){const q=Math.max(0,1-2*hits/N);   // standing still hits about half of them, and earns nothing extra
        return payout('dock',q)}
      requestAnimationFrame(loop)};requestAnimationFrame(loop);
  });
}
