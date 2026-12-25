/* Docks: timing game */
function mgDock(){
  mgShell('Loading freight','A crate swings on the hoist. Tap <b>Heave!</b> when the red marker is inside the green zone. Six crates.',()=>{
    const zone=Math.max(.08,Math.min(.34,.14+sk('mig')*.025-(S.inj?.06:0)));
    let hits=0,n=0,pos=0,dir=1,sp=.7,c=.5,raf,last=performance.now();
    openOv(`<h2>Loading freight</h2><p id="ct">Crate 1 of 6</p><div class="mg tbar"><div class="z" id="z"></div><div class="m" id="mk"></div></div><div class="row"><button class="pri" id="hv" style="min-height:64px;font-size:22px">Heave!</button></div>`);
    const place=()=>{c=zone/2+rnd()*(1-zone);$('#z').style.left=(c-zone/2)*100+'%';$('#z').style.width=zone*100+'%'};place();
    const loop=t=>{const dt=(t-last)/1000;last=t;pos+=dir*sp*dt;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}const m=$('#mk');if(!m)return;m.style.left=pos*100+'%';raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
    $('#hv').onclick=()=>{if(Math.abs(pos-c)<=zone/2)hits++;n++;sp+=.18;if(n>=6){cancelAnimationFrame(raf);const q=hits/6;advance(2);payout('dock',q,.8+.8*q,shiftGains('dock',q));return}$('#ct').textContent=`Crate ${n+1} of 6 · ${hits} loaded clean`;place()};
  });
}
