/* Draw poker at the saloon: 25¢ ante, five cards, one draw, one bet.
   Three other players; best hand takes the pot. A game of judgment, so no luck roll. */
const PK_R='23456789TJQKA',PK_S='♠♥♦♣';
const isRed=c=>'♥♦'.includes(c[1]);
function pkDeck(){const d=[];for(const r of PK_R)for(const s of PK_S)d.push(r+s);return shuffle(d)}
/* Hand strength as a sortable array: [category, ranks...]. */
function pkScore(h){
  const v=h.map(c=>PK_R.indexOf(c[0])).sort((a,b)=>b-a),cnt={};v.forEach(x=>cnt[x]=(cnt[x]||0)+1);
  const g=Object.entries(cnt).map(([r,n])=>[n,+r]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]);
  const fl=h.every(c=>c[1]===h[0][1]),low=v.join()==='12,3,2,1,0',st=low||(g.length===5&&v[0]-v[4]===4);   // low: A-2-3-4-5, where the ace counts as a one
  const cat=st&&fl?8:g[0][0]===4?7:g[0][0]===3&&g[1][0]===2?6:fl?5:st?4:g[0][0]===3?3:g[0][0]===2&&g[1][0]===2?2:g[0][0]===2?1:0;
  return [cat,...(low?[3,2,1,0,-1]:g.map(x=>x[1]))];
}
const pkBeat=(a,b)=>{for(let i=0;i<Math.max(a.length,b.length);i++){if((a[i]||0)!==(b[i]||0))return (a[i]||0)>(b[i]||0)?1:-1}return 0};
const PK_NAMES=['High card','A pair','Two pair','Three of a kind','A straight','A flush','A full house','Four of a kind','A straight flush'];
/* Other players keep pairs or better and draw the rest. */
function pkDrawNpc(h,deck){const cnt={};h.forEach(c=>cnt[c[0]]=(cnt[c[0]]||0)+1);if(pkScore(h)[0]>=4)return h;return h.map(c=>cnt[c[0]]>=2?c:deck.pop())}

function mgPoker(){
  let net=0,hands=0;
  const play=()=>{
    if(!can(ITEMS.poker_hand)||hands>=5)return gambled(net);
    const deck=pkDeck(),me=[...Array(5)].map(()=>deck.pop()),npc=[0,1,2].map(()=>[...Array(5)].map(()=>deck.pop()));
    const keep=new Set([0,1,2,3,4]);spend(.25);net-=.25;let pot=1;
    const card=(c,i,sel)=>`<button data-c="${i}" class="${isRed(c)?'is-red-suit':''}${sel?' is-picked':''}" style="font-size:18px">${c[0].replace('T','10')}<span>${c[1]}\uFE0E</span></button>`   /* \uFE0E: a plain suit, not an emoji */;
    const pickScreen=()=>{openOv(`<h2>Draw poker · hand ${hands+1} of 5</h2><p class="ui-muted">Ante paid. Tap the cards you want to throw away, then draw.</p><div class="cards-row" style="grid-template-columns:repeat(5,1fr)">${me.map((c,i)=>card(c,i,!keep.has(i))).join('')}</div><div class="ui-row"><button class="ui-primary" id="dr">Draw</button></div>`);
      $('#ovc').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const i=+b.dataset.c;keep.has(i)?keep.delete(i):keep.add(i);pickScreen()});
      $('#dr').onclick=()=>{for(let i=0;i<5;i++)if(!keep.has(i))me[i]=deck.pop();npc.forEach((h,j)=>npc[j]=pkDrawNpc(h,deck));betScreen()}};
    const betScreen=()=>{const bet=.25+(Math.random()<.5?.25:0);
      openOv(`<h2>Draw poker · hand ${hands+1} of 5</h2><div class="cards-row" style="grid-template-columns:repeat(5,1fr)">${me.map((c,i)=>card(c,i,false)).join('')}</div><p>${PK_NAMES[pkScore(me)[0]]}. A man across the table bets ${fmt(bet)}.</p><div class="ui-row"><button class="ui-primary" id="call" ${can({holds:bet})?'':'disabled'}>Call ${fmt(bet)}</button><button id="fold">Fold</button></div>`);
      $('#fold').onclick=()=>{hands++;openOv(`<h2>You fold</h2><p>Down the ante.</p><div class="ui-row"><button class="ui-primary" id="cont">Next hand</button><button id="quit">Leave the table</button></div>`);$('#cont').onclick=play;$('#quit').onclick=()=>gambled(net)};
      $('#call').onclick=()=>{spend(bet);net-=bet;pot+=bet*4;hands++;
        const mine=pkScore(me),best=npc.map(pkScore).sort((a,b)=>-pkBeat(a,b))[0],won=pkBeat(mine,best)>0;
        if(won){S.money+=pot;net+=pot}
        openOv(`<h2>${won?'You take the pot':'Beaten'}</h2><p>You: ${PK_NAMES[mine[0]].toLowerCase()}. Best of the others: ${PK_NAMES[best[0]].toLowerCase()}.</p><p class="ui-large">${won?'+'+fmt(pot):'−'+fmt(.25+bet)}</p><div class="ui-row"><button class="ui-primary" id="cont">Next hand</button><button id="quit">Leave the table</button></div>`);
        $('#cont').onclick=play;$('#quit').onclick=()=>gambled(net)}};
    pickScreen();
  };
  play();
}
