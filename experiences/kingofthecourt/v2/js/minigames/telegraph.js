/* Telegraph: Morse rhythm game */
const MC={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..',
  0:'-----',1:'.----',2:'..---',3:'...--',4:'....-',5:'.....',6:'-....',7:'--...',8:'---..',9:'----.'};
/* The day's prices for the first-class operator: one from the grain pit, one stock. [what, lowest, highest]: about what
   they ran in the 1880s, grain in cents a bushel, pork in dollars a barrel, railroad stocks in dollars. */
const GRAIN_PRICES=[['WHEAT',72,89],['CORN',34,48],['OATS',25,33],['PORK',10,14],['RYE',48,64]];
const STOCK_PRICES=[['ERIE',14,34],['WABASH',12,28],['ALTON',94,99],['PACIFIC',46,62]];
const dayPrices=()=>[GRAIN_PRICES,STOCK_PRICES].map(l=>{const [what,low,high]=l[Math.floor(rnd()*l.length)];return `${what} ${low+Math.floor(rnd()*(high-low+1))}`});
function mgMorse(){
  const G=step('telegraph').game,SEND={
    words:['SHIP','GRAIN','RAIL','GOLD','WIRE','SOS','PORK','COAL','LAKE','MAIL','WHEAT','BANK'],
    prices:dayPrices(),
    message:['SEND COAL','SELL WHEAT','BUY GRAIN','SHIP LATE','TRACK OUT','HOLD MAIL']}[G.send];
  mgShell('Telegraph office',`${{words:'Send each word',prices:'Send the grain and stock prices',message:'Send the message'}[G.send]} in Morse code. Tap <b>·</b> and <b>—</b> to match the code shown. A wrong tap restarts the letter. ${{words:`${Count(G.count)} words before the clock runs out.`,prices:'The papers are waiting, so be quick.',message:'One message, against the clock.'}[G.send]}`,()=>{
    const words=[...SEND].sort(()=>Math.random()-.5).slice(0,G.count).flatMap(m=>m.split(' ')),N=words.length;let wi=0,li=0,buf='',miss=0,done=0;const T=G.time*(24+sk('acu')*3);const t0=performance.now();let raf;
    openOv(`<h2>Telegraph office</h2><div class="game-timer"><b id="tm" style="width:100%"></b></div><div class="telegraph-word" id="wd"></div><div class="telegraph-code" id="cd"></div><p class="ui-muted" id="bf"></p><div class="telegraph-keys"><button id="dot">·</button><button id="dash">—</button></div>`);
    const draw=()=>{const w=words[wi];$('#wd').innerHTML=[...w].map((c,i)=>`<span class="${i===li?'is-current':''}">${c}</span>`).join('');$('#cd').textContent=MC[w[li]].replace(/\./g,'·').replace(/-/g,'—');$('#bf').textContent='Sent: '+(buf.replace(/\./g,'·').replace(/-/g,'—')||' ')+` · word ${wi+1} of ${N}`};
    const end=()=>{cancelAnimationFrame(raf);const q=Math.max(0,done/N-Math.min(.4,miss*.04));payout('telegraph',q)};
    const tap=s=>{const code=MC[words[wi][li]];buf+=s;if(!code.startsWith(buf)){buf='';miss++;$('#cd').style.color='var(--acc)';setTimeout(()=>{const e=$('#cd');if(e)e.style.color=''},250)}else if(buf===code){buf='';li++;if(li>=words[wi].length){done++;wi++;li=0;if(wi>=N)return end()}}draw()};
    quickKeys({'#dot':()=>tap('.'),'#dash':()=>tap('-')});
    draw();
    const loop=t=>{const f=1-(t-t0)/1000/T;const e=$('#tm');if(!e)return;e.style.width=Math.max(0,f)*100+'%';if(f<=0)return end();raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
  });
}
