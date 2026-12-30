/* Board of Trade: read the news, buy or sell. Your stake comes out of the bank, and what you win or lose goes back there. */
function mgTrade(){
  pickAmount({title:'Your stake',least:ITEMS.trading_floor.banked,most:S.bank,all:'All in the bank',back:'Not today',go:a=>`Stake ${fmt(a)}`,
    text:`<p class="ui-muted">How much will you risk on the floor this morning? In the bank: ${fmt(S.bank)}.</p>`,done:tradeOn});
}
function tradeOn(stake){
  const NEWS=[['Lake Shore Railroad','The new Lake Shore line opens ahead of schedule','A washout closes the Lake Shore line'],['Comstock Silver','A rich new vein is struck at the Comstock','The Comstock mine has flooded'],['Wheat futures','Drought in Kansas — the harvest will be short','A bumper harvest is expected across the plains']];
  const SRC=[['the Associated Press wire',.85],['a telegram from a New York broker',.7],['a tip from a man in a bowler hat',.5],['whispers on the floor',.4]];
  mgShell('The Board of Trade',`You stake ${fmt(stake)} on three pieces of news. For each one, buy (bet the price rises), sell short (bet it falls), or pass. Not every source tells the truth. You have a few seconds per headline.`,()=>{
    let i=0,pl=0,right=0,raf;
    const round=()=>{
      if(i>=3)return maybeEncounter('work','trade',()=>{S.bank=cents(S.bank+pl);S.jobs.trade=(S.jobs.trade||0)+1;S.tradeDays=[...S.tradeDays.filter(lately),S.day];{const g=TUNING.jobGain.trade.acu;gain('acu',g[0]*right+g[1])};advance(1);openOv(`<h2>The closing bell</h2><p class="ui-large">${pl>=0?'Up':'Down'} ${fmt(Math.abs(pl))}</p><div class="ui-row"><button class="ui-primary" id="cont">Continue</button></div>`);$('#cont').onclick=closeOv});
      const nw=NEWS[Math.floor(Math.random()*3)],src=SRC[Math.floor(Math.random()*4)],truthUp=Math.random()<.5,saysUp=Math.random()<src[1]?truthUp:!truthUp,mv=.1+Math.random()*.15;
      const hint='';
      const T=7+sk('acu'),t0=performance.now();
      openOv(`<h2>${nw[0]}</h2><div class="game-timer"><b id="tm" style="width:100%"></b></div><p class="ui-story">“${saysUp?nw[1]:nw[2]}”</p><p class="ui-muted">From ${src[0]}.${hint}</p><div class="ui-row"><button class="ui-primary" id="buy">Buy</button><button id="sell">Sell short</button><button id="pass">Pass</button></div>`);
      const res=pos=>{cancelAnimationFrame(raf);let g=pos*(truthUp?1:-1)*mv*stake;if(g<0&&luck(TUNING.luck.tradeHalve))g/=2;pl+=g;if(pos&&g>0)right++;i++;hear(`Board of Trade: ${truthUp?nw[1]:nw[2]}.`);
        openOv(`<h2>${nw[0]}</h2><p>The truth: ${truthUp?nw[1]:nw[2]}. The price ${truthUp?'rises':'falls'} ${Math.round(mv*100)}%.</p><p class="ui-large">${pos?(g>=0?'+':'−')+fmt(Math.abs(g)):'You stayed out.'}</p><div class="ui-row"><button class="ui-primary" id="cont">Next</button></div>`);$('#cont').onclick=round};
      $('#buy').onclick=()=>res(1);$('#sell').onclick=()=>res(-1);$('#pass').onclick=()=>res(0);
      const loop=t=>{const f=1-(t-t0)/1000/T;const e=$('#tm');if(!e)return;e.style.width=Math.max(0,f)*100+'%';if(f<=0)return res(0);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
    };
    round();
  });
}
