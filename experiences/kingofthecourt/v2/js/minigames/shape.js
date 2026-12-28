/* Master smith: hammer it to shape. Each piece has bumps where the metal sticks out. A blow makes a bump smaller; a big
   one takes more of them. Hit it once too often and it's dented. Then the next piece, and there's less time for it.
   The pace is in his row on the ladder:
     pieces how many bumps each piece has    big  blows the biggest bump takes, or one less for a man with `strong` Might
     look  seconds to take in a new piece    move  seconds to get to each bump, first piece to last    hit  seconds for each blow more
     lost  this many spots spoiled and it's the lowest pay */
const SHAPES={
  shoe:{body:'<path class="anvil-bar" d="M100 188V100a60 60 0 0 1 120 0V188"/>',
    spots:[[83,166],[83,105],[108,47],[160,23],[212,47],[237,105],[237,166]]},
  hook:{body:'<path class="anvil-bar" d="M50 40H190a55 55 0 0 1 0 110H135"/>',
    spots:[[65,23],[128,23],[190,23],[245,49],[260,114],[220,160],[150,167]]},
  axe:{body:'<path class="anvil-slab" d="M60 70H150C185 70 210 45 245 25Q275 100 245 175C210 155 185 130 150 130H60Z"/><path class="anvil-eye" d="M84 90h26v20H84z"/>',
    spots:[[78,70],[142,70],[205,49],[257,64],[257,136],[205,151],[142,130],[78,130]]}};
const shuffled=a=>a.map(x=>[rnd(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
/* The day's pieces: a shape, its bumps and the blows each takes, and the seconds there are for it. */
function anvilWork(G,big){
  const names=Object.keys(SHAPES);let order=[];
  while(order.length<G.pieces.length){const next=shuffled(names);if(next[0]!==order[order.length-1])order=order.concat(next)}
  return G.pieces.map((n,k)=>{
    const move=G.move[0]+(G.move[1]-G.move[0])*k/(G.pieces.length-1);
    const bumps=shuffled(SHAPES[order[k]].spots).slice(0,n).map(at=>({at,blows:1+Math.floor(rnd()*big)}));
    return {shape:order[k],bumps,time:G.look+bumps.reduce((t,b)=>t+move+G.hit*(b.blows-1),0)}});
}
const BUMP=[0,14,20,26];   // how far a bump sticks out, by the blows it still needs

function mgShape(){
  const G=step('smithy').game,work=anvilWork(G,sk('mig')>=G.strong?G.big-1:G.big),more=S.inj?-.3:0;let rough=0,dents=0;
  mgShell('Hammer it to shape','Tap where the metal sticks out to hammer it down. <b>Big bumps take more blows.</b> Stop once it’s flat, or you’ll dent it. Finish each piece before the time runs out.',()=>{
    const finish=()=>{const q=missScore(rough+dents,G.lost),rows=[],n=(k,t)=>`${Count(k)} ${k===1?'spot':'spots'} ${t}`;
      if(rough)rows.push([false,n(rough,'left rough.')]);if(dents)rows.push([false,n(dents,'dented.')]);
      dayTally(rows.length?rows:[[true,'Every piece came out true.']],()=>payout('smithy',q))};
    const piece=k=>{
      const P=work[k],left=P.bumps.map(b=>b.blows);let over=false;
      openOv(`<h2>Hammer it to shape</h2><div class="game-timer"><b id="tm" style="width:100%"></b></div><div class="game-box anvil-face" id="av"><svg viewBox="0 0 320 200" aria-hidden="true">${P.bumps.map((b,i)=>`<circle id="bu${i}" cx="${b.at[0]}" cy="${b.at[1]}"/>`).join('')}${SHAPES[P.shape].body}<g id="dn"></g></svg>${P.bumps.map((b,i)=>`<button id="sp${i}" aria-label="Bump ${i+1}" style="left:${b.at[0]/3.2}%;top:${b.at[1]/2}%"></button>`).join('')}</div>`);
      const page=$('#av'),draw=i=>$('#bu'+i).setAttribute('r',BUMP[Math.max(0,left[i])]);left.forEach((_,i)=>draw(i));
      const end=how=>{over=true;page.classList.add('is-'+how);setTimeout(()=>{if($('#av')!==page)return;k+1<work.length?piece(k+1):finish()},420)};
      const strike=i=>{if(over||left[i]<0)return;left[i]--;draw(i);
        if(left[i]<0){dents++;$('#dn').insertAdjacentHTML('beforeend',`<circle cx="${P.bumps[i].at[0]}" cy="${P.bumps[i].at[1]}" r="11"/>`)}
        if(left.every(n=>n<=0))end('done')};
      quickKeys(Object.fromEntries(left.map((_,i)=>['#sp'+i,()=>strike(i)])));
      const all=P.time+more;let now=0,last=performance.now();
      const loop=t=>{if(over||$('#av')!==page)return;now+=Math.min(.05,Math.max(0,(t-last)/1000));last=t;$('#tm').style.width=Math.max(0,100-100*now/all)+'%';
        if(now>=all){rough+=left.filter(n=>n>0).length;return end('late')}
        requestAnimationFrame(loop)};requestAnimationFrame(loop)};
    piece(0);
  });
}
