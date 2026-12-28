/* Dock laborer: carry lumber off a schooner, down a narrow plank. The board keeps tipping, faster the further
   it goes; slide against it to keep it level until you're across. Tip too far and it's in the river. */
function mgLumber(){
  const N=step('dock').game.boards,ACROSS=2.3,FALL=48;   // seconds down the plank; degrees before it's gone
  mgShell('Carrying lumber',`Carry the boards down the plank. The board will tip: slide your thumb the other way to keep it level. ${Count(N)} boards.`,()=>{
    let n=0,kept=0,tilt=0,push=0,turn=0,t=0,hold=0,held=.6,thumb=0,last=performance.now();
    openOv(`<h2>Carrying lumber</h2><p id="ct"></p><div class="game-box lumber-yard" id="yd"><svg viewBox="0 0 300 200" aria-hidden="true">
      <path class="lumber-plank" d="M112 200L140 30h20L188 200z"/><g id="mn"><g class="lumber-man"><circle cx="150" cy="58" r="13"/><path d="M132 76h36l-4 48h-28z"/><path d="M138 124h10v34h-10zM152 124h10v34h-10z"/></g>
      <rect id="bd" x="22" y="70" width="256" height="13" rx="2"/></g></svg></div>${slideBar('Balance the board')}`);
    slider(x=>thumb=x,true);
    const page=$('#yd'),bd=$('#bd'),mn=$('#mn');
    const draw=()=>{bd.setAttribute('transform',`rotate(${tilt*FALL} 150 76)`);mn.setAttribute('transform',`translate(${Math.sin(t*9)*1.5} ${t/ACROSS*38})`)};
    const ready=()=>{tilt=t=turn=0;push=Math.random()<.5?-1:1;held=.45;hold=0;$('#ct').textContent=`Board ${n+1} of ${N} · ${kept} landed`};
    const end=ok=>{n++;if(ok)kept++;hold=ok?1:2;held=.5;$('#ct').textContent=ok?'Landed.':'Into the river.';if(!ok)bd.classList.add('is-gone')};
    const loop=now=>{
      if($('#yd')!==page)return;
      const dt=Math.min(.05,(now-last)/1000);last=now;
      if(held>0){held-=dt;if(held<=0&&hold){if(n>=N){const q=kept/N;return payout('dock',q)}bd.classList.remove('is-gone');ready()}}
      else{
        const hard=(1+n*.07)*(1-sk('mig')*.025)*(S.inj?1.2:1);
        t+=dt;turn-=dt;if(turn<=0){push=(Math.random()<.6?-Math.sign(push):Math.sign(push))*(.5+Math.random()*.3);turn=.6+Math.random()*.6}
        tilt+=(hard*(tilt+push)+2.6*thumb)*dt;
        if(Math.abs(tilt)>=1)end(false);else if(t>=ACROSS)end(true);
      }
      draw();requestAnimationFrame(loop)};
    ready();requestAnimationFrame(loop);
  });
}
