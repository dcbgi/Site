/* Telegraph: Morse rhythm game */
const MC={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..'};
function mgMorse(){
  const pool=['SHIP','GRAIN','RAIL','GOLD','WIRE','SOS','PORK','COAL','LAKE','MAIL','WHEAT','BANK'];
  mgShell('Telegraph office','Send each word in Morse code. Tap <b>·</b> and <b>—</b> to match the code shown. A wrong tap restarts the letter. Three words before the clock runs out.',()=>{
    const words=[0,1,2].map(()=>pool[Math.floor(Math.random()*pool.length)]);let wi=0,li=0,buf='',miss=0,done=0;const T=24+sk('acu')*3;const t0=performance.now();let raf;
    openOv(`<h2>Telegraph office</h2><div class="timer"><b id="tm" style="width:100%"></b></div><div class="morse" id="wd"></div><div class="code" id="cd"></div><p class="muted" id="bf"></p><div class="keys"><button id="dot">·</button><button id="dash">—</button></div>`);
    const draw=()=>{const w=words[wi];$('#wd').innerHTML=[...w].map((c,i)=>`<span class="${i===li?'cur':''}">${c}</span>`).join('');$('#cd').textContent=MC[w[li]].replace(/\./g,'·').replace(/-/g,'—');$('#bf').textContent='Sent: '+(buf.replace(/\./g,'·').replace(/-/g,'—')||' ')+` · word ${wi+1} of 3`};
    const end=()=>{cancelAnimationFrame(raf);const q=Math.max(0,done/3-Math.min(.4,miss*.04));advance(1);payout('telegraph',q,.35+.45*q,shiftGains('telegraph',q))};
    const tap=s=>{const code=MC[words[wi][li]];buf+=s;if(!code.startsWith(buf)){buf='';miss++;$('#cd').style.color='var(--acc)';setTimeout(()=>{const e=$('#cd');if(e)e.style.color=''},250)}else if(buf===code){buf='';li++;if(li>=words[wi].length){done++;wi++;li=0;if(wi>=3)return end()}}draw()};
    /* Keys answer on finger-down, not on release, and light up at once. A click with detail 0 is the keyboard. */
    for(const [b,c] of [['#dot','.'],['#dash','-']]){const k=$(b);
      k.onpointerdown=e=>{e.preventDefault();k.classList.add('down');setTimeout(()=>k.classList.remove('down'),110);tap(c)};
      k.onclick=e=>{if(e.detail===0)tap(c)};k.oncontextmenu=e=>e.preventDefault()}
    draw();
    const loop=t=>{const f=1-(t-t0)/1000/T;const e=$('#tm');if(!e)return;e.style.width=Math.max(0,f)*100+'%';if(f<=0)return end();raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
  });
}
