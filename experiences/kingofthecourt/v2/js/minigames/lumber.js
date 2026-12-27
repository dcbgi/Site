/* Dock laborer: carry lumber off a schooner, down a narrow plank. A board tips to one side; tap that side
   before it goes. The wrong side, or too slow, and the board is in the river. */
function mgLumber(){
  const N=step('dock').game.boards,TIPS=2;
  mgShell('Carrying lumber',`Carry the boards down the plank. When a board tips, tap the side that’s dropping to catch it. ${Count(N)} boards.`,()=>{
    let n=0,kept=0,tips=0,side=0,timer;
    openOv(`<h2>Carrying lumber</h2><p id="ct"></p><div class="mg yard" id="yd"><svg viewBox="0 0 300 200" aria-hidden="true">
      <path class="plank" d="M120 200L138 60h24L180 200z"/><g class="man"><circle cx="150" cy="78" r="13"/><path d="M132 96h36l-4 48h-28z"/><path d="M138 144h10v34h-10zM152 144h10v34h-10z"/></g>
      <g id="bd"><rect x="22" y="90" width="256" height="13" rx="2"/></g></svg></div><div class="keys"><button id="lt" aria-label="Left">◀</button><button id="rt" aria-label="Right">▶</button></div>`);
    const page=$('#yd'),bd=$('#bd'),here=()=>$('#yd')===page;
    const tilt=(deg,ms,y=0)=>{bd.style.transition=`transform ${ms}ms ease-in`;bd.style.transform=`translateY(${y}px) rotate(${deg}deg)`};
    const wait=(f,ms)=>{clearTimeout(timer);timer=setTimeout(()=>{if(here())f()},ms)};
    const life=()=>Math.max(420,720+sk('mig')*20-n*30-(S.inj?120:0));
    const board=()=>{if(n>=N){const q=kept/N;return payout('dock',q)}
      tips=0;side=0;tilt(0,0);$('#ct').textContent=`Board ${n+1} of ${N} · ${kept} landed`;walk()};
    const walk=()=>wait(()=>{side=Math.random()<.5?-1:1;tilt(side*26,life());wait(drop,life())},450+Math.random()*750);
    const drop=()=>{const s=side||1;side=0;n++;tilt(s*70,260,150);$('#ct').textContent='Into the river.';wait(board,520)};
    const tap=s=>{if(!side)return;if(s!==side)return drop();
      side=0;tilt(0,90);if(++tips<TIPS)return walk();
      kept++;n++;$('#ct').textContent='Landed.';wait(board,380)};
    quickKeys({'#lt':()=>tap(-1),'#rt':()=>tap(1)});board();
  });
}
