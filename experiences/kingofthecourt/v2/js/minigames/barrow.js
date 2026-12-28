/* Dock laborer: wheel a loaded barrow along the dock, around whatever is in the way. It follows
   your thumb, and the dock comes at you faster as you go. A thing nearly fills its lane, so there's no sitting between two. Each thing you hit spills some of the load. */
function mgBarrow(){
  const N=step('dock').game.bumps;
  mgShell('Wheeling freight','Push the barrow down the dock. Slide your thumb to steer around whatever is in the way. Every bump spills some of the load.',()=>{
    let x=1.5,made=0,passed=0,hits=0,rows=[],last=performance.now(),since=1;
    const THINGS=['<rect x="8" y="4" width="40" height="32" rx="2"/><path d="M8 4l40 32M48 4L8 36"/><rect x="52" y="4" width="40" height="32" rx="2"/><path d="M52 4l40 32M92 4L52 36"/>','<circle cx="26" cy="20" r="17"/><circle cx="26" cy="20" r="8"/><circle cx="74" cy="20" r="17"/><circle cx="74" cy="20" r="8"/>','<rect x="8" y="6" width="84" height="28" rx="10"/><path d="M24 6v28M76 6v28"/>'];
    openOv(`<h2>Wheeling freight</h2><p id="ct">Nothing spilled</p><div class="game-box barrow-run" id="dr"><div class="barrow-cart" id="bw"><svg viewBox="0 0 40 50" aria-hidden="true"><circle class="barrow-wheel" cx="20" cy="5" r="4"/><path d="M8 10h24l-3 17H11z"/><path class="barrow-arm" d="M12 27l-3 11M28 27l3 11"/><path class="barrow-man" d="M9 37h22v7H9z"/><circle class="barrow-man" cx="20" cy="41" r="6"/></svg></div></div>${slideBar('Steer the barrow')}`);
    const page=$('#dr'),bw=$('#bw');slider(v=>{x=1.5+v;bw.style.left=(x-.5)*100/3+'%'});
    const add=()=>{const open=Math.floor(Math.random()*3),two=Math.random()<.35+.4*made/N,other=(open+1+Math.floor(Math.random()*2))%3;made++;
      const shut=[0,1,2].filter(l=>l!==open&&(two||l===other));
      rows.push({y:-.15,shut,els:shut.map(l=>{const e=document.createElement('div');e.className='barrow-freight';e.style.left=l*100/3+'%';e.innerHTML=`<svg viewBox="0 0 100 40" aria-hidden="true">${THINGS[Math.floor(Math.random()*THINGS.length)]}</svg>`;page.append(e);return e})})};
    const loop=t=>{
      if($('#dr')!==page)return;
      const dt=Math.min(.05,(t-last)/1000);last=t;
      const v=(.55+.45*made/N)*(1-sk('mig')*.02)*(S.inj?1.15:1);
      since+=v*dt;if(made<N&&since>=.5){since=0;add()}
      for(const r of rows){r.y+=v*dt;for(const e of r.els)e.style.top=r.y*100+'%';
        if(!r.met&&r.y>=.6){r.met=true;passed++;const i=r.shut.findIndex(l=>Math.abs(x-l-.5)<.53);if(i>=0){hits++;$('#ct').textContent=`Bumps: ${hits}`;r.els[i].classList.add('is-hit');bw.classList.add('is-hit');setTimeout(()=>bw.classList.remove('is-hit'),180)}}
        if(r.y>1)r.els.forEach(e=>e.remove())}
      rows=rows.filter(r=>r.y<=1);
      if(passed>=N){const q=Math.max(0,1-2*hits/N);   // standing still hits about half of them, and earns nothing extra
        return payout('dock',q)}
      requestAnimationFrame(loop)};requestAnimationFrame(loop);
  });
}
