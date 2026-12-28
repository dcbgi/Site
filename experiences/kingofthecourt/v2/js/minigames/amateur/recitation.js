/* Amateur night — recitation (Acumen): make the longest word you can from the
   given letters in 30 seconds. Tap a letter to add it; tap a box to remove it.
   done(q): word length over the number of letters. */
function mgRecitation(done){
  const V='aeiou',C='bcdfghlmnprstw';
  const L=[...Array(3)].map(()=>V[Math.floor(Math.random()*5)]).concat([...Array(6)].map(()=>C[Math.floor(Math.random()*C.length)])).sort(()=>Math.random()-.5);
  mgShell('Recitation','Nine letters. Make the longest word you can in 30 seconds, then recite it. Tap a letter to add it, tap a box to take it back.',()=>{
    let used=[],raf,t0=performance.now(),ended=false;
    const valid=w=>WORDS.has(w)||(w.endsWith('s')&&WORDS.has(w.slice(0,-1)))||(w.endsWith('es')&&WORDS.has(w.slice(0,-2)))||(w.endsWith('ed')&&(WORDS.has(w.slice(0,-2))||WORDS.has(w.slice(0,-1))))||(w.endsWith('ing')&&(WORDS.has(w.slice(0,-3))||WORDS.has(w.slice(0,-3)+'e')));
    const draw=()=>{
      openOv(`<h2>Recitation</h2><div class="game-timer"><b id="tm"></b></div>
        <div class="ui-grid" style="grid-template-columns:repeat(9,1fr);min-height:44px">${used.map((i,j)=>`<button data-u="${j}">${L[i].toUpperCase()}</button>`).join('')}</div>
        <div class="ui-grid" style="grid-template-columns:repeat(9,1fr)">${L.map((c,i)=>`<button data-i="${i}" ${used.includes(i)?'disabled':''}>${c.toUpperCase()}</button>`).join('')}</div>
        <div class="ui-row"><button class="ui-primary" id="say">Recite it</button></div>`);
      $('#ovc').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{used.push(+b.dataset.i);draw()});
      $('#ovc').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{used.splice(+b.dataset.u,1);draw()});
      $('#say').onclick=end;
    };
    const end=()=>{if(ended)return;ended=true;cancelAnimationFrame(raf);const w=used.map(i=>L[i]).join('');const ok=w.length>=3&&valid(w);
      openOv(`<h2>Recitation</h2><p class="ui-large">${w?w.toUpperCase():'…'}</p><p class="ui-story">${ok?'The hall nods along.':w?'A voice from the back: “That\'s not a word!”':'You stand there with nothing to say.'}</p><div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);
      $('#cont').onclick=()=>done(ok?w.length/9:0)};
    const loop=t=>{const f=1-(t-t0)/30000,e=$('#tm');if(e)e.style.width=Math.max(0,f)*100+'%';if(f<=0)return end();raf=requestAnimationFrame(loop)};
    draw();raf=requestAnimationFrame(loop);
  });
}
