/* Dock laborer: stack the pile. A board swings over it on a rope, and a tap drops it. What hangs over the edge snaps
   off, so the next board is that much narrower. Miss the pile and the shift is over. The pace is in his row on the ladder:
     boards how many make a full pile    swing  how fast the first board crosses the yard, and the last
     close  this near the middle counts as exact, and nothing snaps off */
const YARD={width:150,thick:16,reach:105,hang:64,floor:276,top:206};   // the first board, how far the rope goes either side, and heights
/* Where a board that comes down `off` from the middle of the pile leaves you: what's left of it, or nothing. */
const landing=(off,wide,close)=>{const out=Math.abs(off);return out<=close?{left:wide,cut:0}:{left:Math.max(0,wide-out),cut:Math.min(wide,out)}};
function mgLumber(){
  const G=step('dock').game,Y=YARD,board=(x,y,w,c)=>`<rect class="${c}" x="${(x-w/2).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Y.thick}" rx="2"/>`;
  mgShell('Stack the pile','Tap to drop each board on the pile. <b>Whatever hangs over the edge snaps off.</b> It gets faster as the pile gets taller.',()=>{
    openOv(`<h2>Stack the pile</h2><button class="game-box lumber-yard" id="yd" aria-label="Drop the board"><svg viewBox="0 0 320 330" aria-hidden="true"><g id="wd"><rect class="lumber-ground" x="-20" y="${Y.floor+Y.thick}" width="360" height="400"/>${board(160,Y.floor,Y.width+14,'lumber-skid')}<g id="bs"></g><g id="ct"></g></g><g id="ln"></g></svg><b class="lumber-count" id="nm">0</b></button>`);
    const page=$('#yd');let up=0,pile={x:160,wide:Y.width},over=false,look=0,last=performance.now(),cuts=[],side=-1,cur;   // look: how far the yard has scrolled up
    const rest=()=>Y.floor-(up+1)*Y.thick;                               // where the next board comes to rest
    const next=()=>{cur={x:160+side*Y.reach,dir:-side,y:null,fall:260};side=-side};
    const end=()=>{over=true;cur=null;setTimeout(()=>{if($('#yd')!==page)return;
      const q=up/G.boards,rows=[[up>0,`${Count(up)} ${up===1?'board':'boards'} up.`]];if(q<1)rows.push([false,'The next one missed the pile.']);
      dayTally(rows,()=>payout('dock',q))},750)};
    const snap=(x,wide,way,rise,spin)=>cuts.push({x,y:rest(),wide,vx:way*60,vy:rise,turn:0,spin:way*spin});
    const touchDown=()=>{const off=cur.x-pile.x,way=Math.sign(off),{left,cut}=landing(off,pile.wide,G.close);
      if(!left){snap(cur.x,pile.wide,way,60,150);return end()}
      if(cut)snap(pile.x+way*(pile.wide+cut)/2,cut,way,-40,260);
      pile={x:pile.x+way*cut/2,wide:left};$('#bs').insertAdjacentHTML('beforeend',board(pile.x,rest(),left,'lumber-board'+(cut?'':' is-exact')));
      $('#nm').textContent=++up;up===G.boards?end():next()};
    quickKeys({'#yd':()=>{if(!over&&cur.y===null)cur.y=Y.hang+look}});
    const loop=t=>{if($('#yd')!==page)return;const dt=Math.min(.05,Math.max(0,(t-last)/1000));last=t;
      look+=(Math.min(0,rest()-Y.top)-look)*Math.min(1,dt*8);
      if(cur&&cur.y===null){cur.x+=cur.dir*(G.swing[0]+(G.swing[1]-G.swing[0])*up/(G.boards-1))*dt;
        if(Math.abs(cur.x-160)>Y.reach){cur.dir=cur.x>160?-1:1;cur.x=160-cur.dir*Y.reach}}
      else if(cur){cur.fall+=2600*dt;cur.y+=cur.fall*dt;if(cur.y>=rest())touchDown()}
      cuts=cuts.filter(c=>c.y<Y.floor+look+260);cuts.forEach(c=>{c.vy+=900*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.turn+=c.spin*dt});
      $('#wd').setAttribute('transform',`translate(0 ${(-look).toFixed(1)})`);
      $('#ct').innerHTML=cuts.map(c=>`<g transform="rotate(${c.turn.toFixed(0)} ${c.x.toFixed(1)} ${(c.y+Y.thick/2).toFixed(1)})">${board(c.x,c.y,c.wide,'lumber-cut')}</g>`).join('');
      const w=pile.wide*.32,h=Y.hang;
      $('#ln').innerHTML=!cur?'':(cur.y===null?`<path class="lumber-rope" d="M${cur.x} -10V${h-26}M${cur.x-w} ${h}L${cur.x} ${h-26}L${cur.x+w} ${h}"/>`:'')+board(cur.x,cur.y===null?h:cur.y-look,pile.wide,'lumber-board');
      requestAnimationFrame(loop)};
    next();requestAnimationFrame(loop);
  });
}
