/* A laborer gets lumber or a barrow, at random, each time he starts a shift. The bosses still have the hoist
   (a stand-in until each has a game of his own). */
const LABOR=[()=>mgLumber(),()=>mgBarrow()];
const dockWork=()=>rung('dock')?{label:'Load freight',sub:'timing game',go:mgDock}
  :{label:'Work the docks',sub:'lumber or freight',go:()=>LABOR[Math.floor(rnd()*LABOR.length)]()};

/* Docks: timing game */
function mgDock(){
  const G=step('dock').game,N=G.crates;
  mgShell('Loading freight',`A crate swings on the hoist. Tap <b>Heave!</b> when the red marker is inside the green zone. ${Count(N)} crates.`,()=>{
    const zone=Math.max(.08,G.zone*Math.min(.34,.14+sk('mig')*.025-(S.inj?.06:0)));
    let hits=0,n=0,pos=0,dir=1,sp=.7*G.speed,c=.5,raf,last=performance.now();
    openOv(`<h2>Loading freight</h2><p id="ct">Crate 1 of ${N}</p><div class="mg tbar"><div class="z" id="z"></div><div class="m" id="mk"></div></div><div class="row"><button class="pri" id="hv" style="min-height:64px;font-size:22px">Heave!</button></div>`);
    const place=()=>{c=zone/2+rnd()*(1-zone);$('#z').style.left=(c-zone/2)*100+'%';$('#z').style.width=zone*100+'%'};place();
    const loop=t=>{const dt=(t-last)/1000;last=t;pos+=dir*sp*dt;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}const m=$('#mk');if(!m)return;m.style.left=pos*100+'%';raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
    $('#hv').onclick=()=>{if(Math.abs(pos-c)<=zone/2)hits++;n++;sp+=.18*G.speed;if(n>=N){cancelAnimationFrame(raf);const q=hits/N;payout('dock',q);return}$('#ct').textContent=`Crate ${n+1} of ${N} · ${hits} loaded clean`;place()};
  });
}
