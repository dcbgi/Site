/* A fight in three rounds. Ripples come up one after another and fade fast: tap the green ones, leave the
   red ones (they carry an ✕ too). More hits than mistakes wins the round; a green you miss
   counts as nothing. An encounter can come between two rounds.
   done({won: rounds won, shift: what an encounter did to the final roll, quit}) */
function mgFight(done){
  const F=TUNING.fight;let won=0,shift=0,met=false;
  mgShell('The back room','Three rounds. Ripples come up one at a time and are gone in a blink. Tap the <b>green</b> ones. Leave the <b>red</b> ones, marked ✕, alone. Land more hits than mistakes to win the round.',()=>round(0));
  const round=n=>{
    const punches=[...Array(F.green).fill(1),...Array(F.red).fill(0)].sort(()=>Math.random()-.5);let i=0,hits=0,slips=0;
    openOv(`<h2>Round ${n+1} of ${F.rounds}</h2><p id="ct">Hits 0 · Mistakes 0</p><div class="game-box fight-ring" id="ar"></div>`);
    const page=$('#ar'),next=()=>{
      if($('#ar')!==page)return;   // the screen has moved on
      if(i>=punches.length)return over();
      const good=punches[i++],b=document.createElement('button');let hit=false;
      b.className='fight-punch '+(good?'is-green':'is-red');b.textContent=good?'':'✕';b.setAttribute('aria-label',good?'Green: tap':'Red: leave it');
      b.style.left=8+Math.random()*66+'%';b.style.top=6+Math.random()*60+'%';b.style.setProperty('--life',F.show[n]+'ms');
      const tap=()=>{if(hit)return;hit=true;good?hits++:slips++;b.classList.add('is-hit');$('#ct').textContent=`Hits ${hits} · Mistakes ${slips}`};
      /* answers on finger-down; a click with detail 0 is the keyboard */
      b.onpointerdown=e=>{e.preventDefault();tap()};b.onclick=e=>{if(e.detail===0)tap()};
      page.append(b);setTimeout(()=>{b.remove();setTimeout(next,F.gap)},F.show[n]);
    };
    const over=()=>{const mine=hits>slips;if(mine)won++;
      openOv(`<h2>${mine?`Round ${n+1} is yours`:`He takes round ${n+1}`}</h2><p>Hits ${hits} · Mistakes ${slips}</p><div class="ui-row"><button class="ui-primary" id="cont">${n+1<F.rounds?'Next round':'Finish it'}</button></div>`);
      $('#cont').onclick=()=>{
        if(n+1>=F.rounds)return done({won,shift});
        if(met)return round(n+1);
        maybeEncounter('work','brawl',g=>{if(g.fight!=null)met=true;if(g.fight==='quit')return done({won,shift,quit:true});shift+=g.fight||0;round(n+1)});
      }};
    setTimeout(next,500);
  };
}
