/* Dock superintendent: bring in the ships. They drift down the river one after another, small, medium or large.
   Tap a slip and the ship in front pulls in, if the slip is empty and big enough. It unloads and leaves.
   Everything about the pace is in his row on the ladder:
     ships  how many of each size, small to large          gap     seconds between them, first to last
     cross  seconds a ship takes to drift past             unload  seconds in the slip, small to large
     fumble seconds the slips ignore you after a wrong tap  lost   this many ships gone and it's the lowest pay */
const berthScore=(G,gone)=>Math.max(0,1-(gone/G.lost)**2);   // losing one costs little, and it gets worse faster
/* The ships in a random order, but never two large ones in a row: there's only one slip for them. */
function shipLine(ships){
  const mixed=()=>ships.flatMap((n,size)=>Array(n).fill(size)).map(s=>[rnd(),s]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  let line=mixed();while(line.some((s,i)=>s===2&&line[i+1]===2))line=mixed();return line;
}
const SLIPS=['Small','Medium','Large'];
/* One hull and as many masts as its size, so you can tell them apart at a glance. */
function shipPic(size){
  const w=[44,68,96][size],mast=k=>w*(k+1)/(size+2);
  return `<svg viewBox="0 0 ${w} 60" aria-hidden="true">${Array.from({length:size+1},(_,k)=>`<path class="sail" d="M${mast(k)+1.5} 8l12 26h-12zM${mast(k)-1.5} 14v20h-9z"/><path class="mast" d="M${mast(k)-1} 5h2v36h-2z"/>`).join('')}<path class="hull" d="M1 38h${w-2}l-6 14q-1 3-4 3H12q-4 0-5-3z"/></svg>`;
}

function mgBerths(){
  const G=step('dock').game,N=G.ships.reduce((a,b)=>a+b),line=shipLine(G.ships);
  mgShell('Bring in the ships','They’re coming down the river. Tap a slip to bring in the ship in front. It has to be empty, and big enough. Don’t let any drift past.',()=>{
    openOv(`<h2>Bring in the ships</h2><div class="mg river" id="rv"></div><div class="slips">${SLIPS.map((s,i)=>`<button id="slip${i}" aria-label="${s} slip"><i></i></button>`).join('')}</div>`);
    const page=$('#rv'),slips=SLIPS.map((_,i)=>({el:$('#slip'+i),left:0})),cross=G.cross+sk('cha')*.06;
    let river=[],made=0,wait=0,gone=0,done=0,fumble=0,last=performance.now();
    const front=()=>{river.forEach((s,i)=>s.el.classList.toggle('front',i===0))};
    const wrong=sl=>{fumble=G.fumble;sl.el.classList.add('no');setTimeout(()=>sl.el.classList.remove('no'),220)};
    const bring=i=>{const sl=slips[i],s=river[0];if(fumble>0||!s)return;
      if(sl.left>0||s.size>i)return wrong(sl);
      river.shift();sl.left=sl.all=G.unload[s.size];sl.ship=s;s.el.className='ship in s'+s.size;s.el.style.left='';sl.el.append(s.el);sl.el.classList.add('full');front()};
    quickKeys(Object.fromEntries(slips.map((_,i)=>['#slip'+i,()=>bring(i)])));
    const finish=()=>{const q=berthScore(G,gone);dayTally([[!gone,gone?`${Count(gone)} ${gone===1?'ship':'ships'} found no berth, and went on to another dock.`:'Every ship found a berth.']],()=>payout('dock',q))};
    const loop=t=>{
      if($('#rv')!==page)return;
      const dt=Math.min(.05,(t-last)/1000);last=t;fumble-=dt;wait-=dt;
      if(made<N&&wait<=0){const size=line[made],el=document.createElement('div');el.className='ship s'+size;el.innerHTML=shipPic(size);page.append(el);river.push({size,el,at:0});wait=G.gap[0]+(G.gap[1]-G.gap[0])*made/(N-1);made++;front()}
      for(const s of river){s.at+=dt/cross;s.el.style.left=(s.at*130-30)+'%'}
      if(river.length&&river[0].at>=1){const s=river.shift();s.el.remove();gone++;done++;page.classList.add('lost');setTimeout(()=>page.classList.remove('lost'),260);front()}
      for(const sl of slips)if(sl.left>0){sl.left-=dt;sl.el.querySelector('i').style.width=Math.max(0,sl.left/sl.all*100)+'%';if(sl.left<=0){sl.ship.el.remove();sl.el.classList.remove('full');done++}}
      if(done>=N)return finish();
      requestAnimationFrame(loop)};requestAnimationFrame(loop);
  });
}
