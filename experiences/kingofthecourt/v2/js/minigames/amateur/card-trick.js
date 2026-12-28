/* Amateur night — card tricks (Acumen): three-card trick. Watch the queen as
   the cards are shuffled, then pick her. Three rounds, faster each time.
   done(q): share of rounds right. */
function mgCardTrick(done){
  mgShell('The three-card trick','Watch the queen. The cards will be shuffled face down; then point to her. Three rounds.',()=>{
    let round=0,right=0;
    const play=()=>{
      let pos=[0,1,2],q=Math.floor(Math.random()*3);const swaps=4+round*2,dur=Math.max(180,420-round*110);
      openOv(`<h2>Round ${round+1} of 3</h2><div id="ct" style="position:relative;height:150px">${[0,1,2].map(i=>`<button data-c="${i}" style="position:absolute;top:10px;width:28%;height:120px;left:${i*36}%;transition:left ${dur}ms;font-family:'Playfair Display',serif;font-size:30px" disabled>${i===q?'Q':'·'}</button>`).join('')}</div><p class="ui-muted" id="cm">There she is.</p>`);
      const btn=i=>$(`[data-c="${i}"]`);
      setTimeout(()=>{[0,1,2].forEach(i=>btn(i).textContent='?');let k=0;
        const sw=()=>{if(k++>=swaps){$('#cm').textContent='Where is the queen?';[0,1,2].forEach(i=>{btn(i).disabled=false;btn(i).onclick=()=>{const ok=i===q;if(ok)right++;btn(q).textContent='Q';[0,1,2].forEach(j=>btn(j).disabled=true);$('#cm').textContent=ok?'Found her!':'Not that one.';setTimeout(()=>{round++;round>=3?done(right/3):play()},900)}});return}
          const a=Math.floor(Math.random()*3),b=(a+1+Math.floor(Math.random()*2))%3;[pos[a],pos[b]]=[pos[b],pos[a]];[0,1,2].forEach(i=>btn(i).style.left=pos[i]*36+'%');setTimeout(sw,dur+40)};
        sw()},1100);
    };
    play();
  });
}
