/* Blacksmith: irons in the fire. Several heat at once, each at its own speed: dull red, orange, then white. Tap one
   while it's white hot to pull it out and strike it. Too early and it's too cold to work; too late and it burns.
   The pace is in his row on the ladder:
     irons how many    gap  seconds between one turning white and the next, first to last
     heat  [quickest, slowest] seconds to turn white    white  seconds it stays white, first to last
     pairs how many times two turn white together, `close` seconds apart
     lost  this many spoiled and it's the lowest pay */
const FIRE_SPOTS=6;
/* When each iron goes in, turns white and burns, and where it lies. Whites come a gap apart, except for the pairs,
   which never come one straight after another: there's always time for every one. */
function fireLine(G){
  const free=Array(FIRE_SPOTS).fill(0),at=(r,k)=>r[0]+(r[1]-r[0])*k/(G.irons-1);let white=G.heat[1];
  const second=[];while(second.length<G.pairs){const k=2+Math.floor(rnd()*(G.irons-2));if(second.every(x=>Math.abs(x-k)>1))second.push(k)}
  return Array.from({length:G.irons},(_,k)=>{
    if(k)white+=second.includes(k)?G.close:at(G.gap,k);
    const open=free.map((t,i)=>[t,i]).filter(([t])=>t<=white-G.heat[0]),[t,spot]=open[Math.floor(rnd()*open.length)];
    const heat=Math.min(white-t,G.heat[0]+(G.heat[1]-G.heat[0])*rnd()),burn=white+at(G.white,k);
    free[spot]=burn+.5;return {spot,start:white-heat,white,burn}});
}

function mgIrons(){
  const G=step('smithy').game,line=fireLine(G),more=sk('mig')*.02-(S.inj?.12:0);
  mgShell('Irons in the fire','Watch the irons heat up. Tap each one when it’s <b>white hot</b>, and you’ll pull it out and strike it. Too early and it’s too cold to work. Too late and it burns.',()=>{
    const spots=Array.from({length:FIRE_SPOTS},(_,i)=>i);
    openOv(`<h2>Irons in the fire</h2><div class="game-box irons-fire" id="fr">${spots.map(i=>`<button id="iron${i}" aria-label="Fire, spot ${i+1}"><b></b></button>`).join('')}</div>`);
    const page=$('#fr'),lying=spots.map(()=>null);let now=0,next=0,done=0,cold=0,burnt=0,last=performance.now();
    const leave=(i,how)=>{const el=$('#iron'+i);lying[i]=null;done++;el.className='is-'+how;setTimeout(()=>{if(!lying[i])el.className=''},320)};
    const pull=i=>{const m=lying[i];if(!m)return;if(now>=m.white)leave(i,'struck');else{cold++;leave(i,'cold')}};
    quickKeys(Object.fromEntries(spots.map(i=>['#iron'+i,()=>pull(i)])));
    const finish=()=>{const q=missScore(cold+burnt,G.lost),n=(k,t)=>`${Count(k)} ${k===1?'iron':'irons'} ${t}`,rows=[];
      if(burnt)rows.push([false,n(burnt,'burned in the fire.')]);if(cold)rows.push([false,n(cold,'came out too cold to work.')]);
      dayTally(rows.length?rows:[[true,'Every iron came out white hot.']],()=>payout('smithy',q))};
    const loop=t=>{
      if($('#fr')!==page)return;
      now+=Math.min(.05,(t-last)/1000);last=t;
      while(next<line.length&&line[next].start<=now){const m=line[next++];lying[m.spot]=m}
      lying.forEach((m,i)=>{if(!m)return;if(now>=m.burn+more){burnt++;return leave(i,'burnt')}
        const f=(now-m.start)/(m.white-m.start);$('#iron'+i).className=f>=1?'is-white':f>.62?'is-orange':'is-red-hot'});
      if(done>=line.length)return finish();
      requestAnimationFrame(loop)};requestAnimationFrame(loop);
  });
}
